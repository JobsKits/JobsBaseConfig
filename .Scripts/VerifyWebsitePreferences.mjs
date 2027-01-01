// 遍历父仓、工程主站、组件目录与独立站点。使用独立的浏览器上下文，避免写入个人偏好。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const root = resolve(import.meta.dirname, '..')
const gitExe = process.platform === 'win32'
  ? (await import('./GitHealth.mjs')).ensureWindowsGit({ localOnly: true })
  : 'git'
const git = (cwd, ...args) => execFileSync(gitExe, args, { cwd, encoding: 'utf8' })
const modules = git(root, 'config', '--file', '.gitmodules', '--get-regexp', '^submodule\\..*\\.path$')
const repositories = modules.trim().split('\n').map(line => line.slice(line.indexOf(' ') + 1))
const sites = ['.官网/index.html']
// 桌面回归只加载父站和 MacOS 子仓，全量验证时追加并排检出的 byPods。
const macOnly = process.argv.includes('--macos')
const byPods = '../JobsOCBaseConfigDemo@ByPods'
if (!macOnly) {
  if (existsSync(join(root, byPods, '.官网/index.html'))) repositories.push(byPods)
  else console.warn('未找到独立的 OC byPods 官网，仅检查直属子仓。')
}
let embedded = 0
for (const dir of repositories) {
  if (macOnly && !dir.startsWith('JobsBaseConfig@JobsMacOS')) continue
  const files = git(join(root, dir), 'ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', '*.html')
    .split('\0').filter(file => /(^|\/)\.官网\//.test(file) && existsSync(join(root, dir, file)))
  assert(files.includes('.官网/index.html') && files.some(file => file.endsWith('/.官网/index.html')), dir)
  for (const file of files) {
    const path = join(dir, file)
    // 机内练习和引擎由宿主页加载，交互由 VerifyWebsiteLabs 验证。
    if (file.startsWith('.官网/Phone/') || file === '.官网/Bridge.html') {
      const html = readFileSync(join(root, path), 'utf8')
      assert.match(html, /<!doctype html>/i, path)
      assert.match(html, /<html\b/i, path)
      assert.match(html, /<title>[^<]+<\/title>/i, path)
      assert.match(html, /<script\b/i, path)
      embedded++
    } else {
      sites.push(path)
    }
  }
}
console.log('已检查 ' + embedded + ' 个机内 HTML 资源的文档结构')

class EmptyStorage extends Error {}

async function verify(page, path) {
  await page.goto(pathToFileURL(join(root, path)).href)
  // 诊断键与站点无关，不预置或恢复任何真实偏好。
  await page.evaluate(() => localStorage.setItem('verify-storage', 'active'))
  for (const width of [1360, 320]) {
    await page.setViewportSize({ width, height: 820 })
    await page.evaluate(async isDirectory => {
      const find = selector => document.querySelector(selector)
      const root = document.documentElement
      const check = (ok, reason) => {
        if (!ok) throw new Error(innerWidth + 'px / ' + root.lang + ' · ' + reason)
      }
      // Swift 工程主站用按钮选择，其他页面用原生菜单。
      const trigger = name => find('header select#' + name + ',header select#' + name + '-choice,header [data-pick="' + name + '"]')
        || (name === 'theme' && find('header .site-theme select'))
      const options = name => {
        const menu = trigger(name)
        check(menu, '缺少 ' + name)
        return Array.from(menu.options || document.querySelectorAll('[data-choice="' + name + '"]'), item => item.value)
      }
      const select = (name, value) => {
        const menu = trigger(name)
        if (menu.options) {
          menu.value = value
          menu.dispatchEvent(new Event('change', { bubbles:true }))
        } else {
          menu.click()
          find('[data-choice="' + name + '"][value="' + value + '"]').click()
        }
      }
      const labels = options('language')
      const modes = options('theme')
      const normalize = code => ({
        auto:'system', zh:'zh-CN', tw:'zh-TW', 'zh-Hans':'zh-CN', 'zh-Hant':'zh-TW', day:'light', night:'dark'
      })[code] || code
      const matches = (values, expected) => values.map(normalize).sort().join() === expected.split(' ').sort().join()
      check(matches(labels, 'system zh-CN zh-TW bo en ja fr es de ru ko'), '语言选项 ' + labels)
      check(matches(modes, 'system light dark'), '主题选项 ' + modes)
      const colors = new Set()
      for (const mode of modes) {
        select('theme', mode)
        colors.add(getComputedStyle(document.body).color + getComputedStyle(document.body).backgroundColor)
      }
      check(colors.size >= 2, '明暗外观未改变')
      const navigation = new Set()
      for (const value of labels) {
        select('language', value)
        await Promise.resolve()
        const expected = normalize(value) === 'system' ? 'zh-CN' : normalize(value)
        check(normalize(root.lang) === expected, '语言未生效 ' + value)
        if (isDirectory) {
          const rows = () => [...document.querySelectorAll('.item:not([hidden]) .sites:not([hidden])')]
          const branches = () => rows().map(row => row.querySelector('.branch')?.textContent).filter(Boolean).join()
          check(document.querySelectorAll('.chip').length === 4, '分类数量异常')
          find('.chip[data-group="0"]').click()
          check(rows().length === 7 && rows().filter(row => row.closest('.desktop')).length === 3, 'Apple 工程不完整')
          for (const row of rows().filter(row => row.closest('.desktop'))) {
            const name = row.closest('.item').querySelector('p').textContent
            const base = new URL('../JobsBaseConfig@' + name + '/', location.href)
            check(row.querySelector('a.site')?.href === new URL('.官网/index.html', base).href, name + ' 官网路径')
            const folder = name === 'JobsMacOSOCBaseConfigDemo' ? 'JobsOCModules' : 'JobsSwiftModules'
            check(row.querySelector('a.catalog')?.href === new URL(folder + '/.官网/index.html', base).href, name + ' 组件目录路径')
          }
          for (const [key, count] of [['ipad', 9], ['android', 2], ['harmony', 2]]) {
            const link = find('[data-tablet="' + key + '"]')
            link.click()
            check(Number(link.querySelector('b').textContent) === count && rows().length === count, key + ' 数量异常')
            check(!rows().some(row => row.closest('.desktop')), key + ' 误收录桌面工程')
            check(branches() === (key === 'ipad' ? 'main,byPods' : ''), key + ' 分支筛选异常')
          }
          find('.chip').click()
          check(rows().length === 16, '全部工程未恢复')
        }
        const [theme, language] = ['theme', 'language'].map(key => {
          const node = trigger(key)
          check(node.getAttribute('aria-label'), '缺少读屏名称 ' + key)
          return node.getBoundingClientRect()
        })
        check(theme.width > 0 && language.width > 0 && theme.height > 0 && language.height > 0
          && theme.left >= 0 && theme.right <= language.left + 1 && language.right <= innerWidth + 1
          && Math.abs(theme.top - language.top) <= 2, '切换入口未同排或被遮挡')
        check(root.scrollWidth <= innerWidth + 1, '页面横向溢出 ' + (root.scrollWidth - innerWidth))
        navigation.add([...document.querySelectorAll('header nav a,main h2,#lead')].map(n => n.textContent.trim()).join('|'))
      }
      check(navigation.size >= 9, '切换后导航和标题未跟随，只有 ' + navigation.size + ' 组文案')
      select('language', 'en')
      select('theme', modes.find(v => normalize(v) === 'dark'))
      // 等待本轮真实绘制，避免把同一帧内几十次写入和刷新合并在一起。
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      check(root.lang === 'en', '切换后状态被重置')
    }, path === '.官网/index.html')
  }
  // 通过浏览器选择最后一组值，并等到存储偏好已能读回再刷新。
  const menu = page.locator('header select#language-choice,header select#language')
  if (await menu.count()) {
    await menu.selectOption('fr')
    await menu.selectOption('en')
  }
  await page.waitForFunction(() => document.documentElement.lang === 'en' && Object.values(localStorage).includes('en'))
  assert.equal(await page.evaluate(() => localStorage.getItem('verify-storage')), 'active', '切换时清除了无关存储')
  await page.reload()
  if (await page.evaluate(() => localStorage.length === 0)) {
    throw new EmptyStorage('刷新后诊断键与所有站点偏好同时丢失')
  }
  await page.waitForFunction(() => document.documentElement.lang === 'en' && document.readyState === 'complete')
  const dark = await page.evaluate(() => {
    const choice = document.querySelector('header select#theme,header .site-theme select,header [data-choice=theme][aria-pressed=true]')
    return choice?.value
  })
  assert(['night','dark'].includes(dark), '刷新后主题丢失 ' + dark)
}

const queue = [...new Set(sites)]
if (macOnly) assert(queue.length >= 7, '需要父站与三个 MacOS 项目的工程站和组件站')
const total = queue.length
let failed = 0
const recovered = new Set()
console.log('离线验收 ' + total + ' 个页面')

async function worker() {
  // 每个任务使用自己的临时用户目录，完整经过 Chrome 的本地文件存储与刷新流程。
  const context = await chromium.launchPersistentContext('', {
    channel: 'chrome', headless: true, locale: 'zh-CN', colorScheme: 'light', offline: true, reducedMotion: 'reduce',
  })
  try {
    while (queue.length) {
      const path = queue.shift()
      const page = await context.newPage()
      page.setDefaultTimeout(12000)
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      try {
        await verify(page, path)
        assert.deepEqual(errors, [])
      } catch (error) {
        if (error instanceof EmptyStorage && !errors.length && !recovered.has(path)) {
          recovered.add(path)
          console.warn(path, error.message, '换新页完整复测一次')
          queue.push(path)
          continue
        }
        failed++
        const state = await page.evaluate(() => [
          document.documentElement.lang,
          document.querySelector('header #language-choice, header select#language')?.value,
          Object.keys(localStorage),
        ]).catch(() => [])
        console.error(path, error.message.split('\n')[0], ...state, ...errors)
      } finally {
        await page.evaluate(() => localStorage.clear()).catch(() => {})
        await page.close()
      }
    }
  } finally {
    await context.close()
  }
}

await Promise.all([worker(), worker()])
console.log('通过 ' + (total - failed) + '，失败 ' + failed + '，因浏览器存储清空而复测 ' + recovered.size)
if (failed) process.exitCode = 1

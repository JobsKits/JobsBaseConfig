// 从工程主站验证手机与原生桌面示例。只使用离线临时浏览器上下文。
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {createRequire} from 'node:module'
import {resolve, join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {checkPhoneSearch} from './VerifyPhoneSearch.mjs'

const root = resolve(import.meta.dirname, '..')
const swift = join(root,'JobsBaseConfig@JobsSwiftBaseConfigDemo/.官网')
const {chromium} = createRequire(join(swift,'package.json'))('playwright-core')
const gitExe = process.platform === 'win32'
  ? (await import('./GitHealth.mjs')).ensureWindowsGit({ localOnly: true })
  : 'git'
const entries = execFileSync(gitExe,['config','--file','.gitmodules','--get-regexp','^submodule\\..*\\.path$'],{cwd:root,encoding:'utf8'})
  .trim().split('\n').map(line=>join(root,line.slice(line.indexOf(' ')+1),'.官网/index.html'))
const byPods = resolve(root,'../JobsOCBaseConfigDemo@ByPods/.官网/index.html')
if (existsSync(byPods)) entries.push(byPods)
else console.warn('未找到独立的 OC byPods 工作树，本轮只检查父仓目录下的工程。')

async function checkMacLab(page, click) {
  const project = decodeURIComponent(new URL(page.url()).pathname).split('/').at(-3).split('@').at(-1)
  const folder = project === 'JobsMacOSOCBaseConfigDemo' ? 'JobsOCModules' : 'JobsSwiftModules'
  const app = project.replace(/BaseConfigDemo$/, '')
  const commands = await page.locator('#start .commands code').allTextContents()
  assert.deepEqual(commands, [
    'pod install --no-repo-update\nopen ' + project + '.xcworkspace',
    './build-macos.command --xcode --yes\nopen ' + app + 'Bazel.xcodeproj',
    'pod install --no-repo-update\ncd Scripts/fastlane\nfastlane mac build'
  ])
  const action = name => click('#lab button[data-action="' + name + '"]')
  const select = id => click('.pick[href="#' + id + '"]')
  await select('window')
  await action('left')
  assert.equal(await page.locator('#lab button[data-action="left"]').getAttribute('aria-pressed'), 'true')
  await action('restore')
  await select('files')
  assert(await page.locator('#lab #text').isVisible())
  await select('board')
  await page.locator('#text').fill('Jobs 桌面测试')
  for (const name of ['write', 'clear', 'read']) await action(name)
  assert.equal(await page.locator('#text').inputValue(), 'Jobs 桌面测试')
  await select('bridge')
  const bridge = page.frameLocator('#lab .stage iframe')
  for (const [index, name] of ['web','unity','flutter'].entries()) {
    await click('[data-tab="' + name + '"]', bridge)
    await click('#send', bridge)
    await bridge.locator('#count').filter({hasText:'· ' + (index + 1)}).waitFor()
    assert.match(await bridge.locator('ol li').first().innerText(), /← host/)
  }
  await select('menu')
  assert.equal(await page.locator('#lab .stage iframe').count(),0)
  for (const name of ['add', 'minimize', 'show', 'remove']) await action(name)
  await click('.instructions .detail')
  await page.waitForSelector('#sample')
  assert.equal(await page.locator('#title').innerText(), 'JobsMacStatusItem')
  for (const module of ['JobsMacWindow','JobsMacFiles','JobsMacPasteboard','JobsMacStatusItem','JobsMacPreferences']) {
    await select(module)
    assert.equal(await page.locator('#title').innerText(), module)
    assert((await page.locator('#sample').innerText()).trim())
    assert.equal(await page.locator('#spm').innerText(), folder + '/' + module)
    assert.equal(await page.locator('#bazel').innerText(), './bazelw build //' + folder + ':' + module)
    assert((await page.locator('#pod').innerText()).includes("pod '" + module + "'"))
  }
  await click('header nav a[href*="index.html"]')
  await page.waitForSelector('#lab')
}

async function checkPanels(page) {
  // 临时加长说明，验证两侧各自滚动且不影响设备高度和页面位置。
  const state = await page.evaluate(() => {
    const device = document.querySelector('#device')
    const menu = document.querySelector('#lab .route-menu, #lab .route-picker')
    const list = document.querySelector('#route-results')
    const detail = document.querySelector('#lab .demo-detail, #experience')
    const initial = device.getBoundingClientRect()
    const start = scrollY
    const extra = document.createElement('div')
    extra.style.minHeight = initial.height * 2 + 'px'
    detail.append(extra)
    try {
      const aligned = [menu,device,detail].every(panel => {
        const box = panel.getBoundingClientRect()
        return Math.abs(box.top-initial.top) < 1 && Math.abs(box.bottom-initial.bottom) < 1
      })
      list.scrollTop = 100
      detail.scrollTop = 80
      return {aligned, list:list.scrollTop, detail:detail.scrollTop, moved:scrollY-start}
    } finally {
      extra.remove()
      list.scrollTop = detail.scrollTop = 0
    }
  })
  assert.deepEqual(state,{aligned:true,list:100,detail:80,moved:0})
}

async function checkOCCorners(page, selector, click) {
  const phone = page.locator(selector)
  const edge = phone.locator('.jp-edge')
  const timer = phone.locator('.jp-spin')
  assert.equal(await edge.textContent(),'按')
  assert.match(await timer.textContent(),/^\d+$/)
  for (const [button,side,color] of [[edge,'left','--jp-purple'],[timer,'right','--jp-orange']]) {
    const style = await button.evaluate((el,{side,color})=>{
      const css = getComputedStyle(el)
      const probe = document.createElement('span')
      probe.style.color = 'var('+color+')'
      el.append(probe)
      const matched = getComputedStyle(probe).color === css.backgroundColor
      probe.remove()
      return [el.offsetWidth,el.offsetHeight,css[side],css.bottom,matched]
    },{side,color})
    assert.deepEqual(style,[50,50,'15px','20px',true])
  }
  await click(selector+' .jp-edge')
  const body = phone.locator('.jp-body')
  assert(await body.evaluate(el=>el.scrollTop>0 && el.scrollTop+el.clientHeight>=el.scrollHeight-1))
  await click(selector+' .jp-edge')
  assert.equal(await body.evaluate(el=>el.scrollTop),0)
  await click(selector+' .jp-spin')
  assert(await timer.evaluate(el=>el.classList.contains('jp-paused')))
  await click(selector+' .jp-spin')
  assert(!await timer.evaluate(el=>el.classList.contains('jp-paused')))
}

async function check(browser, path, width) {
  const desktop = width > 760
  const page = await browser.newPage({
    offline:true, locale:'zh-CN', reducedMotion:'reduce', hasTouch:!desktop,
    viewport:{width,height:900}
  })
  const errors = []
  page.on('popup', () => errors.push('出现新标签页'))
  page.on('pageerror', err=>errors.push(err.message))
  page.on('requestfailed', req=>{
    if (!req.url().endsWith('/Dependencies/offline.js') && req.failure()?.errorText !== 'net::ERR_ABORTED') {
      errors.push(req.failure()?.errorText+' '+req.url().slice(-96))
    }
  })
  page.setDefaultTimeout(6500)
  const swiftSite = path.startsWith(swift)
  const ocSite = path.includes('JobsOCBaseConfigDemo')
  const url = pathToFileURL(path).href
  const click = (selector,scope=page)=>desktop ? scope.locator(selector).first().click() : scope.locator(selector).first().tap()
  const waitForRoute = (selector,id) => page.waitForFunction(({selector,id})=>{
    return (document.querySelector(selector)?.dataset.demo || '')===id
  },{selector,id})
  const home = swiftSite ? 'RootListVC' : ''
  try {
    await page.goto(url)
    if (path.includes('JobsBaseConfig@JobsMacOS')) {
      await checkMacLab(page, click)
      assert.deepEqual(errors, [])
      return
    }
    await page.waitForSelector('#device .phone-app, #device .screen')
    await checkPhoneSearch(page, path, desktop)
    // 部分内嵌应用从示例返回搜索页，重新进入官网后再测原有的独立导航。
    await page.reload()
    await page.waitForSelector('#device .phone-app, #device .screen')
    const brand = page.locator('header .brand').first()
    const title = (await page.locator('h1').first().textContent()).trim()
    assert.match(title,/^Jobs.+BaseConfigDemo$/)
    assert.equal((await brand.textContent()).trim(),title)
    assert.equal(await brand.locator('svg, img').count(),0)
    assert.equal(await page.locator('.reel, .reel-bar, .reel-track, .phone-tools, [data-tool], #rotate, .lab-bar button').count(),0)
    if (ocSite) await checkOCCorners(page,'#stage',click)
    const examples = swiftSite ? ['LunarDemoVC','ClockDemoVC'] :
      await page.locator('#demo-nearby button').evaluateAll(items=>items.map(item=>item.dataset.route))
    assert.equal(new Set(examples).size,swiftSite ? 2 : 5)
    const stage = page.locator('#stage .projection, #stage[tabindex]').first()
    const pose = () => page.locator('#stage .handset,#stage .iphone').first().evaluate(el=>el.style.transform)
    const start = await pose()
    assert.match(start,/matrix3d/)
    await stage.press('ArrowRight')
    assert.notEqual(await pose(), start)
    await stage.press('Home')
    // 直接从各工程的机内首页进入，覆盖折叠目录和内嵌 Web 应用。
    const embedded = await page.locator('#stage iframe.demo-host').count()
    const scope = embedded ? page.frameLocator('#stage iframe.demo-host') : page.locator('#stage')
    const entry = embedded ? '.route-link, .demo-link, .demo-row, [data-testid^="demo-"]' :
      swiftSite ? '[href="#lab/JobsCoreDataDemoVC"]' : ocSite ? '[data-id="CoreDataVC"]' : '.jp-link, button.jp-entry'
    if (swiftSite) await click('[data-group="1"]',scope)
    if (ocSite) await click('.jp-group[data-act="fold:数据库"]',scope)
    await click(entry,scope)
    await page.waitForFunction(home=>{
      const id = document.getElementById('stage').dataset.demo
      return id && id!==home
    },home)
    await waitForRoute('#lab',home)
    assert.equal(page.url(),url)
    const first = await page.locator('#stage').getAttribute('data-demo')
    const [second,deepLink] = examples.filter(id=>id!==first)
    await click('.actions [href="#lab"]')
    const search = page.locator('#route-search')
    await search.waitFor()
    if (ocSite) await checkOCCorners(page,'#device',click)
    if (desktop) await checkPanels(page)
    const padding = await page.locator('#route-group').evaluate(el=>parseFloat(getComputedStyle(el).paddingInlineEnd))
    assert(padding >= 28, '下拉箭头需要独立留白')
    await search.fill('jobs-missing-000000')
    assert.equal(await page.locator('#route-results :is(a,button)').count(),0)
    await search.fill(second)
    await click(swiftSite?'#route-results a':'#route-results button')
    await waitForRoute('#lab', second)
    await waitForRoute('#stage', first)
    if (!swiftSite) {
      const group = await page.evaluate(id => window.JobsPhone.routes.find(item=>item.id===id).group, second)
      await page.selectOption('#route-group',group)
      await page.selectOption('#theme','night')
      for (const lang of ['en','de','bo','ja','zh-TW','es','ru','ko','fr','zh-CN']) {
        await page.selectOption('#language',lang)
        const result = await page.evaluate(() => ({
          overflow:document.documentElement.scrollWidth-innerWidth,
          title:document.querySelector('h1').scrollWidth-document.querySelector('h1').clientWidth,
          info:document.querySelector('#lab-title').innerText,
          theme:document.documentElement.dataset.theme
        }))
        assert(result.overflow<=1 && result.title<=1 && result.info && result.theme==='night',lang+' '+JSON.stringify(result))
      }
      assert.equal(await page.locator('#route-group').inputValue(),group)
      await waitForRoute('#lab',second)
      await waitForRoute('#stage',first)
    }
    if (embedded) {
      await click('.back-link, .chrome-back, [data-testid=jobs-rn-demo-back]',scope)
    } else {
      await click('#stage :is(.ios-back, .jp-bar-btn[data-act=back], .jp-bar .jp-back)')
    }
    await waitForRoute('#stage',home)
    await waitForRoute('#lab',second)
    if (!swiftSite) {
      await click('#device .phone-handle')
      await waitForRoute('#lab','')
      assert.equal(await search.inputValue(),second)
      await page.goto(url+'#lab/'+encodeURIComponent(deepLink))
      await waitForRoute('#lab',deepLink)
      await page.reload()
      await waitForRoute('#lab',deepLink)
      assert.equal(await page.locator('#theme').inputValue(),'night')
      assert.equal(await page.locator('#route-results button').count(),await page.evaluate(()=>window.JobsPhone.routes.length))
      if (await page.locator('#results button').count()) {
        await click('header nav a[href="#graph"]')
        await click('#results button')
        assert((await page.locator('#name').textContent()).trim())
      }
    }
    assert.deepEqual(errors,[])
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch({channel:'chrome',headless:true,args:['--disable-webgl']})
try {
  const failures = []
  const targets = process.argv.includes('--macos') ? entries.filter(path => path.includes('JobsBaseConfig@JobsMacOS')) : entries
  assert(targets.length, '没有匹配的工程')
  for (const path of targets) {
    const name = path.split('/').at(-3)
    for(const width of [1360,320]) {
      try {
        await check(browser,path,width)
        console.log(name,width,'通过')
      } catch (err) {
        failures.push(name+' '+width)
        console.error(name,width,err)
      }
    }
  }
  assert.deepEqual(failures,[])
} finally {
  await browser.close()
}

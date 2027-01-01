import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {serve} from './serve.mjs'
import {readFile} from 'node:fs/promises'

const dir = import.meta.dirname
const {chromium} = createRequire(resolve(dir,'../../JobsBaseConfig@JobsSwiftBaseConfigDemo/.官网/package.json'))('playwright-core')
const browser = await chromium.launch({channel:'chrome',headless:true})
let flutter
try {
  flutter = await serve(resolve(dir,'FlutterWeb/build/web'), 0)
  const page = await browser.newPage({locale:'zh-CN',viewport:{width:350,height:660}})
  const errors = []
  page.on('pageerror', error => errors.push(String(error)))
  page.on('console', msg => { if (msg.type() === 'error') console.error(msg.text()) })
  await page.addInitScript(() => {
    if (parent !== window) return
    window.JobsBridge = {postMessage(message) {
      const match = /^jobs:([1-9]\d{0,8}):(web|unity|flutter):(click|reply)$/.exec(message)
      if (!match) throw Error(message)
      const id = Number(match[1])
      setTimeout(() => {
        window.jobsHostAck(id, id)
        window.jobsHostAck(id, 999)
      }, 5)
    }}
  })
  await page.goto(pathToFileURL(resolve(dir,'Bridge.html')).href)
  const send = page.locator('#send')
  const status = page.locator('#state')
  await send.click()
  await page.waitForFunction(() => document.querySelector('#count').innerText.endsWith('· 1'))
  for (const lang of ['zh-Hans','zh-Hant','bo','en','ja','de','ru','es','ko','fr','tl']) {
    await page.evaluate(lang => window.jobsAppearance(lang,'dark'), lang)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),lang)
  }
  await page.evaluate(() => window.jobsAppearance('zh-Hans','light'))
  await page.click('[data-tab=flutter]')
  await page.fill('input','http://example.com/')
  await page.click('#toggle')
  assert.match(await status.innerText(), /HTTPS/)
  await page.fill('input','http://127.0.0.1:' + flutter.address().port + '/')
  await page.click('#toggle')
  await page.waitForFunction(() => document.querySelector('#state').textContent === '已连接')
  // 在 Flutter 内先点一次，随后通过宿主再加一，确认回执来自同一个 Dart 状态。
  const engine = page.frames().find(frame => frame.parentFrame())
  await engine.locator('flutter-view').waitFor()
  await engine.waitForFunction(() => !!document.querySelector('flt-glass-pane') || !!document.querySelector('flt-scene-host'))
  await engine.locator('flutter-view').click({position:{x:160,y:145}})
  await send.click()
  await page.waitForFunction(() => document.querySelector('#count').innerText.endsWith('· 2'))
  assert.match(await page.locator('ol').innerText(), /flutter · #2 · 2/)
  if (process.argv[2]) await page.screenshot({path:process.argv[2]})
  await page.click('#toggle')
  await page.locator('iframe').waitFor({state:'detached'})
  console.log('PASS Web / Flutter Web · Dart +1 → JS +1 → host ACK, 11 locales')
  // 仅对 Unity 网页模板做契约测试。用替身捕获 SendMessage，不代表已启动 Unity。
  const template = await readFile(resolve(dir,'Unity/Assets/WebGLTemplates/Jobs/index.html'),'utf8')
  const plugin = await readFile(resolve(dir,'Unity/Assets/Plugins/WebGL/JobsCounter.jslib'),'utf8')
  await page.route('https://unity.invalid/**', route => route.fulfill({
    contentType:'text/html',
    body: template.replace(/<script src=[^>]+><\/script>/,`<script>
      const LibraryManager = {library:{}}
      const mergeInto = Object.assign
      ${plugin}
      async function createUnityInstance() {
        LibraryManager.library.JobsCounterReady()
        return {
          SendMessage(object, action, id) {
            if (object !== 'JobsCounter' || action !== 'Increment' || id !== '3') throw Error(action)
            LibraryManager.library.JobsCounterResult(Number(id), 7)
          },
          Quit() {}
        }
      }
    </script>`)
  }))
  await page.click('[data-tab=unity]')
  await page.fill('input','https://unity.invalid/')
  await page.click('#toggle')
  await page.waitForFunction(() => document.querySelector('#state').textContent === '已连接')
  await send.click()
  await page.waitForFunction(() => document.querySelector('#count').innerText.endsWith('· 3'))
  assert.match(await page.locator('ol').innerText(), /unity · #3 · 7/)
  await page.click('[data-tab=web]')
  await page.locator('iframe').waitFor({state:'detached'})
  // 模拟迟到和缺失的宿主回执，重试时只认当前请求号。
  await page.evaluate(() => { window.JobsBridge.postMessage = () => {} })
  await send.click()
  await page.evaluate(() => window.jobsHostAck(3, 500))
  assert(await send.isDisabled())
  await page.waitForFunction(() => document.querySelector('#state').textContent.includes('未收到回执'))
  await send.click()
  await page.evaluate(() => {
    window.jobsHostAck(4, 500)
    window.jobsHostAck(5, 4)
  })
  assert.match(await page.locator('#count').innerText(), /· 4$/)
  assert.deepEqual(errors,[])
  console.log('PASS Unity template / jslib · test double only')
} finally {
  await browser.close()
  flutter?.close()
}

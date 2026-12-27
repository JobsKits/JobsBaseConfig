// 从工程主站的正常入口验证两台手机。使用临时浏览器数据、禁用外网，不读写个人 Chrome 偏好。
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {createRequire} from 'node:module'
import {resolve, join} from 'node:path'
import {pathToFileURL} from 'node:url'

const root = resolve(import.meta.dirname, '..')
const swift = join(root,'JobsBaseConfig@JobsSwiftBaseConfigDemo/官网')
const {chromium} = createRequire(join(swift,'package.json'))('playwright-core')
const entries = execFileSync('git',['config','--file','.gitmodules','--get-regexp','^submodule\\..*\\.path$'],{cwd:root,encoding:'utf8'})
  .trim().split('\n').map(line=>join(root,line.slice(line.indexOf(' ')+1),'官网/index.html'))
const byPods = resolve(root,'../JobsOCBaseConfigDemo@ByPods/官网/index.html')
if (existsSync(byPods)) entries.push(byPods)
else console.warn('未找到独立的 OC byPods 工作树，本轮只检查父仓目录下的工程。')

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
  const url = pathToFileURL(path).href
  const click = selector=>desktop ? page.locator(selector).first().click() : page.locator(selector).first().tap()
  const waitForRoute = (selector,id) => page.waitForFunction(({selector,id})=>{
    return (document.querySelector(selector)?.dataset.demo || '')===id
  },{selector,id})
  const home = swiftSite ? 'RootListVC' : ''
  try {
    await page.goto(url)
    await page.waitForSelector('#device .phone-app, #device .screen')
    const ready = await page.evaluate(async () => {
      const images = [...document.querySelectorAll('.reel-track img')]
      await Promise.all(images.map(image=>image.decode()))
      return images.length
    })
    assert.equal(ready,6)
    const ids = await page.evaluate(()=>Array.from(document.querySelectorAll('.reel-track button'),button=>button.dataset.demo))
    assert.equal(new Set(ids).size,6)
    const stage = page.locator('#stage .projection, #stage[tabindex]').first()
    const pose = () => page.locator('#stage .handset,#stage .iphone').first().evaluate(el=>el.style.transform)
    const start = await pose()
    assert.match(start,/matrix3d/)
    await stage.press('ArrowRight')
    assert.notEqual(await pose(), start)
    await stage.press('Home')
    const before = await page.evaluate(()=>[location.href,scrollY])
    await click('.reel-track button')
    await waitForRoute('#stage',ids[0])
    await waitForRoute('#lab', home)
    assert.deepEqual(await page.evaluate(()=>[location.href,scrollY]),before)
    await click(swiftSite?'#stage .ios-back':'#stage [data-tool=back]')
    await waitForRoute('#stage',home)
    await click('.reel-track button')
    await waitForRoute('#stage',ids[0])
    await click('.actions [href="#lab"]')
    const search = page.locator('#route-search')
    await search.fill('jobs-missing-000000')
    assert.equal(await page.locator('#route-results :is(a,button)').count(),0)
    await search.fill(ids[1])
    await click(swiftSite?'#route-results a':'#route-results button')
    await waitForRoute('#lab', ids[1])
    await waitForRoute('#stage', ids[0])
    if (!swiftSite) {
      const group = await page.evaluate(id => window.JobsPhone.routes.find(item=>item.id===id).group, ids[1])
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
      await waitForRoute('#lab',ids[1])
      await waitForRoute('#stage',ids[0])
      await click('#device [data-tool=home]')
      await waitForRoute('#lab','')
      assert.equal(await search.inputValue(),ids[1])
      await page.goto(url+'#lab/'+encodeURIComponent(ids[2]))
      await waitForRoute('#lab',ids[2])
      await page.reload()
      await waitForRoute('#lab',ids[2])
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
  for (const path of entries) {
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

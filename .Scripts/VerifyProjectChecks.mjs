// 同时核对本机工作树和离线目录，发布页不依赖浏览器访问本机目录。
import {strict as assert} from 'node:assert'
import {existsSync, readFileSync, statSync} from 'node:fs'
import {createRequire} from 'node:module'
import {resolve, join} from 'node:path'
import {pathToFileURL} from 'node:url'

const root = resolve(import.meta.dirname,'..')
const {chromium} = createRequire(join(root,'JobsBaseConfig@JobsSwiftBaseConfigDemo/.官网/package.json'))('playwright-core')
const site = process.argv[2] || pathToFileURL(join(root,'.官网/index.html')).href
// 已执行的范围见资产盘点。这里检查对应的测试入口是否仍在工作树。
const unitExamples = {
  OC:'JobsOCBaseConfigDemoTests/JobsOCBaseConfigDemoTests.m',
  Swift:'JobsSwiftBaseConfigDemoTests/WorldClockCatalogTests.swift',
  SwiftUI:'JobsSwiftModules/JobsSwiftUIAvatarHistory@Pods/Tests/JobsSwiftUIAvatarHistoryStabilityTests.swift',
  MacOSOC:'JobsOCModules/JobsMacWindow/Tests/JobsMacWindowTests/JobsMacWindowTests.swift',
  MacOS:'JobsSwiftModules/JobsMacWindow/Tests/JobsMacWindowTests/JobsMacWindowTests.swift',
  Flutter:'test/storage_service_test.dart',
  AndroidJava:'JobsByGradle/JobsJavaTimer/src/test/java/com/jobs/timer/JobsTimerTest.java',
  AndroidKotlin:'JobsByGradle/JobsKotlinTimer/src/test/java/com/jobs/timer/JobsTimerTest.kt',
  HarmonyOSArkTS:'Scripts/components.test.mjs',
  HarmonyOSCangjie:'JobsByHarmonyPackages/jobstimers/src/countdown_test.cj',
  JavaScript:'Tests/lab.test.mjs',
  Vue3:'Tests/components.test.js',
  UniApp:'Tests/core.test.mjs',
  RN:'Tests/runtime-core.test.mjs'
}
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({locale:'zh-CN'})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:)/, route => route.abort())
  await page.goto(site)
  assert.equal(await page.locator('#guide, [href="#guide"]').count(),0)
  assert.equal(await page.locator('.intro .actions a').count(),1)
  assert.equal(await page.locator('.intro .actions a').getAttribute('href'),'#tools')
  const scene = await page.locator('.viewer').getAttribute('aria-label')
  assert.match(scene,/WindowsOS.*MacOS.*iOS.*Android.*鸿蒙.*iPad.*Android.*鸿蒙/)
  const cards = await page.locator('.item').evaluateAll(items => items.map(item => ({
    name:item.querySelector('p').textContent,
    declared:item.querySelector('.checks').dataset.checks.split(' '),
    rows:[...item.querySelectorAll('.checks > ul')].map(row => [
      row.dataset.category, [...row.children].map(li => li.dataset.feature)
    ]),
    keys:[...item.querySelectorAll('.checks li')].map(li => li.dataset.feature)
  })))
  assert.equal(cards.length,15)
  for (const {name,declared,rows,keys} of cards) {
    const expected = [
      ['build',['bazel','ocr','fastlane']],
      ['quality',['tests','agents','graph']],
      ['external',['flutter','flutterWeb','unity','unityWeb']],
      ['ios',['pods','iosPods','spm','iosSpm']]
    ].map(([category,ids]) => [category,ids.filter(id => declared.includes(id))])
      .filter(([,ids]) => ids.length)
    assert.deepEqual(rows,expected,name)
    assert.deepEqual([...keys].sort(),declared.sort(),name)
    const folders = ['JobsBaseConfig@' + name]
    if (name === 'JobsOCBaseConfigDemo') folders.push('../JobsOCBaseConfigDemo@ByPods')
    for (const folder of folders) {
      const dir = resolve(root,folder)
      const has = file => existsSync(join(dir,file)) && statSync(join(dir,file)).size > 0
      const check = (key, expected) => assert.equal(keys.includes(key),expected,folder + ' · ' + key)
      const ios = /^Jobs(OC|Swift|SwiftUI)Base/.test(name)
      const flutter = name === 'JobsFlutterBaseConfigDemo'
      const native = ios && name.startsWith('JobsSwift')
      check('agents',has('AGENTS.md'))
      check('fastlane',has('Scripts/fastlane/Fastfile'))
      check('graph',has('.codegraph/codegraph.db'))
      check(flutter ? 'ocr' : 'bazel',has('MODULE.bazel') && has('BUILD.bazel') && has('bazelw'))
      check('pods',ios && has('Podfile'))
      check('iosPods',has('ios/Podfile'))
      const pbx = ios ? name + '.xcodeproj/project.pbxproj' : flutter ? 'ios/Runner.xcodeproj/project.pbxproj' : ''
      const packageLink = !!pbx && /isa = XCSwiftPackageProductDependency;/.test(readFileSync(join(dir,pbx),'utf8'))
      check('spm',ios && (has('Package.swift') || packageLink))
      check('iosSpm',flutter && packageLink)
      const key = name.startsWith('JobsMacOSSwift') ? 'MacOS' : name.slice(4,-'BaseConfigDemo'.length)
      check('tests',has(unitExamples[key]))
      check('flutter',native)
      check('unity',native || flutter)
      check('flutterWeb',!native && !flutter)
      check('unityWeb',!native && !flutter)
      assert.equal(keys.length,new Set(keys).size)
    }
  }
  for (const width of [320,834,1360]) {
    await page.setViewportSize({width,height:960})
    for (const lang of ['zh','tw','bo','en','ja','fr','es','de','ru','ko']) {
      await page.selectOption('#language',lang)
      assert.equal(await page.locator('nav a[href^="#"]').count(),1)
      assert.equal(await page.locator('nav a[href^="#"]').getAttribute('href'),'#tools')
      const badges = await page.locator('[data-feature="agents"]').allTextContents()
      assert.deepEqual(badges,Array(15).fill('AI/AGENTS.md'))
      assert.doesNotMatch(await page.locator('#tools').innerText(),/·/)
      const tablets = await page.locator('.device[data-word="21"]').allTextContents()
      assert.equal(tablets.length,2)
      for (const label of tablets) {
        if (lang === 'zh') assert.equal(label,'鸿蒙平板（待实测）')
        else assert.match(label,/[（(].+[）)]$/)
      }
      assert.doesNotMatch(await page.locator('[data-tablet="harmony"]').getAttribute('data-query'),/[（(]/)
      for (const mode of ['light','dark']) {
        await page.selectOption('#theme',mode)
        const result = await page.evaluate(() => {
          const github = [...document.querySelectorAll('nav .github-mark, .item .source, footer .github-mark')]
          if (github.length !== 17 || !github.every(el => {
            const mark = getComputedStyle(el,'::before')
            return mark.maskImage.includes('data:image/svg+xml') && parseFloat(mark.width) > 0 &&
              el.closest('a').href.startsWith('https://github.com/JobsKits/')
          })) return false
          const columns = new Map()
          for (const row of document.querySelectorAll('.checks > ul')) {
            if (!row.ariaLabel || row.ariaLabel === 'undefined') return false
            if (row.previousElementSibling?.getBoundingClientRect().bottom > row.getBoundingClientRect().top) return false
            const grid = getComputedStyle(row).gridTemplateColumns.split(' ')
            if (grid.length !== 2 && grid.length !== 3) return false
            for (const cell of row.children) {
              const id = cell.dataset.feature
              const column = id === 'graph' ? 2 % grid.length :
                ['agents','fastlane','unity','unityWeb','spm','iosSpm'].includes(id) ? 1 : 0
              const left = cell.getBoundingClientRect().left - row.getBoundingClientRect().left
              if (columns.has(column) && Math.abs(columns.get(column) - left) > 1) return false
              columns.set(column,left)
            }
            if (document.documentElement.lang === 'zh-Hans' && innerWidth >= 834 &&
                new Set([...row.children].map(el => el.offsetTop)).size > 1) return false
          }
          const checks = [...document.querySelectorAll('.checks li')]
          return checks.every(el=>{
            const box = el.closest('.item').getBoundingClientRect()
            const rect = el.getBoundingClientRect()
            const style = getComputedStyle(el,'::before')
            const rgb = style.backgroundColor.match(/\d+/g)?.map(Number)
            return el.textContent && style.width === '15px' && rgb[1] > rgb[0] && rgb[1] > rgb[2] &&
              rect.left >= box.left && rect.right <= box.right && el.scrollWidth <= el.clientWidth + 1
          }) && document.documentElement.scrollWidth <= innerWidth
        })
        assert(result,[width,lang,mode].join(' '))
        if (process.argv[3] && lang === 'zh' && mode === (width === 320 ? 'dark' : 'light')) {
          await page.locator('#tools').evaluate(el => el.scrollIntoView())
          await page.screenshot({path:join(process.argv[3],'checks-' + width + '.png')})
        }
      }
    }
  }
  await page.selectOption('#language','zh')
  await page.selectOption('#theme','light')
  for (const [tab,pc,mobile] of [[1,3,4],[2,0,4],[3,0,5],[0,3,13]]) {
    await page.locator('.chip').nth(tab).click()
    for (const [id,label,count] of [['pc','PC 端',pc],['mobile','手机端',mobile]]) {
      const panel = page.locator('[data-platform="' + id + '"]')
      assert.equal(await panel.locator('h3 span').first().innerText(),label)
      assert.equal(await panel.locator('small').innerText(),count+' 个工程')
      assert.equal(await panel.locator('.sites:visible').count(),count)
      assert.equal(await panel.locator(id === 'pc' ? '.item:not(.desktop)' : '.item.desktop').count(),0)
    }
    if (process.argv[3] && tab) {
      await page.setViewportSize({width:1512,height:1120})
      await page.locator('#tools').evaluate(el => el.scrollIntoView())
      await page.screenshot({path:join(process.argv[3],['','apple.png','android-harmony.png','cross-web.png'][tab])})
    }
  }
  for (const [term, count] of Object.entries({
    'Bazel':13, 'Bazel OCR':1,'Flutter互动':15,'Unity':16,'WebGL':13,'fastlane':16,
    'AI/AGENTS.md':16,'AGENTS.md':16,'待实测':2,'单元测试':16,'Podfile':6,'CocoaPods':6,'SPM':4,'SwiftPM':4,
    '.codegraph':13,'代码地图':13,'byPods SPM':1,'iPad':9,'Safari':3,'MacOS':3,
    'PC端':3,'手机端':13,'PC 端':3,'手机端 byPods':1
  })) {
    await page.fill('input',term)
    assert.equal(await page.locator('.item:visible .sites:visible').count(),count,term)
    assert.equal(await page.locator('.platform:visible:has(.sites:visible)').count(),await page.locator('.platform:visible').count())
  }
  assert.deepEqual(errors,[])
  console.log('PASS navigation, 15 cards / 16 projects, 4 feature categories, 4 platform groups, 60 layouts, 24 queries')
} finally {
  await browser.close()
}

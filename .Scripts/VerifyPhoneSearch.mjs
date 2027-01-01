import assert from 'node:assert/strict'
import {checkEmbeddedSearch} from './VerifyEmbeddedSearch.mjs'

// 预期取自各宿主的首页搜索及注册表。官网体验区外侧的源码筛选器另行验证。
export async function checkPhoneSearch(page, path, desktop) {
  const stage = page.locator('#stage')
  if (await stage.locator('iframe.demo-host').count()) return checkEmbeddedSearch(page, path, desktop)
  const swift = path.includes('JobsSwiftBaseConfigDemo')
  const flutter = path.includes('JobsFlutterBaseConfigDemo')
  const swiftUI = path.includes('JobsSwiftUIBaseConfigDemo')
  const oc = path.includes('JobsOCBaseConfigDemo')
  const android = path.includes('JobsAndroid')
  const mobile = android || path.includes('JobsHarmonyOS')
  assert(swift || swiftUI || flutter || oc || mobile, '未登记的工程 ' + path)
  const url = page.url()
  const click = selector => desktop ? stage.locator(selector).click() : stage.locator(selector).tap()
  const input = stage.locator('input[type=search]:visible')
  const rows = stage.locator(swift ? '.ios-list a' : mobile ? '.jp-entry[data-route-id]' : '.jp-results [data-id]')
  const history = stage.locator(swift ? '[data-act=reuse]' : mobile ? '.jp-body .jp-line .jp-choice' : '.jp-results [data-act^="query:"]')
  const empty = stage.locator(swift ? '.ios-empty' : mobile ? '.jp-body .jp-note' : '.jp-results .jp-empty')
  const home = swift ? 'RootListVC' : ''
  const searching = mobile ? '@search' : home
  const confirmRoute = async id => {
    await page.waitForFunction(id => (document.querySelector('#stage').dataset.demo || '') === id, id)
    assert.equal(page.url(), url)
    assert.equal(await page.locator('#lab').getAttribute('data-demo') || '', home)
    assert.equal(await page.locator('#route-search').inputValue(), '')
    assert.equal(await page.locator('#device input[type=search]:visible').count(), 0)
  }
  const check = async (query, expected) => {
    await input.fill(query)
    const result = await rows.evaluateAll(nodes => nodes.map(node =>
      node.dataset.routeId || node.dataset.id || node.hash.slice(5)))
    assert.deepEqual(result, expected, query + ' → ' + JSON.stringify(result))
    if (!expected.length) assert(await empty.isVisible(), query + ' 应有空态')
  }

  await click(swift ? '[data-act=more]' : mobile ? '.jp-bar .jp-nav:last-child' : '.jp-bar [data-act=more]')
  await click(swift ? '[data-act=find]' : mobile ? '.jp-menu .jp-choice:first-child' : '[data-act=search]')
  await input.waitFor()
  assert.equal(await input.inputValue(), '')
  assert.equal(await rows.count(), 0, '空查询只显示历史或提示')
  assert(await empty.isVisible())
  await check('   ', [])
  await check('jobs-missing-000000', [])
  if (!mobile) {
    await click('[data-act=reset-query]')
    assert.equal(await input.inputValue(), '')
  }

  let term, id
  if (swift) {
    await check('微应用与容器技术学习', ['JobsMicroApplicationDemoVC','JobsMultiSessionDemoVC',
      'JobsMPaaSDemoVC','JobsSandboxDemoVC','JobsPWADemoVC'])
    const native = ['JobsCoreDataDemoVC','JobsMobileDBDemoVC']
    const thirdParty = ['FMDBDemoVC','JobsRealmDemoVC','WCDBDemoVC','ObjectBoxDemoVC']
    await check('数据库', [...native, ...thirdParty])
    assert.deepEqual(await stage.locator('.ios-subgroup').allInnerTexts(), ['原生数据库','第三方数据库'])
    await check('第三方数据库', thirdParty)
    await check('原生数据库', native)
    assert.equal(await stage.locator('.ios-subgroup mark').innerText(), '原生数据库')
    assert.equal(await stage.locator('.ios-group b').innerText(), '2')
    term = 'jobsCoReDataDemoVC'
    id = 'JobsCoreDataDemoVC'
  } else if (oc) {
    await check('基础功能与导航容器', [])
    await check('增删查改', ['FMDB_VC','Realm_VC','JobsObjectBoxDemoVC'])
    await check('数据库', ['CoreDataVC'])
    term = 'cOreDaTaVc'
    id = 'CoreDataVC'
  } else if (swiftUI) {
    await check('textImage', [])
    await check('实用UI@Sys', [])
    await check('一般站内信消息', ['messageList'])
    await check('Media grid', ['mediaGrid'])
    await check('离线发送一条', ['jobsMobileDB'])
    await check('文本', ['textImage','inputFields','flutterBridge','webSocket'])
    await check('Flutter 双向通信', ['flutterBridge'])
    await check('Unity as a Library', ['unityBridge'])
    await check('SwiftUI ↔ JavaScript', ['webBridge'])
    await check('新增、查询', ['fmdb','realm','coreData'])
    term = 'LaBeL'
    id = 'textImage'
  } else if (flutter) {
    await check('parity-micro-bridge', [])
    for (const word of ['微应用白名单桥接','capabilities','微应用白名单桥接.dart']) {
      await check(word, ['parity-micro-bridge'])
    }
    await check('GetMaterialAppDemo', ['getx','app-containers'])
    await click('.jp-results [data-id=getx]')
    await confirmRoute('getx')
    assert.equal(await stage.locator('[data-id="legacy-complete-24"]').count(), 1)
    await click('.jp-bar [data-act=back]')
    assert.equal(await input.inputValue(), 'GetMaterialAppDemo')
    term = 'JobsMicroApplicationDemoVC'
    id = 'parity-micro-bridge'
  } else {
    const parent = 'YTKNetworkDemoVC'
    const children = ['GET','POST','PUT','DELETE','PATCH','HEAD','OPTIONS','CONNECT','TRACE']
    await check(parent, android ? [parent] : [parent, ...children.map(name => parent + '.' + name)])
    await check(parent + ' GET', android ? [parent + '.GET'] : [])
    await check('ＹＴＫＮｅｔｗｏｒｋＤｅｍｏＶＣ', android ? [parent] : [])
    term = 'cLoCkDemoVC'
    id = 'ClockDemoVC'
  }
  await check('  ' + term + '  ', [id])
  await input.press('Enter')
  await confirmRoute(searching)
  assert.equal(await rows.count(), 1, '回车提交后仍在结果页')
  await input.fill('')
  assert.equal((await history.first().innerText()).trim(), term)
  await click(swift ? '[data-act=reuse]' :
    mobile ? '.jp-body .jp-line .jp-choice' : '.jp-results [data-act="query:' + term + '"]')
  assert.equal(await input.inputValue(), term)
  if (desktop) await rows.click()
  else await rows.tap()
  await confirmRoute(id)
  await click(swift ? '.ios-back' : mobile ? '.jp-bar .jp-back' : '.jp-bar [data-act=back]')
  await confirmRoute(searching)
  assert.equal(await input.inputValue(), term)
  await input.fill('')
  assert.equal(await rows.count(), 0)
  assert.equal(await history.count(), flutter ? 2 : 1, '重复打开不增加历史')
  if (!mobile) {
    const clear = swift ? '[data-act=clear-history]' : '.jp-history [data-act=clear]'
    await click(clear)
    await click(swift ? '[data-act=keep-history]' : '.jp-dialog [data-act=dismiss]')
    assert.equal(await history.count(), flutter ? 2 : 1)
    await click(clear)
    await click(oc ? '.jp-dialog [data-act=clear-history]' : '[data-act=confirm-clear]')
    assert.equal(await history.count(), 0)
    assert(await empty.isVisible())
  }
  await click(swift ? '[data-act=cancel-search]' : mobile ? '.jp-bar .jp-text:has-text("取消")' : '[data-act=back]')
  assert.equal(await input.count(), 0)
  await confirmRoute(home)
}

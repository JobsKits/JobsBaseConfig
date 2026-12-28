import assert from 'node:assert/strict'

// 以各 App 的首页目录为基准。独立列出预期顺序，避免用官网生成的 routes.js 自证。
const databases = {
  JavaScript: ['IndexedDB', 'localStorage', 'sessionStorage', 'JobsMobileDB'],
  Vue3: ['IndexedDB', 'JobsMobileDB'],
  RN: ['Core Data', 'FMDB', 'Realm', 'WCDB', 'ObjectBox', 'JobsMobileDB'],
  UniApp: ['IndexedDB', 'SQLite', 'uni Storage', 'JobsMobileDB']
}

export async function checkEmbeddedSearch(page, path, desktop) {
  const app = Object.keys(databases).find(name => path.includes('Jobs' + name + 'BaseConfigDemo'))
  assert(app, '缺少嵌入应用的搜索基准 ' + path)
  const url = page.url()
  const phone = page.frameLocator('#stage iframe.demo-host')
  const input = phone.locator('input:visible')
  const rows = phone.locator('.route-link:visible, .demo-link:visible, [data-testid^="result-"]:visible, .search-body .shell-row:has(.shell-disclosure):visible')
  const click = locator => desktop ? locator.click() : locator.tap()
  async function openSearch() {
    await click(phone.locator('[aria-label="功能菜单"]:visible').first())
    await click(app === 'UniApp'
      ? phone.locator('.function-menu .shell-row').filter({hasText:'搜索 Demo'})
      : phone.getByText('搜索 Demo', {exact:true}))
    await input.waitFor()
  }
  async function checkRows(query, titles) {
    await input.fill(query)
    await rows.nth(titles.length - 1).filter({hasText:titles.at(-1)}).waitFor()
    await rows.nth(titles.length).waitFor({state:'hidden'})
    const values = await rows.allInnerTexts()
    assert.equal(values.length, titles.length, query + ' ' + JSON.stringify(values))
    titles.forEach((title,index) => assert(values[index].includes(title), query + ' ' + values[index]))
  }
  async function checkRoute(id) {
    await page.waitForFunction(id => (document.querySelector('#stage').dataset.demo || '') === id, id)
    assert.equal(page.url(), url)
    assert.equal(await page.locator('#lab').getAttribute('data-demo') || '', '')
    assert.equal(await page.locator('#route-search').inputValue(), '')
    assert.equal(await page.frameLocator('#device iframe.demo-host').locator('input:visible').count(), 0)
  }

  await openSearch()
  assert.equal(await input.inputValue(), '')
  assert.equal(await rows.count(), 0)
  await checkRows('数据库', databases[app])
  await input.fill('jobs-missing-000000')
  const empty = {JavaScript:'没有匹配的结果', Vue3:'没有匹配的 Demo'}[app] || '没有搜索结果'
  await phone.getByText(empty).waitFor()
  assert.equal(await rows.count(), 0)

  const web = app === 'JavaScript' || app === 'Vue3'
  const clock = web ? '本地时钟' : '时钟'
  await checkRows('时钟', [web ? '指针旋转时钟' : '动态时钟图标', clock])
  const query = '  cLoCkDeMoVc  '
  await checkRows(query, [clock])
  await click(rows)
  await checkRoute('ClockDemoVC')
  await click(phone.locator('.back-link:visible, .chrome-back:visible, [data-testid=jobs-rn-demo-back]:visible'))
  await checkRoute('')

  // JavaScript 返回首页，再次打开搜索会保留原词。其他三端直接返回结果。
  if (app === 'JavaScript') await openSearch()
  assert.equal(await input.inputValue(), query)
  await input.fill('')
  await phone.getByText(query.trim()).first().waitFor()
  assert.equal(await rows.count(), 0)
}

const $ = selector => document.querySelector(selector)
const root = document.documentElement
const input = $('input')
const items = Array.from(document.querySelectorAll('.item'))
const buttons = Array.from(document.querySelectorAll('.chip'))
const theme = $('#theme'), language = $('#language')
const media = matchMedia('(prefers-color-scheme: dark)')
const key = id => document.body.dataset.model + '.' + id
const lexicon = JSON.parse($('#lexicon').textContent)
const local = location.protocol === 'file:' && decodeURI(location.pathname).endsWith('/.官网/index.html')
const lab = $('#desktop-lab')
const platformLabels = JSON.parse($('#platform-labels').textContent)
const platforms = Array.from(document.querySelectorAll('#tools .platform'))
let projectCount
// 切换语言后保留原来的设备搜索结果。
const deviceTerms = new Map(items.map(item => {
  const device = item.querySelector('.device')
  if (item.classList.contains('desktop')) {
    const modules = Array.from(lab.querySelectorAll('li code'), node => node.textContent)
    return [device, ['pc', 'pc端', '桌面', 'desktop', device.textContent, ...modules].map(name => name.toLowerCase())]
  }
  const names = device.dataset.word
    ? Object.values(lexicon).map(entry => entry[2].split('|')[device.dataset.word])
    : [device.textContent]
  return [device, ['手机', '手機', '手机端', '手機端', 'mobile', '平板', 'tablet', ...names].map(name => name.toLowerCase())]
}))
const tabletLinks = document.querySelectorAll('.tablets a')
const tabletLabels = JSON.parse($('#tablet-labels').textContent)
let words

// 按各工程的实际入口登记。OC 两分支目前具备相同能力，SPM 的接入方式不同。
const features = {
  bazel:'Bazel', ocr:'Bazel/OCR', flutter:'Flutter', flutterWeb:'Flutter Web',
  unity:'Unity', unityWeb:'Unity WebGL', fastlane:'fastlane', agents:'AI/AGENTS.md',
  pods:'CocoaPods', spm:'SPM', iosPods:'iOS/CocoaPods', iosSpm:'iOS/SPM', graph:'CodeGraph'
}
const categories = {
  build:['bazel','ocr','fastlane'],
  quality:['tests','agents','graph'],
  external:['flutter','flutterWeb','unity','unityWeb'],
  ios:['pods','iosPods','spm','iosSpm']
}
const checklistLabels = {
  zh:['已接入','单元测试','构建','AI/测试','外源工具','iOS 工具'],
  tw:['已整合','單元測試','建置','AI/測試','外部工具','iOS 工具'],
  bo:['སྦྲེལ་ཟིན།','སྡེ་ཚན་ཚོད་ལྟ།','བཟོ་སྐྲུན།','AI/ཚོད་ལྟ།','ཕྱིའི་ལག་ཆ།','iOS ལག་ཆ།'],
  en:['Integrated features','Unit tests','Build','AI/Testing','External tools','iOS tools'],
  ja:['導入済み','単体テスト','ビルド','AI/テスト','外部ツール','iOS ツール'],
  fr:['Fonctionnalités intégrées','Tests unitaires','Compilation','IA/Tests','Outils externes','Outils iOS'],
  es:['Funciones integradas','Pruebas unitarias','Compilación','IA/Pruebas','Herramientas externas','Herramientas de iOS'],
  de:['Integriert','Unit-Tests','Build','KI/Tests','Externe Tools','iOS-Tools'],
  ru:['Интеграции','Модульные тесты','Сборка','ИИ/Тесты','Внешние инструменты','Инструменты iOS'],
  ko:['통합 기능','단위 테스트','빌드','AI/테스트','외부 도구','iOS 도구']
}
const aliases = {
  tests:['单测','unit tests',...Object.values(checklistLabels).map(item => item[1])],
  graph:['.codegraph','代码地图','代碼地圖'],
  pods:['Podfile'], iosPods:['Podfile'],
  spm:['SwiftPM','Swift Package Manager'], iosSpm:['SwiftPM','Swift Package Manager'],
  flutter:['Flutter互动'], flutterWeb:['Flutter互动']
}
const checkTerms = new Map()
for (const list of document.querySelectorAll('.checks')) {
  const terms = []
  const included = new Set(list.dataset.checks.split(' '))
  for (const [category, ids] of Object.entries(categories)) {
    const row = document.createElement('ul')
    row.dataset.category = category
    for (const id of ids) {
      if (!included.has(id)) continue
      const check = document.createElement('li')
      check.dataset.feature = id
      check.textContent = features[id] || ''
      row.append(check)
      terms.push(check.textContent, ...(aliases[id] || []))
    }
    if (row.childElementCount) list.append(row)
  }
  checkTerms.set(list.closest('.item'),terms.join(' ').toLowerCase())
}

// 系统版本按钮打开快捷键速查，官网和组件目录各自直达子仓。
for (const item of document.querySelectorAll('.desktop')) {
  item.querySelector('button').onclick = () => {
    const name = item.querySelector('p').textContent
    lab.querySelector('.eyebrow').textContent = 'MacOS 13+ / ' + item.querySelector('h3').textContent
    lab.dataset.package = item.dataset.package
    lab.querySelector('[data-word="25"]').textContent = words[25].replace('{modules}', item.dataset.package)
    $('#desktop-name').textContent = name
    $('#desktop-scheme').textContent = item.dataset.scheme + ' → My Mac → ⌘R'
    if (local) {
      const docs = lab.querySelector('.desktop-docs')
      const [project, modules] = docs.querySelectorAll('a')
      project.href = '../JobsBaseConfig@' + name + '/README.md'
      modules.textContent = item.dataset.package + ' ↗'
      modules.href = '../JobsBaseConfig@' + name + '/' + item.dataset.package + '/README.md'
      docs.hidden = false
    }
    lab.showModal()
  }
}

function labelSite(link) {
  const title = link.closest('.item').querySelector('h3').textContent
  const branch = link.parentElement.querySelector('.branch')?.textContent
  const source = link.classList.contains('fallback') && 'GitHub'
  link.setAttribute('aria-label', [title, branch, link.textContent.trim(), source].filter(Boolean).join('/'))
}

// 工程首页和组件目录各自检查。旧首页可能只是一张跳转到组件库的页面。
async function checkSite(link) {
  const catalog = link.classList.contains('catalog')
  try {
    const response = await fetch(link.href, {
      method: catalog ? 'HEAD' : 'GET',
      credentials: 'omit',
      cache: 'no-cache',
      signal: AbortSignal.timeout(6000)
    })
    const missing = response.status === 404 || response.status === 410
    const redirect = !catalog && response.ok && /<meta\b[^>]*http-equiv=["']refresh["'][^>]*Jobs(?:By\w+|Modules)\//i.test(await response.text())
    if (!missing && !redirect) return
    const item = link.closest('.item')
    const repo = item.querySelector('.repo').href
    const branch = link.parentElement.querySelector('.branch')?.textContent || 'main'
    link.href = repo + (catalog ? '/tree/' + branch + '/' + item.dataset.package : '/blob/' + branch + '/.官网/README.md')
    link.classList.add('fallback')
    const label = link.querySelector('[data-word]')
    label.dataset.word = catalog ? '17' : '15'
    label.textContent = words[label.dataset.word]
    labelSite(link)
  } catch {
    // 暂时断网不能证明项目未发布，保留原地址。
  }
}

function connectSites() {
  if (local) {
    for (const row of document.querySelectorAll('.item .sites')) {
      const site = row.querySelector('.site')
      const [, repo, branch] = site.pathname.split('/')
      const folder = branch === 'byPods' ? '../../' + repo + '@ByPods' : '../JobsBaseConfig@' + repo
      site.href = folder + '/.官网/index.html'
      row.querySelector('.catalog').href = folder + '/' + row.closest('.item').dataset.package + '/.官网/index.html'
    }
    return
  }
  // 只检查即将进入视口的卡片，筛选隐藏的项目不抢占首屏请求。
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      for (const link of target.querySelectorAll('.sites a')) checkSite(link)
    }
  }, {rootMargin: '480px 0px'})
  for (const item of items) observer.observe(item)
}
function restore(menu) {
  try { menu.value = localStorage.getItem(key(menu.id)) || 'auto' } catch {}
  if (!menu.value) {
    menu.value='auto'
    if (menu===theme) {
      try { localStorage.setItem(key(menu.id),menu.value) } catch {}
    }
  }
}
function applyTheme() {
  root.toggleAttribute('data-dark', theme.value==='dark'||(theme.value==='auto'&&media.matches))
  root.dataset.theme=theme.value
}
const header = $('header')
const jumpBar = $('.jump')
const [up, down] = jumpBar.querySelectorAll('a')
function jump() {
  const limit = root.scrollHeight - root.clientHeight
  up.hidden = scrollY <= 1
  down.hidden = limit - scrollY <= 1
  jumpBar.hidden = limit <= 1
}
for (const link of [up, down]) {
  link.onclick = event => {
    event.preventDefault()
    if (link.hidden || jumpBar.hidden) return
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    window.scrollTo({top:link === up ? 0 : root.scrollHeight, behavior:'instant'})
    jump()
  }
}
// 长译文和窄屏会增加导航行数，分组与键盘焦点都按实高避让。
const bars = document.querySelectorAll('section > .bar')
function measureBars() {
  root.style.setProperty('--header-height', header.offsetHeight+'px')
  for (const bar of bars) bar.parentElement.style.setProperty('--bar-height', bar.offsetHeight+'px')
}
function syncTabletLinks(lang) {
  const [title, harmony] = tabletLabels[lang]
  $('#tablet-title').textContent = title
  $('[data-tablet="harmony"] span').textContent = harmony
  const queries = {ipad:'iPad', android:words[20], harmony:words[21].split(/[（(]/)[0].trimEnd()}
  for (const link of tabletLinks) {
    const query = queries[link.dataset.tablet]
    link.dataset.query = query
    // OC 两个分支共享一张卡片，设备入口按工程行计数。
    let count = 0
    for (const [device, names] of deviceTerms) {
      if (names.some(name => name.includes(query.toLowerCase()))) {
        count += device.closest('.item').querySelectorAll('.sites').length
      }
    }
    link.querySelector('b').textContent = count
  }
  if (input.dataset.tablet) input.value = queries[input.dataset.tablet]
}
function filter() {
  const selected = buttons.find(b => b.getAttribute('aria-pressed') === 'true')
  const active = Number(selected.dataset.group ?? -1)
  const terms = input.value.trim().toLowerCase().split(/\s+/)
  let repos = 0, projects = 0, desktopProjects = 0
  for (const el of items) {
    const desktop = el.classList.contains('desktop')
    const hit = active<0 || Number(el.dataset.group)===active
    const device = el.querySelector('.device')
    const names = [el.querySelector('h3').textContent, el.querySelector('p').textContent,
      el.dataset.search, el.dataset.package, ...deviceTerms.get(device)].join(' ').toLowerCase()
    let matches = 0
    for (const row of el.querySelectorAll('.sites')) {
      const branch = row.querySelector('.branch')?.textContent.toLowerCase() || ''
      row.hidden = !hit || !terms.every(term => names.includes(term) || branch.includes(term) || checkTerms.get(el).includes(term))
      if (!row.hidden) matches++
    }
    el.hidden = !matches
    if (matches) repos++
    if (desktop) desktopProjects += matches
    projects += matches
  }
  // 以工程行计数。分类浏览保留两端标题，搜索时收起没有结果的分区。
  for (const panel of platforms) {
    const count = panel.dataset.platform === 'pc' ? desktopProjects : projects - desktopProjects
    panel.hidden = !count && !!input.value.trim()
    panel.classList.toggle('is-empty', count === 0)
    panel.querySelector('small').textContent = projectCount.replace('{n}',count)
  }
  const onlyDesktop = projects > 0 && projects === desktopProjects
  $('output').textContent = words[18].replace('{repos}', repos).replace('{sites}', projects)
  $('#empty').hidden = !!projects
  document.dispatchEvent(new CustomEvent('select-group',{detail:onlyDesktop ? 2 : active}))
  jump()
}
buttons.forEach(btn=>btn.onclick=()=>{
  if (btn === buttons[0] && input.dataset.tablet) {
    delete input.dataset.tablet
    input.value = ''
  }
  for(const other of buttons) other.setAttribute('aria-pressed',String(btn===other))
  filter()
})
for (const link of tabletLinks) {
  link.onclick = () => {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === buttons[0]))
    input.dataset.tablet = link.dataset.tablet
    input.value = link.dataset.query
    filter()
  }
}
$('#empty button').onclick = () => {
  input.value = ''
  buttons[0].click()
  input.focus()
}
// 顶栏沿用正文顺序和当前译文，搜索结果计数不属于标题。
function syncNavigation() {
  const nav = $('header nav')
  const links = Array.from(document.querySelectorAll('main > section[id]'), section => {
    const title = section.querySelector('h2').cloneNode(true)
    title.querySelector('output')?.remove()
    const link = document.createElement('a')
    link.href = '#' + section.id
    link.textContent = title.textContent.trim()
    return link
  })
  nav.replaceChildren(...links, ...nav.querySelectorAll('a:not([href^="#"])'))
}
function localize() {
  const langs=language.value==='auto' ? [...(navigator.languages || []),navigator.language] : [language.value]
  const lang=langs.map(s=>/^zh-(tw|hk|mo|hant)/i.test(s)?'tw':s.split('-')[0]).find(k=>Object.hasOwn(lexicon,k))||'en'
  const [headline,intro,labels,groups]=lexicon[lang]
  words=labels.split('|')
  root.lang=lang==='tw'?'zh-Hant':lang==='zh'?'zh-Hans':lang
  const [pc, mobile, countLabel] = platformLabels[lang]
  const [tablet, harmony] = tabletLabels[lang]
  $('.viewer').setAttribute('aria-label', [
    pc + ' / WindowsOS, MacOS',
    mobile + ' / iOS, Android, ' + harmony,
    tablet + ' / iPad, Android, ' + harmony
  ].join('. '))
  $('#pc-title span').textContent = pc
  $('#mobile-title span').textContent = mobile
  projectCount = countLabel
  const [integrated, tests, ...titles] = checklistLabels[lang]
  const categoryLabels = Object.fromEntries(Object.keys(categories).map((key, i) => [key, titles[i]]))
  for (const list of document.querySelectorAll('.checks')) {
    list.setAttribute('aria-label', integrated)
    for (const row of list.children) row.setAttribute('aria-label', categoryLabels[row.dataset.category])
    const test = list.querySelector('[data-feature="tests"]')
    if (test) test.textContent = tests
  }
  document.title = 'JobsBaseConfig/' + headline.replace('\n','')
  $('meta[name=description]').content = intro
  $('.locale').textContent = language.querySelector('[value="' + lang + '"]').textContent.split(' ').slice(1).join(' ')
  $('.lead').replaceChildren()
  const parts=headline.split('\n')
  $('.lead').append(parts[0])
  if(parts.length>1){
    const span=document.createElement('span')
    span.textContent=parts[1]
    $('.lead').append(document.createElement('br'),span)
  }
  $('#summary').textContent=intro
  for(const el of document.querySelectorAll('[data-word]'))el.textContent=words[el.dataset.word].replace('{modules}', lab.dataset.package || 'JobsSwiftModules / JobsOCModules')
  for(const el of document.querySelectorAll('[data-label]')) {
    const text=words[el.dataset.label]
    el.setAttribute('aria-label',text)
    el.title=text
  }
  input.placeholder=words[3]
  language.options[0].textContent='🌐 '+words[11]
  for (const button of buttons) {
    if (button.dataset.group) button.textContent = groups.split('|')[button.dataset.group]
  }
  for (const link of document.querySelectorAll('.sites a')) labelSite(link)
  for (const button of document.querySelectorAll('.desktop button')) {
    labelSite(button)
    button.title = words[23]
    button.setAttribute('aria-label', button.getAttribute('aria-label') + '/' + words[23])
  }
  syncTabletLinks(lang)
  syncNavigation()
  measureBars()
  filter()
}
for(const menu of [theme,language]){
  restore(menu)
  menu.onchange=()=>{
    try { localStorage.setItem(key(menu.id),menu.value) } catch {}
    if(menu===theme)applyTheme()
    else localize()
  }
}
media.addEventListener('change',applyTheme)
window.addEventListener('languagechange',()=>{ if (language.value==='auto') localize() })
// 恢复语言后首屏高度会变。直达或刷新分组时，避免浏览器沿用翻译前的滚动位置。
window.addEventListener('pageshow', event => {
  if (event.persisted || !location.hash || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return
  requestAnimationFrame(() => $('main > section:target')?.scrollIntoView())
})
input.oninput=()=>{
  delete input.dataset.tablet
  const tools = $('#tools')
  if (tools.getBoundingClientRect().top < header.offsetHeight) tools.scrollIntoView()
  filter()
}
document.addEventListener('keydown',e=>{
  if (lab.open) return
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.target!==input){
    e.preventDefault()
    input.focus()
  }
  if(e.key==='Escape'&&e.target===input){input.value='';delete input.dataset.tablet;filter()}
})
const barObserver = new ResizeObserver(measureBars)
barObserver.observe(header)
for (const bar of bars) barObserver.observe(bar)
new ResizeObserver(jump).observe(document.body)
window.addEventListener('scroll',jump,{passive:true})
window.addEventListener('resize',jump)
applyTheme()
localize()
connectSites()

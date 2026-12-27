const $ = selector => document.querySelector(selector)
const root = document.documentElement
const input = $('input')
const items = Array.from(document.querySelectorAll('.item'))
const buttons = Array.from(document.querySelectorAll('.chip'))
const theme = $('#theme'), language = $('#language')
const media = matchMedia('(prefers-color-scheme: dark)')
const key = id => document.body.dataset.model + '.' + id
const lexicon = JSON.parse($('#lexicon').textContent)
let words

function labelSite(link) {
  const title = link.closest('.item').querySelector('h3').textContent
  link.setAttribute('aria-label', title + ' · ' + link.textContent.trim())
}

// 部分子仓最初只发布了组件库，其旧首页会用 meta refresh 跳走。
async function checkSite(link) {
  try {
    const response = await fetch(link.href, {credentials:'omit', mode:'same-origin'})
    const missing = response.status === 404 || response.status === 410
    const redirect = response.ok && /<meta\b[^>]*http-equiv=["']refresh["'][^>]*JobsBy(?:Pods|Pubs)\//i.test(await response.text())
    if (!missing && !redirect) return
    link.removeAttribute('href')
    link.setAttribute('role', 'link')
    link.setAttribute('aria-disabled', 'true')
    const label = link.querySelector('[data-word]')
    label.dataset.word = '15'
    label.textContent = words[15]
    labelSite(link)
  } catch {
    // 暂时断网不能证明项目未发布，保留原地址。
  }
}

function connectSites() {
  const local = location.protocol === 'file:' && decodeURI(location.pathname).endsWith('/.官网/index.html')
  for (const link of document.querySelectorAll('.site')) {
    if (local) {
      const [, repo, branch] = link.pathname.split('/')
      const folder = branch === 'byPods' ? '../../' + repo + '@ByPods' : '../JobsBaseConfig@' + repo
      link.href = folder + '/官网/index.html'
    } else if (location.protocol === 'https:' && link.origin === location.origin) {
      checkSite(link)
    }
  }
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
function filter() {
  const active = buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')-1
  const query = input.value.trim().toLowerCase()
  let count=0
  for (const el of items) {
    const hit = active<0 || Number(el.dataset.group)===active
    el.hidden = !hit || !(el.textContent+' '+el.dataset.search).toLowerCase().includes(query)
    if(!el.hidden)count++
  }
  $('output').textContent = String(count).padStart(2,'0')+' / '+items.length
  $('#empty').hidden = !!count
  document.dispatchEvent(new CustomEvent('select-group',{detail:active}))
  jump()
}
buttons.forEach(btn=>btn.onclick=()=>{
  for(const other of buttons) other.setAttribute('aria-pressed',String(btn===other))
  filter()
})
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
  const [headline,intro,labels,groups,guide]=lexicon[lang]
  words=labels.split('|')
  root.lang=lang==='tw'?'zh-Hant':lang==='zh'?'zh-Hans':lang
  document.title = 'JobsBaseConfig · ' + headline.replace('\n','')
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
  for(const el of document.querySelectorAll('[data-word]'))el.textContent=words[el.dataset.word]
  for(const el of document.querySelectorAll('[data-label]')) {
    const text=words[el.dataset.label]
    el.setAttribute('aria-label',text)
    el.title=text
  }
  input.placeholder=words[3]
  language.options[0].textContent='🌐 '+words[11]
  buttons.slice(1).forEach((b,i)=>b.textContent=groups.split('|')[i])
  for (const link of document.querySelectorAll('.site')) labelSite(link)
  for(const el of document.querySelectorAll('[data-copy]')) el.textContent=guide[el.dataset.copy]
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
  const tools = $('#tools')
  if (tools.getBoundingClientRect().top < header.offsetHeight) tools.scrollIntoView()
  filter()
}
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.target!==input){
    e.preventDefault()
    input.focus()
  }
  if(e.key==='Escape'&&e.target===input){input.value='';filter()}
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

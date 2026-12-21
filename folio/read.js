'use strict'

const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const menu = one('.toggle')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? '关闭导航' : '展开导航')
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) toggleMenu(false)
})

// Manual selection keeps a headline still while it is being read.
const covers = all('.cover')
let current = 0
for (const button of all('[data-move]')) {
  button.onclick = () => {
    current = (current + Number(button.dataset.move) + covers.length) % covers.length
    covers.forEach((el, n) => { el.hidden = n !== current })
    one('.count span').textContent = String(current+1).padStart(2,'0')
    one('.count i').style.setProperty('--position', current*100/covers.length+'%')
    one('.count i').style.setProperty('--step', 100/covers.length+'%')
  }
}
const filters = all('[data-cat]')
function selectTopic() {
  if (!filters.length) return
  const dest = new URL(location.href)
  const topic = dest.searchParams.get('topic')
  const visual = dest.searchParams.get('view') === 'type'
  one('#entries').classList.toggle('visual',visual)
  const label = visual ? '文字列表' : '字形索引'
  one('.view span').textContent=label
  one('.view').setAttribute('aria-label','切换到'+label)
  if (visual) dest.searchParams.delete('view')
  else dest.searchParams.set('view','type')
  dest.hash='entries'
  one('.view').href=dest.href
  const value = filters.some(a => a.dataset.cat === topic) ? topic : ''
  for (const a of filters) {
    if (a.dataset.cat === value) a.setAttribute('aria-current','true')
    else a.removeAttribute('aria-current')
  }
  const entries = all('[data-topic]')
  for (const row of entries) row.hidden = !!value && row.dataset.topic !== value
  one('.directory sup').textContent = entries.filter(row => !row.hidden).length
}
for (const link of filters) {
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const url = new URL(location.href)
    if (link.dataset.cat) url.searchParams.set('topic',link.dataset.cat)
    else url.searchParams.delete('topic')
    if (url.href !== location.href) history.pushState(null,'',url)
    selectTopic()
  }
}
const view = one('.view')
if (view) view.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  history.pushState(null,'',view.href)
  selectTopic()
  one('#entries').scrollIntoView()
}
selectTopic()
window.addEventListener('popstate', selectTopic)

const finder = one('#finder')
const input = one('#finder input')
function updateResults() {
  const query = input.value.trim().toLowerCase()
  const terms = query.split(/\s+/)
  const entries = window.folioEntries || []
  const matches = all => terms.every(t => all.toLowerCase().includes(t))
  const found = entries.filter(p => matches(p.title+' '+p.when+' '+p.terms))
  if (query) found.sort((a,b) => Number(matches(b.title))-Number(matches(a.title)))
  one('.match-info').textContent = !found.length ? '没有找到相关文章，试试其他关键词。' :
    query ? '找到 '+found.length+' 篇文章' : '全部文章 · '+entries.length
  const results = one('.matches')
  results.replaceChildren()
  for (const p of found) {
    const a = document.createElement('a')
    const when = document.createElement('time')
    when.textContent = p.when
    a.append(when,document.createTextNode(p.title))
    a.href = p.url
    results.append(a)
  }
  results.scrollTop = 0
}
function search() {
  toggleMenu(false)
  finder.showModal()
  updateResults()
  input.focus()
  input.select()
}
one('[data-find]').onclick = search
input.oninput = updateResults
input.onkeydown = event => {
  if (event.isComposing) return
  if (event.key==='Escape') {
    event.preventDefault()
    finder.close()
    return
  }
  if (event.key==='Enter') {
    event.preventDefault()
    one('.matches a')?.click()
  }
}
finder.onclick = event => {
  if (event.target!==finder) return
  const box = finder.getBoundingClientRect()
  if (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) finder.close()
}

const viewer = one('#viewer')
const plates = all('.zoom')
let photo = 0
function showImage(n) {
  photo = (n+plates.length)%plates.length
  const link = plates[photo]
  const img = one('.stage img')
  img.src = link.href
  img.alt = link.querySelector('img').alt
  one('.stage span').textContent = (photo+1)+' / '+plates.length+'　'+img.alt
  one('.stage a').href = link.href
  if (!viewer.open) viewer.showModal()
}
plates.forEach((a,n) => {
  a.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    showImage(n)
  }
})
for (const b of all('[data-step]')) {
  b.hidden = plates.length<2
  b.onclick = () => showImage(photo+Number(b.dataset.step))
}
viewer.onclick = e => {
  if (e.target.matches('.stage,.close')) viewer.close()
}
document.addEventListener('keydown', e => {
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || finder.open) return
  if (viewer.open) {
    if (e.key==='ArrowLeft') showImage(photo-1)
    if (e.key==='ArrowRight') showImage(photo+1)
  } else if (e.key==='/') {
    e.preventDefault()
    search()
  } else if (e.key==='Escape') toggleMenu(false)
})

const headings = all('.body h2[id]')
const contents = all('.toc-link')
if (headings.length && contents.length) {
  const updateSection = () => {
    const i = headings.findLastIndex(h => h.getBoundingClientRect().top < innerHeight*.33)
    contents.forEach((a,n) => {
      if (i===n) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
  }
  window.addEventListener('scroll', updateSection, { passive:true })
  updateSection()
}

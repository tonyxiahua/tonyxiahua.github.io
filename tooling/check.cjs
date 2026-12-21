'use strict'
const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
const {JSDOM} = require('jsdom')
const root = path.resolve('public')
const files = fs.readdirSync(root, {recursive:true}).filter(f=>f.endsWith('index.html'))
const posts = new Set()
const marks = new Map()
const editions = new Set()
let links = 0
let photos = 0
for (const f of files) {
  const html = fs.readFileSync(path.join(root,f),'utf8')
  const doc = new JSDOM(html).window.document
  const canonical = doc.querySelector('link[rel=canonical]').href
  assert.equal(decodeURIComponent(new URL(canonical).pathname), '/'+f.slice(0,-10))
  assert.equal(doc.querySelectorAll('h1').length,1,f)
  for (const node of doc.querySelectorAll('a[href],link[href],script[src],img[src]')) {
    const href = node.getAttribute('href') || node.getAttribute('src')
    const url = new URL(href,canonical)
    if (url.origin!==new URL(canonical).origin) continue
    const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/')?'index.html':'')
    assert(fs.existsSync(path.join(root,target)), f+' -> '+href)
    if (target===f && url.hash) assert(doc.getElementById(decodeURIComponent(url.hash.slice(1))),href)
    links++
  }
  const story = doc.querySelector('.story')
  if (story) {
    const url = '/'+f.slice(0,-10)
    posts.add(url)
    const key = story.dataset.edition
    assert(key && key !== 'plain' && !editions.has(key), 'Missing or reused design for '+f)
    editions.add(key)
    const mark = story.querySelector('.opening svg.ink')
    assert(mark && mark.classList.contains('lt-'+key), 'Missing lettering for '+f)
    marks.set(url,mark.innerHTML)
    assert.equal(story.querySelectorAll('.chapter > .sidenote').length,story.querySelectorAll('.body h2').length,'Section labels for '+f)
    assert(doc.querySelector('.opening p').textContent.length>8,f)
    assert(doc.querySelector('.body').textContent.trim().length>120,f)
    assert.equal(doc.querySelectorAll('.body h2').length,doc.querySelectorAll('.toc-link').length,f)
    for (const image of doc.querySelectorAll('.body img')) {
      assert(image.alt && image.closest('figure').querySelector('figcaption').textContent===image.alt)
      photos++
    }
  }
}
const home = JSDOM.fragment(fs.readFileSync('public/index.html','utf8'))
assert.deepEqual(new Set([...home.querySelectorAll('.entry')].map(a=>decodeURIComponent(a.getAttribute('href')))),posts)
assert.equal(new Set(marks.values()).size,posts.size,'Every article should have distinct lettering')
for (const entry of home.querySelectorAll('.entry')) {
  const url = decodeURIComponent(entry.getAttribute('href'))
  assert.equal(entry.querySelector('.preview')?.innerHTML,marks.get(url),'Index lettering for '+url)
}
const search = JSON.parse(fs.readFileSync('public/folio/entries.js','utf8').slice('window.folioEntries='.length,-2))
assert.deepEqual(new Set(search.map(p=>decodeURIComponent(p.url))),posts)
assert.equal(posts.size,fs.readdirSync('source/_posts').filter(f=>f.endsWith('.md')).length)
assert.equal(home.querySelectorAll('.cover:not([hidden])').length,1)
console.log('Checked',files.length,'pages,',links,'local links/resources,',posts.size,'posts,',photos,'captioned images')

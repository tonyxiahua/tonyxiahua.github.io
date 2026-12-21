const { JSDOM } = require('jsdom')
const { helper, generator } = hexo.extend
const {print} = require('../lib/letters')
const {edition,compose} = require('../lib/editions')
helper.register('letterpress',print)
helper.register('edition',edition)

// Only group consecutive stand-alone images. A photograph inside prose stays there.
helper.register('reading_copy', function (html, design) {
  const doc = new JSDOM('<body>' + html).window.document
  for (const p of doc.querySelectorAll('p')) {
    const images = [...p.querySelectorAll(':scope > img')]
    if (!images.length || p.textContent.trim() || p.querySelector(':scope > :not(img,br)')) continue
    const group = doc.createElement('div')
    group.className = 'plates' + (images.length % 2 ? ' odd' : '')
    for (const image of images) {
      const figure = doc.createElement('figure')
      const link = doc.createElement('a')
      link.href = image.getAttribute('src')
      link.className = 'zoom'
      image.setAttribute('loading', 'lazy')
      image.setAttribute('decoding', 'async')
      link.append(image)
      const caption = doc.createElement('figcaption')
      caption.textContent = image.alt
      figure.append(link, caption)
      group.append(figure)
    }
    p.replaceWith(group)
  }
  for (const table of doc.querySelectorAll('body > table')) {
    const wrap = doc.createElement('div')
    wrap.className = 'data'
    table.replaceWith(wrap)
    wrap.append(table)
  }
  if(design) compose(doc,design)
  return doc.body.innerHTML
})

helper.register('section_label', function(p) {
  if (p.__index) return p.current > 1 ? '文章目录' : ''
  if (p.archive) return [p.year ? p.year+' 年' : '归档', p.month ? p.month+' 月' : ''].join(' ').trim()
  return p.category || p.tag || p.title || ''
})

// Static local index includes old headlines as aliases, without sending queries to a server.
generator.register('folio-search', function({ posts }) {
  const index = posts.sort('-date').map(p => ({
    url: this.extend.helper.get('url_for').call(this, p.path),
    when: p.date.format('YYYY.MM.DD'),
    title: p.title,
    terms: [p.original_title, p.description, ...p.tags.map(t=>t.name),
      ...p.categories.map(c=>c.name), JSDOM.fragment(p.content).textContent].join(' ')
  }))
  return {path:'folio/entries.js',data:'window.folioEntries='+JSON.stringify(index)+';\n'}
})

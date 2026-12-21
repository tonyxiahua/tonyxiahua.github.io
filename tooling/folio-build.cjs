'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
if(process.argv[2]==='check'){
  const diff=execFileSync('git',['diff','--name-only','-z','HEAD^','HEAD']).toString().split('\0').filter(Boolean)
  const post=/^source\/_posts\/[^/]+\.md$/
  const photo=/^source\/images\/uploads\/[a-f0-9]{32}\.(png|webp|jpg|gif)$/
  assert.equal(diff.filter(f=>post.test(f)).length,1)
  for(const f of diff) {
    assert(post.test(f)||photo.test(f)||f==='themes/folio/lib/prints.json')
    assert(fs.lstatSync(f).isFile())
    if(post.test(f))assert(!/{[%{#]/.test(fs.readFileSync(f,'utf8')),'No embedded Hexo tags')
  }
} else {
  assert.equal(process.argv[2],'copy')
  const generated=fs.readdirSync('public',{recursive:true,withFileTypes:true}).filter(f=>f.isFile())
  let count=0
  for(const file of generated){
    const source=path.join(file.parentPath,file.name)
    const f=path.relative('public',source)
    if(!/^(?:(?:\d{4}|archives|categories|tags|page|friends|about)\/.*)?index\.html$/.test(f) &&
       !/^folio\/[\w.-]+$/.test(f) && f!=='search.xml' &&
       !/^images\/uploads\/[a-f0-9]{32}\.(jpg|png|webp|gif)$/.test(f))continue
    const dest=path.join('../live',f)
    fs.mkdirSync(path.dirname(dest),{recursive:true})
    fs.copyFileSync(source,dest)
    count++
  }
  assert(count>100)
  console.log(count,'site files generated')
}

'use strict'
// The two names choose the placement of the title and the flow of the text.
// Chapter marginalia, interactive examples and the figures are specific to each essay.
const editions = {}
function edition(key, composition, ink, marks, inserts={}) {
  editions[key] = {composition, ink, marks, inserts}
}
function words(large, small='') {
  return `<b>${large}</b><small>${small}</small>`
}
function printout(label, left, right) {
  return `<div class="inset comparison"><small>${label}</small><strong>${left}</strong><i>→</i><strong>${right}</strong></div>`
}
function slider(id, label, min, max, step, start, info, initial) {
  return `<div class="inset calculation" data-calc="${id}">
    <div><label for="${id}">${label}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${start}" step="${step}"></div>
    <div><span>${info}</span><output for="${id}">${initial}</output></div></div>`
}
function strip(values) {
  return `<div class="inset sequence">${values.map(v=>'<span>'+v+'</span>').join('')}</div>`
}
edition('route','east road','#bc3218',[
  words('早','MORNING'),words('午','NOON'),words('夜','NIGHT')
])
edition('la','west atlas','#184bae',[words('405','COMMUTE'),words('P','PARKING'),words('LAX','24L / 24R')],{
  1:slider('commute','单程多走几分钟？',5,60,5,15,'每周 5 天，来回 10 趟','15 分钟 × 10 = 2 小时 30 分')
})
edition('bay','newspaper columns','#972a1b',[words('Berkeley','CALIFORNIA')])
edition('paper','letter book','#5e3a95',['01','02','03'],{
  1:printout('把问题问小一点','整篇发我？','这一句呢？')
})
edition('move','topline spine','#c23b22',[words('~/','SERVER'),words('public/','HTML'),words('NexT','THEME')],{
  2:strip(['.md','hexo generate','public/','GitHub Pages'])
})
edition('paint','east album','#bc3115',[words('01','打磨'),words('02','喷涂'),words('03','装车')],{
  0:'<div class="inset paint-test"><span>原色</span><span>底材</span><span>面漆</span></div>'
})
edition('miles','banner service','#a72416',['MILEAGE','SERVICE','RESET'],{
  1:printout('里程表多了一位','99,999','100,000')
})
edition('temp','middle pairs','#1749a2',['°F','°C'],{
  0:slider('degree','试着调一下华氏温度',50,86,1,68,'同一个设定温度','68 °F = 20 °C')
})
edition('scan','ticket report','#b33619',['01 / LOG','02 / 46 + 56','03 / ABS'],{
  2:strip(['00858','29-10　间歇短路','36-00　开路'])
})
edition('brake','west warning','#c1240e',['?','✓'])
edition('mfa','topline pairs','#185953',['01','02'],{
  0:'<div class="inset dash"><span>RPM</span><strong>ColorMFA</strong><span>MPH</span></div>'
})
edition('diy','letter catalogue','#255640',[words('8E','底盘'),words('RNS-E','导航'),words('1.8T','发动机')])
edition('cpp','west console','#bc3416',['01  02','03  04','&&'],{
  2:'<div class="inset stdout"><span>stdout</span><samp>Hello, De Anza!</samp></div>'
})
edition('lab','middle notes','#292561',[
  words('A → B → C','B → C'),words('01 · 02','ClassNode'),words('LEVEL','LEVER'),words('Lee','Chen　　Wong'),words('1','Priority queue')
],{
  3:'<div class="inset order"><b>LEVEL</b><button type="button" data-word aria-label="切换回文示例">换成 LEVER</button><span>Queue →</span><output>LEVEL</output><span>Stack ←</span><output>LEVEL</output><strong aria-live="polite">两个方向相同</strong></div>'
})
edition('asm','west spine','#373493',[words('.asm','SOURCE'),words('.lib','LINK'),words('.exe','RUN')],{
  1:'<div class="inset stdout"><span>WriteDec</span><samp>42</samp></div>'
})
edition('blink','topline book','#077467',[words('L','LED'),words('01','BLINK'),words('02','INPUT')],{
  2:'<div class="inset pulse"><b>亮 100 ms</b><b>灭 900 ms</b><div class="pulse-line"></div><button type="button" aria-label="交换亮灯和熄灯时长">交换时长 ⇄</button></div>'
})
edition('abc','ticket gallery','#005475',['01 — 07','08 — 13','14 — 18','Ω'])
edition('stereo','middle listening','#b22852',['C','L + R','MIX'])
edition('mail','letter postal','#1549ac',['talk','sftp','pwd'],{
  2:'<div class="inset comparison"><small>SFTP</small><strong>本地</strong><i>put →<br>← get</i><strong>远端</strong></div>'
})
edition('windows','middle split','#ac3816',['Cyberduck','PuTTY','2018'])
edition('incident','negative record','#b8280a',['当时','复盘','恢复'],{
  2:strip(['隔离主机','保存记录','轮换凭据','重建验证'])
})
edition('encoding','east gallery','#224cab',['?','A','B'])
edition('drive','letter notes','#184aa5',[words('USB','WORKSPACE'),words('⌥','OPTION'),words('2004','WINDOWS 10')],{
  2:strip(['Option','EFI Boot','Windows','再启动'])
})
edition('keys','ticket split','#a93216',['01','Recovery','Boot'])
edition('pixel','banner book','#326044',['LID','EC'],{
  1:'<div class="inset lamp"><button type="button" aria-pressed="true">灯带示意　ON</button><div></div></div>'
})
edition('veer','west pocket','#662d69',['01','02','03'])
edition('deb','east manual','#9b1441',['.deb','APT','www'])
edition('danmu','negative live','#087163',['01 / ROOM','02 / FEED'],{
  2:'<div class="inset stdout"><span>Viewer count</span><samp>00s　05s　10s</samp></div>'
})
edition('relay','west circuit','#184f92',['USB','Wi-Fi','AP'])
edition('timer','east countdown','#b43719',[words('Wi-Fi','信号'),words('60','分钟'),words('05','分钟')])
edition('proxy','topline split','#273e93',['01 / Linux','02 / Chrome','2017'])

exports.edition = key=>editions[key]||{composition:'plain',ink:'#bd3417',marks:[],inserts:{}}

exports.compose = function(doc,key){
  const {marks,inserts}=exports.edition(key)
  let count = 0
  let group
  const sections=[]
  for(const node of [...doc.body.children]){
    if (!group || node.localName === 'h2'){
      const head=node.localName==='h2'
      group=doc.createElement(head?'section':'div')
      group.className=head?'chapter chunk-'+(++count):'prelude'
      doc.body.append(group)
      sections[head?count:0]=group
      if(head){
        const tag=doc.createElement('div')
        tag.className='sidenote'
        tag.innerHTML=marks[count-1] || String(count).padStart(2,'0')
        group.append(tag)
      }
    }
    group.append(node)
  }
  for (const [index,html] of Object.entries(inserts)) {
    if (!sections[index]) continue
    sections[index].insertAdjacentHTML('beforeend',html)
  }
  if(key==='lab'){
    for(const h of doc.querySelectorAll('h2')){
      h.lastChild.textContent=h.lastChild.textContent.replace(/^[0-9]{2}　/,'')
    }
  }
  if(key==='veer'){
    for (const item of doc.querySelectorAll('ol li')){
      const label=doc.createElement('label')
      const check=doc.createElement('input')
      check.type='checkbox'
      label.append(check,...item.childNodes)
      item.append(label)
    }
  }
  if(key==='relay'){
    const block=doc.querySelector('figure.highlight')
    if(block) block.outerHTML=strip(['手机','USB 无线网卡','Windows','VirtualBox','MacBook','路由器'])
  }
  if(key==='brake'){
    const p=doc.querySelector('.prelude p')
    if(p?.textContent==='嘀、嘀、嘀。')p.innerHTML='<span>嘀、</span><span>嘀、</span><span>嘀。</span>'
  }
  if(key==='abc'||key==='paint'||key==='encoding'){
    for (const [n,figure] of doc.querySelectorAll('.plates figure').entries()) {
      figure.dataset.frame=String(n+1).padStart(2,'0')
    }
  }
}

// Allow new essays to add a typographic composition without changing this module.
exports.registerPrint = (key, spec) => {
  if (/^print-[a-z0-9]+$/.test(key)) editions[key]=require('./print').format(spec)
}
for(const [key,spec] of Object.entries(require('./prints.json'))) exports.registerPrint(key,spec)

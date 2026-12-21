'use strict'
// These are drawn at build time. Text stays text, with explicit measures for the display lettering.
const red='#e64021', black='#201f1b', stock='#f8f7f2', blue='#184bae', mint='#007868'
const line=(d,ink=black,w=2,more='')=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" ${more}/>`
const fill=(d,ink)=>`<path d="${d}" fill="${ink}" fill-rule="evenodd"/>`
const box=(x,y,w,h,ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${ink}"/>`
const dot=(x,y,r,ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/>`
const text=(s,x,y,px,width,ink=black,style='bold')=>`<text class="lt-${style}" x="${x}" y="${y}" font-size="${px}" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${ink}">${s}</text>`
const label=(s,x,y,w,ink=black,px=16)=>text(s,x,y,px,w,ink,'mono')
const group=(transform,inside)=>`<g transform="${transform}">${inside}</g>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const marks={}
const draw=(name,w,h,art)=>{marks[name]={w,h,art}}

// California. Each lane follows the same bend, from the top bar to the bottom of the five.
const interstate='M443 60H183l-17 123h138c138 0 118 164-4 164H68'
draw('route',530,420,group('translate(49 6) skewX(-10)',
  [113,78,72,34,28].map((w,i)=>line(interstate,i%2?stock:red,w)).join('')+
  line(interstate,stock,2.6,'stroke-dasharray="15 12"')))
draw('la',570,395,
  fill('M45 20h106v247h105v92H45z',blue)+
  fill('M179 359 308 20h125l126 339H447l-18-59H306l-21 59ZM329 224h77l-37-122Z','#f15b23')+
  line('M5 317H481Q529 317 529 268V79M95 1V220Q95 275 146 275H551',stock,10)+
  line('M5 317H481Q529 317 529 268V79M95 1V220Q95 275 146 275H551',black,2.5)+
  dot(95,74,9,stock)+dot(95,74,5,black)+dot(391,317,10,black)+dot(391,317,5,stock)+
  label('405',171,78,55,blue,24)+label('10',9,300,25,black,20)+label('LOS ANGELES',46,389,194,blue,18)+label('MON — FRI',401,389,155,black,18))
draw('bay',680,191,
  line('M5 7H675M5 181H675',black,6)+line('M5 16H675M5 172H675',black,1.4)+
  text('Bay',2,131,141,245,black,'italic')+text('Area',254,133,145,322,black,'serif')+
  [0,1,2,3].map(i=>dot(604+43*(i%2),69+Math.floor(i/2)*45,19,'#a53524')+
   dot(601+43*(i%2),64+Math.floor(i/2)*45,2.6,stock)+dot(610+43*(i%2),73+Math.floor(i/2)*45,3,stock)).join(''))
draw('paper',500,432,
  group('rotate(-8 245 202)',box(56,44,322,334,'#c6b4d7')+
   repeat(6,n=>box(88,115+n*33,254,3,stock)))+
  group('rotate(6 256 203)',box(136,31,308,355,'#513898')+
   text('“',144,265,284,142,stock,'serif')+text('”',285,364,274,145,stock,'serif')+label('P A P E R',165,353,125,stock,17)))
draw('move',620,268,
  text('public',10,193,207,480,black,'serif')+
  fill('M495 217 581 19h32l-88 198Z',red)+
  line('M15 241H571m-19-17 20 17-20 17',red,7)+
  label('01   LOCAL',18,25,117,red,15)+label('02   PAGES',380,25,120,red,15))

// The car entries use the marks printed on the object itself.
draw('paint',540,358,
  group('translate(48 44) scale(.94) skewX(-7)',
    fill('M0 254 95 0h92l75 254h-84l-11-48H95l-16 48Zm108-104h47l-19-84Z',red)+
    fill('M263 149 390 0h95v148h35v55h-35v51h-82v-51H263zm68-1h72V65z',black)+
    fill('M55 193h450v3H55zm-4-12h450v3H51z',stock))+
    box(20,313,135,10,red)+box(181,313,135,10,'#908e87')+box(342,313,172,10,black))
draw('miles',930,181,
  repeat(6,n=>box(2+133*n,3,129,171,n?black:'#c23015')+text(n?'0':'1',24+n*133,146,168,82,stock,'narrow')+
    box(2+133*n,88,129,3,'#07070755'))+
  label('MI',820,146,94,black,54))
draw('temp',860,240,
  text('68',0,208,252,252,'#b23516')+text('°F',264,98,98,96,'#b23516')+
  line('M379 105h92l-23-23m24 57h-92l23 23',black,6)+
  text('20',487,208,252,252,blue)+text('°C',748,98,98,102,blue))
draw('scan',615,292,
  text('00858',3,144,185,609,black,'mono')+
  repeat(45,i=>box(i*13.5+6,173,(i%3===0?9:3)+(i%5),65-(i%7===0?14:0),i===18||i===19?'#c53515':black))+
  label('56  /  RADIO',7,281,204,black,23)+label('29-10    36-00',370,281,235,'#be3917',23))
draw('brake',560,360,
  [0,1,2].map(n=>group('translate('+(n*173+13)+' 4)',
    fill('M28 16H139L107 238H64Z', ['#f5b09b','#f47755','#d8270a'][n])+
    dot(85,300,43,['#f5b09b','#f47755','#d8270a'][n]))).join(''))
draw('mfa',650,310,
  line('M16 254C-25 116 120 -24 256 41M634 254C675 116 530 -24 394 41','#85877f',4)+
  repeat(13,i=>group('rotate('+(i*10-75)+' 325 333)',box(322,18,6,i%3?12:29,i>9?red:'#777c79')))+
  text('M',72,243,197,188,'#13665c')+text('F',266,243,197,135,red)+text('A',404,243,197,174,blue)+
  label('C O L O R',242,291,164,black,18))
draw('diy',510,365,
  group('rotate(-9 260 180)',box(37,48,411,262,'#acafa4')+box(40,51,405,256,stock)+label('A4 / B6',56,305,126,black,18))+
  group('rotate(3 260 180)',box(49,40,421,263,'#203f36')+
    text('DIY',70,238,205,370,'#e9eecc','narrow')+label('2005   /   2016',76,280,190,'#e9eecc',19)+line('M291 273H445','#e9eecc',2)))


// Typography from the bench, the music desk, and the classroom.
draw('cpp',530,420,
  group('translate(75 33) scale(.84)',line('M284 317a181 181 0 1 1 0-214',red,79))+
  line('M236 210h116m-58-58v116m81-58h116m-58-58v116',red,40))
draw('lab',800,298,
  'LEVEL'.split('').map((letter,n)=>text(letter,17+n*155,218,208,135,n===2?'#e64b20':'#28255e','bold')).join('')+
  line('M790 32H15l21-20M12 260H785l-21 20','#28255e',5)+
  label('STACK',685,25,82,'#28255e',18)+label('QUEUE',19,290,82,'#28255e',18))
draw('asm',570,347,
  text('42',13,269,345,522,'#35339b','mono')+
  '00101010'.split('').map((b,i)=>box(16+i*67,291,59,51,b==='1'?red:'#dfdef1')+
    label(b,37+i*67,328,18,b==='1'?stock:'#302e94',30)).join(''))
draw('blink',715,210,
  line('M4 172H34V36h61v136h505V36h61v136h50','#09756e',14)+
  [34,95,600,661].map((x,i)=>dot(x,36,11,i%2?black:'#ef5128')).join('')+
  label('100',41,114,49,'#09756e',25)+text('900',146,147,130,404,'#09756e','mono')+
  label('ms',645,203,34,black,20))
draw('abc',570,344,
  text('abc',22,250,310,518,'#00586b','bold')+
  line('M6 20H140v47M118 282H336v32h178M388 70V26H532M6 172H35','#e14b19',6)+
  [[140,67],[118,282],[514,314],[388,70],[532,26],[6,172]].map(([x,y])=>dot(x,y,10,'#e14b19')+dot(x,y,4,stock)).join('')+
  label('01 – 18',29,329,136,'#00586b',22))
draw('stereo',990,288,
  text('L',10,227,213,128,'#172747')+text('R',836,227,213,145,'#172747')+
  repeat(75,i=>{
    const t=i-37,h=Math.round(14+Math.abs(Math.cos(t/4)*Math.cos(t*.8))*(218-4*Math.abs(t)))
    return box(158+i*9,144-h/2,5,h,Math.abs(t)<=7?'#d6385c':'#172747')
  })+line('M493 33V281','#d6385c',3)+label('C',483,26,20,'#d6385c',22))
draw('mail',438,427,
  text('@',8,331,431,420,'#134bb2','italic')+
  group('rotate(-11 267 337)',box(145,325,286,58,'#134bb2')+label('VOYAGER',170,367,233,stock,32)))
draw('windows',799,283,
  line('M5 279V8h370v271ZM424 279V8h370v271ZM5 50H375M424 50H794',black,6)+
  text('/',60,234,219,108,'#a33913')+text('>',460,246,236,171,'#a33913','mono')+box(640,229,109,16,black)+
  label('SFTP',25,37,74,black,20)+label('SSH',447,37,53,black,20)+
  line('M185 164h225l-24-24m24 24-24 24','#a33913',10))
draw('incident',680,274,
  label('ACCESS',5,27,156,stock,24)+label('DENIED',518,27,151,'#fc7955',24)+
  repeat(5,i=>group('translate('+(65+136*i)+' 144)',repeat(4,k=>group('rotate('+(45*k)+')',box(-11,-60,22,120,i===4?'#ff6537':stock)))))+
  box(6,242,516,10,stock)+box(540,242,130,10,'#ff6537'))
draw('encoding',746,297,
  text('�',3,255,249,226,'#274ca5','han')+
  line('M273 72l99 75-99 75m77-150 99 75-99 75','#a7bce3',20)+
  text('字',478,240,248,247,'#274ca5','han'))
draw('drive',570,355,
  group('translate(16 66) skewY(-7)',[0,1,2,3].map(i=>box((i%2)*150,Math.floor(i/2)*130,136,117,'#1652be')).join(''))+
  text('W',224,234,212,303,black)+line('M296 276H552l-31-30m31 30-31 30','#1652be',8))
draw('keys',650,307,
  'Ctrl'.split('').map((s,i)=>text(s,6+[0,131,201,277][i],219,188,[124,63,71,38][i],black)).join('')+
  line('M340 156H426M383 113v86',red,12)+
  box(450,18,191,263,black)+text('D',472,220,201,147,stock)+
  line('M6 270H420',black,4))
draw('pixel',990,215,
  text('ON',1,154,184,283,black)+text('OFF',608,154,184,375,'#99998f')+
  ['#3179e6','#e34136','#e7b02f','#279665'].map((c,i)=>box(308+i*67,76,64,21,c)).join('')+
  line('M5 196H979','#8c8b81',2))
draw('veer',440,426,
  group('rotate(-6 235 218)',box(71,24,295,368,'#5e2d68')+
   text('Fi',100,242,249,226,'#ffe9cc','serif')+
   ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map((s,n)=>label(s,99+n*9,292+n*34,236-18*n,'#ffe9cc',20)).join('')))
draw('deb',608,316,
  group('rotate(-4 312 150)',text('.deb',15,225,241,572,'#a30d45')+
    line('M23 254H578M47 275H554M71 296H530','#a30d45',5)+label('ARMHF    ALL    ARMHF',292,46,292,black,18)))
draw('danmu',736,315,
  label('01  + + + + + + + + + + + + +',4,38,576,'#56f4bd',34)+
  text('LIVE',95,234,216,501,stock,'narrow')+dot(46,159,26,'#f56879')+
  label('>_',615,237,114,'#56f4bd',76)+
  label('ROOM   /   05 s',339,300,386,'#56f4bd',30))


draw('relay',590,405,
  [0,1,2].map(i=>group('translate('+(15+i*135)+' '+(15+i*99)+')',
    line('M0 143Q103-10 218 113', [black,'#64a3ce','#2158ab'][i],18)+
    line('M46 165Q103 78 178 143',[black,'#64a3ce','#2158ab'][i],18)+
    dot(115,170,15,[black,'#64a3ce','#2158ab'][i]))).join('')+
  text('×2',332,122,125,220,'#2158ab'))
draw('timer',433,423,
  repeat(60,i=>group('rotate('+(i*6)+' 216 212)',box(213,6,6,i%5===0?40:18,i>=45?'#e64021':black)))+
  text('60',76,267,169,277,'#cb3414','narrow')+label('MIN',179,319,76,black,24))
draw('proxy',693,344,
  line('M8 175H95C211 175 183 54 322 54H563M95 175C211 175 183 289 322 289H563',black,13)+
  line('M535 22l34 32-34 32M535 257l34 32-34 32',black,13)+
  text('01',581,89,80,111,red,'mono')+text('02',581,320,80,111,'#3555a8','mono')+
  label('127.0.0.1',278,191,313,black,54))

// No SVG IDs to collide when the same mark appears twice in one document.
exports.print = (name,kind='ink')=>{
  const entry=marks[name]
  if(!entry) return ''
  const {w,h,art}=entry
  return `<svg class="lettering ${kind} lt-${name}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${art}</svg>`
}

// Allow new essays to add a typographic composition without changing this module.
exports.registerPrint = (key, spec) => {
  if (/^print-[a-z0-9]+$/.test(key)) marks[key]=require('./print').format(spec)
}
for(const [key,spec] of Object.entries(require('./prints.json'))) exports.registerPrint(key,spec)

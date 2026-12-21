'use strict'
// An author-defined type study. Preset layouts reuse the reading styles in editions.css.
const presets = ['east spine','west book','middle notes','newspaper columns','banner pairs','letter postal']
exports.format = function({text,color,layout}){
  const ink = /^#[0-9a-f]{6}$/i.test(color) ? color : '#bc3218'
  const index = presets[layout] ? Number(layout) : 0
  const chars = Array.from(String(text).trim()).slice(0,9)
  const escape = s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  const width = Math.min(592,Math.max(184,chars.length*194))
  const x = (640-width)/2
  const size = chars.length>4 ? 142 : 198
  function type(y,fill,style,attrs=''){
    return '<text class="lt-'+style+'" text-anchor="middle" x="320" y="'+y+'" font-size="'+size+'" textLength="'+width+'" lengthAdjust="spacingAndGlyphs" fill="'+fill+'" '+attrs+'>'+escape(chars.join(''))+'</text>'
  }
  const black='#22221e'
  const rule=(y,h=3)=>'<rect x="12" y="'+y+'" width="616" height="'+h+'" fill="'+ink+'"/>'
  const art=[
    ()=>type(201,'none','bold','stroke="'+ink+'" stroke-width="3" transform="translate(11 -11)"')+type(201,ink,'bold'),
    ()=>type(196,ink,'han')+rule(235,6)+'<circle cx="'+Math.min(619,640-x+18)+'" cy="37" r="12" fill="'+black+'"/>',
    ()=>type(200,ink,'mono')+rule(15)+rule(241)+'<path d="M30 4 10 15 30 26M610 230l20 11-20 11" stroke="'+ink+'" stroke-width="5" fill="none"/>',
    ()=>rule(5,9)+rule(21,2)+type(194,black,'italic')+rule(239,2)+rule(247,8),
    ()=>'<rect x="2" y="10" width="636" height="240" fill="'+ink+'"/>'+type(200,'#faf9f4','bold')+'<path d="M2 130H638" stroke="'+black+'" stroke-width="3" opacity=".4"/>',
    ()=>'<g transform="rotate(-3 320 130)">'+type(195,ink,'serif')+'<path d="M20 215H620M20 225H475" stroke="'+black+'" stroke-width="4"/></g>'
  ][index]()
  return {ink,composition:presets[index],art,w:640,h:260,marks:[],inserts:{}}
}

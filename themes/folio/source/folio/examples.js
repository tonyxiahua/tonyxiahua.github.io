'use strict'
// These controls illustrate the original article examples, entirely on the page.
for (const range of document.querySelectorAll('.calculation input')) {
  const output = range.closest('.calculation').querySelector('output')
  function compute() {
    const value = Number(range.value)
    if (range.id === 'degree') {
      const celsius = Number(((value-32)*5/9).toFixed(1))
      output.textContent = value+' °F '+((value-32)%9===0 ? '=' : '≈')+' '+celsius+' °C'
    } else {
      const total = value*10
      const hours = Math.floor(total/60)
      const rest = total%60
      output.textContent = value+' 分钟 × 10 = '+(hours ? hours+' 小时 ' : '')+(rest ? rest+' 分' : '')
    }
    range.setAttribute('aria-valuetext',output.textContent)
  }
  range.addEventListener('input',compute)
  compute()
}
const palindrome = document.querySelector('.order')
if (palindrome) {
  const swap = palindrome.querySelector('button')
  const name = palindrome.querySelector('b')
  const [queue, stack] = palindrome.querySelectorAll('output')
  swap.onclick = () => {
    const word = name.textContent==='LEVEL' ? 'LEVER' : 'LEVEL'
    const rev = [...word].reverse().join('')
    name.textContent = queue.textContent = word
    stack.textContent = rev
    swap.textContent = '换成 '+(word==='LEVEL' ? 'LEVER' : 'LEVEL')
    palindrome.querySelector('strong').textContent = word===rev?'两个方向相同':'第一个字母就不同，L 和 R'
  }
}
const lampDemo = document.querySelector('.lamp button')
if (lampDemo) {
  lampDemo.onclick = () => {
    const on = lampDemo.getAttribute('aria-pressed')!=='true'
    lampDemo.textContent = '灯带示意　'+(on?'ON':'OFF')
    lampDemo.setAttribute('aria-pressed',String(on))
  }
}
const pulse = document.querySelector('.pulse')
if (pulse) {
  const [on,off]=pulse.querySelectorAll('b')
  pulse.querySelector('button').onclick = () => {
    const reverse=pulse.classList.toggle('reversed')
    on.textContent = reverse?'亮 900 ms':'亮 100 ms'
    off.textContent = reverse?'灭 100 ms':'灭 900 ms'
  }
}

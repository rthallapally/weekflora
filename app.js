const $ = id => document.getElementById(id)
const storageKey = 'weekflora.v1'
let selected = new Date()
let state = {version:1, name:'', habits:['Drink water','Take a walk','Read'].map(text => ({text,days:[]})), tasks:[], notes:{}}
let locked = false
try {
  const raw = localStorage.getItem(storageKey)
  if (raw !== null) {
    const data = JSON.parse(raw)
    if (!valid(data)) throw Error()
    state = data
  }
} catch {
  locked = true
  $('status').textContent = 'Cannot load · saving paused'
}
function save() {
  try {
    if (locked) throw Error()
    localStorage.setItem(storageKey, JSON.stringify(state))
    $('status').textContent = '✓ Saved locally'
  } catch {
    $('status').textContent = 'Unsaved · export a copy'
  }
}
function update() {
  save()
  render()
}
function format(date, options) {
  return date.toLocaleDateString('en-US',options)
}
function paint(count) {
  // Each flower uses a stable position, so adding one doesn't move the others.
  $('plants').innerHTML = Array.from({length:Math.min(count,120)}, (_,i) => {
    const x = 36+(i*229)%930
    const y = 216+(i*11)%23
    const color = ['#ffd1dc','#fff8e2','#e8d3ff','#ffafc2'][i%4]
    return `<g transform="translate(${x} ${y})">
      <path d="M0 0Q-2 -15 0 -27M0 -6Q-13 -6 -12 -16Q0 -16 0 -6" stroke="#396b5b" stroke-width="2" fill="#468268"/>
      <g fill="${color}">${[0,72,144,216,288].map(a=>`<ellipse cy="-35" rx="6" ry="8" transform="rotate(${a} 0 -27)"/>`).join('')}</g>
      <circle cy="-27" r="5" fill="#f6b955"/></g>`
  }).join('')
}
function row(item,habit) {
  const line = document.createElement('div')
  line.className = 'entry'
  const label = document.createElement('label')
  const box = document.createElement('input')
  box.type = 'checkbox'
  box.checked = habit ? item.days.includes(key(selected)) : item.done
  box.onchange = () => {
    if (habit) toggle(item,selected)
    else item.done = box.checked
    save()
    renderCalendar()
  }
  label.append(box, item.text)
  const remove = document.createElement('button')
  remove.textContent = '×'
  remove.setAttribute('aria-label','Remove '+item.text)
  remove.onclick = () => {
    if (habit && !confirm('Delete this habit and all its check-ins?')) return
    const list = habit ? state.habits : state.tasks
    list.splice(list.indexOf(item),1)
    update()
  }
  line.append(label,remove)
  return line
}
function renderCalendar() {
  const week = weekOf(selected)
  const short = d => format(d,{month:'short',day:'numeric'})
  $('range').textContent = short(week[0])+(week[0].getFullYear()!==week[6].getFullYear()?', '+week[0].getFullYear():'')+' – '+short(week[6])+', '+week[6].getFullYear()
  const total = week.reduce((sum,d)=>sum+blooms(state,d),0)
  $('flowers').textContent = total ? total+' bloom'+(total===1?'':'s')+' this week' : 'Check off a habit to grow your first flower.'
  paint(total)
  $('week').replaceChildren(...week.map(date => {
    const button = document.createElement('button')
    const n = blooms(state,date)
    button.innerHTML = format(date,{weekday:'short'})+'<strong>'+date.getDate()+'</strong>'+(n?'✿ '+n:'·')
    button.setAttribute('aria-pressed',key(date)===key(selected))
    button.onclick = () => { selected=date; render() }
    return button
  }))
}
function greet() {
  $('greeting').textContent = 'Hello, '+(state.name.trim() || 'there')
}
function render() {
  greet()
  renderCalendar()
  $('name').value = state.name
  $('date').textContent = format(selected,{weekday:'long',month:'long',day:'numeric'})
  $('date').nextElementSibling.textContent = key(selected)===key(new Date())?'Today’s plan':'Day plan'
  $('tasks').replaceChildren(...state.tasks.filter(t=>t.date===key(selected)).map(t=>row(t,false)))
  $('habits').replaceChildren(...state.habits.map(h=>row(h,true)))
  $('note').value = state.notes[key(selected)] || ''
}
for (const kind of ['habit','task']) {
  $(kind).onsubmit = event => {
    event.preventDefault()
    const input = $(kind).querySelector('input')
    const text = input.value.trim()
    if (!text) return
    if (kind==='task') state.tasks.push({text,date:key(selected),done:false})
    else state.habits.push({text,days:[]})
    input.value=''
    update()
  }
}
$('name').oninput = e => { state.name=e.target.value; greet(); save() }
$('note').oninput = e => { state.notes[key(selected)]=e.target.value; save() }
$('prev').onclick = () => { selected=shift(selected,-7); render() }
$('next').onclick = () => { selected=shift(selected,7); render() }
$('today').onclick = () => { selected=new Date(); render() }
$('backup').onclick = () => {
  const link = document.createElement('a')
  link.download = 'weekflora-'+key(new Date())+'.json'
  link.href = URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
$('restore').onclick = () => $('file').click()
$('file').onchange = async event => {
  const input = event.target
  if (!input.files.length) return
  try {
    const data = JSON.parse(await input.files[0].text())
    if (!valid(data)) throw Error()
    if (confirm('Replace all current entries with this Weekflora backup?')) {
      state=data
      locked=false
      update()
    }
  } catch { alert('Choose a valid Weekflora JSON backup.') }
  input.value=''
}
render()


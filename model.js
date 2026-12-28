// Calendar keys use local dates. UTC conversion can shift a late evening to tomorrow.
function key(date) {
  const two = n => String(n).padStart(2, '0')
  return [date.getFullYear(), two(date.getMonth()+1), two(date.getDate())].join('-')
}
function shift(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()+days, 12)
}
function weekOf(date) {
  const monday = shift(date, -((date.getDay()+6)%7))
  return Array.from({length:7}, (_,i) => shift(monday,i))
}
function blooms(state, date) {
  return state.habits.filter(h => h.days.includes(key(date))).length
}
function toggle(habit, date) {
  const day = key(date)
  if (habit.days.includes(day)) habit.days = habit.days.filter(d => d !== day)
  else habit.days.push(day)
}
function valid(s) {
  const strings = a => Array.isArray(a) && a.every(x => typeof x === 'string')
  return s?.version === 1 && typeof s.name === 'string' &&
    Array.isArray(s.habits) && s.habits.every(h => typeof h?.text === 'string' && strings(h.days)) &&
    Array.isArray(s.tasks) && s.tasks.every(t => typeof t?.text === 'string' && typeof t.date === 'string' && typeof t.done === 'boolean') &&
    s.notes && typeof s.notes === 'object' && !Array.isArray(s.notes) && strings(Object.values(s.notes))
}
if (typeof module !== 'undefined') module.exports = {key,shift,weekOf,blooms,toggle,valid}

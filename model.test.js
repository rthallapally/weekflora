const test = require('node:test')
const assert = require('node:assert/strict')
const {key,weekOf,toggle,blooms,valid} = require('./model.js')
test('Monday through Sunday across a new year',()=>{
  const days=weekOf(new Date(2027,0,3))
  assert.equal(key(days[0]),'2026-12-28')
  assert.equal(key(days[6]),'2027-01-03')
})
test('local late evenings keep the same date',()=>{
  assert.equal(key(new Date(2028,1,29,23,59)),'2028-02-29')
})
test('undo on one date preserves other dates',()=>{
  const h={days:[]}, state={habits:[h]}
  const a=new Date(2027,0,1), b=new Date(2027,0,2)
  toggle(h,a); toggle(h,b); toggle(h,a)
  assert.equal(blooms(state,a),0)
  assert.equal(blooms(state,b),1)
})
test('reject malformed backups',()=>{
  const state={version:1,name:'',notes:{},tasks:[],habits:[]}
  assert.ok(valid(state))
  assert.ok(!valid({...state,habits:[null]}))
  assert.ok(!valid({...state,tasks:[{}]}))
})

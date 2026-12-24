import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {choose,guide} from './coach.js'
import {analyze} from './marks.js'
const data=JSON.parse(readFileSync('levels.json'))
const ratings=JSON.parse(readFileSync('difficulty.json'))
assert.equal(new Set(ratings.map(r=>r.id)).size,100)
assert(ratings.every((r,i)=>!i||r.score>=ratings[i-1].score))
let steps=0
for(const {grid,given,cats} of data){
  const n=grid.length,cells=Array(n*n).fill(0),gold={}
  for(const r of given)cells[r*n+cats[r]]=2
  let focus=-1
  while(cells.filter(v=>v===2).length<n){
    const before=cells.slice()
    const s=choose(grid,cells,{},gold,focus)
    assert(s)
    for(const t of [(a,b)=>a,(a,b)=>b]){
      const stages=guide(grid,cells,s,t)
      assert.equal(stages.length,4)
      assert.equal(stages[3].point,s.i)
      assert(stages.every(st=>st.glow.length&&!st.text.includes('undefined')))
    }
    assert.deepEqual(cells,before)
    focus=s.i
    assert.equal(cells[focus],0)
    assert.equal(!!s.place,cats[Math.floor(focus/n)]===focus%n)
    cells[focus]=s.place?2:1
    if(s.rank>1)gold[focus]=true
    steps++
  }
}
const {grid}=data[11], a=Array(36).fill(0)
a[9]=2
for(const s of analyze(grid,a).steps)if(s.kind==='direct')a[s.i]=1
const proof=analyze(grid,a).proofs[25]
assert.equal(proof.kind,'common')
assert.deepEqual(proof.source,[20,26,32])
console.log('Verified',steps,'guided actions across all 100 boards')
assert.equal(choose(grid,a,{}, {},14).i,25)

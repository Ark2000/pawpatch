import assert from 'node:assert/strict'
import {ink,marks} from './marks.js'
const grid=[[1,2,2,2,3],[1,1,2,2,3],[1,2,2,2,2],[1,4,0,0,0],[1,4,0,0,0]]
const cells=Array(25).fill(1)
cells[7]=2
const colors=marks(grid,cells,{})
for(const i of [5,22,1,13,14])assert.equal(colors[i],ink.green)
assert.equal(colors[0],ink.gold)
assert.equal(colors[7],0)
assert.equal(marks(grid,cells,{4:true})[0],ink.green)
for(const v of [1,2]){
  cells[4]=v
  assert.equal(marks(grid,cells,{4:true})[4],ink.red)
}
import {readFileSync} from 'node:fs'
assert.equal(colors[23],ink.pencil)
const levels=JSON.parse(readFileSync('levels.json'))
for(const {grid,cats} of levels){
  const n=grid.length
  const positions=cats.map((c,r)=>r*n+c)
  // Try every subset of revealed cats, including partial clues.
  for(let mask=0;mask<1<<n;mask++){
    const a=Array(n*n).fill(1)
    positions.forEach((i,j)=>{if(mask&(1<<j))a[i]=2})
    const result=marks(grid,a,{})
    for(const i of positions)assert.equal(result[i],a[i]===2?0:ink.pencil)
  }
}
const earned={0:true}
assert.equal(marks(grid,cells,{4:true},earned)[0],ink.gold)
cells[0]=0
assert.equal(marks(grid,cells,{4:true},earned)[0],0)
cells[0]=1
assert.equal(marks(grid,cells,{4:true},earned)[0],ink.gold)

// Level 25: the bottom red square must be explicitly crossed out first.
const g=levels[24].grid
const board=Array(49).fill(0)
board[28]=2
board[18]=1
assert.equal(marks(g,board,{})[18],ink.pencil)
board[33]=1
assert.equal(marks(g,board,{})[33],ink.green)
assert.equal(marks(g,board,{})[18],ink.gold)
board[33]=0
assert.equal(marks(g,board,{})[18],ink.pencil)

import {complete} from './completion.js'
for(const i of [0,2,12]){
  const a=Array(25).fill(1),earned={}
  a[i]=2
  a[i+1]=0
  assert.deepEqual(complete(a,5,earned),['column'])
  a[i+1]=1
  assert.deepEqual(complete(a,5,earned),['row','ring'])
  assert.deepEqual(complete(a,5,earned),[])
}

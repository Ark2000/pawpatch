import assert from 'node:assert/strict'
import {ink,marks} from './marks.js'
const grid=[[1,2,2,2,3],[1,1,2,2,3],[1,2,2,2,2],[1,4,0,0,0],[1,4,0,0,0]]
const cells=Array(25).fill(1)
cells[7]=2
const colors=marks(grid,cells,{})
for(const i of [5,22,1,13,14])assert.equal(colors[i],ink.green)
assert.equal(colors[0],ink.pencil)
assert.equal(colors[7],0)
assert.equal(marks(grid,cells,{4:true})[0],ink.green)
for(const v of [1,2]){
  cells[4]=v
  assert.equal(marks(grid,cells,{4:true})[4],ink.red)
}

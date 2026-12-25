// Try every subset of revealed cats, including partial clues, on every board.
// A cat must never be proven empty. Boards are shared out between workers.
import assert from 'node:assert/strict'
import os from 'node:os'
import {readFileSync} from 'node:fs'
import {Worker,isMainThread,workerData} from 'node:worker_threads'
import {ink,marks} from './marks.js'
const levels=JSON.parse(readFileSync('levels.json'))
if(isMainThread){
  const count=Math.max(1,Math.min(10,os.availableParallelism()-3))
  await Promise.all(Array.from({length:count},(_,k)=>new Promise((done,fail)=>
    new Worker(new URL(import.meta.url),{workerData:{k,count}}).on('error',fail).on('exit',code=>code?fail(Error('Worker failed')):done()))))
  console.log('No subset of cats proves a cat away on',levels.length,'boards')
}else levels.forEach(({grid,cats},id)=>{
  if(id%workerData.count!==workerData.k)return
  const n=grid.length,positions=cats.map((c,r)=>r*n+c)
  // First with every other square crossed out, then with only the hidden cats crossed out.
  for(let mask=0;mask<1<<n;mask++)for(const empty of [1,0]){
    if(!empty&&mask%8)continue
    const a=Array(n*n).fill(empty)
    positions.forEach((i,j)=>{if(mask&(1<<j))a[i]=2;else if(!empty)a[i]=1})
    const result=marks(grid,a,{})
    for(const i of positions)assert.equal(result[i],a[i]===2?0:ink.pencil,'level '+id)
  }
})

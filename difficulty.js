import {analyze} from './marks.js'
import fs from 'node:fs'

// Count waves of the easiest available technique, not backtracking nodes.
// All actions within a wave have an independent proof on the same board.
export function rate({grid,given,cats}){
  const n=grid.length, cells=Array(n*n).fill(0),gold={}
  for(const y of given)cells[y*n+cats[y]]=2
  let depth=0,longest=0,effort=0,bottleneck=0
  const trace=[]
  while(cells.filter(v=>v===2).length<n){
    const {steps}=analyze(grid,cells,{},gold)
    if(!steps.length)return null
    const rank=Math.min(...steps.map(s=>s.rank))
    const moves=new Map(steps.filter(s=>s.rank===rank).map(s=>[s.i,s]))
    trace.push(rank)
    if(rank===1)depth=0
    if(rank>1){
      longest=Math.max(longest,++depth)
      bottleneck+=rank/Math.sqrt(moves.size)
    }
    effort+=[0,1,3,5,10,15][rank]+moves.size*.055
    for(const s of moves.values()){
      cells[s.i]=s.place?2:1
      if(rank>1)gold[s.i]=true
    }
  }
  // Check the completed derivation against the solution only after solving.
  if(cats.some((c,y)=>cells[y*n+c]!==2))throw Error('Invalid proof')
  const peak=Math.max(...trace)
  const edges=grid.flat().filter((k,i)=>i>=n&&grid[Math.floor(i/n)-1][i%n]!==k).length+
    grid.reduce((sum,row)=>sum+row.filter((k,x)=>x&&k!==row[x-1]).length,0)
  const score=Math.round(peak*12+longest*9+effort+bottleneck*3+n*3+edges*.18)
  return {score,peak,longest,trace:trace.join('')}
}
const generating=process.argv.includes('--generate')
const levels=JSON.parse(fs.readFileSync(generating?0:'levels.json','utf8'))
const records=levels.map((p,id)=>({id,rating:rate(p)}))
if(generating){
  const result=[]
  for(const [offset,count] of [8,12,15,16,17,16,16].entries()){
    const pool=records.filter(x=>x.rating&&levels[x.id].grid.length===offset+5)
      .sort((a,b)=>a.rating.score-b.rating.score)
    if(pool.length<count)throw Error('Need more human-solvable candidates at size '+(offset+5))
    for(let j=0;j<count;j++)result.push(levels[pool[Math.round(j*(pool.length-1)/(count-1))].id])
  }
  fs.writeFileSync('levels.json',JSON.stringify(result))
}else{
  if(records.some(x=>!x.rating))throw Error('A puzzle requires guessing')
  const sorted=records.sort((a,b)=>a.rating.score-b.rating.score||a.id-b.id)
  fs.writeFileSync('difficulty.json',JSON.stringify(sorted.map(({id,rating})=>({id,...rating})),null,2)+'\n')
  console.log('Difficulty range',sorted[0],sorted.at(-1))
}

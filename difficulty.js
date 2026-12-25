import {analyze} from './marks.js'

// The name of a technique, as listed for a level.
export const skill=s=>s.kind!=='joint'?s.kind:s.form==='band'?'band':s.size===2?'pair':s.size===3?'triple':'many'

// Count waves of the easiest available technique, not backtracking nodes.
// All actions within a wave have an independent proof on the same board.
export function rate({grid,given,cats}){
  const n=grid.length, cells=Array(n*n).fill(0),gold={}
  for(const y of given)cells[y*n+cats[y]]=2
  let depth=0,longest=0,effort=0,bottleneck=0
  const trace=[],needs=new Set()
  while(cells.filter(v=>v===2).length<n){
    const {steps}=analyze(grid,cells,{},gold)
    if(!steps.length)return null
    const rank=Math.min(...steps.map(s=>s.rank))
    const moves=new Map(steps.filter(s=>s.rank===rank).map(s=>[s.i,s]))
    trace.push(rank)
    if(rank>1)for(const s of moves.values())needs.add(skill(s))
    if(rank===1)depth=0
    if(rank>1){
      longest=Math.max(longest,++depth)
      bottleneck+=rank/Math.sqrt(moves.size)
    }
    effort+=[0,1,3,5,10,15,20,26][rank]+moves.size*.055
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
  return {score,peak,longest,trace:trace.join(''),needs:[...needs]}
}

export const ink={pencil:0x694337, green:0x00833c, red:0xe01839, gold:0xffc51c}

function clash(a,b){
  return a.r===b.r||a.c===b.c||a.k===b.k||
    (Math.abs(a.r-b.r)===1&&Math.abs(a.c-b.c)===1)
}

// For each subset of patches occupying exactly as many lines, reserve those
// lines for them. The complementary set handles lines locked to patches.
function locks(groups,axis,candidates,result){
  const count=groups.length
  const masks=groups.map(group=>group.reduce((m,v)=>m|(1<<v[axis]),0))
  const sizes=new Uint8Array(1<<count), lines=new Uint16Array(1<<count)
  for(let mask=1;mask<lines.length;mask++){
    const rest=mask&(mask-1)
    sizes[mask]=sizes[rest]+1
    const set=lines[mask]=lines[rest]|masks[31-Math.clz32(mask^rest)]
    if(sizes[mask]!==sizes[set])continue
    for(const cell of candidates){
      if(!(mask&(1<<cell.k))&&(set&(1<<cell[axis])))result[cell.i]=ink.gold
    }
  }
}

function classify(grid,known,state,gold){
  const n=grid.length
  const cells=grid.flat().map((k,i)=>({i,k,r:Math.floor(i/n),c:i%n}))
  const result=cells.map(()=>ink.pencil)
  const groups=Array.from({length:n*3},()=>[])
  const candidates=[]
  for(const v of cells){
    const direct=known.some(i=>clash(v,cells[i]))
    if(direct)result[v.i]=ink.green
    // An unmarked square stays in every candidate group, even when the
    // player could already rule it out. Pencil guesses are never premises.
    if(state[v.i]===1&&!known.includes(v.i)&&(direct||gold[v.i]))continue
    if(!direct)candidates.push(v)
    groups[v.k].push(v)
    groups[n+v.r].push(v)
    groups[2*n+v.c].push(v)
  }
  // No placement in a required group could coexist with this square.
  for(const v of candidates){
    if(groups.some(g=>g.length&&g.every(w=>v!==w&&clash(v,w))))result[v.i]=ink.gold
  }
  for(const axis of ['r','c'])locks(groups.slice(0,n),axis,candidates,result)
  return result
}

let cache
export function marks(grid,cells,red,gold={}){
  // Never promote a guess to a premise. Reuse deductions throughout a drag.
  const known=[]
  cells.forEach((v,i)=>{if(v===2||red[i])known.push(i)})
  const key=known.join(',')+'|'+cells.join('')+'|'+Object.keys(gold).join(',')
  if(cache?.grid!==grid||cache.key!==key)cache={grid,key,result:classify(grid,known,cells,gold)}
  return cells.map((v,i)=>{
    if(red[i])return ink.red
    if(v!==1)return 0
    return gold[i]?ink.gold:cache.result[i]
  })
}

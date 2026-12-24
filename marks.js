export const ink={pencil:0x694337, green:0x00833c, red:0xe01839, gold:0xffc51c}

function clash(a,b){
  return a.r===b.r||a.c===b.c||a.k===b.k||
    (Math.abs(a.r-b.r)===1&&Math.abs(a.c-b.c)===1)
}

// A subset of k patches confined to k rows or columns reserves those lines.
function locks(groups,axis,candidates,offer){
  const n=groups.length
  const masks=groups.map(group=>group.reduce((m,v)=>m|(1<<v[axis]),0))
  const sizes=new Uint8Array(1<<n), lines=new Uint16Array(1<<n)
  for(let mask=1;mask<lines.length;mask++){
    const rest=mask&(mask-1)
    sizes[mask]=sizes[rest]+1
    const set=lines[mask]=lines[rest]|masks[31-Math.clz32(mask^rest)]
    if(sizes[mask]!==sizes[set]||sizes[mask]<2||sizes[mask]>n-2)continue
    let proof
    for(const cell of candidates){
      if((mask&(1<<cell.k))||!(set&(1<<cell[axis])))continue
      proof??={kind:'joint',rank:sizes[mask]===2?4:5,axis,
        groups:groups.flatMap((_,k)=>mask&(1<<k)?[k]:[]),
        source:groups.filter((_,k)=>mask&(1<<k)).flat().map(v=>v.i)}
      offer(cell.i,proof)
    }
  }
}

// This module receives only visible board information. Empty cells and
// tentative pencil marks stay in the candidate sets until explicitly proved.
function classify(grid,known,state,gold){
  const n=grid.length
  const cells=grid.flat().map((k,i)=>({i,k,r:Math.floor(i/n),c:i%n}))
  const groups=Array.from({length:n*3},()=>[])
  const candidates=[],steps=[],proofs=[]
  const offer=(i,proof)=>{
    if(!proofs[i]||proofs[i].rank>proof.rank)proofs[i]=proof
  }
  for(const v of cells){
    const cat=known.find(i=>clash(v,cells[i]))
    if(cat!==undefined&&!known.includes(v.i)){
      if(state[v.i]!==1)steps.push({kind:'direct',rank:0,i:v.i,source:[cat]})
      offer(v.i,{kind:'direct',rank:0,source:[cat]})
    }
    if(state[v.i]===1&&!known.includes(v.i)&&(cat!==undefined||gold[v.i]))continue
    if(cat===undefined)candidates.push(v)
    groups[v.k].push(v)
    groups[n+v.r].push(v)
    groups[2*n+v.c].push(v)
  }
  for(const [id,g] of groups.entries()){
    if(g.length===1&&!known.includes(g[0].i)&&!proofs[g[0].i])
      steps.push({kind:'single',rank:1,i:g[0].i,groups:[id],source:[g[0].i],place:true})
    if(!g.length||g.some(w=>known.includes(w.i)))continue
    for(const v of candidates){
      if(!g.every(w=>v!==w&&clash(v,w)))continue
      const axis=['r','c','k'].find(d=>g.every(w=>v[d]===w[d]))
      offer(v.i,{kind:axis?'lock':'common',rank:axis?2:3,axis,
        groups:[id],source:g.map(w=>w.i)})
    }
  }
  for(const axis of ['r','c'])locks(groups.slice(0,n),axis,candidates,offer)
  proofs.forEach((proof,i)=>{if(proof.rank>0)steps.push({...proof,i})})
  return {proofs,steps,groups:groups.map(g=>g.map(v=>v.i))}
}

let cache
export function analyze(grid,cells,red={},gold={}){
  const known=[]
  cells.forEach((v,i)=>{if(v===2||red[i])known.push(i)})
  const key=known.join(',')+'|'+cells.join('')+'|'+Object.keys(gold).join(',')
  if(cache?.grid!==grid||cache.key!==key)cache={grid,key,result:classify(grid,known,cells,gold)}
  return cache.result
}
export function marks(grid,cells,red,gold={}){
  const {proofs}=analyze(grid,cells,red,gold)
  return cells.map((v,i)=>{
    if(red[i])return ink.red
    if(v!==1)return 0
    if(gold[i])return ink.gold
    return !proofs[i]?ink.pencil:proofs[i].rank===0?ink.green:ink.gold
  })
}

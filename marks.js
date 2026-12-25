export const ink={pencil:0x694337, green:0x00833c, red:0xe01839, gold:0xffc51c}

function clash(a,b){
  return a.r===b.r||a.c===b.c||a.k===b.k||
    (Math.abs(a.r-b.r)===1&&Math.abs(a.c-b.c)===1)
}

const bits=x=>{let k=0;for(;x;x&=x-1)k++;return k}
const subsets=Array.from({length:12},(_,m)=>
  Array.from({length:1<<m},(_,x)=>x).filter(x=>bits(x)>1).sort((x,y)=>bits(x)-bits(y)))

// Joint reasoning compares colors with rows or columns. Three views of it are
// offered, and the smallest one wins, because that is the one people can spot:
//   colors: k colors only fit in k lines, so other colors leave those lines
//   lines:  k lines only hold k colors, so those colors leave all other lines
//   band:   neighboring lines hold as many whole colors as there are lines
function joint(groups,axis,candidates,known,offer){
  const n=groups.length/3,base=axis==='r'?n:2*n
  const open=(from,to)=>Array.from({length:to-from},(_,j)=>from+j)
    .filter(id=>groups[id].length&&!groups[id].some(v=>known.includes(v.i)))
  const views=[
    {form:'colors',ids:open(0,n),own:'k',other:axis},
    {form:'lines',ids:open(base,base+n),own:axis,other:'k'}
  ].map(view=>({...view,masks:view.ids.map(id=>groups[id].reduce((m,v)=>m|1<<v[view.other],0))}))
  const m=views[0].ids.length
  if(views[1].ids.length!==m)return
  const start=base
  for(const set of subsets[m])for(const {form,ids,own,other,masks} of views){
    const size=bits(set)
    if(size>=m)continue
    let reach=0
    for(let j=0;j<m;j++)if(set&1<<j)reach|=masks[j]
    if(bits(reach)!==size)continue
    const mine=ids.filter((_,j)=>set&1<<j),inside=mine.reduce((x,id)=>x|1<<(id%n),0)
    let proof
    for(const v of candidates){
      if(inside&1<<v[own]||!(reach&1<<v[other]))continue
      proof??={kind:'joint',form,rank:size===2?4:size===3?5:7,axis,size,groups:mine,
        source:mine.flatMap(id=>groups[id].map(w=>w.i))}
      offer(v.i,proof)
    }
  }
  // Bands along an edge of the board are the easiest to see, so they go first.
  const spans=groups.slice(0,n).map(g=>[Math.min(...g.map(v=>v[axis])),Math.max(...g.map(v=>v[axis]))])
  const bands=[]
  for(let lo=0;lo<n;lo++)for(let hi=lo+1;hi<n;hi++)if(hi-lo<n-1)bands.push([lo,hi])
  bands.sort((x,y)=>(x[0]>0&&x[1]<n-1)-(y[0]>0&&y[1]<n-1)||x[1]-x[0]-y[1]+y[0])
  for(const [lo,hi] of bands){
    const mine=spans.flatMap(([from,to],k)=>from>=lo&&to<=hi?[k]:[]),size=hi-lo+1
    if(mine.length!==size)continue
    let proof
    for(const v of candidates){
      if(v[axis]<lo||v[axis]>hi||mine.includes(v.k))continue
      proof??={kind:'joint',form:'band',rank:5,axis,size,lo,hi,groups:mine,
        lines:Array.from({length:size},(_,j)=>start+lo+j),
        source:mine.flatMap(id=>groups[id].map(w=>w.i))}
      offer(v.i,proof)
    }
  }
}

// Try a cat on one square. When two colors, rows or columns are then left with
// options that all exclude each other, the square must stay empty.
function squeeze(groups,candidates,known,proofs,offer){
  const n=groups.length/3
  const open=groups.map(g=>g.length>0&&!g.some(v=>known.includes(v.i)))
  for(const v of candidates){
    if(proofs[v.i])continue
    let best
    for(let type=0;type<3;type++){
      const own='krc'[type],rest=[]
      for(let id=type*n;id<type*n+n;id++){
        if(!open[id]||v[own]===id%n)continue
        const left=groups[id].filter(w=>!clash(v,w))
        // Longer lists only count when they share a line, which is easy to see.
        const line=['r','c','k'].find(d=>d!==own&&left.every(w=>w[d]===left[0][d]))
        if(left.length<3||line)rest.push({id,left,line})
      }
      for(let x=0;x<rest.length;x++)for(let y=x+1;y<rest.length;y++){
        const A=rest[x],B=rest[y],total=A.left.length+B.left.length
        const together=['r','c','k'].find(d=>d!==own&&[...A.left,...B.left].every(w=>w[d]===A.left[0][d]))
        if(!together&&(total>3||!A.left.every(p=>B.left.every(q=>clash(p,q)))))continue
        const weight=total+(together?0:2)+groups[A.id].length*.1+groups[B.id].length*.1
        if(!best||weight<best.weight)best={weight,ids:[A.id,B.id],left:[...A.left,...B.left],together}
      }
    }
    if(best)offer(v.i,{kind:'squeeze',rank:6,groups:best.ids,left:best.left.map(w=>w.i),together:best.together,
      source:best.ids.flatMap(id=>groups[id].map(w=>w.i))})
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
  for(const axis of ['r','c'])joint(groups,axis,candidates,known,offer)
  squeeze(groups,candidates,known,proofs,offer)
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

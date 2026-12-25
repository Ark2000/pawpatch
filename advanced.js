// Makes levels 101 to 200: no given cats, and every band of twenty needs its
// own technique. A board starts from random patches. Borders are redrawn until
// the solution is unique, then nudged until the required reasoning is needed.
// Each level has its own seed, so the result does not depend on timing.
import fs from 'node:fs'
import os from 'node:os'
import {Worker,isMainThread,parentPort} from 'node:worker_threads'
import {rate} from './difficulty.js'

const has=(r,...names)=>names.some(name=>r.needs.includes(name))
const times=(r,ranks)=>[...r.trace].filter(k=>ranks.includes(k)).length
// How close a rating is to its band, from 0 to 1. Too hard counts as a miss.
const bands=[
  r=>r.peak>3?-1:Math.min(times(r,'3'),3)/3,
  r=>r.peak>4?-1:Math.min(times(r,'4'),2)/2*.8+(times(r,'3')?.2:0),
  r=>r.peak>5?-1:(Math.min(times(r,'5'),1)*3+Math.min(times(r,'34'),2))/5,
  r=>r.peak>6||has(r,'triple','band')?-1:(Math.min(times(r,'6'),2)*2+Math.min(times(r,'34'),1))/5,
  r=>r.peak>6?-1:(Math.min(times(r,'6'),2)+(has(r,'triple','band')?2:0)+(has(r,'pair')?1:0)+Math.min(times(r,'3456'),6)/2)/8
]
const sizes=[7,8,9,10,11]

function random(seed){
  return ()=>{
    seed=seed+0x6d2b79f5|0
    let t=Math.imul(seed^seed>>>15,1|seed)
    t=t+Math.imul(t^t>>>7,61|t)^t
    return ((t^t>>>14)>>>0)/4294967296
  }
}
function build(seed,band,n){
  const next=random(seed),pick=list=>list[Math.floor(next()*list.length)]
  const around=Array.from({length:n*n},(_,i)=>[i%n?i-1:-1,i%n<n-1?i+1:-1,i-n,i+n].filter(j=>j>=0&&j<n*n))
  // Another solution than `cats`, or nothing.
  function rival(g,cats){
    const found=[]
    const visit=(y,cols,used)=>{
      if(y===n)return found.some((x,r)=>x!==cats[r])
      for(let x=0;x<n;x++){
        const k=1<<g[y*n+x]
        if(cols&1<<x||used&k||y&&Math.abs(x-found[y-1])<2)continue
        found[y]=x
        if(visit(y+1,cols|1<<x,used|k))return true
      }
      return false
    }
    return visit(0,0,0)?found:null
  }
  // Give a square to a neighboring patch, unless that splits or starves its own.
  function move(g,i){
    const k=g[i],to=around[i].filter(j=>g[j]!==k).map(j=>g[j])
    if(!to.length)return false
    const rest=g.flatMap((v,j)=>v===k&&j!==i?[j]:[])
    if(rest.length<3)return false
    const left=new Set(rest),todo=[rest[0]]
    left.delete(rest[0])
    while(todo.length)for(const j of around[todo.pop()])if(left.delete(j))todo.push(j)
    if(left.size)return false
    const color=pick(to)
    if(g.filter(v=>v===color).length>n*n*.34)return false
    g[i]=color
    return true
  }
  function repair(g,cats){
    for(let k=0;k<90;k++){
      const other=rival(g,cats)
      if(!other)return true
      const spots=other.flatMap((x,y)=>x===cats[y]?[]:[y*n+x])
      if(!spots.some(()=>move(g,pick(spots))))return false
    }
    return false
  }
  for(let tries=1;;tries++){
    const cats=Array.from({length:n},(_,j)=>j)
    do for(let j=n-1;j;j--){
      const k=Math.floor(next()*(j+1));[cats[j],cats[k]]=[cats[k],cats[j]]
    }while(cats.some((x,y)=>y&&Math.abs(x-cats[y-1])<2))
    let g=Array(n*n).fill(-1)
    const colors=cats.map((_,j)=>j).sort(()=>next()-.5),home=cats.map((x,y)=>y*n+x)
    home.forEach((i,y)=>{g[i]=colors[y]})
    const weight=cats.map(()=>next()**1.5+.12)
    while(g.includes(-1)){
      const i=pick(g.flatMap((v,j)=>v>=0&&around[j].some(q=>g[q]<0)?[j]:[]))
      if(next()<weight[g[i]])g[pick(around[i].filter(q=>g[q]<0))]=g[i]
    }
    if(colors.some(k=>g.filter(v=>v===k).length<3)||!repair(g,cats))continue
    const shape=g=>Array.from({length:n},(_,y)=>g.slice(y*n,y*n+n))
    const judge=g=>{
      const r=rate({grid:shape(g),given:[],cats})
      return r?bands[band](r):-1
    }
    let best=judge(g)
    for(let k=0,idle=0;k<260&&idle<90&&best<1;k++,idle++){
      const h=g.slice()
      for(let m=1+Math.floor(next()*3);m--;){
        const i=Math.floor(next()*n*n)
        if(!home.includes(i))move(h,i)
      }
      if(!repair(h,cats))continue
      const value=judge(h)
      if(value>best)idle=0
      if(value>=best){best=value;g=h}
    }
    if(best>=1)return {tries,level:{grid:shape(g),given:[],cats}}
  }
}

if(isMainThread){
  const jobs=bands.flatMap((_,band)=>sizes.flatMap(n=>[0,1,2,3].map(k=>({band,n,seed:7001+band*1000+n*20+k}))))
  const made=Array(jobs.length),begin=Date.now()
  let at=0
  await Promise.all(Array.from({length:Math.max(1,Math.min(10,os.availableParallelism()-3))},()=>new Promise((done,fail)=>{
    const worker=new Worker(new URL(import.meta.url))
    let job
    const feed=()=>{if(at<jobs.length)worker.postMessage(jobs[job=at++]);else{worker.terminate();done()}}
    worker.on('error',fail)
    worker.on('message',({tries,level})=>{
      made[job]=level
      console.log('band',jobs[job].band,'size',jobs[job].n,'tries',tries,((Date.now()-begin)/1000).toFixed(1)+'s')
      feed()
    })
    feed()
  })))
  const levels=JSON.parse(fs.readFileSync('levels.json','utf8')).slice(0,100)
  for(let band=0;band<5;band++)
    levels.push(...made.slice(band*20,band*20+20).map(p=>[p,rate(p).score]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]))
  fs.writeFileSync('levels.json',JSON.stringify(levels))
}else parentPort.on('message',({seed,band,n})=>parentPort.postMessage(build(seed,band,n)))

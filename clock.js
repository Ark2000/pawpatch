// One clock for everything that moves. Many phones refresh 90 to 144 times a
// second, which makes them hot and looks no better here. This runs at about 60
// and stops when nobody needs it. Slow motions may use every second beat, so
// they always share a frame with the others.
const jobs=new Set(),gaps=[17,17,17,17,17],least=13
let busy=false,direct=false,seen=0,last=0,beat=0,gap=17
const ask=()=>requestAnimationFrame(tick)
function tick(now){
  // Frames asked for back to back reveal how fast the screen is.
  if(direct){
    gaps.push(now-seen);gaps.shift()
    gap=[...gaps].sort((a,b)=>a-b)[2]
  }
  seen=now;direct=false
  if(now-last>=least){
    last=now;beat++
    for(const job of [...jobs]){
      jobs.delete(job)
      if(job(now,beat))jobs.add(job)
    }
    if(!jobs.size){busy=false;return}
  }
  // On a fast screen, sleep through the refreshes that are not wanted. Even an
  // empty frame costs the browser a full round of work.
  const rest=gap<least?last+(Math.ceil(least/gap)-.7)*gap-performance.now():0
  if(rest>1)setTimeout(ask,rest)
  else{direct=true;ask()}
}
// `job` is called with the time and the beat until it returns something falsy.
export function run(job){
  jobs.add(job)
  if(busy)return
  // The screen may have changed its pace meanwhile, so measure it again.
  busy=true;last=-Infinity
  gaps.fill(gap=17)
  ask()
}
// Calls `draw` with a progress from 0 to 1 over some milliseconds.
export function tween(ms,draw){
  let from
  run(now=>{
    from??=now
    const t=Math.min(1,(now-from)/ms)
    draw(t)
    return t<1
  })
}

// One clock for everything that moves. Many phones refresh 90 to 144 times a
// second, which makes them hot and looks no better here. This runs at about 60
// and stops when nobody needs it. Slow motions may skip the odd beats, so they
// always share a frame with the others.
const jobs=new Set(),gaps=[17,17,17,17,17],least=13
let busy=false,direct=false,seen=0,last=0,beat=0,gap=17,due=0,up=0,patience=15
const ask=()=>requestAnimationFrame(tick)
function tick(now){
  // Frames asked for back to back reveal how fast the screen is.
  if(direct){
    gaps.push(now-seen);gaps.shift()
    gap=[...gaps].sort((a,b)=>a-b)[2]
  }
  // A device that oversleeps stays up for a while, longer each time.
  if(due)patience=now>due+gap/2?Math.min(600,2*(up=patience)):Math.max(15,patience*.98)
  seen=now;direct=false;due=0
  if(now-last>=least){
    // Where beats are far apart, all of them are even, so slow motions stay smooth.
    beat=now-last>20?(beat|1)+1:beat+1;last=now;up--
    for(const job of [...jobs]){
      jobs.delete(job)
      if(job(now,beat))jobs.add(job)
    }
    if(!jobs.size){busy=false;return}
  }
  // On a fast screen, sleep through the refreshes that are not wanted. Even an
  // empty frame costs the browser a full round of work.
  const next=last+Math.ceil(least/gap)*gap,rest=next-.7*gap-performance.now()
  if(gap<least&&up<=0&&rest>1){due=next;setTimeout(ask,rest)}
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

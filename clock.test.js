import assert from 'node:assert/strict'
// Runs the clock against pretend screens, with callbacks and timers that come a
// little late, as they do on a real phone.
let time=0,events=[],seed=7,drowsy=0
const late=ms=>(seed=seed*16807%2147483647)/2147483647*ms
const at=(when,fn)=>{events.push({when,fn});events.sort((a,b)=>a.when-b.when)}
Object.defineProperty(globalThis,'performance',{value:{now:()=>time},configurable:true})
globalThis.setTimeout=(fn,ms)=>at(time+Math.max(1,ms)+late(1)+(late(1)<drowsy?late(80):0),fn)
let refresh=16.7,asked=0
globalThis.requestAnimationFrame=fn=>{
  asked++
  const sync=(Math.floor(time/refresh)+1)*refresh
  at(sync+late(2),()=>fn(sync))
}
function until(end){while(events.length&&events[0].when<end){const {when,fn}=events.shift();time=when;fn()}}
const {run,tween}=await import('./clock.js')
// The last number is for slow motions, which skip the odd beats.
for(const [hz,want,slow] of [[60,60,30],[120,60,30],[90,45,45],[144,72,36],[165,55,27.5],[240,60,30],[30,30,30],[40,40,40]]){
  refresh=1000/hz
  let beats=0,even=0,on=true
  run((_,beat)=>{beats++;even+=beat%2===0;return on})
  until(time+500);beats=even=asked=0
  until(time+2000)
  assert(Math.abs(beats/2-want)<=want*.05,hz+' Hz: '+beats/2+' beats a second')
  assert(Math.abs(even/2-slow)<=slow*.05,hz+' Hz: '+even/2+' slow beats a second')
  assert(asked<=beats*1.05,hz+' Hz: '+asked+' frames asked for '+beats+' beats')
  on=false;until(time+200);asked=0;until(time+500)
  assert.equal(asked,0,'the clock keeps running with nothing to do')
}
// Where timers are often late, the clock must rely on them less.
for(const hz of [90,120,180]){
  refresh=1000/hz;drowsy=.6
  let beats=0,on=true
  run(()=>{beats++;return on})
  until(time+3000);beats=0;until(time+10000)
  assert(beats/10>(hz===90?43:57),hz+' Hz with late timers: '+beats/10+' beats a second')
  on=false;drowsy=0;until(time+200)
}
// A job that asks for more while it runs must not be lost or doubled.
let left=5,calls=0
const job=()=>{calls++;if(--left)run(job)}
run(job);until(time+400);assert.equal(calls,5)
const steps=[];tween(200,p=>steps.push(p));until(time+400)
assert(steps[0]===0&&steps.at(-1)===1&&steps.every((p,i)=>!i||p>steps[i-1]))
console.log('The clock keeps to about 60 beats on every screen and stops when idle')

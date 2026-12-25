import {scale} from './tune.js'
import {room} from './voices.js'
// Quiet scenery for the ears. Noise beds move with slow oscillators, and each
// one loops after a different time. Calls are sparse and come at random. So a
// scene never audibly repeats, although everything in it is recorded once.
// Playing recordings costs a phone far less than running all those filters.
const rate=24000,fold=3,longs=[29,23,31,19,26]
const Offline=globalThis.OfflineAudioContext
const between=(a,b)=>a+Math.random()*(b-a)

function texture(ctx,seconds,fill){
  const buffer=ctx.createBuffer(1,rate*seconds,rate)
  fill(buffer.getChannelData(0))
  return buffer
}
const hiss=data=>{for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
function crackle(data){
  for(let i=0;i<data.length;i+=rate*between(.02,.32)|0){
    const loud=Math.random()**4*.9+.05,long=rate*between(.0015,.008)
    let last=0
    for(let j=0;j<long*4&&i+j<data.length;j++){
      const v=Math.random()*2-1
      data[i+j]+=(v-last)*.5*loud*Math.exp(-j/long)
      last=v
    }
  }
}
function crickets(data){
  for(let t=.2;t<data.length/rate-.2;t+=between(.55,.95)){
    const loud=between(.5,1)
    for(let k=0;k<3;k++){
      const start=(t+k*.034)*rate|0,long=rate*.019|0
      for(let j=0;j<long;j++)data[start+j]=Math.sin(j*2*Math.PI*4150/rate)*Math.sin(Math.PI*j/long)*loud
    }
  }
}

// [filter, Hz, Q, level, Hz of sway, seconds per sway, share of swell]. Each
// scene has an overall level that makes all seven equally loud.
const breeze=['bandpass',430,.5,.34,170,13,.5]
const scenes=[
  {level:.87,beds:[breeze,['bandpass',2700,.6,.03,500,11,.7]],calls:[['bird',4,11]]},
  {level:1.32,beds:[['bandpass',430,.5,.2,150,15,.5],['bandpass',760,2.6,.17,190,.83,.2],['bandpass',1550,3,.07,330,.57,.2]],calls:[['chime',7,17]]},
  {level:.56,beds:[['lowpass',560,.5,.62,330,9.1,.8],['lowpass',900,.5,.22,420,13.7,.8],['highpass',2600,.5,.022,600,9.1,.9]],calls:[]},
  {level:1.25,beds:[['bandpass',3300,.3,.075,0,19,.25],['lowpass',380,.5,.3,90,17,.3]],calls:[['drip',.35,1.7]]},
  {level:1.33,beds:[['bandpass',3300,.5,.075,900,7.3,.85],['bandpass',1800,.6,.075,500,11.9,.8],['lowpass',300,.5,.28,80,16,.5]],calls:[['bird',12,26]]},
  {level:.98,beds:[['lowpass',150,.6,.9,40,1.9,.25],['bandpass',260,1.8,.3,80,15,.6]],loops:[[crackle,7,.5],[crackle,5,.32]],calls:[]},
  {level:1.07,beds:[['lowpass',420,.5,.42,190,11.3,.75]],loops:[[crickets,5,.05],[crickets,7,.028]],calls:[['owl',19,43]]}
]


const place=k=>[-.45,.45,0][k%3]
function wire(ctx,source,gain,pan,...to){
  const side=ctx.createStereoPanner()
  side.pan.value=pan
  source.connect(gain).connect(side)
  for(const node of to)side.connect(node)
}

// The tail of a bed is folded over its beginning, so the loop has no seam.
async function bed([type,hz,q,loud,sway,period,swell],long){
  const ctx=new Offline(1,(long+fold)*rate,rate)
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  const slow=ctx.createOscillator(),width=ctx.createGain(),depth=ctx.createGain()
  source.buffer=texture(ctx,7,hiss);source.loop=true
  filter.type=type;filter.frequency.value=hz;filter.Q.value=q
  gain.gain.value=loud*(1-swell/2)
  slow.frequency.value=1/period
  width.gain.value=sway;depth.gain.value=loud*swell/2
  slow.connect(width).connect(filter.frequency)
  slow.connect(depth).connect(gain.gain)
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start();slow.start()
  const data=(await ctx.startRendering()).getChannelData(0),loop=data.slice(0,long*rate),end=fold*rate
  for(let i=0;i<end;i++)loop[i]=data[i]*Math.sqrt(i/end)+data[long*rate+i]*Math.sqrt(1-i/end)
  return loop
}
// A handful of versions of one call, side by side, each with its echo.
const takes=9,slot=4
async function cries(name,size,level){
  const ctx=new Offline(2,takes*slot*rate,rate),far=ctx.createConvolver(),near=ctx.createGain()
  const sides=room(rate),hall=ctx.createBuffer(2,sides[0].length,rate)
  sides.forEach((data,c)=>hall.copyToChannel(data,c))
  far.buffer=hall;near.gain.value=level
  near.connect(ctx.destination);far.connect(ctx.destination)
  // One soft whistle that slides between two pitches.
  function whistle(when,from,to,seconds,loud,pan){
    const osc=ctx.createOscillator(),gain=ctx.createGain(),echo=ctx.createGain()
    osc.frequency.setValueAtTime(from,when)
    osc.frequency.exponentialRampToValueAtTime(to,when+seconds)
    gain.gain.setValueAtTime(0,when)
    gain.gain.linearRampToValueAtTime(loud,when+seconds*.3)
    gain.gain.linearRampToValueAtTime(0,when+seconds)
    echo.gain.value=.9;echo.connect(far)
    wire(ctx,osc,gain,pan,near,echo)
    osc.start(when);osc.stop(when+seconds+.02)
  }
  const calls={
    bird(when){
      const base=between(2100,3100),pan=between(-.8,.8),count=2+Math.random()*3|0
      for(let k=0;k<count;k++)whistle(when+k*between(.13,.19),base*between(.95,1.2),base*between(.8,1.25),between(.06,.11),.022,pan)
    },
    drip(when){
      const hz=between(650,1500)
      whistle(when,hz,hz*1.35,.05,between(.012,.04),between(-.7,.7))
    },
    chime(when){
      const notes=scale(size).filter(m=>m>78),pan=between(-.6,.6)
      for(let k=0;k<3;k++){
        const hz=440*2**((notes[Math.random()*notes.length|0]-69)/12)
        whistle(when+k*between(.16,.4),hz,hz,1.6,.016,pan)
      }
    },
    owl(when){
      const pan=between(-.7,.7)
      whistle(when,392,370,.24,.045,pan);whistle(when+.42,392,349,.5,.05,pan)
    }
  }
  for(let k=0;k<takes;k++)calls[name](k*slot+.02)
  return ctx.startRendering()
}
export async function record(size){
  const {level,beds,loops=[],calls}=scenes[size-5]
  return {level,
    beds:await Promise.all([...beds.map((v,k)=>bed(v,longs[k])),...loops.map(([fill,,loud],k)=>{
      const data=new Float32Array(longs[beds.length+k]*rate)
      fill(data)
      return data.map(v=>v*loud)
    })]),
    calls:await Promise.all(calls.map(async([name,min,max])=>({name,min,max,takes:await cries(name,size,level)})))}
}

export function nature(ctx,out){
  const made=new Map()
  let current,shown,timer
  function hush(){
    clearInterval(timer)
    if(!current)return
    const {gain,sources}=current
    gain.gain.cancelScheduledValues(ctx.currentTime)
    gain.gain.setTargetAtTime(0,ctx.currentTime,.4)
    for(const source of sources)source.stop(ctx.currentTime+2)
    current=null
  }
  // Birds and drops vary in pitch from call to call. Chimes stay in tune.
  function plan(){
    for(const call of current.calls)while(call.next<ctx.currentTime+3){
      const source=ctx.createBufferSource()
      source.buffer=call.takes
      if(call.name!=='chime')source.playbackRate.value=between(.88,1.14)
      source.connect(current.gain)
      source.start(Math.max(call.next,ctx.currentTime),(Math.random()*takes|0)*slot,slot)
      call.next=Math.max(call.next,ctx.currentTime-1)+between(call.min,call.max)
    }
  }
  // Size 0 is silence. The last two recordings are kept for the way back.
  return async size=>{
    if(size===shown)return
    shown=size
    hush()
    if(!size||!Offline)return
    if(!made.has(size)){
      made.set(size,await record(size))
      if(made.size>2)made.delete(made.keys().next().value)
      if(shown!==size||current)return
    }
    const {level,beds,calls}=made.get(size),gain=ctx.createGain()
    gain.gain.value=0
    gain.gain.setTargetAtTime(1,ctx.currentTime,1.1)
    gain.connect(out)
    current={gain,
      calls:calls.map(call=>({...call,next:ctx.currentTime+between(1,call.max)})),
      sources:beds.map((data,k)=>{
        const source=ctx.createBufferSource(),soft=ctx.createGain(),buffer=ctx.createBuffer(1,data.length,rate)
        buffer.copyToChannel(data,0)
        source.buffer=buffer;source.loop=true
        soft.gain.value=level
        wire(ctx,source,soft,place(k),gain)
        source.start(0,Math.random()*data.length/rate)
        return source
      })}
    if(calls.length){plan();timer=setInterval(plan,1500)}
  }
}

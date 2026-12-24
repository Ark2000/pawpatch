import {scale} from './tune.js'
import {room} from './voices.js'
// Quiet scenery for the ears. Noise beds move with slow oscillators of
// unrelated periods, and calls are sparse. Each scene is recorded once into a
// loop of three quarters of a minute, because playing a loop costs a phone far
// less than running all those filters without end.
const rate=24000,long=46,fold=3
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

function compose(ctx,size){
  const {level,beds,loops=[],calls:list}=scenes[size-5]
  const out=ctx.createGain(),far=ctx.createConvolver(),sides=room(ctx.sampleRate)
  const hall=ctx.createBuffer(2,sides[0].length,ctx.sampleRate),noise=texture(ctx,5,hiss)
  sides.forEach((data,c)=>hall.copyToChannel(data,c))
  far.buffer=hall
  out.gain.value=level
  out.connect(ctx.destination);far.connect(ctx.destination)
  const spread=k=>[-.45,.45,0][k%3]
  function through(source,gain,pan,...to){
    const side=ctx.createStereoPanner()
    side.pan.value=pan
    source.connect(gain).connect(side)
    for(const node of to)side.connect(node)
  }
  beds.forEach(([type,hz,q,loud,sway,period,swell],k)=>{
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
    const slow=ctx.createOscillator(),width=ctx.createGain(),depth=ctx.createGain()
    source.buffer=noise;source.loop=true
    filter.type=type;filter.frequency.value=hz;filter.Q.value=q
    gain.gain.value=loud*(1-swell/2)
    slow.frequency.value=1/period
    width.gain.value=sway;depth.gain.value=loud*swell/2
    slow.connect(width).connect(filter.frequency)
    slow.connect(depth).connect(gain.gain)
    source.connect(filter)
    through(filter,gain,spread(k),out)
    source.start(0,Math.random()*4);slow.start()
  })
  loops.forEach(([fill,seconds,loud],k)=>{
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=texture(ctx,seconds,fill);source.loop=true
    gain.gain.value=loud
    through(source,gain,spread(k),out)
    source.start()
  })
  // One soft whistle that slides between two pitches.
  function whistle(when,from,to,seconds,loud,pan){
    const osc=ctx.createOscillator(),gain=ctx.createGain(),echo=ctx.createGain()
    osc.frequency.setValueAtTime(from,when)
    osc.frequency.exponentialRampToValueAtTime(to,when+seconds)
    gain.gain.setValueAtTime(0,when)
    gain.gain.linearRampToValueAtTime(loud,when+seconds*.3)
    gain.gain.linearRampToValueAtTime(0,when+seconds)
    echo.gain.value=.9
    echo.connect(far)
    through(osc,gain,pan,out,echo)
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
  for(const [name,min,max] of list)for(let t=between(1,max);t<long;t+=between(min,max))calls[name](t)
}
// The tail is folded over the beginning, so the loop has no seam.
export async function record(size){
  const ctx=new Offline(2,(long+fold)*rate,rate)
  compose(ctx,size)
  const all=await ctx.startRendering()
  return [0,1].map(c=>{
    const data=all.getChannelData(c),loop=data.slice(0,long*rate),end=fold*rate
    for(let i=0;i<end;i++)loop[i]=data[i]*Math.sqrt(i/end)+data[long*rate+i]*Math.sqrt(1-i/end)
    return loop
  })
}

export function nature(ctx,out){
  const made=new Map()
  let current,shown
  function hush(){
    if(!current)return
    current.gain.gain.cancelScheduledValues(ctx.currentTime)
    current.gain.gain.setTargetAtTime(0,ctx.currentTime,.4)
    current.source.stop(ctx.currentTime+2)
    current=null
  }
  // Size 0 is silence. The last few recordings are kept for the way back.
  return async size=>{
    if(size===shown)return
    shown=size
    hush()
    if(!size||!Offline)return
    if(!made.has(size)){
      const sides=await record(size),loop=ctx.createBuffer(2,long*rate,rate)
      sides.forEach((data,c)=>loop.copyToChannel(data,c))
      made.set(size,loop)
      if(made.size>2)made.delete(made.keys().next().value)
      if(shown!==size||current)return
    }
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=made.get(size);source.loop=true
    gain.gain.value=0
    gain.gain.setTargetAtTime(1,ctx.currentTime,1.1)
    source.connect(gain).connect(out)
    source.start(0,Math.random()*long)
    current={source,gain}
  }
}

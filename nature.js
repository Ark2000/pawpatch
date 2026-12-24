import {scale} from './tune.js'
// Quiet scenery for the ears. Noise beds move with slow oscillators of
// unrelated periods, so a scene never audibly repeats. Calls are sparse.
const rate=22050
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

export function nature(ctx,out,space){
  let noise,current,shown,timer
  function bed([type,hz,q,level,sway,period,swell],to,pan){
    noise??=texture(ctx,5,hiss)
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
    const slow=ctx.createOscillator(),width=ctx.createGain(),depth=ctx.createGain(),side=ctx.createStereoPanner()
    source.buffer=noise;source.loop=true
    filter.type=type;filter.frequency.value=hz;filter.Q.value=q
    gain.gain.value=level*(1-swell/2)
    slow.frequency.value=1/period
    width.gain.value=sway;depth.gain.value=level*swell/2
    side.pan.value=pan
    slow.connect(width).connect(filter.frequency)
    slow.connect(depth).connect(gain.gain)
    source.connect(filter).connect(gain).connect(side).connect(to)
    source.start(0,Math.random()*4);slow.start()
    return [source,slow]
  }
  function loop([fill,seconds,level],to,pan){
    const source=ctx.createBufferSource(),gain=ctx.createGain(),side=ctx.createStereoPanner()
    source.buffer=texture(ctx,seconds,fill);source.loop=true
    gain.gain.value=level;side.pan.value=pan
    source.connect(gain).connect(side).connect(to)
    source.start()
    return [source]
  }
  // One soft whistle that slides between two pitches.
  function whistle(when,from,to,seconds,level,pan){
    const osc=ctx.createOscillator(),gain=ctx.createGain(),side=ctx.createStereoPanner()
    osc.frequency.setValueAtTime(from,when)
    osc.frequency.exponentialRampToValueAtTime(to,when+seconds)
    gain.gain.setValueAtTime(0,when)
    gain.gain.linearRampToValueAtTime(level,when+seconds*.3)
    gain.gain.linearRampToValueAtTime(0,when+seconds)
    side.pan.value=pan
    osc.connect(gain).connect(side)
    side.connect(current.gain);side.connect(current.far)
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
      const notes=scale(shown).filter(m=>m>78),pan=between(-.6,.6)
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
  function plan(until=ctx.currentTime+3){
    for(const call of current.calls){
      while(call.next<until){calls[call.name](call.next);call.next+=between(call.min,call.max)}
    }
  }
  function hush(){
    if(!current)return
    const {gain,nodes}=current,end=ctx.currentTime+1.6
    clearInterval(timer)
    gain.gain.cancelScheduledValues(ctx.currentTime)
    gain.gain.setTargetAtTime(0,ctx.currentTime,.4)
    nodes.forEach(node=>node.stop(end))
    current=null
  }
  return {plan,scene(size){
    if(size===shown)return
    hush()
    shown=size
    const {level,beds,loops=[],calls:list}=scenes[size-5]
    const gain=ctx.createGain(),far=ctx.createGain()
    gain.gain.value=0
    gain.gain.setTargetAtTime(level,ctx.currentTime,1.1)
    far.gain.value=.9
    gain.connect(out);far.connect(space)
    const spread=k=>[-.45,.45,0][k%3]
    current={gain,far,
      nodes:[...beds.flatMap((v,k)=>bed(v,gain,spread(k))),...loops.flatMap((v,k)=>loop(v,gain,spread(k)))],
      calls:list.map(([name,min,max])=>({name,min,max,next:ctx.currentTime+between(1,max)}))}
    if(list.length)timer=setInterval(plan,1500)
  }}
}

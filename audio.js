import row from './sfx/row.wav'
import column from './sfx/column.wav'
import ring from './sfx/ring.wav'
import gold from './sfx/gold.wav'
import pop from './sfx/pop.wav'
import cat from './sfx/cat.wav'
import miss from './sfx/miss.wav'
import win from './sfx/win.wav'

export function effects(settings){
  let ctx, master, clips, lastPop=-Infinity
  const active=new Set()
  const Context=window.AudioContext||window.webkitAudioContext
  function unlock(force=false){
    if(!Context||(settings.muted&&!ctx&&!force))return
    if(!ctx){
      try{ctx=new Context({latencyHint:'interactive'})}catch{return}
      master=ctx.createGain()
      master.connect(ctx.destination)
      setEffectsVolume()
      clips={}
      for(const [key,data] of Object.entries({pop,cat,miss,win,gold,row,column,ring})){
        clips[key]=ctx.decodeAudioData(data.slice().buffer).catch(()=>null)
      }
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }
  for(const event of ['pointerdown','touchend','keydown']){
    document.addEventListener(event,()=>unlock(),{capture:true,passive:true})
  }
  function stop(){
    for(const source of active)source.stop()
    active.clear()
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  async function play(name,rate=1,gain=1,delay=0){
    if(settings.muted||document.hidden)return
    unlock()
    if(!ctx)return
    const now=performance.now()
    if(name==='pop'){
      if(now-lastPop<48)return
      lastPop=now
    }
    const buffer=await clips[name]
    if(!buffer||settings.muted||document.hidden||performance.now()-now>300)return
    const source=ctx.createBufferSource(), volume=ctx.createGain()
    source.buffer=buffer
    volume.gain.value=gain
    source.playbackRate.value=rate
    source.connect(volume).connect(master)
    active.add(source)
    source.onended=()=>{active.delete(source);source.disconnect();volume.disconnect()}
    source.start(ctx.currentTime+delay)
  }
  function setEffectsVolume(){
    if(master)master.gain.value=settings.sfx/100
  }
  // Some mobile browsers ignore HTMLMediaElement.volume.
  function musicGain(audio){
    unlock(true)
    if(!ctx||!ctx.createMediaElementSource)return
    const gain=ctx.createGain()
    ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination)
    return gain.gain
  }
  return {play,stop,setEffectsVolume,musicGain}
}

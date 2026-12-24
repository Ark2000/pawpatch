const tracks=['meadow','sakura','coast','forest','maple','snow','moon']

// Reuse two players so rapid level changes never accumulate audio streams.
export function musicControl(button,settings,persist,t){
  function player(){
    const audio=new Audio()
    audio.preload='none'
    audio.loop=true
    audio.addEventListener('play',label)
    audio.addEventListener('pause',label)
    return audio
  }
  let track=player(),previous,theme,frame
  settings.music??=!settings.muted
  function label(){
    const playing=settings.music&&!track.paused
    button.setAttribute('aria-pressed',String(playing))
    button.ariaLabel=t('背景音乐','Background music')
    button.title=playing?t('关闭音乐','Mute music'):t('开启音乐','Play music')
  }
  function finish(){
    cancelAnimationFrame(frame)
    previous?.pause()
    track.volume=1
  }
  function pause(){
    track.pause()
    finish()
  }
  function fade(){
    const start=performance.now()
    function step(){
      const progress=Math.min(1,(performance.now()-start)/700)
      track.volume=progress
      previous.volume=1-progress
      if(progress<1)frame=requestAnimationFrame(step)
      else finish()
    }
    step()
  }
  function sync(){
    if(document.hidden||!settings.music)pause()
    else if(track.paused){
      const active=track
      const transition=previous&&!previous.paused
      if(transition)active.volume=0
      active.play().then(()=>{
        if(active!==track||active.paused)return
        if(transition&&active.volume===0)fade()
        else finish()
      }).catch(()=>{
        if(active===track){finish();label()}
      })
    }
    label()
  }
  function start(e){
    if(!settings.music||!track.paused||button.contains(e.target))return
    sync()
  }
  for(const event of ['pointerdown','pointerup','touchend','click','keydown']){
    document.addEventListener(event,start,{capture:true,passive:true})
  }
  button.onclick=()=>{
    settings.music=track.paused
    persist();sync()
  }
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('pagehide',pause)
  window.addEventListener('pageshow',e=>{if(e.persisted)sync()})
  return size=>{
    if(size===theme)return label()
    finish()
    if(theme)[previous,track]=[track,previous??player()]
    theme=size
    track.src=tracks[size-5]+'.mp3'
    sync()
  }
}

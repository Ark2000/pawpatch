// Playback may wait for a gesture even when the saved preference is on.
export function musicControl(button,settings,persist,t){
  const track=new Audio()
  track.preload='none'
  track.loop=true
  track.src='meadow.mp3'
  settings.music??=!settings.muted
  function label(){
    const playing=settings.music&&!track.paused
    button.setAttribute('aria-pressed',String(playing))
    button.ariaLabel=t('背景音乐','Background music')
    button.title=playing?t('关闭音乐','Mute music'):t('开启音乐','Play music')
  }
  function sync(){
    if(document.hidden||!settings.music)track.pause()
    else if(track.paused)track.play().catch(label)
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
  track.addEventListener('play',label)
  track.addEventListener('pause',label)
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('pagehide',()=>track.pause())
  window.addEventListener('pageshow',e=>{if(e.persisted)sync()})
  sync()
  return label
}

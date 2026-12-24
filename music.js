// A single stream continues across levels. Loading starts with a gesture.
export function musicControl(button,settings,persist,t){
  const track=new Audio()
  track.preload='none'
  track.loop=true
  track.src='meadow.mp3'
  settings.music??=!settings.muted
  let started=false
  function label(){
    button.setAttribute('aria-pressed',String(settings.music))
    button.ariaLabel=t('背景音乐','Background music')
    button.title=settings.music?t('关闭音乐','Mute music'):t('开启音乐','Play music')
  }
  function sync(){
    if(document.hidden||!settings.music){track.pause();return}
    if(started&&track.paused)track.play().catch(()=>{})
  }
  function start(e){
    if(button.contains(e.target)||e.target.closest?.('#sound'))return
    started=true
    sync()
  }
  for(const event of ['click','pointerup','keydown']){
    document.addEventListener(event,start,{capture:true,passive:true})
  }
  button.onclick=()=>{
    settings.music=!settings.music
    started=true
    label();persist();sync()
  }
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('pagehide',()=>track.pause())
  window.addEventListener('pageshow',sync)
  return label
}

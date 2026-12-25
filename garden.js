// The hillside keeps the score. Every finished group plants something there.
import {version} from './sprites.js'
const part=v=>v-Math.floor(v)

export function makeGarden(bed){
  let size,grown=0,scene
  // Golden steps scatter plants evenly, however many there are.
  function spot(k){
    const x=3+94*part(.21+k*.618034),deep=part(.37+k*.414214)
    return size===11?{x,y:9+deep*17,sky:true,big:.55+part(k*.73)*.6}:{x,y:.6+deep*6.6,big:1.1-deep*.42}
  }
  function plant(k){
    const at=spot(k),el=document.createElement('i')
    el.style.cssText='background-image:url(art/plants-'+size+'.webp'+version+');background-position:'+k%3*50+'% 0;left:'+at.x+'%;'+(at.sky?'top:':'bottom:')+at.y+'svh;z-index:'+(at.sky?1:Math.round(100-at.y*10))+';--big:'+at.big+';--lean:'+((part(k*.37)-.5)*14).toFixed(1)+'deg'
    bed.append(el)
    return el
  }
  return {
    // Show a level's garden at once, without ceremony.
    set(n,count,level){
      const same=scene===level+':'+n&&count>=grown
      size=n
      if(!same){bed.replaceChildren();grown=0}
      scene=level+':'+n
      while(grown<count){plant(grown++).classList.add('up')}
    },
    // Reserve the next place. The seed calls `up` when it lands.
    next(){
      const el=plant(grown++)
      return {
        up(){el.classList.add('up')},
        get at(){
          const box=el.getBoundingClientRect()
          return [box.left+box.width/2,size===11?box.top+box.height/2:box.bottom-6]
        }
      }
    }
  }
}

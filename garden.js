// The hillside keeps the score. Every finished group plants something there.
const ring=(count,draw)=>Array.from({length:count},(_,i)=>draw(i*360/count)).join('')
const stem=(d='M20 60Q17 46 20 32')=>'<path d="'+d+'" stroke="#5fa35f" stroke-width="2.6" fill="none"/><path d="M19 49Q9 48 8 39 18 39 19 49M20 53Q31 52 32 43 22 43 20 53" fill="#78b96c"/>'
const plants=[
  k=>stem()+(k===1
    ? '<path fill="#ff8f86" d="M9 14Q10 32 20 33 30 32 31 14L25 20 20 11 15 20Z"/><path fill="#ffb3a6" d="M15 20 20 11 25 20 20 33Z"/>'
    : ring(k?6:8,a=>'<ellipse cx="20" cy="'+(k?13:14)+'" rx="'+(k?5.4:4)+'" ry="8" fill="'+(k?'#ffd25e':'#fffdf4')+'" transform="rotate('+a+' 20 23)"/>')+'<circle cx="20" cy="23" r="5.4" fill="'+(k?'#e8853c':'#ffb63b')+'"/>'),
  k=>stem('M20 60Q24 44 19 30')+ring(5,a=>'<path fill="'+['#ffb7cd','#ffe3ec','#f590b1'][k]+'" d="M20 21C12 16 12 7 17 6Q19 6 20 8.5 21 6 23 6C28 7 28 16 20 21" transform="rotate('+a+' 20 22)"/>')+'<circle cx="20" cy="22" r="3" fill="#e2557f"/>',
  k=>'<path fill="'+['#fffdf5','#ff9a7b','#ffd86b'][k]+'" d="M20 22 34 45H20Z"/><path fill="'+['#ffe4d6','#fff3e2','#fff9e4'][k]+'" d="M18 26V45H7Z"/><path fill="'+['#ef7b5b','#fff8ea','#4f8fc0'][k]+'" d="M3 47H37L31 57H9Z"/><path d="M1 59q5-4 9.5 0t9.5 0 9.5 0 9.5 0" stroke="#ffffffb0" stroke-width="2" fill="none"/>',
  k=>'<path fill="#fff3dc" d="M15 60Q17 46 15 38H25Q23 46 25 60Z"/><path fill="'+['#ee6a50','#f3a03c','#7f9fdc'][k]+'" d="M3 39Q4 17 20 17 36 17 37 39 20 45 3 39"/><g fill="#fff8e6"><circle cx="13" cy="28" r="3.4"/><circle cx="24" cy="24" r="2.6"/><circle cx="29" cy="34" r="3"/><circle cx="19" cy="36" r="2"/></g>',
  k=>k===2
    ? '<path stroke="#6f9a52" stroke-width="3" fill="none" d="M20 41Q20 35 25 33"/><g fill="#f08a34"><ellipse cx="12" cy="50" rx="9" ry="10"/><ellipse cx="28" cy="50" rx="9" ry="10"/></g><ellipse cx="20" cy="50" rx="8.5" ry="10.5" fill="#ffa24a"/>'
    : '<path d="M20 60V36M20 48 13 41" stroke="#8d5a40" stroke-width="3" fill="none"/><g fill="'+['#ef8a3a','#dd5f48'][k]+'"><circle cx="20" cy="20" r="11"/><circle cx="11" cy="30" r="8"/><circle cx="29" cy="30" r="8.5"/></g><g fill="'+['#ffc46b','#ff9a6c'][k]+'"><circle cx="17" cy="17" r="4"/><circle cx="27" cy="27" r="3"/></g>',
  k=>k===2
    ? '<circle cx="20" cy="47" r="12" fill="#fff"/><circle cx="20" cy="28" r="8.5" fill="#fff"/><path d="M12.5 34q7.5 4 15 0l1 4q-8.5 4-17 0Z" fill="#ef7464"/><g fill="#4a4460"><circle cx="17" cy="27" r="1.3"/><circle cx="23" cy="27" r="1.3"/><circle cx="20" cy="46" r="1.3"/><circle cx="20" cy="51" r="1.3"/></g><path d="M20 29 26 31 20 31.500Z" fill="#f49a3f"/>'
    : '<path fill="#8a6553" d="M17 50h6v10h-6z"/><g fill="'+['#5f9d8c','#5a86ad'][k]+'"><path d="M20 24 36 54H4Z"/><path d="M20 12 32 37H8Z"/></g><path fill="#fff" d="M20 11 26 24 22 22 20 26 17 22 14 24Z"/><path fill="#ffffffd0" d="M8 37 5 43 12 41 16 44 20 41 25 44 29 41 35 43 32 37Z"/>',
  k=>'<path fill="'+['#ffe58d','#fff7d6','#ffd1a1'][k]+'" d="M20 14 24.5 26 37 30 24.5 34 20 46 15.5 34 3 30 15.5 26Z"/>'
]
const airs=[
  '<path fill="#fff" d="M10 3C15 5 15 14 10 18 5 14 5 5 10 3"/>',
  '<path fill="#ffb9cf" d="M10 18C1 12 2 3 6.5 3Q9 3 10 6 11 3 13.5 3C18 3 19 12 10 18"/>',
  '<circle cx="10" cy="10" r="7.5" fill="#ffffff30" stroke="#fff" stroke-width="1.5"/><path d="M6 9Q6.5 6 9 5.5" stroke="#fff" stroke-width="1.7" fill="none"/>',
  '<circle cx="10" cy="10" r="3.5" fill="#fffbd1"/><circle cx="10" cy="10" r="8" fill="#fffbd150"/>',
  '<path fill="#f0803c" d="M10 2C18 6 16 14 10.6 16L10.5 20H9.500L9.4 16C4 14 2 6 10 2"/>',
  '<path d="M10 2V18M3 6 17 14M3 14 17 6" stroke="#fff" stroke-width="1.9" fill="none"/>',
  '<circle cx="10" cy="10" r="3" fill="#ffec9e"/><circle cx="10" cy="10" r="8.5" fill="#ffe58a40"/>'
]
const part=v=>v-Math.floor(v)

export function makeGarden(bed,air){
  let size,grown=0,scene
  // Golden steps scatter plants evenly, however many there are.
  function spot(k){
    const x=3+94*part(.21+k*.618034),deep=part(.37+k*.414214)
    return size===11?{x,y:9+deep*17,sky:true,big:.55+part(k*.73)*.6}:{x,y:.6+deep*6.6,big:1.1-deep*.42}
  }
  function plant(k){
    const at=spot(k),el=document.createElement('i')
    el.innerHTML='<svg viewBox="0 0 40 60">'+plants[size-5](k%3)+'</svg>'
    el.style.cssText='left:'+at.x+'%;'+(at.sky?'top:':'bottom:')+at.y+'svh;z-index:'+(at.sky?1:Math.round(100-at.y*10))+';--big:'+at.big+';--lean:'+((part(k*.37)-.5)*14).toFixed(1)+'deg'
    bed.append(el)
    return el
  }
  function float(){
    air.innerHTML=Array.from({length:13},(_,k)=>
      '<i style="left:'+(part(.08+k*.618)*100).toFixed(1)+'%;--big:'+(.55+part(k*.39)*.75).toFixed(2)+';--long:'+(15+part(k*.77)*17).toFixed(1)+'s;--late:-'+(part(k*.53)*32).toFixed(1)+'s;--high:'+(8+part(k*.29)*76).toFixed(0)+'svh"><svg viewBox="0 0 20 20">'+airs[size-5]+'</svg></i>').join('')
  }
  return {
    // Show a level's garden at once, without ceremony.
    set(n,count,level){
      const same=scene===level+':'+n&&count>=grown
      if(size!==n){size=n;float()}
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

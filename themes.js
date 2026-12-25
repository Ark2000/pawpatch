// Every board size is a place with its own picture. Tall windows and wide ones
// get their own composition, made in Blender by art/scenes.py.
import washes from './art/wash.json'
import {version} from './sprites.js'
const places=[
  ['雏菊草甸','Daisy Meadow','#ffc962','#ef8143'],
  ['樱花小径','Cherry Lane','#ffadbc','#c74573'],
  ['浅海灯塔','Blue Lagoon','#83e4e2','#1681a4'],
  ['蘑菇森林','Mushroom Grove','#b7e393','#438568'],
  ['枫糖山谷','Maple Valley','#ffa865','#c85528'],
  ['初雪小屋','Snow Cottage','#badfff','#506fb4'],
  ['星月湾','Moonlit Bay','#ffd571','#ffd571']
]
const $=q=>document.querySelector(q),tall=matchMedia('(max-aspect-ratio:1/1)')
let place
export function theme(n,t){
  const [zh,en,accent,logo]=places[n-5],root=document.documentElement
  $('#theme').textContent=t(zh,en)+' · '+n+'×'+n
  if(place===n)return
  place=n
  root.dataset.size=n
  root.style.setProperty('--accent',accent);root.style.setProperty('--logo',logo)
  $('meta[name=theme-color]').content=washes[n].tall[0]
  // The colors of the picture stand in until it has arrived.
  const land=document.createElement('div'),url=shape=>'art/'+n+'-'+shape+'.webp'+version
  land.className='land'
  for(const shape of ['tall','wide']){
    land.style.setProperty('--'+shape,'url('+url(shape)+')')
    land.style.setProperty('--'+shape+'-wash',washes[n][shape].join())
  }
  const earlier=[...document.querySelectorAll('.land')]
  $('.meadow').insertBefore(land,$('#garden'))
  const picture=new Image()
  picture.src=url(tall.matches?'tall':'wide')
  const show=()=>{
    if(place!==n)return
    land.classList.add('here')
    setTimeout(()=>earlier.forEach(old=>old.remove()),1400)
  }
  picture.decode().then(show,show)
}

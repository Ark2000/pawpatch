// Scenery stays outside the play surface. Patch colors retain their meaning.
const scenes=[
  ['雏菊草甸','Daisy Meadow','#ffefcb','#fff9e8','#b7dfac','#8cd3b4','#ffc962','#ef8143','✿'],
  ['樱花小径','Cherry Lane','#ffcddd','#fff3eb','#f4aabb','#e58fab','#ffadbc','#c74573','❀'],
  ['浅海灯塔','Blue Lagoon','#aee5fd','#ebffff','#79d9d7','#58bace','#83e4e2','#1681a4','≈'],
  ['蘑菇森林','Mushroom Grove','#c2e5bb','#fff8d3','#8fc690','#589e84','#b7e393','#438568','☘'],
  ['枫糖山谷','Maple Valley','#ffc89c','#fff1d3','#eba064','#c77855','#ffa865','#c85528','❧'],
  ['初雪小屋','Snow Cottage','#bdcef3','#effaff','#b3d5f1','#95afd9','#badfff','#506fb4','❄'],
  ['星月湾','Moonlit Bay','#393067','#807ab6','#494884','#302c62','#ffd571','#ffd571','✦']
]
function tree(x,y,s,color,fruit){
  return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0v-61m0 38-19-16m19 7 20-21" fill="none" stroke="#985e48" stroke-width="8" stroke-linecap="round"/><path fill="'+color+'" d="M-25-32C-61-42-46-79-29-81C-27-116 26-120 30-84C61-74 49-30 23-33Q-6-15-25-32"/><g fill="'+fruit+'"><circle cx="-23" cy="-58" r="6"/><circle cy="-83" r="5"/><circle cx="19" cy="-45" r="5"/></g></g>'
}
function flower(x,y,s){
  return '<g transform="translate('+x+' '+y+') scale('+s+')"><path stroke="#6aab68" stroke-width="6" d="M0 0q-12-22 0-42"/><g fill="#fffdf0">'+Array.from({length:6},(_,i)=>'<ellipse rx="8" ry="14" cy="-59" transform="rotate('+60*i+' 0 -42)"/>').join('')+'</g><circle cy="-42" r="12" fill="#ffb240"/></g>'
}
const art=[
  flower(34,140,.72)+flower(82,138,1.28)+flower(137,146,.53),
  tree(116,149,.82,'#ef8ea8','#ffd8e3')+tree(54,146,1.22,'#ffb3c9','#fff1f1'),
  '<path fill="#fff5cf" d="M54 135 68 43h27l15 92Z"/><path fill="#ee7151" d="M65 61h33l4 22H62zm-6 42h46l3 20H56zM50 31 82 9l32 22Z"/><path stroke="#406783" stroke-width="5" fill="#ffe177" d="M67 31h30v17H67zM56 49h51"/><path fill="#498495" d="M5 152q75-56 160 0Z"/>',
  tree(47,145,1.1,'#539971','#badb94')+'<path fill="#fff3cb" d="M76 144q18-37 9-61h37q-9 24 9 61Z"/><path fill="#e86945" d="M48 89a55 55 0 0 1 110 0q-55 21-110 0Z"/><g fill="#fff3ce"><circle cx="88" cy="57" r="9"/><circle cx="128" cy="76" r="8"/><circle cx="69" cy="81" r="6"/></g>',
  tree(123,142,.76,'#dd6645','#ffa754')+tree(63,145,1.17,'#ed8a36','#ffdc72'),
  '<path fill="#b77866" d="M30 144V82l54-52 54 52v62Z"/><path fill="#586292" d="M108 25h16v45h-16zM8 95l76-76 75 76-16 2-59-56-59 56Z"/><path d="M12 87 84 15l69 69M8 146h152" stroke="white" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path fill="#ffe096" d="M49 94h24v24H49zm48 0h24v24H97z"/>',
  '<path fill="#ffde83" d="M92 15a62 62 0 1 0 55 86A57 57 0 0 1 92 15"/><path fill="#fff7cd" d="m122 17 6 20 18 5-18 6-6 20-6-20-18-6 18-5zM82 52l4 11 12 4-12 4-4 12-4-12-12-4 12-4Z"/>'
]
export function theme(n,t){
  const [zh,en,sky,base,hill,front,accent,logo,motif]=scenes[n-5]
  const el=document.documentElement
  el.dataset.size=n
  for(const [name,value] of Object.entries({sky,base,hill,front,accent,logo}))el.style.setProperty('--'+name,value)
  document.querySelector('meta[name=theme-color]').content=sky
  document.querySelector('#theme').textContent=t(zh,en)+' · '+n+'×'+n
  document.querySelectorAll('.meadow i').forEach(i=>i.textContent=motif)
  document.querySelector('#scene').innerHTML=art[n-5]
}

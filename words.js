const lines={
  found:[
    ['找到{0}啦','Found {0}!'],
    ['{0}伸了个懒腰，早呀','{0} stretches. Good morning!'],
    ['原来{0}在这里打盹','{0} was napping right here'],
    ['{0}蹭了蹭你的手','{0} bumps your hand']
  ],
  row:[['{0}这一行{1}','{0}’s row {2}']],
  column:[['{0}这一列{1}','{0}’s column {2}']],
  ring:[['{0}身边{1}','{0}’s surroundings {2}']],
  patch:[['{0}的小毯子铺好了','{0}’s blanket is ready']],
  many:[['{0}处一起{1}','All at once, {0} places {2}']],
  one:[['刚才那个棕叉标对了','That brown mark was right'],['直觉真准，棕叉变绿了','Good instinct. It turned green']],
  right:[['刚才的{0}个棕叉都标对了','All {0} brown marks were right'],['直觉真准，{0}个棕叉变绿了','Good instinct. {0} brown marks turned green']],
  purr:[['呼噜呼噜……','Purr, purr…'],['猫咪们都很舒服','Everyone is purring'],['慢慢来，这样就很好','No rush. This is lovely'],['手感真好，再摸摸','What a gentle hand']],
  none:[['这格空着，先替你做个记号','Nobody here. Marked it for you'],['猫咪在别处，继续找找看','The cat is somewhere else']],
  won:[['猫咪到齐啦','Everyone is here'],['这块拼布完成了','This quilt is finished'],['今天也很棒','Lovely work']]
}
// How each theme describes a finished group, starting from size 5.
const filled=[
  ['开满了雏菊','filled with daisies'],['开满了樱花','filled with blossoms'],
  ['爬满了海星','filled with starfish'],['长满了蘑菇','filled with mushrooms'],
  ['铺满了枫叶','filled with maple leaves'],['落满了雪花','filled with snowflakes'],
  ['亮起了星星','lit up with stars']
]
const turn={}
export const sayGroup=(kind,size,t,who)=>say(kind,t,who,...filled[size-5])
// Phrases take turns, so the same one never shows twice in a row.
export function say(kind,t,...values){
  const list=lines[kind]
  turn[kind]=((turn[kind]??Math.floor(Math.random()*list.length))+1)%list.length
  return t(...list[turn[kind]]).replace(/\{(\d)\}/g,(_,k)=>values[k])
}

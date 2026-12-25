// Clouds, and petals, bubbles or snow that pass behind the board. They always
// drift. The wind picks up while someone plays and eases off in between.
const path=d=>new Path2D(d)
const circle=(r,a=10-r,b=10+r)=>path('M'+b+' 10A'+r+' '+r+' 0 1 1 '+a+' 10A'+r+' '+r+' 0 1 1 '+b+' 10')
// Every shape is a list of [path, fill] or [path, stroke, line width].
const shapes=[
  [[path('M10 3C15 5 15 14 10 18 5 14 5 5 10 3'),'#fff']],
  [[path('M10 18C1 12 2 3 6.5 3Q9 3 10 6 11 3 13.5 3C18 3 19 12 10 18'),'#ffb9cf']],
  [[circle(7.5),'#ffffff30'],[circle(7.5),'#fff',1.5],[path('M6 9Q6.5 6 9 5.5'),'#fff',1.7]],
  [[circle(8),'#fffbd150'],[circle(3.5),'#fffbd1']],
  [[path('M10 2C18 6 16 14 10.6 16L10.5 20H9.5L9.4 16C4 14 2 6 10 2'),'#f0803c']],
  [[path('M10 2V18M3 6 17 14M3 14 17 6'),'#fff',1.9]],
  [[circle(8.5),'#ffe58a40'],[circle(3),'#ffec9e']]
]
const cloud=path('M13 26A13 13 0 0 1 13 0H16A22 22 0 0 1 59 0H61A16 16 0 0 1 76 0H79A13 13 0 0 1 79 26Z')
const part=v=>v-Math.floor(v)
function picture(w,h,draw){
  const made=document.createElement('canvas')
  made.width=w;made.height=h
  draw(made.getContext('2d'))
  return made
}
const mist=picture(384,216,ctx=>{ctx.scale(4,4);ctx.translate(2,24);ctx.fillStyle='#fff';ctx.fill(cloud)})
const grain=shapes.map(list=>picture(88,88,ctx=>{
  ctx.scale(4,4);ctx.translate(1,1);ctx.lineCap='round'
  for(const [shape,color,line] of list){
    if(line){ctx.strokeStyle=color;ctx.lineWidth=line;ctx.stroke(shape)}
    else{ctx.fillStyle=color;ctx.fill(shape)}
  }
}))

// `put(image, x, y, width, height, turn, alpha)` draws around a point.
export function makeAir(put){
  const motes=Array.from({length:13},(_,k)=>({k,big:(.55+part(k*.39)*.75)*17,home:part(.08+k*.618),far:part(k*.53),long:15+part(k*.77)*17}))
  let size=0,wind=1,push=1,drift=0
  return {
    theme(n){size=n},
    gust(force){push=Math.max(push,force)},
    step(dt){
      push=.62+(push-.62)*Math.exp(-dt*.32)
      wind+=(push-wind)*(1-Math.exp(-dt*3))
      drift+=dt*wind
      for(const mote of motes)mote.far+=dt*wind/mote.long
    },
    paint(){
      const w=innerWidth,h=innerHeight
      if(!size)return
      if(size!==11&&(h>540||h>w)){
        for(const [high,big,alpha,at,pace] of [[.12,1,.5,.29,130],[.21,.68,.36,.71,170]]){
          const k=big*(w>760?1:.8)
          put(mist,part(at+drift/pace)*(w+210)-105,h*high+4*k,96*k,54*k,0,alpha)
        }
      }
      for(const {k,big,home,far} of motes){
        const p=part(far)
        let y=p*1.11-.07,x=home,turn=p*6.63,light=Math.min(.9,p*10,.9-(p-.09)*.18,(1-p)*7.5)
        if(size===11){
          const g=part(far*1.7)
          x+=.05*Math.sin(Math.min(1,g/.62)*Math.PI/2);y=.08+part(k*.29)*.76-.07*Math.min(1,g/.62)
          light=.95*Math.max(0,Math.sin(g*Math.PI))*(.55+.45*Math.cos(g*17));turn=0
        }else if(size===7||size===8){y=.96-y;turn=0;x+=.04*Math.sin(p*Math.PI*1.5)}
        else x+=.06*Math.sin(p*Math.PI*1.35)
        if(light>0)put(grain[size-5],x*w,y*h,big*1.1,big*1.1,turn,light)
      }
    }
  }
}

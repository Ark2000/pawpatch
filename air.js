// Clouds, and petals, bubbles or snow around the board. They drift while the
// wind blows, and the wind comes from playing. Between moves they hang still,
// so a player who is thinking costs the phone nothing.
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
  [[circle(8),'#ffe58a40'],[circle(3),'#ffec9e']]
]
const cloud=path('M13 26A13 13 0 0 1 13 0H16A22 22 0 0 1 59 0H61A16 16 0 0 1 76 0H79A13 13 0 0 1 79 26Z')
const part=v=>v-Math.floor(v)

// `busy` returns the boxes that must stay clear, like the board and the text.
export function makeAir(busy){
  const motes=Array.from({length:12},(_,k)=>({k,big:.47+part(k*.39)*.64,home:part(.08+k*.618),far:part(k*.53),long:13+part(k*.77)*14}))
  let size=0,wind=0,push=0,drift=0,last=0
  return {
    theme(n){size=n},
    gust(force,now){
      if(push<=.04)last=now
      push=Math.max(push,force)
    },
    blowing:()=>push>.04,
    step(now){
      const dt=Math.max(0,Math.min(.07,(now-last)/1000))
      last=now
      push*=Math.exp(-dt*1.9)
      wind+=(push-wind)*(1-Math.exp(-dt*5))
      drift+=dt*wind/45
      for(const mote of motes)mote.far+=dt*wind/mote.long
    },
    // Everything follows from how far each mote has travelled. `area` limits
    // the drawing to a rectangle on the page.
    paint(ctx,scale,area){
      const w=innerWidth,h=innerHeight
      if(!size||h<=540&&w>h)return
      const put=(x,y,r,turn,big,alpha)=>{
        if(area&&(x+r<area[0]||x-r>area[2]||y+r<area[1]||y-r>area[3]))return false
        ctx.setTransform(scale,0,0,scale,x*scale,y*scale)
        ctx.rotate(turn);ctx.scale(big,big)
        ctx.globalAlpha=alpha
        return true
      }
      if(size!==11){
        ctx.fillStyle='#fff'
        for(const [high,big,alpha,at,pace] of [[.12,1,.5,.29,1],[.21,.68,.36,.71,.75]]){
          const k=big*(w>760?1:.8)
          if(put(part(at+drift*pace)*(w+210)-150,h*high,110*k,0,k,alpha))ctx.fill(cloud)
        }
      }
      ctx.lineCap='round'
      for(const {k,big,home,far} of motes){
        const p=part(far),a=far*7+k,x=(home+Math.sin(a)*.045)*w
        let y=p*1.11-.07,turn=far*6.6,light=Math.min(.85,p*9,(1-p)*8)
        if(size===7||size===8){y=.96-y;turn=0}
        if(size===11){y=.08+part(k*.29)*.76+Math.sin(a*.9)*.03;turn=0;light=.3+.65*Math.abs(Math.sin(a*1.4))}
        y*=h
        // They fade at the rim, as if they passed behind.
        for(const box of busy())light=Math.min(light,(Math.max(box.left-x,x-box.right,box.top-y,y-box.bottom)-3)/14)
        if(light<=0||!put(x,y,16*big,turn,big,light))continue
        ctx.translate(-10,-10)
        for(const [shape,color,line] of shapes[size-5]){
          if(line){ctx.strokeStyle=color;ctx.lineWidth=line;ctx.stroke(shape)}
          else{ctx.fillStyle=color;ctx.fill(shape)}
        }
      }
    }
  }
}

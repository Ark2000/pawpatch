import {reduce} from './render.js'
import {run} from './clock.js'
import {makeAir} from './air.js'

// Soft things in the air above the page. Only the area they touch is redrawn,
// and nothing at all when the air is clear.
const path=d=>new Path2D(d)
const shapes={
  petal:path('M0-1C.85-.75.8.45 0 1C-.8.45-.85-.75 0-1'),
  notch:path('M0 1C-.9.5-1-.45-.42-1Q-.16-.94 0-.7Q.16-.94.42-1C1-.45.9.5 0 1'),
  leaf:path('M0-1C.95-.6.75.5.06.8L.05 1.25H-.05L-.06.8C-.75.5-.95-.6 0-1'),
  heart:path('M0 .95C-1.35-.05-1.05-1-.48-1Q-.1-1 0-.6Q.1-1 .48-1C1.05-1 1.35-.05 0 .95'),
  spark:path('M0-1Q.13-.13 1 0Q.13.13 0 1Q-.13.13-1 0Q-.13-.13 0-1'),
  star:path('M0-1 .27-.35 .95-.31 .43.13 .59.81 0 .45-.59.81-.43.13-.95-.31-.27-.35Z'),
  flake:path('M0-1V1M-.87-.5.87.5M-.87.5.87-.5M-.25-.86 0-.6 .25-.86M-.25.86 0 .6 .25.86'),
  bubble:path('M1 0A1 1 0 1 1-1 0A1 1 0 1 1 1 0M-.25-.62A.68.68 0 0 0-.64-.2')
}
const lined={flake:.17,bubble:.13}
const airs=[
  ['petal','#fffdf2','#fff3bf','#ffd35c'],
  ['notch','#ffc6d7','#ffe1ea','#ff9fbd'],
  ['bubble','#ffffff','#d9fbff','#fff4d0'],
  ['leaf','#7fc27a','#b7dd7c','#fff2b8'],
  ['leaf','#f5873d','#ffb84d','#e0593d'],
  ['flake','#ffffff','#e6f3ff','#c9e0ff'],
  ['star','#ffe58a','#fff6cf','#ffd15c']
]
const between=(a,b)=>a+Math.random()*(b-a)
const pick=list=>list[Math.floor(Math.random()*list.length)]

// Whatever floats keeps clear of the elements in `solid`.
export function makeFx(canvas,solid){
  const ctx=canvas.getContext('2d'),sky=makeAir(()=>boxes??=solid.map(el=>el.getBoundingClientRect()))
  let bits=[],awake=false,last=0,scale=1,hold,air=airs[0],used,boxes
  function fit(){
    scale=Math.min(1.5,devicePixelRatio)
    canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale)
    refresh()
  }
  function refresh(){boxes=null;wipe(true)}
  addEventListener('resize',fit)
  addEventListener('scroll',refresh,{passive:true})
  function wake(){
    if(!awake){awake=true;last=performance.now()}
    run(draw)
  }
  // Remember what this frame covers, so the next one can wipe just that.
  function cover(x,y,r){
    used??=[x,y,x,y]
    used[0]=Math.min(used[0],x-r);used[1]=Math.min(used[1],y-r)
    used[2]=Math.max(used[2],x+r);used[3]=Math.max(used[3],y+r)
  }
  // Clears all of it, or only what the particles touched, down to the sky.
  function wipe(all){
    if(all)used=[0,0,innerWidth,innerHeight]
    if(!used)return
    const [x,y,r,b]=used.map((v,k)=>k<2?Math.floor(v*scale)-2:Math.ceil(v*scale)+2)
    ctx.save()
    ctx.setTransform(1,0,0,1,0,0)
    ctx.beginPath();ctx.rect(x,y,r-x,b-y);ctx.clip()
    ctx.clearRect(x,y,r-x,b-y)
    sky.paint(ctx,scale,used)
    ctx.restore()
    used=null
  }
  // When the air is full, new petals are left out. Seeds always get through.
  function add(bit){
    if(reduce||bits.length>150&&!bit.to)return
    bits.push({age:0,delay:0,quick:0,life:1.4,size:8,turn:between(0,6.3),roll:0,vx:0,vy:0,drag:2.4,fall:0,sway:0,beat:between(0,6.3),...bit})
    wake()
  }
  function stamp(shape,color,x,y,size,turn,alpha,squash=1){
    cover(x,y,size*1.45)
    ctx.setTransform(scale,0,0,scale,x*scale,y*scale)
    ctx.rotate(turn);ctx.scale(size*squash,size)
    ctx.globalAlpha=alpha
    if(lined[shape]){ctx.strokeStyle=color;ctx.lineWidth=lined[shape];ctx.lineCap='round';ctx.stroke(shapes[shape])}
    else{ctx.fillStyle=color;ctx.fill(shapes[shape])}
  }
  // Bursts and seeds run at full pace. Whatever is only drifting needs half.
  function draw(now,beat){
    const windy=sky.blowing(),quick=!!hold||bits.some(b=>b.delay<=0&&b.age<b.quick)
    if(!quick&&beat%2&&(windy||bits.length))return true
    const dt=Math.max(0,Math.min(.05,(now-last)/1000))
    last=now
    if(windy&&beat%2===0)sky.step(now)
    wipe(windy&&beat%2===0)
    for(const b of bits){
      if(b.delay>0){b.delay-=dt;continue}
      b.age+=dt
      const t=b.age/b.life
      if(t>=1){b.done?.();continue}
      if(b.to){
        // A seed drifts along a high arc and leaves a little dust behind.
        const e=t*t*(3-2*t),u=1-e
        b.x=u*u*b.from[0]+2*u*e*b.over[0]+e*e*b.to[0]
        b.y=u*u*b.from[1]+2*u*e*b.over[1]+e*e*b.to[1]
        b.dust=(b.dust||0)+dt
        if(b.dust>.035){b.dust=0;add({shape:'spark',color:b.color,x:b.x+between(-3,3),y:b.y+between(-3,3),size:between(2,4.5),life:.5,vy:12,twinkle:true})}
        stamp('spark',b.color,b.x,b.y,b.size*(1+.2*Math.sin(b.age*20)),b.age*4,1)
        continue
      }
      const slow=Math.exp(-dt*b.drag)
      b.vx*=slow;b.vy=(b.vy-b.fall)*slow+b.fall
      b.x+=(b.vx+Math.sin(b.age*2.6+b.beat)*b.sway)*dt;b.y+=b.vy*dt
      b.turn+=b.roll*dt
      const grow=Math.min(1,b.age/.14),fade=b.twinkle?Math.sin(Math.PI*t):Math.min(1,(1-t)*3)
      stamp(b.shape,b.color,b.x,b.y,b.size*(b.twinkle?fade:grow*(1+.35*(1-grow))),b.turn,b.twinkle?1:fade,b.flip?Math.max(.2,Math.abs(Math.cos(b.age*b.flip+b.beat))):1)
    }
    bits=bits.filter(b=>b.delay>0||b.age<b.life)
    if(hold){
      const t=Math.min(1,(now-hold.at)/hold.ms)
      if(t>0){
        cover(hold.x,hold.y,hold.r+4)
        ctx.setTransform(scale,0,0,scale,hold.x*scale,hold.y*scale)
        ctx.lineCap='round';ctx.lineWidth=5
        ctx.globalAlpha=Math.min(1,t*5)*.45;ctx.strokeStyle='#4b2f1c'
        ctx.beginPath();ctx.arc(0,0,hold.r,0,2*Math.PI);ctx.stroke()
        ctx.globalAlpha=Math.min(1,t*5);ctx.strokeStyle='#fff3c4'
        ctx.beginPath();ctx.arc(0,0,hold.r,-Math.PI/2,-Math.PI/2+t*2*Math.PI);ctx.stroke()
      }
    }
    return awake=bits.length>0||!!hold||sky.blowing()
  }
  const leaf=(x,y,more)=>add({shape:air[0],color:pick(air.slice(1)),x,y,flip:lined[air[0]]?0:between(1.5,3.5),roll:between(-2.4,2.4),...more})
  return {
    theme(size){air=airs[size-5];sky.theme(size);fit()},
    // Good news sends a breeze through everything that floats.
    gust(force){
      if(reduce)return
      sky.gust(force,performance.now());wake()
    },
    // A puff of the theme's petals that float down again.
    petals(x,y,count,unit){
      for(let k=0;k<count;k++){
        const a=between(0,2*Math.PI),v=unit*between(1.4,4.2)
        leaf(x,y,{size:unit*between(.075,.15),vx:Math.cos(a)*v,vy:Math.sin(a)*v-unit*1.6,fall:unit*.95,sway:unit*.35,life:between(.85,1.25),quick:.4})
      }
    },
    sparks(x,y,count,unit,colors=['#fff8d6','#ffd23e','#ffffff']){
      for(let k=0;k<count;k++){
        const a=2*Math.PI*(k+Math.random()*.6)/count,v=unit*between(2,3.6)
        add({shape:'spark',color:pick(colors),x,y,size:unit*between(.1,.19),vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:4,life:between(.45,.8),quick:.45,twinkle:true,delay:Math.random()*.05})
      }
    },
    hearts(x,y,count,unit){
      for(let k=0;k<count;k++)add({shape:'heart',color:pick(['#ff7d8e','#ff9fb0','#ffc2a8']),x:x+between(-.28,.28)*unit,y:y-unit*.2,size:unit*between(.09,.16),turn:between(-.3,.3),vx:between(-.3,.3)*unit,vy:-unit*between(1.3,2.1),fall:-unit*.5,sway:unit*.4,life:between(.9,1.35),quick:.5,delay:k*.07})
    },
    seed(from,to,delay,done){
      if(reduce){done();return}
      const far=Math.hypot(to[0]-from[0],to[1]-from[1])
      add({color:air[1]==='#ffffff'||air[1]==='#fffdf2'?'#fff2b0':air[1],from,to,over:[(from[0]+to[0])/2,Math.min(from[1],to[1])-60-far*.16],size:8,life:.75+far/1500,quick:9,delay,done})
    },
    // Petals drifting down across the whole page.
    shower(count,seconds){
      const unit=Math.min(innerWidth,700)/11
      for(let k=0;k<count;k++)leaf(between(0,innerWidth),-20,{size:unit*between(.13,.27),fall:unit*between(2.6,4.2),vy:unit*3,sway:unit*.8,life:between(2.6,4.2),delay:Math.random()*seconds})
    },
    hold(x,y,r,wait,ms){hold={x,y,r,ms,at:performance.now()+wait};wake()},
    release(){hold=null}
  }
}

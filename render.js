import {ink} from './marks.js'
import {run} from './clock.js'
import {front} from './shapes.js'
import {bloom,upright} from './blooms.js'
import {cat,coats,eye,face,lid,tail} from './cats.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const colors=[0xff9388,0x7bdbb2,0xffda65,0x82c9ff,0xc5a0ff,0xffabe2,0xb7df59,0xffa450,0x8093ef,0x5edbe2,0xe5c5a7]
export const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const pi=Math.PI

function cross(){
  return front(mergeGeometries([-1,1].map(s=>new RoundedBoxGeometry(.46,.078,.064,1,.032).rotateZ(s*pi/4))))
}
// Everything that moves is a damped spring, so motions blend when they overlap.
const spring=(x=0)=>({x,v:0,to:x})
// Smaller than a third of a pixel counts as arrived. A swing of a pixel or two
// is still visible, but half the frames will do for it.
const moving=s=>Math.abs(s.to-s.x)>.005||Math.abs(s.v)>.06
const bold=s=>Math.abs(s.to-s.x)>.03||Math.abs(s.v)>.6
function move(s,stiff,damp,h){
  s.v+=((s.to-s.x)*stiff-s.v*damp)*h
  s.x+=s.v*h
}
const soft=[['size',250,21],['lift',450,13.5],['mark',430,20],['flower',260,15],['spin',150,12],['kit',300,14.5]]

export function makeBoard(root){
  const canvas=document.createElement('canvas')
  root.append(canvas)
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
  if(!gl)return flat(canvas)
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
  renderer.setClearColor(0x956957)
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,40)
  camera.position.z=12
  const light=new T.DirectionalLight(0xfff4de,2.05)
  light.position.set(-4,7,5)
  scene.add(light,new T.HemisphereLight(0xfffaff,0xffdccf,1.95))
  const meshes=[]
  function mesh(geo,count,vertexColors=false,color=0xffffff){
    const mat=new T.MeshPhongMaterial({color,vertexColors,shininess:30,specular:0x303031})
    const m=new T.InstancedMesh(geo,mat,count)
    m.frustumCulled=false
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(m)
    meshes.push(m)
    return m
  }
  const pads=mesh(front(new RoundedBoxGeometry(.976,.976,.33,2,.133)),121)
  const xmark=mesh(cross(),121)
  const badge=mesh(new T.CircleGeometry(.305,24),121)
  const shade=mesh(new T.CircleGeometry(.386,20).scale(1,.89,1),121,false,0x67462e)
  shade.material.transparent=true
  shade.material.opacity=.29
  const flowers=[mesh(new T.BufferGeometry(),121,true),mesh(new T.BufferGeometry(),121,true)]
  const kittens=coats.map(coat=>mesh(cat(coat),11,true))
  const eyes=mesh(eye(),22,true),lids=mesh(lid(),22,true),tails=mesh(tail(),11,true)

  const obj=new T.Object3D(),tint=new T.Color(),white=new T.Color(0xffffff),whole=new T.Matrix4()
  function put(m,x,y,z,w,h,d,tilt=0,turn=0){
    obj.position.set(x,y,z)
    obj.scale.set(w,h,d)
    obj.rotation.set(tilt,0,turn)
    obj.updateMatrix()
    m.setMatrixAt(m.count++,obj.matrix)
    return obj.matrix
  }
  const body=new T.Matrix4()
  function attach(m,x,y,z,w,h,turn){
    obj.position.set(x,y,z)
    obj.scale.set(w,h,1)
    obj.rotation.set(0,0,turn)
    obj.updateMatrix()
    m.setMatrixAt(m.count++,whole.multiplyMatrices(body,obj.matrix))
  }

  let n=0,shape,tiles=[],queue=[],awake=false,calm=false,last=0,hover=-1,pressed=-1,petted=-1
  let sway=0,asleep=false,doze,blink,nudge
  const gaze={x:0,y:0,to:[0,0],pull:0,want:0}
  function wake(){
    if(!awake){awake=true;last=performance.now()}
    calm=false
    run(draw)
  }
  function after(ms,fn){
    if(reduce||!(ms>0)){fn();wake();return}
    queue.push({at:performance.now()+ms,fn})
    wake()
  }
  const kick=(t,force)=>{if(!reduce)t.lift.v+=force*21}
  // A later, longer smile always wins over an earlier, shorter one.
  function smile(t,ms){
    t.happy=Math.max(t.happy,performance.now()+ms)
    after(ms+20,()=>{})
  }

  // Tells how lively the board is: 2 for bouncing, 1 for blinks, glances, fading
  // light and swaying flowers, 0 when it has come to rest.
  function advance(now){
    const dt=Math.max(0,Math.min(.05,(now-last)/1000))
    last=now
    if(queue.length){
      const due=queue.filter(e=>e.at<=now)
      if(due.length){queue=queue.filter(e=>e.at>now);due.forEach(e=>e.fn())}
    }
    let alive=petted>=0?2:0
    const steps=Math.max(1,Math.ceil(dt*240)),h=dt/steps
    for(const t of tiles){
      t.lift.to=t.i===pressed?-.1:t.i===hover?.026:0
      for(const [name,stiff,damp] of soft){
        const s=t[name]
        if(!moving(s)){s.x=s.to;s.v=0;continue}
        if(reduce){s.x=s.to;s.v=0;continue}
        for(let k=0;k<steps;k++)move(s,stiff,damp,h)
        alive=Math.max(alive,bold(s)?2:1)
      }
      if(t.glow>.03){t.glow*=Math.exp(-dt*4.6);alive||=1}else t.glow=0
      if(t.blink&&now-t.blink<190)alive||=1
      else t.blink=0
    }
    const near=1-Math.exp(-dt*13)
    for(const [key,to] of [['x',gaze.to[0]],['y',gaze.to[1]],['pull',gaze.want]]){
      const d=to-gaze[key]
      gaze[key]+=reduce?d:d*near
      if(Math.abs(d)>.03)alive||=1
    }
    sway=sway>.03?sway*Math.exp(-dt*.6):0
    return alive||+(sway>0)
  }
  function draw(now,beat){
    if(!n)return awake=false
    if(calm&&beat%2)return true
    awake=false
    const alive=advance(now)
    for(const m of meshes)m.count=0
    for(const t of tiles){
      const {x,y,lift,size}=t,up=Math.max(-.3,Math.min(.5,lift.x)),s=Math.max(.001,size.x)
      const wave=sway&&t.open?Math.sin(now*.0021+t.x*.9+t.y*.6)*sway:0
      tint.setHex(colors[t.color]).multiplyScalar(1+up*1.1).lerp(white,Math.min(.6,t.glow*.44))
      pads.setColorAt(pads.count,tint)
      put(pads,x,y+up*.32-.025,up,(1+up*.21)*s,(1+up*.28)*s,1,-.127)
      const mark=Math.max(0,t.mark.x)*s
      if(mark>.02&&t.shown){
        const small=t.cat,k=(small?.51:1+up*1.1)*mark,at=small?.31:0
        const mx=x+at,my=y+up*.36+at,mz=(small?1:.35)+up
        if(t.shown!==ink.pencil){
          badge.setColorAt(badge.count,tint.setHex(t.shown===ink.gold?0x623b16:0xfffdf2))
          put(badge,mx,my,mz-.045,k,k,1)
        }
        xmark.setColorAt(xmark.count,tint.setHex(t.shown))
        put(xmark,mx,my,mz,k,k,1,0,up+(1-Math.min(1,t.mark.x))*-1.3)
      }
      const open=Math.max(0,t.flower.x)*s
      if(open>.02){
        const k=open*t.scale*(1+up*.7)
        put(shade,x+.012,y-.03+up*.2,.262+Math.max(0,up),k*.76,k*.76,1)
        put(flowers[+t.golden],x,y+up*.36,.34+up,k,k,1,-.1,t.turn+t.spin.x+wave*.16)
      }
      const kit=Math.max(0,t.kit.x)*s
      if(kit>.02){
        const pet=t.i===petted,hop=Math.max(0,up),purr=pet&&!reduce?Math.sin(now*.17)*.007:0
        put(shade,x,y-.064,.255+up,(.98-hop*.7)*kit,(.98-hop*.7)*kit,1)
        body.copy(put(kittens[t.coat],x+purr,y+.042+hop*.55,.555+hop,(1-up*.62)*kit,(1+up*.85)*kit,kit,-.105,up*(t.i%2?.8:-.8)))
        const swish=pet?Math.sin(now*.0085)*.42:sway?Math.sin(now*.005+t.i)*.3*sway:up*1.6
        tails.setColorAt(tails.count,tint.setHex(coats[t.coat].fur))
        attach(tails,.2,-.235,-.06,1,1,swish)
        const glad=pet||now<t.happy,shut=glad||asleep
        const dx=gaze.x-x,dy=gaze.y-y,far=Math.max(.8,Math.hypot(dx,dy))
        const lx=dx/far*.034*gaze.pull,ly=dy/far*.027*gaze.pull
        const wink=t.blink?Math.sin(pi*Math.min(1,(now-t.blink)/190)):0
        for(const side of [-1,1]){
          if(shut)attach(lids,side*face[0],face[1]+(glad?0:-.012),face[2]+.036,1,glad?1:-.8,0)
          else attach(eyes,side*face[0]+lx,face[1]+ly,face[2],1,1-.93*wink,0)
        }
      }
    }
    for(const m of meshes){
      m.instanceMatrix.needsUpdate=true
      if(m.instanceColor)m.instanceColor.needsUpdate=true
    }
    renderer.render(scene,camera)
    // An event that just fired may already have asked for more.
    if(awake)return true
    calm=alive===1
    if(alive)return awake=true
    if(queue.length){
      // Nothing moves until the next event, so rest until then.
      clearTimeout(nudge)
      nudge=setTimeout(wake,Math.max(0,Math.min(...queue.map(e=>e.at))-performance.now()))
    }
  }

  // Cats blink and glance about now and then. After a long pause they nap,
  // and nothing is drawn until someone comes back.
  function live(){
    clearTimeout(blink)
    if(reduce)return
    blink=setTimeout(()=>{
      const cats=tiles.filter(t=>t.cat)
      if(cats.length&&!document.hidden&&!asleep){
        cats[Math.floor(Math.random()*cats.length)].blink=performance.now()
        if(!gaze.want&&Math.random()<.35){
          gaze.to=[(Math.random()-.5)*n*2,(Math.random()-.5)*n*2];gaze.want=.75
          setTimeout(()=>{if(gaze.want===.75){gaze.want=0;wake()}},950)
        }
        wake()
      }
      if(!asleep)live()
    },2400+Math.random()*3600)
  }
  function stir(){
    clearTimeout(doze)
    if(asleep){asleep=false;wake()}
    live()
    doze=setTimeout(nap,75000)
  }

  function nap(){
    clearTimeout(doze);clearTimeout(blink)
    asleep=true;gaze.want=0;wake()
  }

  function recolor(t,next){
    if(next&&!t.ink){t.mark.x=reduce?1:.3;t.glow=Math.max(t.glow,.35)}
    else if(next&&t.ink){if(!reduce){t.mark.v+=9;t.glow=1;kick(t,.13)}}
    t.ink=next
    if(next)t.shown=next
    t.mark.to=next&&!t.open?1:0
  }
  function unfold(t,open,gentle){
    t.open=open
    t.golden=t.ink===ink.gold
    t.flower.to=open?1:0
    t.mark.to=t.ink&&!open?1:0
    if(!open||reduce)return
    t.spin.x=upright(shape)?-.6:-2.1
    if(!gentle){t.glow=.9;kick(t,.17)}
  }
  function arrive(t,here,gentle){
    t.cat=here
    t.kit.to=here?1:0
    if(!here||reduce||gentle)return
    t.kit.x=.25
    smile(t,1500)
  }
  new ResizeObserver(()=>{
    const size=Math.min(1200,Math.round(root.clientWidth*Math.min(2,devicePixelRatio)))
    renderer.setSize(size,size,false)
    wake()
  }).observe(root)
  canvas.addEventListener('webglcontextrestored',wake)
  const reach=(i,j)=>Math.hypot(j%n-i%n,Math.floor(j/n)-Math.floor(i/n))

  return {
    // Lay a new quilt. `coat` picks the fur of each cat, zero for a clue.
    reset(grid,coat){
      n=grid.length
      queue=[];pressed=hover=petted=-1;sway=0;gaze.want=0
      camera.right=camera.top=n/2+.032
      camera.left=camera.bottom=-camera.top
      camera.updateProjectionMatrix()
      if(shape!==n){
        shape=n
        flowers.forEach((m,k)=>{m.geometry.dispose();m.geometry=bloom(n,!!k)})
      }
      tiles=grid.flat().map((color,i)=>{
        const mix=Math.sin(i*127.1+n*311.7)*43758.5453,random=mix-Math.floor(mix)
        const t={i,color,x:i%n-(n-1)/2,y:(n-1)/2-Math.floor(i/n),coat:coat[i]||0,
          ink:0,shown:0,open:false,golden:false,cat:false,happy:0,glow:0,blink:0,
          wantInk:0,wantOpen:false,wantCat:false,
          turn:upright(n)?(random-.5)*.36:random*2*pi,scale:.95+random*.1}
        for(const [name] of soft)t[name]=spring()
        after((i%n+Math.floor(i/n))*26,()=>{t.size.to=1;t.lift.v+=reduce?0:2.4})
        return t
      })
      stir();wake()
    },
    // Show a position. `lag` may hold back proofs and blooms to form a wave.
    paint(cells,marks,open=new Set(),lag=()=>0,gentle=false){
      tiles.forEach((t,i)=>{
        const here=cells[i]===2,color=marks[i],wide=open.has(i)
        if(here!==t.wantCat){t.wantCat=here;arrive(t,here,gentle)}
        if(color!==t.wantInk){
          t.wantInk=color
          after(lag(i,'ink'),()=>{if(t.wantInk===color)recolor(t,color)})
        }
        if(wide!==t.wantOpen){
          t.wantOpen=wide
          after(lag(i,'open'),()=>{if(t.wantOpen===wide)unfold(t,wide,gentle)})
        }
      })
      wake()
    },
    focus(i,hold){if(hover!==i||pressed!==hold){hover=i;pressed=hold;wake()}},
    look(x,y){
      if(x===undefined)gaze.want=0
      else{gaze.to=[x*n-n/2,n/2-y*n];gaze.want=1}
      wake()
    },
    pop(i,force=.24,spread=0){
      const t=tiles[i]
      if(!t)return
      kick(t,force);t.glow=Math.max(t.glow,force*1.7)
      if(spread&&!reduce)for(const v of tiles){
        const d=reach(i,v.i)
        if(d&&d<spread)after(d*48,()=>kick(v,force*.32/d))
      }
      wake()
    },
    twirl(i){
      const t=tiles[i]
      if(!t||reduce)return
      t.spin.v+=upright(shape)?7:16
      kick(t,.2);t.glow=Math.max(t.glow,.5)
      wake()
    },
    // A soft light runs out from a cat along everything it settles.
    beam(i,list,delay=0){
      if(reduce)return
      for(const j of list)after(delay+reach(i,j)*46,()=>{tiles[j].glow=Math.max(tiles[j].glow,.85);kick(tiles[j],.05)})
    },
    hop(i,delay=0,force=.42,ms=0){
      const t=tiles[i]
      after(delay,()=>{kick(t,force);if(ms)smile(t,ms)})
    },
    pet(i){if(petted!==i){petted=i;wake()}},
    breeze(){if(!reduce){sway=1;wake()}},
    stir,nap
  }
}

// Keep every puzzle playable on browsers with GPU acceleration disabled.
function flat(canvas){
  const ctx=canvas.getContext('2d'),motifs='❁✿★♣❧❄✦'
  canvas.width=canvas.height=960
  let grid,coat
  const none=()=>{}
  return {
    reset(g,c){grid=g;coat=c},
    paint(cells,marks,open=new Set()){
      const n=grid.length,u=960/n
      ctx.textAlign='center';ctx.textBaseline='middle'
      grid.flat().forEach((color,i)=>{
        const x=i%n*u,y=Math.floor(i/n)*u
        ctx.font='bold '+u*.6+'px sans-serif'
        ctx.fillStyle='#'+colors[color].toString(16).padStart(6,'0')
        ctx.beginPath();ctx.roundRect(x+2,y+2,u-4,u-4,u*.12);ctx.fill()
        if(cells[i]===2)ctx.fillText(coat[i]?'😸':'😺',x+u/2,y+u/2)
        else if(open.has(i)){
          ctx.fillStyle=marks[i]===ink.gold?'#ffd23e':'#fffdf2'
          ctx.strokeStyle='#6b4a36';ctx.lineWidth=u*.05;ctx.lineJoin='round'
          ctx.strokeText(motifs[n-5],x+u/2,y+u/2);ctx.fillText(motifs[n-5],x+u/2,y+u/2)
          return
        }
        if(!marks[i])return
        ctx.save()
        ctx.translate(x+u*(cells[i]===2?.81:.5),y+u*(cells[i]===2?.19:.5))
        if(cells[i]===2)ctx.scale(.54,.54)
        if(marks[i]!==ink.pencil){
          ctx.fillStyle=marks[i]===ink.gold?'#623b16':'#fffdf2'
          ctx.beginPath();ctx.arc(0,0,u*.31,0,Math.PI*2);ctx.fill()
        }
        ctx.fillStyle='#'+marks[i].toString(16).padStart(6,'0')
        ctx.fillText('×',0,0)
        ctx.restore()
      })
    },
    focus:none,look:none,pop:none,twirl:none,beam:none,hop:none,pet:none,breeze:none,stir:none,nap:none
  }
}

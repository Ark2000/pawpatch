// The quilt: a flat canvas on which every patch, flower and cat is a picture
// from art/board.py and art/cats.py. Only squares that change are painted.
import {ink} from './marks.js'
import {run} from './clock.js'
import {reduce} from './motion.js'
import atlas from './art/quilt.json'
import {version} from './sprites.js'

export const colors=[0xff9388,0x7bdbb2,0xffda65,0x82c9ff,0xc5a0ff,0xffabe2,0xb7df59,0xffa450,0x8093ef,0x5edbe2,0xe5c5a7]
const pi=Math.PI,css=color=>'#'+color.toString(16).padStart(6,'0')
// Clue cats are cream. Cats the player finds wear one of the other coats.
const coats=['cream','orange','gray','tuxedo','brown','siamese','calico']
const crosses={[ink.pencil]:'brown',[ink.green]:'green',[ink.red]:'red',[ink.gold]:'gold'}
// How many squares wide each picture is.
const wide={pad:1.06,cross:.76,bloom:.8,cat:1.1,tail:.66,eye:.2,lid:.2}
// Flowers that stand upright, and by how much the others may turn. The light
// comes from the upper left, so a turn stays below one petal.
const upright=n=>n===8||n===9||n===11
const freedom={5:.56,6:1.2,7:1.2,8:.36,9:.36,10:1,11:.36}

const sheet=new Image()
sheet.src='art/quilt.webp'+version
let ready=false
const loaded=sheet.decode().then(()=>{ready=true},()=>{})

// Pictures are scaled once to the exact size of a square, in halves, so that
// they stay sharp. Until the sheet is here, simple shapes stand in.
function plain(ctx,kind,rest){
  const round=(x,y,a,b=a)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*pi);ctx.fill()}
  ctx.lineCap='round'
  if(kind==='pad'){ctx.fillStyle=css(colors[+rest]);ctx.beginPath();ctx.roundRect(-.488,-.488,.976,.976,.13);ctx.fill()}
  if(kind==='cross'){
    const color=css(+Object.keys(crosses).find(k=>crosses[k]===rest))
    if(rest!=='brown'){ctx.fillStyle=rest==='gold'?'#623b16':'#fffdf2';round(0,0,.305)}
    ctx.strokeStyle=color;ctx.lineWidth=.085;ctx.beginPath();ctx.moveTo(-.14,-.14);ctx.lineTo(.14,.14);ctx.moveTo(.14,-.14);ctx.lineTo(-.14,.14);ctx.stroke()
  }
  if(kind==='bloom'){ctx.fillStyle=rest.endsWith('1')?'#ffc526':'#fffdf4';for(let k=0;k<6;k++)round(.16*Math.sin(k*pi/3),.16*Math.cos(k*pi/3),.1);ctx.fillStyle='#e0913a';round(0,0,.08)}
  if(kind==='cat'){
    ctx.fillStyle={cream:'#ffedd2',orange:'#ffab49',gray:'#a3b3c9',tuxedo:'#5b505f',brown:'#c18d61',siamese:'#f0dfc6',calico:'#fff0dc'}[rest]
    ctx.beginPath();for(const s of [-1,1]){ctx.moveTo(s*.38,-.02);ctx.lineTo(s*.32,-.42);ctx.lineTo(s*.06,-.25)}ctx.fill();round(0,.03,.41,.35)
  }
  if(kind==='eye'){ctx.fillStyle='#2a1714';round(0,0,.05,.06)}
  if(kind==='lid'){ctx.strokeStyle='#3b211c';ctx.lineWidth=.02;ctx.beginPath();ctx.moveTo(-.055,.02);ctx.quadraticCurveTo(0,-.06,.055,.02);ctx.stroke()}
}
function canvasOf(size){
  const made=document.createElement('canvas'),ctx=made.getContext('2d')
  made.width=made.height=size
  ctx.imageSmoothingQuality='high'
  return [made,ctx]
}
function scaled(name,size){
  const at=atlas[name],[made,ctx]=canvasOf(size)
  if(!ready||!at){
    const [kind]=name.split('-')
    ctx.translate(size/2,size/2);ctx.scale(size/wide[kind],size/wide[kind])
    plain(ctx,kind,name.slice(kind.length+1))
    return made
  }
  let from=sheet,[x,y,w]=at
  while(w>size*2){
    const half=Math.ceil(w/2),[step,c]=canvasOf(half)
    c.drawImage(from,x,y,w,w,0,0,half,half)
    from=step;x=y=0;w=half
  }
  ctx.drawImage(from,x,y,w,w,0,0,size,size)
  return made
}
function tinted(source,color){
  const [made,ctx]=canvasOf(source.width)
  ctx.drawImage(source,0,0)
  ctx.globalCompositeOperation='source-in'
  ctx.fillStyle=color;ctx.fillRect(0,0,made.width,made.height)
  return made
}
// A soft shadow in the shape of a picture. Shrinking and stretching blurs it.
function shadow(source){
  const size=source.width,[made,ctx]=canvasOf(size),dark=tinted(source,'#4a2c22')
  const reach=size*.035
  for(let ring=0;ring<3;ring++)for(let k=0;k<8;k++){
    const a=(k+ring*.33)*pi/4,r=reach*(ring+.5)/2
    ctx.globalAlpha=1/(ring*8+k+1)
    ctx.drawImage(dark,Math.cos(a)*r,Math.sin(a)*r)
  }
  return made
}

// Everything that moves is a damped spring, so motions blend when they overlap.
const spring=(x=0)=>({x,v:0,to:x})
// Less than a tenth of a pixel counts as arrived.
const moving=s=>Math.abs(s.to-s.x)>.002||Math.abs(s.v)>.02
function move(s,stiff,damp,h){
  s.v+=((s.to-s.x)*stiff-s.v*damp)*h
  s.x+=s.v*h
}
// Low damping lets things shoot past their size and wobble back.
const soft=[['size',230,13],['lift',420,11.5],['mark',400,13],['flower',185,8.6],['spin',120,8.5],['kit',200,8.4]]
const sized=['size','mark','flower','kit']

export function makeBoard(root){
  const canvas=document.createElement('canvas')
  root.append(canvas)
  const ctx=canvas.getContext('2d',{alpha:false})
  let unit=0,half=0,fresh=true
  // Every picture at the size of this board, side by side on one canvas, which
  // browsers can draw from in one go.
  const [store,shelf]=canvasOf(1)
  let slots=new Map(),free=[0,0,0],still={}
  // `look` asks for the soft shadow of a picture, or for its shape in a color.
  function picture(name,look=''){
    let slot=slots.get(name+look)
    if(!slot){
      const [kind]=name.split('-'),size=Math.max(2,Math.round(wide[kind]*unit))
      let made=scaled(name,size)
      if(look)made=look==='shade'?shadow(made):tinted(made,look)
      if(free[0]+size>store.width)free=[0,free[1]+free[2]+2,0]
      if(free[1]+size>store.height){
        const [copy,c]=canvasOf(1);copy.width=store.width;copy.height=store.height;c.drawImage(store,0,0)
        store.height=free[1]+size*3;shelf.drawImage(copy,0,0)
      }
      slot=[free[0],free[1],size]
      shelf.drawImage(made,slot[0],slot[1])
      free=[free[0]+size+2,free[1],Math.max(free[2],size)]
      slots.set(name+look,slot)
    }
    return slot
  }
  // Have everything ready that this round can show.
  function prepare(){
    slots=new Map();free=[0,0,0];still={}
    store.width=Math.min(2048,Math.max(64,Math.ceil(unit*9)));store.height=Math.ceil(unit*5)
    for(const color of new Set(tiles.map(t=>t.color)))picture('pad-'+color)
    for(const look of ['shade','#5b2b2a','#fffdf2'])picture('pad-0',look)
    for(const coat of new Set(tiles.filter(t=>t.coat).map(t=>t.coat)).add(0)){picture('cat-'+coats[coat]);picture('tail-'+coats[coat])}
    picture('cat-cream','shade');picture('eye');picture('lid')
    picture('bloom-'+n+'-0');picture('bloom-'+n+'-1');picture('bloom-'+n+'-0','shade')
    for(const name of Object.values(crosses))picture('cross-'+name)
    picture('cross-green','shade');picture('cross-brown','shade')
  }
  function stamp(name,x,y,w=1,h=1,turn=0,alpha=1,look){
    if(alpha<=.004)return
    const [sx,sy,size]=picture(name,look),c=Math.cos(turn),s=Math.sin(turn)
    let px=(x+half)*unit,py=(half-y)*unit
    if(w===1&&h===1&&!turn){px=Math.round(px-size/2)+size/2;py=Math.round(py-size/2)+size/2}
    ctx.setTransform(w*c,-w*s,h*s,h*c,px,py)
    ctx.globalAlpha=alpha
    ctx.drawImage(store,sx,sy,size,size,-size/2,-size/2,size,size)
  }

  let n=0,tiles=[],queue=[],awake=false,last=0,hover=-1,pressed=-1,petted=-1
  let sway=0,asleep=false,doze,blink,nudge
  const gaze={x:0,y:0,to:[0,0],pull:0,want:0}
  function wake(){
    if(!awake){awake=true;last=performance.now()}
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

  function advance(now){
    const dt=Math.max(0,Math.min(.05,(now-last)/1000))
    last=now
    if(queue.length){
      const due=queue.filter(e=>e.at<=now)
      if(due.length){queue=queue.filter(e=>e.at>now);due.forEach(e=>e.fn())}
    }
    let alive=petted>=0
    const steps=Math.max(1,Math.ceil(dt*240)),h=dt/steps
    for(const t of tiles){
      t.lift.to=t.i===pressed?-.1:t.i===hover?.026:0
      for(const [name,stiff,damp] of soft){
        const s=t[name]
        if(!moving(s)){s.x=s.to;s.v=0;continue}
        if(reduce){s.x=s.to;s.v=0;continue}
        for(let k=0;k<steps;k++)move(s,stiff,damp,h)
        // What has shrunk away stays away.
        if(s.x<0&&!s.to&&sized.includes(name))s.x=s.v=0
        alive=true
      }
      if(t.glow>.012){t.glow*=Math.exp(-dt*4.6);alive=true}else t.glow=0
      if(t.blink&&now-t.blink<190)alive=true
      else t.blink=0
    }
    const near=1-Math.exp(-dt*13)
    for(const [key,to] of [['x',gaze.to[0]],['y',gaze.to[1]],['pull',gaze.want]]){
      const d=to-gaze[key]
      gaze[key]+=reduce?d:d*near
      if(Math.abs(d)>.012)alive=true
    }
    sway=sway>.02?sway*Math.exp(-dt*.34):0
    return alive||sway>0
  }
  // What a square looks like right now, as a list of numbers.
  function pose(t,now){
    const up=Math.max(-.3,Math.min(.5,t.lift.x)),size=Math.max(.001,t.size.x)
    const wave=sway&&t.open?Math.sin(now*.0021+t.x*.9+t.y*.6)*sway:0
    const mark=t.shown?Math.max(0,t.mark.x)*size:0,open=Math.max(0,t.flower.x)*size,kit=Math.max(0,t.kit.x)*size
    const look=[up,size,Math.min(.6,t.glow*.44),mark,mark>.02?t.shown:0,(1-Math.min(1,t.mark.x))*-1.3,open,open>.02?t.turn+t.spin.x+wave*.16:0,+t.golden,kit]
    if(kit>.02){
      const pet=t.i===petted,glad=pet||now<t.happy
      const dx=gaze.x-t.x,dy=gaze.y-t.y,far=Math.max(.8,Math.hypot(dx,dy))
      look.push(pet&&!reduce?Math.sin(now*.17)*.007:0,
        pet?Math.sin(now*.0085)*.42:sway?Math.sin(now*.005+t.i)*.3*sway:up*1.6,
        glad?1:asleep?2:0,dx/far*.034*gaze.pull,dy/far*.027*gaze.pull,
        t.blink?Math.sin(pi*Math.min(1,(now-t.blink)/190)):0,
        // Stretched while it grows, squashed while it falls back.
        Math.max(-.16,Math.min(.24,t.kit.v*.026)))
    }
    return look
  }
  function same(a,b){
    if(!a||a.length!==b.length)return false
    for(let k=0;k<a.length;k++)if(Math.abs(a[k]-b[k])>.0012)return false
    return true
  }
  // The part of the board a square may touch, in pixels.
  function reachOf(t,look){
    const calm=Math.abs(look[0])<.03&&look[1]<1.02&&look[6]<1.05&&look[9]<1.03,[l,top,r,low]=calm?[.56,.6,.56,.56]:[.95,1.3,.95,.95]
    return [Math.floor((t.x+half-l)*unit),Math.floor((half-t.y-top)*unit),Math.ceil((t.x+half+r)*unit),Math.ceil((half-t.y+low)*unit)]
  }
  const meet=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]
  function patch(t,lying){
    const [up,size,glow,mark,shown,twist,open,turn,golden,kit]=t.look,{x,y}=t,name='pad-'+t.color
    const flat=Math.abs(up)<.004,w=flat?size:(1+up*.21)*size,h=flat?size:(1+up*.28)*size,py=flat?y:y+up*.32
    if(up>.012)stamp('pad-0',x+up*.16,py-.02-up*.3,w,h,0,Math.min(.75,up*3),'shade')
    const still=lying&&flat
    if(!still)stamp(name,x,py,w,h)
    if(up<-.004)stamp('pad-0',x,py,w,h,0,Math.min(.4,-up*1.6),'#5b2b2a')
    if(glow>.004||up>.02)stamp('pad-0',x,py,w,h,0,Math.min(.62,glow+Math.max(0,up)*.3),'#fffdf2')
    if(mark>.02&&kit<=.02)crossAt(shown,x,y+up*.36,(1+up*1.1)*mark,up+twist,up)
    if(open>.02){
      const k=open*t.scale*(1+up*.7),flower='bloom-'+n+'-'+golden
      stamp('bloom-'+n+'-0',x+.018+up*.08,y+up*.3-.03-up*.12,k,k,turn,.5,'shade')
      stamp(flower,x,y+up*.36,k,k,turn)
    }
  }
  function crossAt(shown,x,y,k,turn,up){
    const name='cross-'+crosses[shown]
    stamp(shown===ink.pencil?name:'cross-green',x+.014*k,y-.024*k-Math.max(0,up)*.1,k,k,turn,.5,'shade')
    stamp(name,x,y,k,k,turn)
  }
  function cat(t){
    const [up,,,mark,shown,twist,,,,kit,purr,swish,shut,lx,ly,wink,stretch]=t.look,{x,y}=t
    const hop=Math.max(0,up),coat=coats[t.coat],w=(1-up*.62)*(1-stretch*.7)*kit,h=(1+up*.85)*(1+stretch)*kit,lean=up*(t.i%2?.8:-.8)
    const cx=x+purr,cy=y+.02+hop*.55-(1-h/(1+up*.85))*.36,c=Math.cos(lean),s=Math.sin(lean)
    const on=(name,dx,dy,sx=1,sy=1,turn=0)=>stamp(name,cx+dx*w*c-dy*h*s,cy+dx*w*s+dy*h*c,w*sx,h*sy,lean+turn)
    stamp('cat-cream',x+.02,y-.035-hop*.05,(.98-hop*.7)*kit,(.98-hop*.7)*kit,0,.42-hop*.4,'shade')
    on('tail-'+coat,.2,-.2,1,1,swish)
    on('cat-'+coat,0,0)
    for(const side of [-1,1]){
      if(shut)on('lid',side*.15,shut===1?.012:0,1,shut===1?1:-.8)
      else on('eye',side*.15+lx,.012+ly,1,1-.93*wink)
    }
    if(mark>.02)crossAt(shown,x+.31,y+up*.36+.31,.51*mark,up+twist,up)
  }
  function draw(now){
    awake=false
    if(!n||!unit)return
    const alive=advance(now)
    const all=[0,0,canvas.width,canvas.height],spots=[]
    for(const t of tiles){
      const look=pose(t,now)
      if(!fresh&&same(t.look,look))continue
      const next=reachOf(t,look)
      if(t.look)spots.push(t.reach)
      if(!t.look||next.some((v,k)=>v!==t.reach[k]))spots.push(next)
      t.look=look;t.reach=next
    }
    if(fresh||spots.length){
      const areas=fresh?[all]:gather(spots)
      fresh=false
      for(const area of areas){
        const seen=tiles.filter(t=>meet(area,t.reach)).sort((a,b)=>a.look[0]-b.look[0]||a.i-b.i),[l,top,r,low]=area
        ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1
        ctx.save();ctx.beginPath();ctx.rect(l,top,r-l,low-top);ctx.clip()
        // Patches at rest come in one piece.
        const w=r-l,h=low-top,lying=seen.every(t=>t.look[1]>.998)
        ctx.drawImage(lying?rest():ground(),l,top,w,h,l,top,w,h)
        // A patch that moves leaves its place empty.
        if(lying)for(const t of seen)if(Math.abs(t.look[0])>=.004){
          const x=Math.round((t.x+half-.5)*unit),y=Math.round((half-t.y-.5)*unit),s=Math.ceil(unit)
          ctx.drawImage(ground(),x,y,s,s,x,y,s,s)
        }
        for(const t of seen)patch(t,lying)
        for(const t of seen)if(t.look[9]>.02)cat(t)
        ctx.restore()
      }
    }
    // An event that just fired may already have asked for more.
    if(awake)return true
    if(alive)return awake=true
    if(queue.length){
      // Nothing moves until the next event, so rest until then.
      clearTimeout(nudge)
      nudge=setTimeout(wake,Math.max(0,Math.min(...queue.map(e=>e.at))-performance.now()))
    }
  }
  // Join areas until none of them overlap.
  function gather(list){
    const out=[]
    for(let [l,t,r,b] of list){
      l=Math.max(0,l);t=Math.max(0,t);r=Math.min(canvas.width,r);b=Math.min(canvas.height,b)
      if(l>=r||t>=b)continue
      let at=[l,t,r,b]
      for(let k=0;k<out.length;k++)if(meet(at,out[k])){
        const o=out.splice(k,1)[0]
        at=[Math.min(at[0],o[0]),Math.min(at[1],o[1]),Math.max(at[2],o[2]),Math.max(at[3],o[3])]
        k=-1
      }
      out.push(at)
    }
    return out
  }
  // The cloth below the patches, darker where they rest on it, and the same
  // with all patches in place.
  function layer(name,draw){
    if(!still[name]){
      const [made,c]=canvasOf(canvas.width)
      draw(c);still[name]=made
    }
    return still[name]
  }
  const ground=()=>layer('ground',c=>{
    const [x,y,s]=picture('pad-0','shade'),big=s*1.03
    c.fillStyle='#956957';c.fillRect(0,0,canvas.width,canvas.width);c.globalAlpha=.6
    for(const t of tiles)c.drawImage(store,x,y,s,s,(t.x+half+.012)*unit-big/2,(half-t.y+.022)*unit-big/2,big,big)
  })
  const rest=()=>layer('rest',c=>{
    c.drawImage(ground(),0,0)
    for(const t of tiles){const [x,y,s]=picture('pad-'+t.color);c.drawImage(store,x,y,s,s,Math.round((t.x+half)*unit-s/2),Math.round((half-t.y)*unit-s/2),s,s)}
  })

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
    if(next&&!t.ink){if(!reduce){t.mark.x=0;t.mark.v=7}t.glow=Math.max(t.glow,.35)}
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
    t.spin.x=upright(n)?-.95:-2.6
    if(!gentle){t.flower.x=0;t.flower.v=3;t.glow=.9;kick(t,.24)}
  }
  function arrive(t,here,gentle){
    t.cat=here
    t.kit.to=here?1:0
    if(!here||reduce)return
    if(!gentle){
      t.kit.x=0;t.kit.v=5;smile(t,1500)
      // The patch gives way when the cat lands on it.
      after(330,()=>kick(t,-.2))
    }else if(t.size.x<.5){
      // Cats known from the start pop up once their patch lies there.
      t.kit.to=0
      after(300+(t.i%n+Math.floor(t.i/n))*26,()=>{if(t.cat){t.kit.to=1;t.kit.v=5;kick(t,.2);smile(t,900)}})
    }
  }
  function fit(){
    const size=Math.min(1600,Math.round(root.clientWidth*Math.min(3,devicePixelRatio)))
    if(size&&size!==canvas.width)canvas.width=canvas.height=size
    half=n/2+.032
    unit=canvas.width/(2*half)
    if(tiles.length)prepare()
    fresh=true;wake()
  }
  new ResizeObserver(fit).observe(root)
  canvas.addEventListener('contextrestored',fit)
  loaded.then(fit)
  const reach=(i,j)=>Math.hypot(j%n-i%n,Math.floor(j/n)-Math.floor(i/n))

  return {
    // Lay a new quilt. `coat` picks the fur of each cat, zero for a clue.
    reset(grid,coat){
      n=grid.length
      queue=[];pressed=hover=petted=-1;sway=0;gaze.want=0
      tiles=grid.flat().map((color,i)=>{
        const mix=Math.sin(i*127.1+n*311.7)*43758.5453,random=mix-Math.floor(mix)
        const t={i,color,x:i%n-(n-1)/2,y:(n-1)/2-Math.floor(i/n),coat:coat[i]||0,
          ink:0,shown:0,open:false,golden:false,cat:false,happy:0,glow:0,blink:0,
          wantInk:0,wantOpen:false,wantCat:false,
          turn:(random-.5)*freedom[n],scale:1.04+random*.1}
        for(const [name] of soft)t[name]=spring()
        after((i%n+Math.floor(i/n))*26,()=>{t.size.to=1;t.lift.v+=reduce?0:2.4})
        return t
      })
      fit();stir()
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
        if(d&&d<spread)after(d*48,()=>kick(v,force*.5/d))
      }
      wake()
    },
    twirl(i){
      const t=tiles[i]
      if(!t||reduce)return
      t.spin.v+=upright(n)?7:16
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


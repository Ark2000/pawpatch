import {ink} from './marks.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const colors=[0xff9388,0x7bdbb2,0xffda65,0x82c9ff,0xc5a0ff,0xffabe2,0xb7df59,0xffa450,0x8093ef,0x5edbe2,0xe5c5a7]
export const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const pi=Math.PI
function kitten(fur){
  const pieces=[]
  function add(g,c,x,y,z,angle=0){
    if(g.index)g=g.toNonIndexed()
    g.rotateZ(angle).translate(x,y,z)
    const rgb=new T.Color(c), data=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<data.length;i+=3)rgb.toArray(data,i)
    g.setAttribute('color',new T.BufferAttribute(data,3))
    pieces.push(g)
  }
  function oval(x,y,z,a,b,d,c,r=0,seg=10){
    add(new T.SphereGeometry(1,seg,Math.ceil(seg*.65)).scale(a,b,d),c,x,y,z,r)
  }
  const milk=0xfff2dc,ink=0x45251e,tab=0xb95a2c
  oval(0,-.026,0,.399,.333,.292,fur,0,24)
  oval(0,-.13,.173,.245,.178,.122,milk,0,16)
  oval(0,.25,.151,.032,.071,.025,tab)
  for(const s of [-1,1]){
    const ear=new T.ConeGeometry(.165,.34,12).scale(1,1,.8)
    add(ear,fur,s*.244,.233,-.025,-s*.36)
    add(new T.ConeGeometry(.091,.185,12).scale(1,1,.45),0xff9392,s*.26,.245,.06,-s*.36)
    oval(s*.087,.255,.138,.024,.056,.022,tab,-s*.28)
    oval(s*.156,.005,.268,.049,.059,.035,ink)
    oval(s*.156-.012,.024,.299,.014,.014,.009,0xffffff)
    oval(s*.237,-.069,.224,.062,.034,.019,0xfb8581,-s*.22)
    oval(s*.175,-.316,.166,.095,.077,.09,milk)
    const line=new T.QuadraticBezierCurve3(new T.Vector3(0,-.064,.303),new T.Vector3(s*.033,-.131,.307),new T.Vector3(s*.079,-.077,.298))
    add(new T.TubeGeometry(line,9,.011,5,false),ink,0,0,0)
  }
  oval(0,-.052,.301,.033,.021,.014,ink)
  return mergeGeometries(pieces)
}
function cross(){
  return mergeGeometries([-1,1].map(s=>new RoundedBoxGeometry(.46,.078,.064,1,.032).rotateZ(s*pi/4)))
}
export function makeBoard(root){
  const canvas=document.createElement('canvas')
  root.append(canvas)
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!gl)return flat(canvas)
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,.1,40)
  camera.position.z=12
  const light=new T.DirectionalLight(0xfff4de,2.05)
  light.position.set(-4,7,5)
  scene.add(light,new T.HemisphereLight(0xfffaff,0xffdccf,1.95))
  function mesh(geo,count,color=0xffffff,vertexColors=false){
    const mat=new T.MeshPhongMaterial({color,vertexColors,shininess:30,specular:0x303031})
    const m=new T.InstancedMesh(geo,mat,count)
    m.frustumCulled=false
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(m)
    return m
  }
  const pads=mesh(new RoundedBoxGeometry(.976,.976,.33,2,.133),121)
  const xmark=mesh(cross(),121)
  const badge=mesh(new T.CircleGeometry(.305,24),121)
  const shade=mesh(new T.CircleGeometry(.386,20).scale(1,.89,1),11,0x67462e)
  shade.material.transparent=true
  shade.material.opacity=.29
  const kittens=[mesh(kitten(0xffab49),11,0xffffff,true),mesh(kitten(0xffedd2),11,0xffffff,true)]
  const obj=new T.Object3D(), tint=new T.Color(), meshes=[pads,xmark,badge,shade,...kittens]
  function put(m,x,y,z,w,h,d,tilt=0,spin=0){
    obj.position.set(x,y,z)
    obj.scale.set(w,h,d)
    obj.rotation.set(tilt,0,spin)
    obj.updateMatrix()
    m.setMatrixAt(m.count++,obj.matrix)
  }
  let n=0,tiles=[],marks=[],states=[],pins=[],until=0,raf=0,hover=-1,pressed=-1
  function wake(ms=0){
    until=Math.max(until,performance.now()+(reduce?0:ms))
    if(!raf)raf=requestAnimationFrame(draw)
  }
  function draw(now){
    raf=0
    if(!n)return
    for(const m of meshes)m.count=0
    for(let i=0;i<tiles.length;i++){
      const x=i%n-(n-1)/2,y=(n-1)/2-Math.floor(i/n)
      const t=tiles[i],age=reduce?1:(now-t.at)/1000
      const k=age<0?0:Math.sin(age*21)*Math.exp(-age*7)
      const lift=k*t.force
      const down=i===pressed?.08:0
      const bump=(i===hover?.024:0)+lift-down
      const w=1+bump*.21,h=1+bump*.28
      tint.setHex(colors[t.color]).multiplyScalar(1+bump*1.25)
      pads.setColorAt(i,tint)
      put(pads,x,y+bump*.32-.025,bump,w,h,1,-.127)
      if(marks[i]){
        const small=states[i]===2
        const size=small?.51:1+lift*1.55
        const mx=x+(small?.31:0),my=y+bump*.36+(small?.31:0),mz=(small?1:.35)+bump
        if(marks[i]!==ink.pencil){
          badge.setColorAt(badge.count,tint.setHex(marks[i]===ink.gold?0x623b16:0xfffdf2))
          put(badge,mx,my,mz-.045,size,size,1)
        }
        xmark.setColorAt(xmark.count,tint.setHex(marks[i]))
        put(xmark,mx,my,mz,size,size,1,0,lift)
      }
      if(states[i]===2){
        const jump=Math.max(0,lift*1.38)
        put(shade,x,y-.064,.255+bump,.98-jump*.6,.98-jump*.6,1)
        put(kittens[+pins[i]],x,y+.042+jump*.46,.555+bump,1-lift*.7,1+lift*.95,1,-.105,lift*(i%2?1:-1))
      }
    }
    for(const m of meshes)m.instanceMatrix.needsUpdate=true
    if(badge.count)badge.instanceColor.needsUpdate=true
    if(xmark.count)xmark.instanceColor.needsUpdate=true
    pads.instanceColor.needsUpdate=true
    renderer.render(scene,camera)
    if(now<until)raf=requestAnimationFrame(draw)
  }
  new ResizeObserver(()=>{
    const size=Math.min(1200,Math.round(root.clientWidth*Math.min(2,devicePixelRatio)))
    renderer.setSize(size,size,false)
    wake()
  }).observe(root)
  canvas.addEventListener('webglcontextrestored',()=>wake())
  return {
    reset(grid,given){
      n=grid.length;pins=given;pressed=hover=-1
      camera.right=camera.top=n/2+.032
      camera.left=camera.bottom=-camera.top
      camera.updateProjectionMatrix()
      tiles=grid.flat().map((color,i)=>({color,at:performance.now()+(i%n+Math.floor(i/n))*21,force:.12}))
      wake(1000)
    },
    paint(a,m){states=a;marks=m;wake()},
    focus(i,hold){if(hover!==i||pressed!==hold){hover=i;pressed=hold;wake()}},
    pop(i,big){
      const now=performance.now()
      tiles.forEach((v,j)=>{
        const d=Math.hypot(j%n-i%n,Math.floor(j/n)-Math.floor(i/n))
        if(i===j||big&&d<2.6&&now-v.at>220){
          v.at=now+d*50;v.force=d===0?(big?.43:.24):.13/d
        }
      })
      wake(760)
    }
  }
}

// Keep every puzzle playable on browsers with GPU acceleration disabled.
function flat(canvas){
  const ctx=canvas.getContext('2d')
  canvas.width=canvas.height=960
  let grid,pins
  return {reset(g,p){grid=g;pins=p},focus(){},pop(){},paint(a,marks){
    const n=grid.length,u=960/n
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+u*.6+'px sans-serif'
    grid.flat().forEach((c,i)=>{
      const x=i%n*u,y=Math.floor(i/n)*u
      ctx.fillStyle='#'+colors[c].toString(16).padStart(6,'0')
      ctx.beginPath();ctx.roundRect(x+2,y+2,u-4,u-4,u*.12);ctx.fill()
      if(a[i]===2)ctx.fillText(pins[i]?'😺':'😸',x+u/2,y+u/2)
      if(!marks[i])return
      ctx.save()
      ctx.translate(x+u*(a[i]===2?.81:.5),y+u*(a[i]===2?.19:.5))
      if(a[i]===2)ctx.scale(.54,.54)
      if(marks[i]!==ink.pencil){
        ctx.fillStyle=marks[i]===ink.gold?'#623b16':'#fffdf2';ctx.beginPath();ctx.arc(0,0,u*.31,0,Math.PI*2);ctx.fill()
      }
      ctx.fillStyle='#'+marks[i].toString(16).padStart(6,'0')
      ctx.fillText('×',0,0)
      ctx.restore()
    })
  }}
}

import * as T from 'three'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'

// The camera only ever looks from the front, so faces turned well away from it
// can go. What stays shares its vertices. Together that is a fraction of the
// work for the same picture.
export function front(g){
  g.deleteAttribute('uv')
  if(!g.index)g=mergeVertices(g)
  const at=g.attributes.position,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  const keep=[],used=new Map()
  for(let i=0;i<g.index.count;i+=3){
    const corners=[0,1,2].map(k=>g.index.getX(i+k))
    ;[a,b,c].forEach((v,k)=>v.fromBufferAttribute(at,corners[k]))
    const face=b.sub(a).cross(c.sub(a)),size=face.length()
    if(size<1e-9||face.z/size<-.2)continue
    for(const v of corners){
      if(!used.has(v))used.set(v,used.size)
      keep.push(used.get(v))
    }
  }
  const slim=new T.BufferGeometry()
  for(const [name,{array,itemSize}] of Object.entries(g.attributes)){
    const data=new Float32Array(used.size*itemSize)
    for(const [from,to] of used)for(let k=0;k<itemSize;k++)data[to*itemSize+k]=array[from*itemSize+k]
    slim.setAttribute(name,new T.BufferAttribute(data,itemSize))
  }
  slim.setIndex(keep)
  return slim
}

// Collects simple solids into one mesh with a color per vertex.
export function model(){
  const pieces=[]
  function add(g,color,x=0,y=0,z=0,turn=0){
    g.rotateZ(turn).translate(x,y,z)
    g=front(g)
    const rgb=new T.Color(color),data=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<data.length;i+=3)rgb.toArray(data,i)
    g.setAttribute('color',new T.BufferAttribute(data,3))
    pieces.push(g)
  }
  return {
    add,
    oval(x,y,z,a,b,d,color,turn=0,seg=10){
      add(new T.SphereGeometry(1,seg,Math.ceil(seg*.65)).scale(a,b,d),color,x,y,z,turn)
    },
    // A cushion cut from an outline. `grow` widens it evenly.
    puff(outline,color,z=0,grow=.012,depth=.02,rounds=2){
      const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)))
      add(new T.ExtrudeGeometry(shape,{depth,bevelSize:grow,bevelThickness:.016,bevelSegments:rounds,curveSegments:1}),color,0,0,z)
    },
    done:()=>mergeGeometries(pieces)
  }
}

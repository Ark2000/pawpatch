import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Collects simple solids into one mesh with a color per vertex.
export function model(){
  const pieces=[]
  function add(g,color,x=0,y=0,z=0,turn=0){
    if(g.index)g=g.toNonIndexed()
    g.rotateZ(turn).translate(x,y,z)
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

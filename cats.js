import * as T from 'three'
import {model} from './shapes.js'

// Clue cats are cream. Cats the player finds wear one of the other coats.
export const coats=[
  {fur:0xffedd2,stripe:0xb95a2c},
  {fur:0xffab49,stripe:0xb95a2c},
  {fur:0xa3b3c9,stripe:0x5c6d8b},
  {fur:0x5b505f,stripe:0x5b505f,mask:true},
  {fur:0xc18d61,stripe:0x774628}
]
const milk=0xfff2dc,dark=0x45251e
export const face=[.156,.005,.268]

export function cat({fur,stripe,mask}){
  const {add,oval,done}=model()
  oval(0,-.026,0,.399,.333,.292,fur,0,24)
  if(mask)oval(0,-.105,.118,.288,.212,.194,milk,0,18)
  else oval(0,-.13,.173,.245,.178,.122,milk,0,16)
  oval(0,.25,.151,.032,.071,.025,stripe)
  for(const s of [-1,1]){
    add(new T.ConeGeometry(.165,.34,12).scale(1,1,.8),fur,s*.244,.233,-.025,-s*.36)
    add(new T.ConeGeometry(.091,.185,12).scale(1,1,.45),0xff9392,s*.26,.245,.06,-s*.36)
    oval(s*.087,.255,.138,.024,.056,.022,stripe,-s*.28)
    oval(s*.237,-.069,.224,.062,.034,mask?.034:.019,0xfb8581,-s*.22)
    oval(s*.175,-.316,.166,.095,.077,.09,milk)
    const line=new T.QuadraticBezierCurve3(new T.Vector3(0,-.064,.311),new T.Vector3(s*.033,-.131,.315),new T.Vector3(s*.079,-.077,.306))
    add(new T.TubeGeometry(line,9,.011,5,false),dark)
  }
  oval(0,-.052,.309,.033,.021,.014,dark)
  return done()
}
export function eye(){
  const {oval,done}=model()
  oval(0,0,0,.049,.059,.035,dark,0,12)
  oval(-.014,.021,.031,.017,.017,.009,0xffffff)
  return done()
}
// A closed eye. Upwards it is a smile, turned over it is asleep.
export function lid(){
  const {add,done}=model()
  const arc=new T.QuadraticBezierCurve3(new T.Vector3(-.056,-.022,0),new T.Vector3(0,.066,.012),new T.Vector3(.056,-.022,0))
  add(new T.TubeGeometry(arc,8,.0135,5,false),dark)
  return done()
}
// Drawn around its root, so turning the mesh swishes the tail.
export function tail(){
  const {add,oval,done}=model()
  const bend=new T.CatmullRomCurve3([[0,0,0],[.13,-.005,0],[.215,.075,.01],[.2,.19,.02]].map(v=>new T.Vector3(...v)))
  add(new T.TubeGeometry(bend,10,.046,7,false),0xffffff)
  oval(.2,.195,.02,.047,.047,.046,0xffffff,0,7)
  return done()
}

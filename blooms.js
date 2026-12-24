import {BoxGeometry} from 'three'
import {model} from './shapes.js'

// What a finished group of crosses turns into, one shape per theme. Colors are
// [body, detail, outline]. The outline keeps every shape clear on any patch.
const gold=[0xffc526,0xfff0a6,0x8a5414]
const colors=[
  [0xfffef6,0xffb52e,0xe9d6ae],
  [0xffd3e0,0xe8688f,0xfffaf6],
  [0xff9a76,0xffe6cf,0xfffaf0],
  [0xf26a50,0xfff6e2,0xfffaf0],
  [0xf27b33,0xffb765,0xfffaf0],
  [0xffffff,0xe4f2ff,0x6d97d6],
  [0xffe47c,0xfff8cf,0x5e4ba3]
]
const polar=(radius,steps=50)=>Array.from({length:steps},(_,i)=>{
  const a=i/steps*2*Math.PI,r=radius(a)
  return [Math.sin(a)*r,Math.cos(a)*r]
})
const mirror=half=>[...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
const around=(count,draw)=>{for(let i=0;i<count;i++)draw(i*2*Math.PI/count,i)}

const makers=[
  function daisy(m,[body,detail,edge]){
    around(8,a=>{
      const x=-Math.sin(a),y=Math.cos(a)
      m.oval(x*.17,y*.17,0,.083,.133,.02,edge,a,7)
      m.oval(x*.17,y*.17,.03,.067,.116,.032,body,a,7)
    })
    m.oval(0,0,.055,.09,.09,.055,detail,0,12)
  },
  function blossom(m,[body,detail,edge]){
    const petals=polar(a=>{
      const near=Math.abs(((a*5/(2*Math.PI)+.5)%1+1)%1-.5)*2
      return .285*(.42+.58*Math.sqrt(Math.max(0,1-near*near)))-.05*Math.exp(-((near/.16)**2))
    },50)
    m.puff(petals,edge,-.02,.032,.02,1)
    m.puff(petals,body,.012)
    around(5,a=>m.oval(-Math.sin(a)*.095,Math.cos(a)*.095,.06,.014,.058,.012,detail,a,6))
    m.oval(0,0,.058,.038,.038,.025,detail,0,8)
  },
  function starfish(m,[body,detail,edge]){
    const arms=polar(a=>.2+.085*Math.cos(5*a)+.018*Math.cos(10*a),40)
    m.puff(arms,edge,-.02,.034,.02,1)
    m.puff(arms,body,.012,.02)
    around(5,a=>[.07,.135,.195].forEach((d,k)=>m.oval(-Math.sin(a)*d,Math.cos(a)*d,.056,.021-k*.004,.021-k*.004,.014,detail,0,6)))
    m.oval(0,0,.056,.024,.024,.016,detail,0,6)
  },
  function mushroom(m,[body,detail,edge]){
    const cap=Array.from({length:25},(_,i)=>{const a=Math.PI*(i/24);return [-Math.cos(a)*.27,Math.sin(a)*.25-.01]})
    const under=Array.from({length:11},(_,i)=>{const a=Math.PI*((i+1)/12);return [Math.cos(a)*.27,-Math.sin(a)*.045-.01]})
    const stem=[[-.075,0],[.075,0],[.085,-.12],[.105,-.2],[.05,-.245],[-.05,-.245],[-.105,-.2],[-.085,-.12]]
    m.puff([...cap,...under],edge,-.03,.034,.02,1);m.puff(stem,edge,-.03,.034,.02,1)
    m.puff(stem,edge===0xfffaf0?0xf3dfc0:detail,.004,.008)
    m.puff([...cap,...under],body,.02,.014)
    for(const [x,y,r] of [[-.13,.075,.042],[.03,.15,.05],[.15,.06,.036],[.015,.035,.028]])m.oval(x,y,.066,r,r*.92,.016,detail,0,8)
  },
  function maple(m,[body,detail,edge]){
    const leaf=mirror([[0,1],[.15,.7],[.31,.79],[.24,.37],[.43,.57],[.51,.45],[.83,.51],[.73,.28],[.86,.2],[.46,-.12],[.5,-.29],[.06,-.24],[.05,-.62],[0,-.62]]).map(([x,y])=>[x*.3,y*.3-.03])
    m.puff(leaf,edge,-.02,.03,.02,1)
    m.puff(leaf,body,.012,.007)
    for(const [x,y,long,turn] of [[0,.07,.26,0],[-.07,.02,.17,.98],[.07,.02,.17,-.98]])m.add(new BoxGeometry(.012,long,.012),detail,x,y,.052,turn)
  },
  function flake(m,[body,detail,edge]){
    const bar=(w,h,c,x,y,z,turn)=>m.add(new BoxGeometry(w,h,.03),c,x,y,z,turn)
    for(const [wide,color,z] of [[.05,edge,-.01],[0,body,.03]]){
      around(6,a=>{
        const x=-Math.sin(a),y=Math.cos(a)
        bar(.044+wide,.29+wide*.7,color,x*.145,y*.145,z,a)
        for(const s of [-1,1]){
          const b=a+s*.86
          bar(.036+wide,.105+wide*.7,color,x*.17-Math.sin(b)*.045,y*.17+Math.cos(b)*.045,z,b)
        }
      })
    }
    m.oval(0,0,.035,.062,.062,.03,detail,0,8)
  },
  function star(m,[body,detail,edge]){
    const points=polar(a=>{
      const near=Math.abs(((a*5/(2*Math.PI)+.5)%1+1)%1-.5)*2
      return .285-.155*near**.82
    },20)
    m.puff(points,edge,-.02,.034,.02,1)
    m.puff(points,body,.012,.02)
    m.oval(-.045,.05,.052,.035,.024,.012,detail,.7,7)
  }
]
export function bloom(size,golden=false){
  const m=model()
  makers[size-5](m,golden?gold:colors[size-5])
  return m.done()
}
// Upright shapes only lean a little. The rest may face any way.
export const upright=size=>size===8||size===9

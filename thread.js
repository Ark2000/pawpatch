// The seam around the board. Each settled square sews its share of about a
// hundred stitches, so small boards get several at a time.
export function makeThread(svg){
  const ns='http://www.w3.org/2000/svg'
  let stitches=[],share=1,sewn=0
  return {
    reset(squares){
      svg.replaceChildren()
      share=Math.max(1,Math.round(100/squares))
      const edge=document.createElementNS(ns,'path'),r=4.6,a=1.36,b=100-a,total=squares*share
      const arc=(x,y)=>'A'+r+' '+r+' 0 0 1 '+x+' '+y
      edge.setAttribute('d','M50 '+a+'H'+(b-r)+arc(b,a+r)+'V'+(b-r)+arc(b-r,b)+'H'+(a+r)+arc(a,b-r)+'V'+(a+r)+arc(a+r,a)+'Z')
      const step=edge.getTotalLength()/total,gap=step*.36
      sewn=0
      stitches=Array.from({length:total},(_,k)=>{
        const line=document.createElementNS(ns,'polyline')
        line.setAttribute('points',[0,1/3,2/3,1].map(part=>{
          const {x,y}=edge.getPointAtLength(k*step+gap/2+(step-gap)*part)
          return x.toFixed(2)+','+y.toFixed(2)
        }).join(' '))
        svg.append(line)
        return line
      })
    },
    // Several new stitches run on one after another.
    sew(settled,quick=false){
      const from=sewn
      sewn=Math.min(settled*share,stitches.length)
      stitches.forEach((line,k)=>{
        line.style.transitionDelay=!quick&&k>=from&&k<sewn?(k-from)*26+'ms':''
        line.classList.toggle('on',k<sewn)
      })
      return sewn-from
    },
    // Where the needle is now, in page pixels.
    tip(){
      const box=svg.getBoundingClientRect(),point=stitches[Math.max(0,sewn-1)]?.points.getItem(3)
      return point?[box.left+point.x*box.width/100,box.top+point.y*box.height/100]:[box.left,box.top]
    }
  }
}

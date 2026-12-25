import {analyze} from './marks.js'
import {skill} from './difficulty.js'

const names={
  direct:['直接排除','Direct exclusion'], single:['唯一候选','Only candidate'],
  lock:['区域锁定','Locked line'], common:['公共排除','Shared exclusion'],
  pair:['双色联合','Linked pair'],triple:['三色联合','Linked trio'],many:['多色联合','Linked group'],
  band:['围栏计数','Fence count'],squeeze:['挤压推理','Squeeze'],red:['误标回顾','Red mark']
}
export const skillName=(name,t)=>t(...names[name])
export function technique(s,t){
  const lines=s.form==='lines'&&s.size<4&&(s.axis==='r'?[['双行联合','Linked rows'],['三行联合','Three linked rows']]:[['双列联合','Linked columns'],['三列联合','Three linked columns']])
  return lines?t(...lines[s.size-2]):skillName(skill(s),t)
}
// One line on how to look for each technique.
export const ideas=t=>[
  ['lock',t('某种颜色的空格全挤在同一行或同一列，这条线上的其他颜色就能打叉。','All open squares of a color share a line, so other colors leave that line.')],
  ['common',t('盯住只剩两三格的颜色，找一个和它们全都冲突的格子。','Watch a color with two or three squares left. Find a square that conflicts with all of them.')],
  ['pair',t('两种颜色只剩同样的两行或两列，就把那里占满了。反过来，两行里只剩两种颜色，这两种颜色就不会去别处。三种颜色也一样。','Two colors that only fit in the same two lines fill them. In reverse, two lines that only hold two colors keep those colors. It works with three as well.')],
  ['band',t('从棋盘边上数几行或几列，看里面完整装下了几种颜色。颜色数等于行列数，其他颜色就进不来。','Count a few lines from an edge and the colors that lie completely inside. When the numbers match, no other color gets in.')],
  ['squeeze',t('假设一格有猫，看看附近哪两种颜色会抢最后的位置。抢不开，这格就留空。','Imagine a cat on a square. If two colors then fight over the last spots, the square stays empty.')]
].map(([name,text])=>[skillName(name,t),text])

// Prefer short proofs, then break ties by the player's recent work.
export function choose(grid,cells,red={},gold={},focus=-1){
  const n=grid.length
  const marked=cells.findIndex((v,i)=>v===1&&red[i])
  if(marked>=0)return {kind:'red',source:[marked],place:true,i:marked}
  const {steps}=analyze(grid,cells,red,gold)
  const patches=grid.flat()
  const related=(a,b)=>a%n===b%n||Math.floor(a/n)===Math.floor(b/n)||patches[a]===patches[b]
  let best=Infinity,chosen
  for(const s of steps){
    const base=[2,0,3,5,10,15,20,26][s.rank]
    const nearby=focus>=0&&(s.source.some(j=>related(j,focus))||related(s.i,focus))
    const active=focus<0?[]:[patches[focus],n+Math.floor(focus/n),2*n+focus%n]
    const continuing=s.groups?.some(id=>active.includes(id))
    const score=base+s.source.length*.025-(nearby ? .45 : 0)
      -(continuing&&cells[focus]===1 ? 2.6 : 0)+(cells[s.i]===1?1:0)
    if(score<best){best=score;chosen=s}
  }
  if(!chosen)return
  // Everything else that the same idea rules out right now.
  const same=chosen.kind==='joint'||chosen.kind==='lock'
  const also=!same?[]:steps.filter(s=>s.i!==chosen.i&&s.kind===chosen.kind&&s.form===chosen.form&&s.axis===chosen.axis
    &&cells[s.i]===0&&cells[chosen.i]===0&&s.groups.join()===chosen.groups.join()).map(s=>s.i)
  return {...chosen,also}
}

export function guide(grid,cells,s,t){
  const n=grid.length, flat=grid.flat(),i=s.i
  const row=i=>Math.floor(i/n), col=i=>i%n
  const pos=i=>'('+(row(i)+1)+', '+(col(i)+1)+')'
  const line=(axis,k)=>axis==='r'?t('第 '+(k+1)+' 行','row '+(k+1)):
    axis==='c'?t('第 '+(k+1)+' 列','column '+(k+1)):t('同色区域','the same color')
  const id=s.groups?.[0]
  const group=id<n?t('高亮色块','the highlighted color'):line(id<2*n?'r':'c',id%n)
  const source=s.source
  const area=flat.flatMap((k,j)=>s.groups?.some(g=>[k,n+row(j),2*n+col(j)].includes(g))?[j]:[])
  const cross=t('在 '+pos(i)+' 打叉。','Mark '+pos(i)+' with an ×.')
  const cat=t('双击 '+pos(i)+' 找猫。','Double-tap '+pos(i)+' to find the cat.')
  const again=t('先擦掉 '+pos(i)+' 的棕叉，再重新打叉。','Erase the pencil × at '+pos(i)+', then mark it again.')
  const last=s.place?cat:cells[i]===1?again:cross
  const step=(text,glow,point=-1)=>({text,glow,point})
  if(s.kind==='red')return [
    step(t('看看带红叉的格子。','Look for the red ×.'),source),
    step(t('红叉记录了一次误标。','A red × records a mistaken exclusion.'),source),
    step(t('这个格子里藏着什么？','What is hiding under that ×?'),source),
    step(cat,source,i)]
  if(s.kind==='direct'){
    const j=source[0]
    const axis=row(i)===row(j)?'r':col(i)===col(j)?'c':flat[i]===flat[j]?'k':'d'
    const k=axis==='r'?row(i):col(i)
    const zone=axis==='d'?flat.flatMap((_,v)=>Math.max(Math.abs(row(v)-row(j)),Math.abs(col(v)-col(j)))<=1?[v]:[]):
      flat.flatMap((c,x)=>(axis==='k'?c===flat[j]:axis==='r'?row(x)===k:col(x)===k)?[x]:[])
    const why=axis==='d'?t('斜角相邻的格子也要留空。','Diagonally touching squares must stay empty.'):
      t(line(axis,k)+'已经有猫了。','There is already a cat in '+line(axis,k)+'.')
    return [
      step(t('从 '+pos(j)+' 的猫开始观察。','Start with the cat at '+pos(j)+'.'),source),
      step(t('看看它附近还有哪些格子能排除。','Which highlighted squares can you rule out?'),zone),
      step(why,zone),step(why+t('',' ')+last,source,i)]
  }
  const start=step(t('看看'+group+'。','Look at '+group+'.'),area)
  const count=step(t('这里必须有一只猫。还剩几个候选格？','There must be one cat here. How many options remain?'),source)
  if(s.kind==='single')return [start,count,
    step(t('其他位置都已排除，还剩一格。','All but one square have been ruled out.'),source),
    step(t(group+'只剩一个位置。','Only one option remains in '+group+'.')+t('',' ')+cat,source,i)]
  const all=s.also?.length?t('发光的 '+(s.also.length+1)+' 格都能打叉。','Cross out all '+(s.also.length+1)+' glowing squares.'):last
  const conclude=(text,glow)=>({...step(text+t('',' ')+all,glow,i),also:s.also})
  if(s.kind==='joint'){
    const k=s.size,rows=s.axis==='r'
    const type=rows?t('行','rows'):t('列','columns')
    const list=ids=>ids.map(x=>x+1).join(t('、',', '))
    if(s.form==='band'){
      const {lo,hi}=s,cells=flat.flatMap((_,j)=>{const x=rows?row(j):col(j);return x>=lo&&x<=hi?[j]:[]})
      const place=lo===0?(rows?t('最上面 '+k+' 行','the top '+k+' rows'):t('最左边 '+k+' 列','the left '+k+' columns')):
        hi===n-1?(rows?t('最下面 '+k+' 行','the bottom '+k+' rows'):t('最右边 '+k+' 列','the right '+k+' columns')):
        t('第 '+(lo+1)+' 到 '+(hi+1)+' '+type,type+' '+(lo+1)+' to '+(hi+1))
      return [step(t('只看'+place+'。','Look only at '+place+'.'),cells),
        step(t('哪些颜色的空格全在这里面？数数有几种。','Which colors have all their open squares in here? Count them.'),cells),
        step(t('正好 '+k+' 种。'+k+' 只猫住 '+k+' '+type+'，全满了。','Exactly '+k+'. Their '+k+' cats fill all '+k+' '+type+'.'),source),
        conclude(t('从外面伸进来的颜色，在这里没有位置。','Colors reaching in from outside have no room here.'),source)]
    }
    if(s.form==='lines'){
      const label=t('第 '+list(s.groups.map(id=>id%n))+' '+type,type+' '+list(s.groups.map(id=>id%n)))
      return [step(t('只看'+label+'。','Look only at '+label+'.'),area),
        step(t('这 '+k+' '+type+'里，还剩几种颜色能放猫？','How many colors can still hold a cat in these '+k+' '+type+'?'),source),
        step(t('只剩 '+k+' 种，刚好一'+type+'一只，这些猫都住在这里。','Only '+k+', one for each. Their cats all live here.'),source),
        conclude(t('这 '+k+' 种颜色在别处的格子都要留空。','These '+k+' colors stay empty everywhere else.'),source)]
    }
    const at=list([...new Set(source.map(rows?row:col))].sort((x,y)=>x-y))
    return [step(t('一起看高亮的 '+k+' 种颜色。','Look at the '+k+' highlighted colors together.'),area),
      step(t('它们的空格一共分布在哪几'+type+'？','Which '+type+' do their open squares cover?'),source),
      step(t('只有第 '+at+' '+type+'。'+k+' 种颜色 '+k+' '+type+'，一'+type+'一只，刚好占满。','Only '+type+' '+at+'. '+k+' colors for '+k+' '+type+' fill them up.'),source),
      conclude(t('其他颜色要让出这 '+k+' '+type+'。','Other colors must leave these '+k+' '+type+'.'),source)]
  }
  if(s.kind==='squeeze'){
    const title=id=>id<n?t('一种颜色','one color'):line(id<2*n?'r':'c',id%n)
    const [x,y]=s.groups,colors=x<n
    const both=colors?t('高亮的两种颜色','the two highlighted colors'):t(title(x)+'和'+title(y),title(x)+' and '+title(y))
    const shared=s.together&&(s.together==='k'?t('同一种颜色','the same color'):line(s.together,s.together==='r'?row(s.left[0]):col(s.left[0])))
    return [step(t('留意'+both+'，它们的位置不多了。','Watch '+both+'. They are running out of room.'),source),
      {...step(t('假设 '+pos(i)+' 有猫，它们还剩哪些空格？','Imagine a cat at '+pos(i)+'. Which squares are left for them?'),source,i)},
      {...step(shared?t('剩下的格子全在'+shared+'里，那里只住得下一只猫。','All that is left lies in '+shared+', which has room for one cat only.'):
        t('剩下的格子互相冲突，放了一只就放不下另一只。','The squares left exclude each other. One cat fits, two do not.'),s.left,i)},
      step(t('两只猫挤不下，假设不成立。','Two cats cannot fit, so the idea fails.')+t('',' ')+last,s.left,i)]
  }
  if(s.kind==='lock'){
    const label=line(s.axis,s.axis==='r'?row(i):col(i))
    const why=t('所有候选格都在'+label+'。','All candidates lie in '+label+'.')
    return [start,count,step(why,source),
      conclude(t('这只猫会占用'+label+'。','That cat claims '+label+'.'),source)]
  }
  return [start,count,
    step(t('有没有一个格子，与每个候选位置都冲突？','Which square conflicts with every candidate?'),source),
    step(t('若这里有猫，'+group+'就无处放猫了。','A cat here would leave no space in '+group+'.')+t('',' ')+last,source,i)]
}

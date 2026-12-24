import {analyze} from './marks.js'

export function technique(kind,t){
  const names={
    direct:['直接排除','Direct exclusion'], single:['唯一候选','Only candidate'],
    lock:['区域锁定','Locked line'], common:['公共排除','Shared exclusion'],
    joint:['联合推理','Linked regions'],red:['误标回顾','Red mark']
  }
  return t(...names[kind])
}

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
    const base=[2,0,3,5,10,15][s.rank]
    const nearby=focus>=0&&(s.source.some(j=>related(j,focus))||related(s.i,focus))
    const active=focus<0?[]:[patches[focus],n+Math.floor(focus/n),2*n+focus%n]
    const continuing=s.groups?.some(id=>active.includes(id))
    const score=base+s.source.length*.025-(nearby ? .45 : 0)
      -(continuing&&cells[focus]===1 ? 2.6 : 0)+(cells[s.i]===1?1:0)
    if(score<best){best=score;chosen=s}
  }
  return chosen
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
      step(why,zone),step(why+' '+last,source,i)]
  }
  const start=step(t('看看'+group+'。','Look at '+group+'.'),area)
  const count=step(t('这里必须有一只猫。还剩几个候选格？','There must be one cat here. How many options remain?'),source)
  if(s.kind==='single')return [start,count,
    step(t('其他位置都已排除，还剩一格。','All but one square have been ruled out.'),source),
    step(t(group+'只剩一个位置。','Only one option remains in '+group+'.')+' '+cat,source,i)]
  if(s.kind==='joint'){
    const lines=[...new Set(source.map(s.axis==='r'?row:col))].map(k=>k+1).sort((a,b)=>a-b).join(', ')
    const type=s.axis==='r'?t('行','rows'):t('列','columns')
    const why=t(s.groups.length+' 种颜色刚好占满第 '+lines+' '+type+'。',s.groups.length+' colors fill '+type+' '+lines+'.')
    return [step(t('一起观察高亮的几个色块。','Consider these colors together.'),area),
      step(t('数数这些颜色的候选格跨了几'+type+'。','How many '+type+' contain these candidates?'),source),
      step(why,source),step(why+' '+last,source,i)]
  }
  if(s.kind==='lock'){
    const label=line(s.axis,s.axis==='r'?row(i):col(i))
    const why=t('所有候选格都在'+label+'。','All candidates lie in '+label+'.')
    return [start,count,step(why,source),
      step(t('这只猫会占用'+label+'。','That cat claims '+label+'.')+' '+last,source,i)]
  }
  return [start,count,
    step(t('有没有一个格子，与每个候选位置都冲突？','Which square conflicts with every candidate?'),source),
    step(t('若这里有猫，'+group+'就无处放猫了。','A cat here would leave no space in '+group+'.')+' '+last,source,i)]
}

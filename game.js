import {theme} from './themes.js'
import {musicControl} from './music.js'
import {choose,guide,technique} from './coach.js'
import ratings from './difficulty.json'
import {complete} from './completion.js'
import {marks,ink,analyze} from './marks.js'
import {effects} from './audio.js'
import puzzles from './levels.json'
import {makeBoard, reduce} from './render.js'
const $=q=>document.querySelector(q),root=$('#board'),board=makeBoard(root)
const modal=$('dialog'),key='pawpatch.v1'
let save={}
try{save=JSON.parse(localStorage.getItem(key))||{}}catch{}
save.games??={}
save.zh??=navigator.language.startsWith('zh')
save.bgm??=75
save.sfx??=100
const {play,stop,setEffectsVolume,musicGain}=effects(save)
function slider(name,enabled){
  const input=$('#'+name)
  input.value=enabled?save[name]:0
  $('output[for="'+name+'"]').value=input.value+'%'
}
function soundLabel(){
  slider('sfx',!save.muted)
  const button=$('#sound')
  button.setAttribute('aria-pressed',String(!save.muted))
  button.ariaLabel=t('音效','Sound effects')
  button.title=save.muted?t('开启音效','Enable sound'):t('关闭音效','Mute effects')
}
$('#sound').onclick=()=>{
  save.muted=!save.muted
  soundLabel()
  persist()
  if(save.muted)stop()
  else play('pop')
}
const t=(zh,en)=>save.zh?zh:en
const {musicTheme,sync}=musicControl($('#music'),save,persist,t,musicGain,slider)
$('#bgm').oninput=e=>{
  const value=e.target.valueAsNumber
  if(value)save.bgm=value
  save.music=value>0
  sync();persist()
}
$('#sfx').oninput=e=>{
  const value=e.target.valueAsNumber
  if(value)save.sfx=value
  save.muted=!value
  if(save.muted)stop()
  setEffectsVolume();soundLabel();persist()
}
$('#sfx').onchange=()=>play('pop')
const ordered=ratings.map(r=>r.id)
const number=id=>ordered.indexOf(id)+1
function difficulty(id){
  const rank=Math.floor(ordered.indexOf(id)/20)
  return t(['入门','轻松','进阶','挑战','高手'][rank],['Starter','Easy','Medium','Hard','Expert'][rank])
}
let lesson,stage,overlay
let index,p,n,a,pins,game,startTime,history=[],won=false,lost=false,notice,finish,ptr,lastTap,focus=-1
function persist(){
  try{localStorage.setItem(key,JSON.stringify(save))}catch{}
}
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
function tick(){
  const now=performance.now()
  if(!won&&!lost&&!modal.open&&!document.hidden)game.time+=(now-startTime)/1000
  startTime=now
  $('#timer').textContent=clock(game.time)
}
function enter(i,replay=false){
  commitTap()
  dismiss()
  clearTimeout(finish)
  modal.close()
  lost=false
  $('#close').hidden=false
  index=save.index=i;p=puzzles[i];n=p.grid.length
  pins=Array.from({length:n*n},(_,j)=>p.given.includes(Math.floor(j/n))&&p.cats[Math.floor(j/n)]===j%n)
  game=save.games[i]??={}
  if(replay||!game.cells){game.cells=pins.map(v=>v?2:0);game.time=0;game.gold={};game.completed={};game.red={}}
  game.red??={}
  a=game.cells
  a.forEach((v,i)=>{if(v===1&&answer(i))game.red[i]=true})
  restoreRed()
  // Keep visible gold crosses when migrating an in-progress puzzle.
  if(!game.gold){
    game.gold={}
    marks(p.grid,a,game.red).forEach((color,i)=>{if(color===ink.gold)game.gold[i]=true})
  }
  game.completed??={}
  complete(a,n,game.completed) // Silent when resuming an older save.
  history=[];lastTap=ptr=null;focus=-1;won=false
  startTime=performance.now()
  board.reset(p.grid,pins)
  labels();paint();tick()
  if(a.filter(v=>v===2).length===n){won=true;victory()}
  else if(Object.keys(game.red).length>=2)failRound()
}
function labels(){
  dismiss()
  theme(n,t)
  $('#mixer').title=$('#mixer').ariaLabel=t('调节音量','Volume')
  $('#bgmLabel').textContent=t('背景音乐','Music')
  $('#sfxLabel').textContent=t('音效','Sound effects')
  musicTheme(n)
  soundLabel()
  document.documentElement.lang=save.zh?'zh-CN':'en'
  $('#rule').textContent=t('每行、每列、每种颜色各一只猫，斜角也不能相邻','One cat per row, column and color. No touching, even diagonally.')
  $('#lang').textContent=t('EN','中文')
  $('#level').textContent=t('第 '+number(index)+' 关','Level '+number(index))
  $('#levels').title=difficulty(index)
  $('#undo span').textContent=t('撤销','Undo')
  $('#reset span').textContent=t('重来','Reset')
  $('#hint span').textContent=t('提示','Hint')
  $('#help').ariaLabel=t('玩法说明','How to play')
  $('#close').ariaLabel=t('关闭','Close')
  message()
}
function message(text){
  clearTimeout(notice)
  $('#note').textContent=text||(Object.keys(game.red).length
    ? t('已误标一次，再出现红叉就要重来','One miss. A second red × ends this round.')
    : t('单击或滑动排除 · 双击放猫','Tap or drag to mark · Double-tap for a cat'))
  if(text)notice=setTimeout(()=>message(),2500)
}
function restoreRed(){
  for(const i of Object.keys(game.red))if(a[i]!==2)a[i]=1
}
function render(){
  const colors=marks(p.grid,a,game.red,game.gold)
  // A guess can become provable later. Only a deduction made at marking
  // time earns gold; ordinary marks can still turn green.
  colors.forEach((c,i)=>{if(c===ink.gold&&!game.gold[i])colors[i]=ink.pencil})
  board.paint(a,colors)
}
function paint(){
  const count=a.filter(v=>v===2).length
  $('#score').textContent=count+' / '+n
  $('#undo').disabled=won||!history.length
  render();persist()
}
function snapshot(){
  if(history.length===150)history.shift()
  history.push(a.slice())
}
function burst(i,total,gold=false){
  if(reduce)return
  const box=root.getBoundingClientRect(),size=box.width/n
  const x=i<0?box.left+box.width/2:box.left+(i%n+.5)*size
  const y=i<0?box.top+box.width/2:box.top+(Math.floor(i/n)+.5)*size
  for(let k=0;k<total;k++){
    const el=document.createElement('span'),theta=2*Math.PI*k/total
    el.className='fx';el.textContent=['✦','●','★','✧'][k%4]
    el.style.cssText='left:'+x+'px;top:'+y+'px;color:'+(gold?['#ffc11c','#fffad2','#ff9300','#fff']:['#ffb412','#fff','#ff7e60','#7e60df'])[k%4]
    document.body.append(el)
    const d=(i<0?box.width*.8:size)*(.6+Math.random()*.6)
    const dx=Math.cos(theta)*d,dy=Math.sin(theta)*d
    el.animate([{transform:'translate(-50%,-50%) scale(.3)'},{transform:'translate('+dx*.75+'px,'+(dy*.75-28)+'px) scale(1.1) rotate(100deg)',offset:.55},{transform:'translate('+dx+'px,'+(dy+15)+'px) scale(0) rotate(210deg)'}],{duration:i<0?1100:520,easing:'ease-out'}).onfinish=()=>el.remove()
  }
}
const answer=i=>p.cats[Math.floor(i/n)]===i%n
function place(i){
  if(lost||won||i<0||a[i]===2)return
  if(!answer(i)){
    play("miss")
    board.pop(i,false)
    if(!reduce)root.animate([0,-6,5,-3,2,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:260})
    message(t('这里没有猫咪，再看看其他格子','No kitty here. Try another square.'))
    if(a[i]!==1){snapshot();a[i]=1;completionSounds();paint()}
    return
  }
  play("cat",.97+Math.random()*.09,.69)
  snapshot();a[i]=2
  completionSounds()
  board.pop(i,true);burst(i,10)
  if(!reduce)$('#score').animate([{transform:'scale(1)'},{transform:'scale(1.45) rotate(6deg)'},{transform:'scale(1)'}],300)
  if(a.filter(v=>v===2).length===n){
    tick();won=true;game.best=Math.min(game.best??Infinity,game.time)
    play("win",1,1.35,.62)
    burst(-1,54)
    finish=setTimeout(victory,reduce?0:840)
  }
  paint()
}
function locate(e){
  const b=root.getBoundingClientRect()
  const x=Math.floor((e.clientX-b.left)*n/b.width),y=Math.floor((e.clientY-b.top)*n/b.height)
  return x<0||x>=n||y<0||y>=n?-1:y*n+x
}
// During the double-tap window, show a provisional pencil mark only.
let pending
function commitTap(){
  clearTimeout(pending)
  if(lastTap?.candidate){
    lockRed(lastTap.i)
    paint()
  }
  lastTap=null
}
function failRound(){
  lost=true
  clearTimeout(pending)
  lastTap=ptr=null
  board.focus(-1,-1)
  paint()
  $('#close').hidden=true
  $('h2').textContent=t('两个红叉，本局结束','Two red marks')
  $('article').innerHTML='<p>'+t('重新挑战本关，所有标记都会清空。','Try this level again with a clean board.')+'</p><button class="go">'+t('重新挑战','Try again')+'</button>'
  $('.go').onclick=()=>enter(index,true)
  modal.showModal()
}
function lockRed(i){
  game.red[i]=true
  a[i]=1
  play('miss')
  board.pop(i,false)
  if(Object.keys(game.red).length>=2){failRound();return}
  message(t('红叉处有猫，双击找到它！','A cat is here! Double-tap the red ×.'))
}
let lastGold=-Infinity
function completionSounds(){
  const cues=complete(a,n,game.completed)
  const gain={row:1.22,column:.63,ring:1.95}
  cues.forEach((cue,j)=>play(cue,1,gain[cue],j*.105))
  return cues.length>0
}
function feedback(i,drag=false){
  const finished=a[i]===1&&completionSounds()
  const color=marks(p.grid,a,game.red,game.gold)[i]
  if(color===ink.gold){
    if(!game.gold[i]){
      const proof=analyze(p.grid,a,game.red,game.gold).proofs[i]
      if(proof)message('✦ '+technique(proof.kind,t))
      game.gold[i]=true
      const now=performance.now()
      const rapid=now-lastGold<120
      play('gold',1,rapid?1.35:3.2)
      burst(i,rapid?4:8,true)
      lastGold=now
    }else play('pop',1.35)
    board.pop(i,true)
  }else{
    if(!finished)play('pop',!color ? .8 : color===ink.green ? 1.4 : 1+Math.random()*.14,drag?.64:.95)
    board.pop(i,false)
  }
}
function mark(i){
  if(!ptr||i<0||a[i]===2||game.red[i]||a[i]===ptr.mode)return
  if(ptr.mode&&answer(i)){
    lockRed(i);render();return
  }
  if(!ptr.saved){snapshot();ptr.saved=true}
  a[i]=ptr.mode
  feedback(i,ptr.drag)
  render()
}
root.oncontextmenu=e=>e.preventDefault()
root.onpointerdown=e=>{
  if(document.querySelector("#volume:popover-open"))return
  if(lost||won||ptr||!e.isPrimary)return
  const i=locate(e)
  if(i<0)return
  if(lastTap&&(lastTap.i!==i||e.button===2))commitTap()
  if(lost)return
  dismiss()
  root.setPointerCapture(e.pointerId)
  focus=i;ptr={id:e.pointerId,i,prev:i,mode:a[i]===1?0:1,right:e.button===2}
  board.focus(i,i)
}
root.onpointermove=e=>{
  const i=locate(e)
  if(!ptr){if(e.pointerType==='mouse')board.focus(i,-1);return}
  if(ptr.id!==e.pointerId||i<0||i===ptr.prev)return
  ptr.drag=true;commitTap()
  if(lost)return
  mark(ptr.prev)
  if(lost)return
  const dx=i%n-ptr.prev%n,dy=Math.floor(i/n)-Math.floor(ptr.prev/n)
  const steps=Math.max(Math.abs(dx),Math.abs(dy))
  for(let j=1;j<=steps&&!lost;j++)mark(ptr.prev+Math.round(dx*j/steps)+n*Math.round(dy*j/steps))
  if(lost)return
  ptr.prev=i;board.focus(i,i)
}
root.onpointerleave=()=>{if(!ptr)board.focus(-1,-1)}
root.onpointercancel=()=>{ptr=null;board.focus(-1,-1);paint()}
root.onpointerup=e=>{
  if(!ptr||e.pointerId!==ptr.id)return
  const {i,right,drag}=ptr
  board.focus(-1,-1)
  if(!drag&&locate(e)===i){
    if(a[i]===2){play("cat",1.1,.6);board.pop(i,true);burst(i,6);lastTap=null}
    else if(right||lastTap?.i===i){
      clearTimeout(pending)
      if(lastTap?.candidate)a[i]=0
      if(!right&&lastTap.saved){a[i]=lastTap.before;history.pop()}
      lastTap=null;place(i)
    }else{
      const before=a[i],candidate=answer(i)&&!game.red[i]
      if(candidate){a[i]=1;board.pop(i,false)}
      else mark(i)
      // A proven exclusion never needs to wait for a cat placement.
      if(!game.gold[i]){
        lastTap={i,before,saved:ptr.saved,candidate}
        pending=setTimeout(commitTap,380)
      }
    }
  }
  ptr=null;paint()
}
root.onkeydown=e=>{
  const moves={ArrowRight:1,ArrowLeft:-1,ArrowUp:-n,ArrowDown:n}
  if(won||ptr)return
  commitTap()
  if(lost)return
  dismiss()
  if(focus<0)focus=0
  if(e.key in moves)focus=Math.min(n*n-1,Math.max(0,focus+moves[e.key]))
  else if(e.key==='Enter')place(focus)
  else if(e.key===' '&&a[focus]!==2){
    if(game.red[focus])return
    if(answer(focus))lockRed(focus)
    else{snapshot();a[focus]=1-a[focus];feedback(focus)}
    paint()
  }
  else return
  e.preventDefault();board.focus(focus,-1)
}
function show(title,html,action,fn){
  commitTap()
  if(lost)return
  dismiss()
  $('h2').textContent=title
  $('article').innerHTML=html+(action?'<button class="go">'+action+'</button>':'')
  if(action)$('.go').onclick=fn
  modal.showModal()
}
function victory(){
  const gold=Object.keys(game.gold).length
  const end=Object.values(save.games).filter(g=>g.best!=null).length===100
  const order=ordered, pos=number(index)
  const next=[...order.slice(pos),...order.slice(0,pos-1)].find(id=>save.games[id]?.best==null)??order[pos]??-1
  show(end?t('百关全通！','All 100 complete!'):t('猫咪到齐啦！','All cats found!'),
    '<img class="win" src="cover.webp" alt=""><p>'+$('#level').textContent+' · '+clock(game.time)+' · '+t('最佳 ','Best ')+clock(game.best)+'</p><p class="earned">✦ '+t('本局金叉','Gold crosses')+' × '+gold+'</p>',
    next<0?t('选关','Levels'):t('下一关','Next level'),()=>next<0?list():enter(next,save.games[next]?.best!=null))
}
function list(){
  const ids=ordered
  const count=Object.values(save.games).filter(g=>g.best!=null).length
  const buttons=ids.map((id,i)=>{
    const classes=[save.games[id]?.best!=null?'done':'',index===id?'current':''].join(' ')
    const title=difficulty(id)+' · '+puzzles[id].grid.length+'×'+puzzles[id].grid.length
    return '<button title="'+title+'" class="'+classes+'">'+(i+1)+'</button>'
  })
  const rows=Array.from({length:5},(_,j)=>{
    const title=difficulty(ids[j*20])
    return '<h3>'+title+'</h3><div class="list">'+buttons.slice(j*20,j*20+20).join('')+'</div>'
  })
  show(t('选择关卡','Levels')+' · '+count+'/100',
    rows.join(''))
  if(lost)return
  document.querySelectorAll('.list button').forEach((b,i)=>b.onclick=()=>{
    const id=ids[i]
    enter(id,save.games[id]?.cells?.filter(x=>x===2).length===puzzles[id].grid.length)
  })
  $('.current').scrollIntoView({block:'nearest'})
}
$('#levels').onclick=list
$('#lang').onclick=()=>{save.zh=!save.zh;labels();persist()}
$('#help').onclick=()=>show(t('怎么玩？','How to play'),t(
  '<p>每行、每列、每种颜色各藏着一只猫。猫咪互不相邻，斜角也要隔开。</p><p>单击格子画 ×，再点一次擦除。按住滑动可以连续标记。双击找猫，浅色猫咪是已知线索。每只猫的横排、竖排和周围一圈各有一种完成音。</p><p>绿叉是直接排除，先亲手标出排除项，再用绿叉或金叉推理，才能拿到新的金叉。每格每局奖励一次。棕叉是推测。例如某种颜色的猫只能在一列时，这列里的其他颜色就可以打金叉。</p><p>红叉表示误标了猫咪，双击可找到它。第二个红叉结束本局，重来会清空红叉。</p>',
  '<p>Find one cat in each row, column and color. Cats never touch, even diagonally.</p><p>Tap to mark or erase an ×. Drag across cells to mark several. Double-tap or right-click to find a cat. Cream cats are clues. Finish marking a cat’s row, column or neighbors for three distinct sounds.</p><p>Green marks follow from known cats. Brown marks are guesses. Mark your exclusions first. Only visible green and gold marks narrow down the possibilities for new gold marks. For example, if one color is confined to a column, you can rule out other colors in that column.</p><p> A red mark means you crossed out a cat. Double-tap to reveal it. A second red mark ends the round. Restart to clear all marks.</p>'),t('明白了','Got it'),()=>modal.close())
$('#undo').onclick=()=>{
  if(!history.length||won||ptr)return
  dismiss()
  play("pop",.78)
  commitTap()
  if(lost)return
  const prev=history.pop()
  prev.forEach((v,i)=>{if(v!==a[i])board.pop(i,false)})
  a=game.cells=prev;restoreRed();paint()
}
$('#reset').onclick=()=>show(t('重新开始？','Start over?'),t('清空本局所有标记和用时，包括红叉。','Reset the timer and clear all marks, including red ones.'),t('重来','Reset'),()=>enter(index,true))
function dismiss(){
  if(!lesson)return
  overlay.remove()
  lesson=null
  $('#hint span').textContent=t('提示','Hint')
  $('#note').classList.remove('coaching')
  message()
}
function explain(){
  const {text,glow,point}=lesson[stage]
  const highlighted=new Set(glow)
  overlay.replaceChildren()
  for(let j=0;j<n*n;j++){
    const el=document.createElement('i')
    if(j===point)el.className='target'
    else if(highlighted.has(j))el.className='source'
    overlay.append(el)
  }
  clearTimeout(notice)
  $('#note').classList.add('coaching')
  $('#note').textContent=(stage+1)+'/4 · '+text
  $('#hint span').textContent=stage===3?t('收起','Close'):t('继续','More')
}
$('#hint').onclick=()=>{
  if(lost||ptr)return
  if(won){clearTimeout(finish);victory();return}
  commitTap()
  if(lost)return
  if(lesson){
    if(stage===3)dismiss()
    else{stage++;explain()}
    return
  }
  const step=choose(p.grid,a,game.red,game.gold,focus)
  if(!step){message(t('检查一下棕叉，试着擦掉推测。','Try erasing a pencil mark.'));return}
  lesson=guide(p.grid,a,step,t)
  stage=0
  overlay=document.createElement('div')
  overlay.className='overlay'
  overlay.style.gridTemplateColumns='repeat('+n+',1fr)'
  overlay.setAttribute('aria-hidden','true')
  root.append(overlay)
  explain()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
$('#close').onclick=()=>modal.close()
modal.oncancel=e=>{if(lost)e.preventDefault()}
modal.onclose=()=>{startTime=performance.now()}
document.onvisibilitychange=()=>{startTime=performance.now();persist()}
window.onpagehide=persist
enter(save.index??ordered[0])
setInterval(tick,500)

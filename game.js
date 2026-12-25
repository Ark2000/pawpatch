import {travel,placeName} from 'pawkit/places.js'
import {musicControl} from 'pawkit/music.js'
import {choose,guide,technique,skillName,ideas} from './coach.js'
import ratings from './difficulty.json'
import {complete,blooming,groups} from './completion.js'
import {marks,ink,analyze} from './marks.js'
import {sound} from 'pawkit/sound.js'
import {makeFx} from 'pawkit/fx.js'
import {makeThread} from './thread.js'
import {makeGarden} from 'pawkit/garden.js'
import {nameOf} from 'pawkit/names.js'
import {say,sayGroup} from './words.js'
import {due} from './tutor.js'
import puzzles from './levels.json'
import {makeBoard,colors} from './render.js'
import {reduce,calm} from 'pawkit/motion.js'
const $=q=>document.querySelector(q),root=$('#board'),board=makeBoard(root)
const section=$('section'),modal=$('dialog'),key='pawpatch.v1'
const fx=makeFx($('#fx'),$('.shell')),thread=makeThread($('#thread')),garden=makeGarden($('#garden'))
let save={}
try{save=JSON.parse(localStorage.getItem(key))||{}}catch{}
if(typeof save!=='object')save={}
save.games??={}
save.zh??=navigator.language.startsWith('zh')
save.bgm??=75
save.sfx??=100
calm(!!save.still)
function persist(){
  try{localStorage.setItem(key,JSON.stringify(save))}catch{}
}
const t=(zh,en)=>save.zh?zh:en
// A little bump for something that just changed.
function bump(el,peak,duration=320){
  if(!reduce)el.animate([{transform:'none'},{transform:peak},{transform:'none'}],{duration,easing:'ease-out'})
}
const buzz=pattern=>{if(!save.muted)navigator.vibrate?.(pattern)}

let music
const audio=sound(save,()=>music?.position()||0)
music=musicControl($('#music'),save,persist,t,audio.musicGain,slider)
function slider(name,enabled){
  const input=$('#'+name)
  input.value=enabled?save[name]:0
  input.style.setProperty('--at',input.value+'%')
  $('output[for="'+name+'"]').value=input.value+'%'
}
function soundLabels(){
  const on=!save.muted,button=$('#sound')
  slider('sfx',on)
  button.setAttribute('aria-pressed',String(on))
  button.ariaLabel=t('音效','effects')
  button.title=on?t('关闭音效','Mute effects'):t('开启音效','Play effects')
}
$('#sound').onclick=()=>{
  save.muted=!save.muted
  audio.volume();soundLabels();persist()
  if(save.muted)audio.stop()
  else audio.touch(0)
}
$('#bgm').oninput=e=>{
  const value=e.target.valueAsNumber
  if(value)save.bgm=value
  save.music=value>0
  music.sync();persist()
}
$('#sfx').oninput=e=>{
  const value=e.target.valueAsNumber
  if(value)save.sfx=value
  save.muted=!value
  if(save.muted)audio.stop()
  audio.volume();soundLabels();persist()
}
$('#sfx').onchange=()=>audio.touch(0)
function motionLabel(){
  $('#motion').setAttribute('aria-pressed',String(!save.still))
  $('#motion').title=save.still?t('开启动画','Turn motion on'):t('关闭动画','Turn motion off')
  $('#motionLabel').textContent=save.still?t('动画已关闭','Motion is off'):t('动画效果','Motion')
}
$('#motion').onclick=()=>{
  save.still=!save.still
  calm(save.still);motionLabel();persist()
  if(save.still)return
  cats.filter(i=>a[i]===2).forEach((i,k)=>board.hop(i,k*70,.4,1500))
  const box=$('#motion').getBoundingClientRect()
  fx.petals(box.left+21,box.top+21,8,44)
}

const ordered=ratings.map(r=>r.id)
const number=id=>ordered.indexOf(id)+1
function difficulty(id){
  const rank=Math.floor(ordered.indexOf(id)/20)
  return t(['入门','轻松','进阶','挑战','高手','公共排除','双色联合','多色联合','挤压推理','融会贯通'][rank],
    ['Starter','Easy','Medium','Hard','Expert','Shared exclusion','Linked pairs','Linked groups','Squeeze','Everything at once'][rank])
}
// What a level cannot be solved without, hardest last.
const needs=id=>(ratings[ordered.indexOf(id)].needs).map(name=>skillName(name,t)).join(t('、',', '))
let index,p,n,a,cats,game,startTime,history=[],won=false,lost=false
// `maybe` is a first tap on a hidden cat: shown as a mark, still undecided.
let tints=[],open=new Set(),timers=[],notice,said=0,ptr,lastTap,pending,maybe=-1,focus=-1
let lesson,stage,overlay,ending,teaching=false
const answer=i=>cats[Math.floor(i/n)]===i
const pan=i=>i%n/(n-1)*2-1
const reach=(i,j)=>Math.hypot(i%n-j%n,Math.floor(i/n)-Math.floor(j/n))
const named=i=>nameOf(index,Math.floor(i/n),t)
const reds=()=>Object.keys(game.red).length
// Page position of a square, and its size.
function spot(i){
  const box=root.getBoundingClientRect(),u=box.width/n
  return [box.left+(i%n+.5)*u,box.top+(Math.floor(i/n)+.5)*u,u]
}
function later(ms,fn){
  if(reduce)fn()
  else timers.push(setTimeout(fn,ms))
}
const purring=new Set()
function purr(who,on,side){
  if(on)purring.add(who)
  else purring.delete(who)
  audio.purr(purring.size>0,side)
}
// Time is only kept for the save. Nobody is being hurried.
function tick(){
  const now=performance.now()
  if(!won&&!lost&&!modal.open&&!document.hidden)game.time+=(now-startTime)/1000
  startTime=now
}

function enter(i,replay=false,first=false){
  commitTap()
  dismiss()
  timers.forEach(clearTimeout);timers=[]
  letGo()
  purring.clear();audio.purr(false);maybe=-1
  modal.close()
  lost=won=false
  index=save.index=i;p=puzzles[i];n=p.grid.length
  cats=p.cats.map((c,r)=>r*n+c)
  const given=p.given.map(r=>cats[r])
  game=save.games[i]??={}
  const fresh=replay||!game.cells
  if(fresh)Object.assign(game,{cells:p.grid.flat().map((_,j)=>given.includes(j)?2:0),time:0,gold:{},completed:{},red:{},peak:0})
  if(fresh)game.taught=i!==ordered[0]||!!save.taught
  game.red??={}
  a=game.cells
  a.forEach((v,j)=>{if(v===1&&answer(j))game.red[j]=true})
  restoreRed()
  // Keep visible gold crosses when migrating an in-progress puzzle.
  if(!game.gold){
    game.gold={}
    marks(p.grid,a,game.red).forEach((color,j)=>{if(color===ink.gold)game.gold[j]=true})
  }
  game.completed??={}
  complete(a,p.grid,game.completed) // Silent when resuming an older save.
  won=a.filter(v=>v===2).length===n
  if(won)finishAll()
  history=[];lastTap=ptr=null;focus=-1
  startTime=performance.now()
  ending=null;section.classList.remove('over')
  teaching=!won&&game.taught===false
  board.reset(p.grid,Object.fromEntries(cats.map((j,r)=>[j,given.includes(j)?0:1+(r*5+i)%6])))
  thread.reset(n*n)
  labels()
  garden.set(n,Object.keys(game.completed).length,index)
  paint(undefined,true)
  if(!first)audio.unfold()
  if(won)celebrated()
  else if(reds()>=2)failRound()
  else teach()
}
function labels(){
  dismiss()
  $('#theme').textContent=placeName(n,t)+' · '+n+'×'+n
  travel(n);fx.theme(n);audio.theme(n)
  $('#mixer').title=$('#mixer').ariaLabel=t('声音与动画','Sound and motion')
  $('#bgmLabel').textContent=t('背景音乐','Music')
  $('#sfxLabel').textContent=t('音效','Sound effects')
  music.musicTheme(n)
  soundLabels();motionLabel()
  document.documentElement.lang=save.zh?'zh-CN':'en'
  $('#lang').textContent=t('EN','中文')
  $('#level').textContent=t('第 '+number(index)+' 关','Level '+number(index))
  $('#levels').title=difficulty(index)+(needs(index)?' · '+needs(index):'')
  $('#purr').title=t('每 8 次好操作，猫咪就呼噜一次','Every 8 good moves earn a purr')
  $('#undo span').textContent=t('撤销','Undo')
  $('#reset span').textContent=t('重来','Reset')
  $('#hint span').textContent=t('提示','Hint')
  $('#skip').textContent=t('跳过教学','Skip')
  $('#help').ariaLabel=t('玩法说明','How to play')
  $('#close').ariaLabel=t('关闭','Close')
  message(number(index)>100&&!won&&!lost?t('这关会用到：','You will need: ')+needs(index):'',true)
  ending?.()
  if(teaching)teach()
}
// Each line stays long enough to be read. Only the latest one waits its turn.
function message(text,urgent=false){
  if(teaching)return
  clearTimeout(notice)
  const now=performance.now()
  if(text&&!urgent&&now-said<1200){notice=setTimeout(()=>message(text),said+1200-now);return}
  said=text?now:0
  const note=$('#note'),next=text||(reds()
    ? t('再遇到一个红叉，这块拼布就要重新铺','One more red × and this quilt starts over')
    : '')
  if(note.textContent!==next&&!reduce)note.animate([{opacity:0,transform:'translateY(9px) scale(.86)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.3,2,.5,1)'})
  note.textContent=next
  if(text)notice=setTimeout(()=>message(),3000)
}
function restoreRed(){
  for(const i of Object.keys(game.red))if(a[i]!==2)a[i]=1
}

// A guess can become provable later. Only a deduction made at marking time
// earns gold; ordinary marks can still turn green.
const seen=()=>maybe<0?a:a.map((v,i)=>i===maybe?1:v)
function shown(){
  return marks(p.grid,seen(),game.red,game.gold).map((color,i)=>color===ink.gold&&!game.gold[i]?ink.pencil:color)
}
const proven=i=>tints[i]===ink.green||tints[i]===ink.gold
function render(lag,gentle=false){
  tints=shown()
  open=won?new Set(a.flatMap((v,i)=>v===2?[]:[i])):blooming(a,p.grid,game.completed)
  board.paint(seen(),tints,open,lag,gentle)
  tally(gentle)
}
function paint(lag,gentle){
  $('#score').textContent=a.filter(v=>v===2).length+' / '+n
  $('#undo').disabled=won||!history.length
  render(lag,gentle);persist()
  if(teaching&&!gentle)teach()
}
// Every settled square is one stitch in the seam and one stroke for the cats.
const strokes=8
function tally(gentle){
  const settled=won?n*n:a.filter((v,i)=>v===2||proven(i)).length
  const sewn=thread.sew(settled,gentle),old=game.peak||0
  game.peak=Math.max(old,settled-p.given.length)
  const purrs=Math.floor(game.peak/strokes),meter=$('#purr')
  const fill=()=>meter.style.setProperty('--fill',won?1:game.peak%strokes/strokes)
  // A full heart is worth a look before it starts over.
  if(gentle||purrs===Math.floor(old/strokes))fill()
  else{meter.style.setProperty('--fill',1);later(640,fill)}
  meter.lastElementChild.textContent=purrs?'×'+purrs:''
  meter.setAttribute('aria-label',t('呼噜 ','Purrs ')+purrs)
  if(gentle||reduce)return
  if(sewn>0){
    const [x,y]=thread.tip()
    fx.sparks(x,y,4,26)
  }
  if(game.peak>old)bump(meter.firstElementChild,'scale(1.28)')
  if(!won&&purrs>Math.floor(old/strokes))contented(purrs)
}
function contented(purrs){
  const box=$('#purr').getBoundingClientRect()
  audio.flow(.32)
  later(320,()=>{
    fx.hearts(box.left+box.width/2,box.top,5,46)
    fx.shower(14,1.4);fx.gust(2.6)
    cats.filter(i=>a[i]===2).forEach((i,k)=>board.hop(i,k*70,.2,1700))
    purr('all',true);later(1500,()=>purr('all',false))
    if(!lesson)message(say('purr',t)+' ×'+purrs)
  })
}
function snapshot(){
  if(history.length===150)history.shift()
  history.push(a.slice())
}

// Finished groups open in a wave that starts at their cat, play their own
// figure and send a seed to the hillside.
function celebrate(done,start=110){
  const lag=new Map()
  done.forEach(({name,cat,cells},k)=>{
    const at=start+k*260,[x,y]=spot(cat)
    audio.cue(name,pan(cat),at/1000)
    for(const j of cells){
      const when=at+reach(cat,j)*62
      if(open.has(j))later(when,()=>board.twirl(j))
      else if(!lag.has(j)){
        lag.set(j,when)
        later(when+70,()=>{const [px,py,u]=spot(j);fx.sparks(px,py,3,u)})
      }
    }
    const slot=garden.next(),to=slot.at
    fx.seed([x,y],to,(at+140)/1000,()=>{slot.up();audio.sprout(to[0]/innerWidth*2-1)})
  })
  if(done.length){
    buzz([12,46,12,46,16])
    later(start,()=>{if(!lesson&&!won)message(done.length>1?sayGroup('many',n,t,done.length):sayGroup(done[0].name,n,t,named(done[0].cat)))})
  }
  return lag
}
function finishAll(){
  return complete(a.map(v=>v===2?2:1),p.grid,game.completed)
}

let flow=0,lastMark=-Infinity
// Everything that happens when one square gets crossed out.
function react(i,way=0){
  const [x,y,u]=spot(i),color=marks(p.grid,seen(),game.red,game.gold)[i],now=performance.now()
  flow=now-lastMark<2600?flow+1:0
  lastMark=now
  if(color===ink.gold){
    if(!game.gold[i]){
      const proof=analyze(p.grid,a,game.red,game.gold).proofs[i]
      game.gold[i]=true
      if(proof)message('✦ '+technique(proof,t))
      audio.gold(pan(i));buzz([14,30,22])
      board.pop(i,.4,2.2);fx.gust(2)
      fx.sparks(x,y,10,u);fx.petals(x,y,4,u)
    }else{audio.mark(pan(i),flow,way);board.pop(i,.3)}
  }else if(color===ink.green){
    audio.mark(pan(i),flow,way);buzz(9)
    board.pop(i,.32)
    fx.petals(x,y,way?2:3,u)
  }else{
    audio.guess(pan(i),way);buzz(6)
    board.pop(i,.22)
  }
}
function cross(i,way){
  a[i]=1
  react(i,way)
  const lag=celebrate(complete(a,p.grid,game.completed))
  render((j,part)=>part==='open'?lag.get(j)||0:0)
}
function erase(i){
  a[i]=0
  audio.erase(pan(i));buzz(5);board.pop(i,.1)
  render()
}
function find(i){
  const [x,y,u]=spot(i),before=tints,row=Math.floor(i/n)
  snapshot();a[i]=2
  audio.cat(row%3,pan(i));buzz([20,40,30])
  board.pop(i,.46,2.7);fx.gust(2.3)
  board.beam(i,[...new Set(Object.values(groups(p.grid,i)).flat())],90)
  fx.hearts(x,y,5,u);fx.petals(x,y,9,u)
  bump($('#score').parentElement,'scale(1.16) rotate(-2deg)',420)
  if(a.filter(v=>v===2).length===n){win(i);return}
  // Guesses that this cat proves right turn green one after another.
  const after=shown(),right=a.flatMap((_,j)=>before[j]===ink.pencil&&after[j]===ink.green?[j]:[])
  message(say('found',t,named(i)))
  if(right.length){
    audio.confirm(right.length,pan(i),.42)
    later(900,()=>{if(!lesson&&!won)message(right.length>1?say('right',t,right.length):say('one',t))})
  }
  const lag=celebrate(complete(a,p.grid,game.completed),right.length?620:260)
  paint((j,part)=>part==='open'?lag.get(j)||0:right.includes(j)?340+reach(i,j)*72:0)
}
function place(i){
  maybe=-1
  if(lost||won||i<0||a[i]===2)return
  if(answer(i)){find(i);return}
  audio.miss(pan(i));buzz([8,60,8])
  board.pop(i,.12)
  message(say('none',t))
  if(a[i]===1){paint();return}
  snapshot();a[i]=1
  const lag=celebrate(complete(a,p.grid,game.completed),240)
  paint((j,part)=>part==='open'?lag.get(j)||0:0)
}
function win(i){
  tick();won=true
  game.best=Math.min(game.best??Infinity,game.time)
  const extra=finishAll(),gap=.15
  message(say('found',t,named(i)))
  paint((j,part)=>part==='open'?430+reach(i,j)*88:0)
  extra.forEach((_,k)=>{const slot=garden.next();later(500+k*45,slot.up)})
  later(520,()=>{
    audio.finale(cats.map(pan),gap)
    cats.forEach((j,k)=>board.hop(j,k*gap*1000,.5,5200))
    fx.shower(54,3.4);fx.gust(3.5)
    board.breeze()
  })
  cats.forEach((j,k)=>later(520+k*gap*1000,()=>{const [x,y,u]=spot(j);fx.hearts(x,y,2,u)}))
  buzz([20,60,20,60,20,60,40])
  later(1150,celebrated)
}
// The board stays in view and playful. The next step waits quietly below it.
function card(title,text,action,go){
  $('#card').innerHTML='<h2>'+title+'</h2><p>'+text+'</p><button class="go">'+action+'</button>'
  $('#card .go').onclick=go
  section.classList.add('over')
}
function celebrated(){
  ending=()=>{
    const all=Object.values(save.games).filter(g=>g.best!=null).length===ordered.length,pos=number(index)
    const next=[...ordered.slice(pos),...ordered.slice(0,pos-1)].find(id=>save.games[id]?.best==null)??ordered[pos]??-1
    const gold=Object.keys(game.gold).length
    card(all?t('两百块拼布全部完成','All 200 quilts complete'):say('won',t),
      [t('第 '+pos+' 关','Level '+pos),gold?t('金叉','Gold')+' ×'+gold:'',t('呼噜','Purrs')+' ×'+Math.floor(game.peak/strokes)].filter(Boolean).join(' · '),
      next<0?t('选关','Levels'):t('下一块拼布','Next quilt'),()=>next<0?list():enter(next,save.games[next]?.best!=null))
  }
  ending()
}
function failRound(){
  lost=true
  clearTimeout(pending)
  letGo()
  lastTap=null
  board.focus(-1,-1);board.nap()
  paint(undefined,true)
  ending=()=>card(t('这一局先到这里','Let’s pause here'),t('两只猫被打了叉，重新铺一块就好','Two cats got crossed out. Lay it out afresh'),t('重新铺好','Start afresh'),()=>enter(index,true))
  ending()
}
function lockRed(i){
  maybe=-1
  if(teaching){render();teach(true);return}
  game.red[i]=true
  a[i]=1
  audio.oops(pan(i));buzz(28)
  board.pop(i,.14)
  if(reds()>=2){audio.rest(.55);failRound();return}
  message(t('这格有只猫在睡，双击抱出来就好','A cat is asleep here. Double-tap to pick it up'),true)
}

function locate(e){
  const b=root.getBoundingClientRect()
  return [(e.clientX-b.left)*n/b.width,(e.clientY-b.top)*n/b.height]
}
const cell=([x,y])=>x<0||x>=n||y<0||y>=n?-1:Math.floor(y)*n+Math.floor(x)
// The first tap on a hidden cat shows a plain mark and waits, in case a second
// tap follows. The wait is generous, because a red cross is costly.
function commitTap(){
  clearTimeout(pending)
  if(lastTap?.candidate){
    lockRed(lastTap.i)
    if(!lost)paint()
  }
  lastTap=null
}
function letGo(){
  if(!ptr)return
  clearTimeout(ptr.timer);clearInterval(ptr.beat)
  fx.release();board.pet(-1);board.focus(-1,-1)
  if(ptr.purring){purr('hand',false);buzz(0)}
  ptr=null
}
function petting(i){
  const [x,y,u]=spot(i)
  board.pet(i);board.pop(i,.2)
  audio.mew(Math.floor(i/n)%3,pan(i));buzz(12)
  fx.hearts(x,y,2,u)
  ptr.pet=true
  ptr.timer=setTimeout(()=>{
    ptr.purring=true
    purr('hand',true,pan(i))
    let k=0
    const beat=()=>{fx.hearts(x,y,1,u);if(k++%4===0)buzz(Array.from({length:52},(_,j)=>j%2?25:13))}
    beat();ptr.beat=setInterval(beat,300)
  },260)
}
// After the last cat the quilt is a toy: flowers twirl and ring.
function play(i,way){
  if(a[i]===2){if(way)board.hop(i);else petting(i);return}
  const [x,y,u]=spot(i)
  board.twirl(i);fx.petals(x,y,3,u);buzz(7)
  if(way)audio.mark(pan(i),0,way)
  else audio.touch(pan(i))
}
root.oncontextmenu=e=>e.preventDefault()
root.onpointerdown=e=>{
  if($('#volume:popover-open')||ptr||!e.isPrimary)return
  const at=locate(e),i=cell(at)
  if(i<0)return
  if(lost){
    board.pop(i,.1)
    bump($('#card .go'),'scale(1.05)',360)
    return
  }
  const again=lastTap?.i===i,tap=lastTap
  if(lastTap&&!again)commitTap()
  if(lost)return
  dismiss()
  if(teaching&&!again&&!lessonAllows(i)){board.pop(i,.1);teach(true);return}
  pointer.hidden=true
  root.setPointerCapture(e.pointerId)
  focus=i
  ptr={id:e.pointerId,i,prev:i,at}
  board.focus(i,i);board.look(at[0]/n,at[1]/n)
  if(won||a[i]===2){
    lastTap=null
    if(won)ptr.toy=true
    if(won)play(i,0)
    else petting(i)
    return
  }
  // A flower only plays. Sweeping on from it crosses out the next squares.
  if(open.has(i)){
    lastTap=null;ptr.flower=true;ptr.mode=1
    play(i,0)
    return
  }
  if(again||e.button===2){
    clearTimeout(pending)
    // The first tap of the pair may have wiped a cross. Put it back.
    if(tap?.erased&&again){a[i]=1;history.pop()}
    lastTap=null;ptr.done=true
    place(i)
    return
  }
  // The mark appears under the finger at once. Erasing waits for the release,
  // so holding a crossed square can still look for a cat.
  ptr.had=a[i]===1
  ptr.mode=ptr.had&&!proven(i)&&!game.red[i]?0:1
  if(!ptr.had){
    if(answer(i)){
      ptr.candidate=true;maybe=i
      react(i);render()
    }else{ptr.saved=true;snapshot();cross(i,0)}
  }
  const [x,y,u]=spot(i)
  fx.hold(x,y,Math.max(38,u*.64),170,330)
  ptr.timer=setTimeout(()=>{
    fx.release();ptr.done=true
    place(i)
  },500)
}
function sweep(i,way){
  if(i<0||a[i]===2||game.red[i]||teaching&&!lessonAllows(i))return
  if(ptr.mode===0){
    if(a[i]!==1||proven(i))return
  }else{
    if(a[i]===1){if(open.has(i))board.twirl(i);return}
    if(answer(i)){
      if(!ptr.saved){snapshot();ptr.saved=true}
      lockRed(i)
      if(!lost)render()
      return
    }
  }
  if(!ptr.saved){snapshot();ptr.saved=true}
  if(ptr.mode)cross(i,way)
  else erase(i)
}
// Follow the finger, but forgive drifting out of the row it is sweeping.
function follow([x,y]){
  const c=ptr.prev%n,r=Math.floor(ptr.prev/n)
  const slackX=ptr.axis==='y'?.32:.1,slackY=ptr.axis==='x'?.32:.1
  const pick=(v,k,slack)=>v<k-slack||v>k+1+slack?Math.max(0,Math.min(n-1,Math.floor(v))):k
  const nc=pick(x,c,slackX),nr=pick(y,r,slackY)
  if(nc===c&&nr===r)return
  // A press close to an edge may wobble across it. That is still a tap.
  if(!ptr.drag&&Math.hypot(x-ptr.at[0],y-ptr.at[1])<.34)return
  const dx=nc-c,dy=nr-r,steps=Math.max(Math.abs(dx),Math.abs(dy)),way=dx>0||!dx&&dy<0?1:-1
  if(!ptr.drag){
    ptr.drag=true
    clearTimeout(ptr.timer);fx.release()
    lastTap=null;clearTimeout(pending)
    if(ptr.toy)letGoOfCat()
    else if(ptr.candidate){lockRed(ptr.i);if(!lost)render()}
    else if(ptr.had&&!ptr.mode)sweep(ptr.i,way)
    if(lost)return
  }
  ptr.axis=dx&&dy?null:dx?'x':'y'
  for(let k=1;k<=steps&&!lost;k++){
    const j=r*n+c+Math.round(dx*k/steps)+n*Math.round(dy*k/steps)
    if(ptr.toy)play(j,way)
    else sweep(j,way)
  }
  if(lost)return
  ptr.prev=nr*n+nc
  board.focus(ptr.prev,ptr.prev)
}
function letGoOfCat(){
  clearInterval(ptr.beat);board.pet(-1)
  if(ptr.purring){purr('hand',false);buzz(0);ptr.purring=false}
}
root.onpointermove=e=>{
  if(!ptr){if(e.pointerType==='mouse')board.focus(cell(locate(e)),-1);return}
  if(ptr.id!==e.pointerId)return
  const at=locate(e)
  board.look(at[0]/n,at[1]/n)
  if(ptr.done||ptr.pet&&!ptr.toy)return
  const trail=e.getCoalescedEvents?.()||[]
  for(const step of trail.length?trail:[e]){
    if(lost||!ptr)return
    follow(locate(step))
  }
}
root.onpointerleave=()=>{if(!ptr)board.focus(-1,-1)}
root.onpointercancel=()=>{
  if(!ptr)return
  letGo();maybe=-1;paint()
}
root.onpointerup=e=>{
  if(!ptr||e.pointerId!==ptr.id)return
  const {i,drag,done,pet,toy,flower,had,candidate}=ptr
  letGo()
  if(e.pointerType!=='mouse')setTimeout(()=>{if(!ptr)board.look()},900)
  if(pet||toy||flower&&!drag)return
  if(!drag&&!done){
    if(!had)lastTap={i,candidate}
    else if(game.red[i]){
      board.pop(i,.12);audio.guess(pan(i))
      message(t('猫咪就在这里，双击或长按抱出来','The cat is right here. Double-tap or hold'),true)
      lastTap={i}
    }else{
      snapshot();erase(i);lastTap={i,erased:true}
    }
    pending=setTimeout(commitTap,candidate?650:480)
  }
  paint()
}
root.onkeydown=e=>{
  const moves={ArrowRight:1,ArrowLeft:-1,ArrowUp:-n,ArrowDown:n}
  if(won||ptr||teaching&&(e.key==='Enter'||e.key===' ')&&!lessonAllows(focus))return
  commitTap()
  if(lost)return
  dismiss()
  if(focus<0)focus=0
  if(e.key in moves)focus=Math.min(n*n-1,Math.max(0,focus+moves[e.key]))
  else if(e.key==='Enter')place(focus)
  else if(e.key===' '&&a[focus]!==2){
    if(game.red[focus])return
    if(answer(focus)){lockRed(focus);if(!lost)paint()}
    else if(open.has(focus)){board.twirl(focus);audio.touch(pan(focus))}
    else{snapshot();if(a[focus])erase(focus);else cross(focus,0);paint()}
  }
  else return
  e.preventDefault();board.focus(focus,-1)
}

function show(title,html,action,fn,other,also){
  commitTap()
  dismiss()
  $('dialog h2').textContent=title
  $('article').innerHTML=html+(action?'<button class="go">'+action+'</button>':'')
  if(action)$('article .go').onclick=fn
  if(other){
    const button=document.createElement('button')
    button.textContent=other;button.onclick=also;button.className='other'
    $('article').append(button)
  }
  modal.showModal()
}
// Finished levels show their own colors, so the list grows into a big quilt.
function patch(canvas,grid){
  const size=canvas.width=canvas.height=grid.length,ctx=canvas.getContext('2d')
  grid.flat().forEach((color,i)=>{
    ctx.fillStyle='#'+colors[color].toString(16).padStart(6,'0')
    ctx.fillRect(i%size,Math.floor(i/size),1,1)
  })
}
function list(){
  const finished=id=>save.games[id]?.best!=null,count=ordered.filter(finished).length
  const buttons=ordered.map((id,i)=>{
    const size=puzzles[id].grid.length
    const classes=[finished(id)?'done':save.games[id]?.peak?'begun':'',index===id?'current':''].join(' ')
    return '<button title="'+(needs(id)||difficulty(id))+' · '+size+'×'+size+'" class="'+classes+'">'+(finished(id)?'<canvas></canvas>':'')+'<span>'+(i+1)+'</span></button>'
  })
  const rows=Array.from({length:ordered.length/20},(_,j)=>{
    const ids=ordered.slice(j*20,j*20+20)
    return (j===5?'<h2 class="part">'+t('进阶拼布','Advanced quilts')+'</h2><p>'+t('没有线索猫。每组都要用到一种推理，卡住时提示会讲思路。','No given cats. Each set needs its own kind of reasoning, and Hint explains it when you are stuck.')+'</p>':'')+'<h3>'+difficulty(ids[0])+'<small>'+ids.filter(finished).length+' / 20</small></h3><div class="list">'+buttons.slice(j*20,j*20+20).join('')+'</div>'
  })
  show(t('两百块拼布','Two hundred quilts')+' · '+count+'/200',rows.join(''))
  document.querySelectorAll('.list button').forEach((button,i)=>{
    const id=ordered[i],canvas=button.querySelector('canvas')
    if(canvas)patch(canvas,puzzles[id].grid)
    button.onclick=()=>enter(id,save.games[id]?.cells?.filter(x=>x===2).length===puzzles[id].grid.length)
  })
  $('.current').scrollIntoView({block:'nearest'})
}
$('#levels').onclick=list
$('#lang').onclick=()=>{save.zh=!save.zh;labels();persist()}
$('#help').onclick=()=>show(t('怎么玩？','How to play'),t(
  '<p>每行、每列、每种颜色各藏着一只猫。猫咪之间要隔开，斜角也算相邻。</p><p>单击格子打叉，再点一次擦掉，按住滑动可以连着打。双击或长按就能抱出猫咪。奶油色的猫是已知线索。</p><p><b>绿叉</b>由找到的猫直接排除。<b>金叉</b>来自你自己的推理：先亲手标出排除项，再用绿叉和金叉往下推。<b>棕叉</b>是猜测，猜对了会自己变绿。</p><p>一只猫的整行、整列、身边一圈或整块颜色都标好，就会开花，金叉会开成金花。每 8 次好操作，猫咪呼噜一次。猫咪可以随时摸。</p><p><b>红叉</b>说明那格藏着猫，双击抱出来就好。一局里出现两个红叉，就重新铺这块拼布。</p>',
  '<p>One cat hides in each row, column and color. Cats never touch, even diagonally.</p><p>Tap to cross a square out, tap again to erase, drag to cross out several. Double-tap or hold to pick up a cat. Cream cats are clues.</p><p><b>Green</b> crosses follow from cats you know. <b>Gold</b> ones come from your own reasoning: mark the exclusions first, then build on green and gold. <b>Brown</b> ones are guesses, and turn green when they prove right.</p><p>Finish a cat’s row, column, surroundings or patch and it blooms. Gold crosses become golden flowers. Every 8 good moves earn a purr. Pet the cats whenever you like.</p><p>A <b>red</b> cross means a cat is hiding there. Double-tap to pick it up. Two red crosses in one round, and the quilt starts over.</p>')+'<h3>'+t('解题思路','Ways to reason')+'</h3>'+ideas(t).map(([name,text])=>'<p><b>'+name+'</b> '+text+'</p>').join(''),t('开始吧','Let’s play'),()=>modal.close(),t('再看一遍教学','Replay the tutorial'),()=>{save.taught=false;enter(ordered[0],true)})
$('#undo').onclick=()=>{
  if(!history.length||won||lost||ptr)return
  dismiss()
  commitTap()
  if(lost||!history.length)return
  const prev=history.pop()
  audio.erase(0)
  prev.forEach((v,i)=>{if(v!==a[i])board.pop(i,.12)})
  a=game.cells=prev;restoreRed();paint()
}
$('#reset').onclick=()=>show(t('重新铺一块？','Lay it out again?'),'<p>'+t('这一局的标记都会清空，红叉也一起清掉。','All marks in this round are cleared, red ones too.')+'</p>',t('重来','Reset'),()=>enter(index,true))
// The first level explains itself: a glow on the squares, a line of text and a
// paw that shows the gesture. Other squares wait until the lesson is over.
const pointer=document.createElement('i')
pointer.className='hand';pointer.hidden=true
let guiding
const lessonAllows=i=>due(a,t)?.left.includes(i)
function teach(again=false){
  clearTimeout(guiding)
  const step=teaching&&!won&&due(a,t)
  section.classList.toggle('teaching',!!step)
  if(!step){
    if(teaching){
      teaching=false;game.taught=save.taught=true;persist()
      $('#note').classList.remove('coaching');glow.remove()
      message(t('学会啦！剩下两只交给你，卡住了就点提示','You’ve got it! Two cats are left for you. Tap Hint if you get stuck'),true)
    }
    glow.remove()
    return
  }
  const {left,why,way,text,k,count}=step,note=$('#note')
  if(!glow.isConnected)root.append(glow)
  glow.style.gridTemplateColumns='repeat('+n+',1fr)'
  if(glow.childElementCount!==n*n+1)glow.replaceChildren(...Array.from({length:n*n},()=>document.createElement('i')),pointer)
  for(let j=0;j<n*n;j++)glow.children[j].className=left.includes(j)?'target':why.includes(j)?'source':''
  if(note.dataset.step!==String(k)&&!reduce)note.animate([{opacity:0,transform:'translateY(9px) scale(.86)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.3,2,.5,1)'})
  note.dataset.step=k;note.classList.add('coaching');note.textContent=text
  $('#steps').style.setProperty('--done',(k+(way==='tap'?1-left.length/step.cells.length:0))/count)
  // The paw shows up again whenever the hand of the player rests.
  if(again)bump(note,'scale(1.04)')
  pointer.hidden=true
  guiding=setTimeout(()=>{
    if(ptr||!teaching)return
    const from=left[0],to=way==='slide'?left.filter(j=>j%n===from%n?j>from:Math.floor(j/n)===Math.floor(from/n)&&j>from).pop()??from:from
    const place=(name,j)=>{pointer.style.setProperty('--x'+name,(j%n+.5)*100/n+'%');pointer.style.setProperty('--y'+name,(Math.floor(j/n)+.5)*100/n+'%')}
    place('0',from);place('1',to)
    pointer.style.width=100/n*1.9+'%'
    pointer.className='hand '+(way==='slide'&&to===from?'tap':way);pointer.hidden=false
  },again?250:k?900:1100)
}
const glow=document.createElement('div')
glow.className='overlay lesson';glow.setAttribute('aria-hidden','true')
$('#skip').onclick=()=>{
  if(!teaching)return
  audio.click()
  teaching=false;game.taught=save.taught=true
  $('#note').classList.remove('coaching');teach();message();persist()
}
function dismiss(){
  if(!lesson)return
  overlay.remove()
  lesson=null
  $('#hint span').textContent=t('提示','Hint')
  $('#note').classList.remove('coaching')
  message()
}
function explain(){
  const {text,glow,point,also=[]}=lesson[stage]
  const highlighted=new Set(glow)
  overlay.replaceChildren()
  for(let j=0;j<n*n;j++){
    const el=document.createElement('i')
    if(j===point||also.includes(j))el.className='target'
    else if(highlighted.has(j))el.className='source'
    overlay.append(el)
  }
  clearTimeout(notice)
  $('#note').classList.add('coaching')
  $('#note').textContent=(stage+1)+'/4 '+lesson.name+' · '+text
  $('#hint span').textContent=stage===3?t('收起','Close'):t('继续','More')
}
$('#hint').onclick=()=>{
  if(lost||won||ptr||teaching)return
  commitTap()
  if(lost)return
  audio.click()
  if(lesson){
    if(stage===3)dismiss()
    else{stage++;explain()}
    return
  }
  const step=choose(p.grid,a,game.red,game.gold,focus)
  if(!step){message(t('检查一下棕叉，试着擦掉推测。','Try erasing a pencil mark.'));return}
  lesson=guide(p.grid,a,step,t)
  lesson.name=technique(step,t)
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
modal.onclose=()=>{startTime=performance.now()}

// Cats nap when nobody has touched anything for a while.
let stirred=-Infinity
function stir(){
  const now=performance.now()
  if(lost||now-stirred<900)return
  stirred=now
  board.stir()
}
for(const event of ['pointerdown','pointermove','keydown','wheel'])document.addEventListener(event,stir,{passive:true})
// Cats watch the mouse wherever it goes.
document.addEventListener('pointermove',e=>{
  if(ptr||e.pointerType!=='mouse')return
  const at=locate(e)
  board.look(at[0]/n,at[1]/n)
},{passive:true})
document.documentElement.addEventListener('pointerleave',()=>board.look())
document.addEventListener('visibilitychange',()=>{startTime=performance.now();persist()})
window.onpagehide=persist
enter(puzzles[save.index]?save.index:ordered[0],false,true)
stir()
setInterval(tick,1000)
;(window.requestIdleCallback||(f=>setTimeout(f,500)))(()=>audio.prepare(),{timeout:1500})

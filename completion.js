// Everything a cat rules out: its row, its column, the squares it touches and
// the rest of its patch.
export function groups(grid,cat){
  const n=grid.length,r=Math.floor(cat/n),c=cat%n
  const found={row:[],column:[],ring:[],patch:[]}
  grid.flat().forEach((color,i)=>{
    if(i===cat)return
    const y=Math.floor(i/n),x=i%n
    if(y===r)found.row.push(i)
    if(x===c)found.column.push(i)
    if(Math.abs(y-r)<2&&Math.abs(x-c)<2)found.ring.push(i)
    if(color===grid[r][c])found.patch.push(i)
  })
  return found
}
// Only revealed cats count. Each group is rewarded once per cat per round.
export function complete(cells,grid,earned){
  const done=[]
  cells.forEach((state,cat)=>{
    if(state!==2)return
    for(const [name,list] of Object.entries(groups(grid,cat))){
      const key=cat+':'+name
      if(earned[key]||!list.length||!list.every(i=>cells[i]===1))continue
      earned[key]=true
      done.push({name,cat,cells:list})
    }
  })
  return done
}
// Finished groups bloom. Undoing a cat or a mark folds its flowers up again.
export function blooming(cells,grid,earned){
  const open=new Set()
  for(const key in earned){
    const [cat,name]=key.split(':')
    if(cells[cat]!==2)continue
    for(const i of groups(grid,+cat)[name])if(cells[i]===1)open.add(i)
  }
  return open
}

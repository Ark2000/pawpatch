// Red marks are stored separately from the undoable play state.
export const ink={pencil:0x694337, green:0x00833c, red:0xe01839}
export function marks(grid,cells,red){
  const n=grid.length
  const rows=new Set(),columns=new Set(),patches=new Set(),near=new Set()
  cells.forEach((v,i)=>{
    if(v!==2&&!red[i])return
    const r=Math.floor(i/n),c=i%n
    rows.add(r);columns.add(c);patches.add(grid[r][c])
    for(const y of [r-1,r+1])for(const x of [c-1,c+1]){
      if(x>=0&&x<n)near.add(y*n+x)
    }
  })
  return cells.map((v,i)=>{
    if(red[i])return ink.red
    if(v!==1)return 0
    const r=Math.floor(i/n),c=i%n
    return rows.has(r)||columns.has(c)||patches.has(grid[r][c])||near.has(i)
      ? ink.green : ink.pencil
  })
}

// Only revealed cats count. Each group is rewarded once per cat per run.
export function complete(cells,n,earned){
  const cues=[]
  cells.forEach((state,i)=>{
    if(state!==2)return
    const r=Math.floor(i/n),c=i%n
    const groups={row:[],column:[],ring:[]}
    for(let j=0;j<n;j++){
      if(j!==c)groups.row.push(r*n+j)
      if(j!==r)groups.column.push(j*n+c)
    }
    for(let y=Math.max(0,r-1);y<=Math.min(n-1,r+1);y++){
      for(let x=Math.max(0,c-1);x<=Math.min(n-1,c+1);x++){
        if(y!==r||x!==c)groups.ring.push(y*n+x)
      }
    }
    for(const [name,indices] of Object.entries(groups)){
      const key=i+':'+name
      if(!earned[key]&&indices.every(j=>cells[j]===1)){
        earned[key]=true
        cues.push(name)
      }
    }
  })
  return cues
}

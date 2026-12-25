import {rate} from './difficulty.js'
import fs from 'node:fs'

// `--generate` picks the first hundred from a pool on standard input. Without
// it, difficulty.json is written: levels 1 to 100 by score, then the advanced
// ones (id 100 and up) in the order advanced.js chose for them.
const generating=process.argv.includes('--generate')
const levels=JSON.parse(fs.readFileSync(generating?0:'levels.json','utf8'))
const records=levels.map((p,id)=>({id,rating:rate(p)}))
if(generating){
  const result=[]
  for(const [offset,count] of [8,12,15,16,17,16,16].entries()){
    const pool=records.filter(x=>x.rating&&levels[x.id].grid.length===offset+5)
      .sort((a,b)=>a.rating.score-b.rating.score)
    if(pool.length<count)throw Error('Need more human-solvable candidates at size '+(offset+5))
    for(let j=0;j<count;j++)result.push(levels[pool[Math.round(j*(pool.length-1)/(count-1))].id])
  }
  fs.writeFileSync('levels.json',JSON.stringify(result))
}else{
  if(records.some(x=>!x.rating))throw Error('A puzzle requires guessing')
  const first=records.slice(0,100).sort((a,b)=>a.rating.score-b.rating.score||a.id-b.id)
  const sorted=[...first,...records.slice(100)]
  fs.writeFileSync('difficulty.json',JSON.stringify(sorted.map(({id,rating})=>({id,...rating})),null,2)+'\n')
  console.log('Difficulty range',sorted[0],sorted.at(-1))
}

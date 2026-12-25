// The first quilt teaches the game on its own board, one gesture and one rule
// at a time. What to do next follows from the squares, so it can be resumed.
// Every lesson lists its squares, those that explain it, and a gesture.
const at=(...list)=>list.map(([r,c])=>r*5+c)
const lessons=t=>[
  {way:'tap',cells:at([1,1],[1,0]),why:at([1,0],[1,1],[1,2],[1,3],[1,4]),
    text:t('每行只住一只猫，这一行已经有啦。点一下发光的格子，打上叉','Each row is home to one cat, and this row has one. Tap the glowing squares to cross them out')},
  {way:'slide',cells:at([1,3],[1,4]),why:at([1,0],[1,1],[1,2],[1,3],[1,4]),
    text:t('另一边按住滑过去，可以连着打叉','On the other side, press and slide to cross out several')},
  {way:'slide',cells:at([2,2],[3,2],[4,2],[0,2]),why:at([0,2],[1,2],[2,2],[3,2],[4,2]),
    text:t('整行标好就开花。每列也只住一只猫，往下滑，把这一列也标好','A finished row blooms. Each column has one cat too, so slide down and finish this one')},
  {way:'tap',cells:at([0,1],[0,3],[2,1],[2,3]),why:at([0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,1],[2,2],[2,3]),
    text:t('猫咪不喜欢挤在一起，斜角也要隔开。把四个角打上叉','Cats like their space, even diagonally. Cross out the four corners')},
  {way:'tap',cells:at([2,4]),why:at([0,1],[0,2],[0,3],[1,2],[1,3],[2,1],[2,2],[2,3],[2,4]),
    text:t('每种颜色也只住一只猫。把这块布剩下的一格打上叉','Each color has one cat as well. Cross out the last square of this patch')},
  {way:'twice',cat:true,cells:at([0,4]),why:at([0,4],[1,4]),
    text:t('这块布只剩一格了，猫咪就在这里。连点两下，把猫抱出来','Only one square is left in this patch, so the cat is here. Double-tap to pick it up')},
  {way:'twice',cat:true,cells:at([2,0]),why:at([2,0],[2,1],[2,2],[2,3],[2,4]),
    text:t('这一行也只剩一格。再抱一只出来','This row has one square left too. Pick up another cat')}
]
// The lesson that is due on these cells, or nothing once all are done.
export function due(cells,t){
  const list=lessons(t),k=list.findIndex(l=>l.cells.some(i=>cells[i]!==(l.cat?2:1)))
  return k<0?null:{...list[k],k,count:list.length,left:list[k].cells.filter(i=>cells[i]!==(list[k].cat?2:1))}
}

"""Build connected patches and accept only puzzles with exactly one solution."""
import random as r, json
r.seed(24703)
def solve(g, fixed):
    n=len(g)
    nodes=0
    out=[]
    def visit(cols, used):
        nonlocal nodes
        nodes+=1
        y=len(cols)
        if y==n:
            out.append(cols)
            return
        for x in ([fixed[y]] if y in fixed else range(n)):
            k=g[y][x]
            if x in cols or k in used or (y and abs(x-cols[-1])<=1): continue
            visit(cols+[x],used|{k})
            if len(out)>1:return
    visit([],set())
    return out,nodes

def make(n):
    a=list(range(n))
    while True:
        r.shuffle(a)
        if all(abs(x-y)>1 for x,y in zip(a,a[1:])):break
    g=[[-1]*n for _ in a]
    front=[set() for _ in a]
    def put(y,x,k):
        g[y][x]=k
        for f in front:f.discard((y,x))
        for i,j in [(y-1,x),(y+1,x),(y,x-1),(y,x+1)]:
            if 0<=i<n and 0<=j<n and g[i][j]<0:front[k].add((i,j))
    for y,x in enumerate(a):put(y,x,y)
    weights=[r.random()**2+.035 for _ in a]
    while any(front):
        k=r.choices(range(n),[w if f else 0 for w,f in zip(weights,front)])[0]
        put(*r.choice(sorted(front[k])),k)
    fixed={}
    while True:
        sol,cost=solve(g,fixed)
        if len(sol)==1:break
        if len(fixed)>=max(1,n-8):return
        i=r.choice([i for i in range(n) if sol[0][i]!=sol[1][i]])
        fixed[i]=a[i]
    colors=list(range(n))
    r.shuffle(colors)
    return (cost/(1+len(fixed)*2),dict(grid=[[colors[k] for k in row] for row in g],given=list(fixed),cats=a))
levels=[]
for n,count in enumerate([8,12,15,16,17,16,16],5):
    batch=[]
    while len(batch)<(count if n==5 else count*2):
        q=make(n)
        if q and max(sum(row.count(k) for row in q[1]["grid"]) for k in range(n)) < n*n*.48 and all(q[1]["cats"]!=prev[1]["cats"] for prev in batch):batch.append(q)
    batch.sort(key=lambda t:t[0])
    levels.extend(x[1] for x in batch[::1 if n==5 else 2])
    print(n,len(levels),flush=True)
assert len(levels)==100
open('levels.json','w').write(json.dumps(levels,separators=(',',':')))

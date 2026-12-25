import json
levels=json.load(open("levels.json"))
assert len(levels)==200
seen=set()
for level in levels:
    grid=level['grid']
    n=len(grid)
    cats=level['cats']
    assert len(cats)==n and all(len(row)==n for row in grid)
    key=tuple(cats)
    assert key not in seen
    seen.add(key)
    # Search by region rather than by row, without consulting the solution except givens.
    regions=[]
    for k in range(n):
        cells={(y,x) for y,row in enumerate(grid) for x,c in enumerate(row) if c==k}
        todo=[next(iter(cells))]
        left=cells.copy()
        while todo:
            y,x=todo.pop()
            if (y,x) not in left:continue
            left.remove((y,x))
            todo.extend([(y+1,x),(y-1,x),(y,x+1),(y,x-1)])
        assert not left
        pins=[(i,cats[i]) for i in level['given'] if (i,cats[i]) in cells]
        regions.append(pins or cells)
    regions.sort(key=len)
    def search(placed):
        if len(placed)==n:
            yield [x for y,x in sorted(placed)]
            return
        for r,c in regions[len(placed)]:
            if all(r!=y and c!=x and max(abs(y-r),abs(x-c))>1 for y,x in placed):
                yield from search(placed+[(r,c)])
    assert list(search([]))==[cats]
assert all(not level['given'] for level in levels[100:])
print('200 distinct unique solutions, all patches connected')

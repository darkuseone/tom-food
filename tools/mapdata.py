"""Контуры мира для lib/food_048map.js: Natural Earth 110m (общественное достояние) из npm world-atlas@2 (ISC).
  python3 tools/mapdata.py <папка package> -> lib/food_048geo.js"""
import json, sys
from pathlib import Path
P = Path(sys.argv[1])
def dec(T):
    s, tr = T['transform']['scale'], T['transform']['translate']; A = []
    for a in T['arcs']:
        x = y = 0; r = []
        for dx, dy in a: x += dx; y += dy; r.append((round(x * s[0] + tr[0], 1), round(y * s[1] + tr[1], 1)))
        A.append(r)
    return A
def ring(A, ids):
    r = []
    for i in ids: a = A[i] if i >= 0 else A[~i][::-1]; r += a[1:] if r else a
    return r
def polys(A, g):
    L = [g['arcs']] if g['type'] == 'Polygon' else g.get('arcs', [])
    return [ring(A, p[0]) for p in L]
def area(r): return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2
L = json.load(open(P / 'land-110m.json')); A = dec(L); o = L['objects']['land']; gs = o.get('geometries', [o])
land = [r for g in gs for r in polys(A, g) if area(r) > 1.2 and max(p[1] for p in r) > -60]
C = json.load(open(P / 'countries-110m.json')); A = dec(C); N = {}
for g in C['objects']['countries']['geometries']:
    rs = [r for r in polys(A, g) if area(r) > 0.3]
    if rs: N[g['properties']['name']] = rs
Path('lib/food_048geo.js').write_text('/* контуры мира: Natural Earth 110m (общественное достояние), собрано tools/mapdata.py; [долгота, широта] */\nconst WGEO = ' + json.dumps({'land': land, 'c': N}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(land), len(N), Path('lib/food_048geo.js').stat().st_size // 1024, 'КБ')

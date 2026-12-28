# Draws the pixel coastlines behind "Where I built them" on the home page.
# You only need this to change the area or detail of a map: the pins come from
# src/data/places.ts. Needs Python with shapely, and the unzipped county file
# from https://www2.census.gov/geo/tiger/GENZ2023/shp/cb_2023_us_county_500k.zip
#   python scripts/town/make-map.py path/to/cb_2023_us_county_500k.shp
# It writes src/assets/map-{bay,la}.svg. Colors are classes, set in simple.css.
import math,random,struct,sys
from pathlib import Path
from shapely import contains_xy
from shapely.geometry import Polygon
from shapely.ops import unary_union
OUT=Path(__file__).resolve().parents[2]/'src'/'assets'
# Same edges as MAPS in src/data/places.ts: west, east, south, north, and size in pixels
MAPS={'bay':(-122.715,-121.785,37.336,37.930,164,132),'la':(-118.620,-118.142,33.700,34.176,110,132)}
BRIDGES={'bay':[('gate',[(-122.4752,37.806),(-122.4797,37.834)]),('road',[(-122.388,37.788),(-122.364,37.810),(-122.310,37.826)])],'la':[]}

def land(path):
    b=open(path,'rb').read();o=100;polys=[]
    while o<len(b):
        n=struct.unpack('>i',b[o+4:o+8])[0]*2;r=b[o+8:o+8+n];o+=8+n
        x0,y0,x1,y1=struct.unpack('<4d',r[4:36])
        if x1<-124 or x0>-117 or y1<33 or y0>39: continue
        parts,total=struct.unpack('<2i',r[36:44]);at=44+4*parts
        starts=[*struct.unpack(f'<{parts}i',r[44:at]),total]
        pts=[struct.unpack('<2d',r[at+16*i:at+16*i+16]) for i in range(total)]
        polys+=[Polygon(pts[a:c]).buffer(0) for a,c in zip(starts,starts[1:]) if c-a>3]
    return unary_union(polys)

def path(cls,cells):
    d='';cells=sorted(cells);i=0
    while i<len(cells):
        y,x=cells[i];w=1
        while i+w<len(cells) and cells[i+w]==(y,x+w): w+=1
        d+=f'M{x} {y}h{w}v1h-{w}z';i+=w
    return f'<path class="{cls}" d="{d}"/>'

L=land(sys.argv[1])
for name,(w,e,s,n,W,H) in MAPS.items():
    on={(y,x) for y in range(H) for x in range(W) if contains_xy(L,w+(x+.5)*(e-w)/W,n-(y+.5)*(n-s)/H)}
    near=lambda y,x,r:((y+a,x+b) for a in range(-r,r+1) for b in range(-r,r+1) if abs(a)+abs(b)<=r)
    inside=lambda y,x:0<=y<H and 0<=x<W
    sand={c for c in on if any(inside(*q) and q not in on for q in near(*c,1))}
    shallow={(y,x) for y in range(H) for x in range(W) if (y,x) not in on and any(q in on for q in near(y,x,2))}
    rn=random.Random(7);tuft=set();tree=set();trunk=set();wave=set()
    for _ in range(W*H//55):
        y,x=rn.randrange(H),rn.randrange(W-3)
        if all((y,x+k) in on-sand for k in(0,1)): tuft|={(y,x),(y,x+1)}
        elif all(inside(y,x+k) and (y,x+k) not in on|shallow for k in(0,1,2)): wave|={(y,x),(y,x+1),(y,x+2)}
    for _ in range(W*H//330):
        y,x=rn.randrange(2,H-4),rn.randrange(2,W-4)
        block={(y+a,x+b) for a in range(4) for b in range(3)}
        if block<=on-sand and not any(q in tree for c in block for q in near(*c,2)): tree|={(y+a,x+b) for a in range(3) for b in range(3)};trunk.add((y+3,x+1))
    body=path('m-shallow',shallow)+path('m-wave',wave)+path('m-land',on-sand)+path('m-sand',sand)+path('m-tuft',tuft-tree)+path('m-tree',tree)+path('m-trunk',trunk)
    for cls,pts in BRIDGES[name]:
        cells=set();P=[((lon-w)/(e-w)*W,(n-lat)/(n-s)*H) for lon,lat in pts]
        for (ax,ay),(bx,by) in zip(P,P[1:]):
            k=math.ceil(max(abs(bx-ax),abs(by-ay))*2)
            cells|={(int(ay+(by-ay)*t/k),int(ax+(bx-ax)*t/k)) for t in range(k+1)}
        body+=path('m-'+cls,cells)
    (OUT/f'map-{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" shape-rendering="crispEdges" aria-hidden="true">{body}</svg>')

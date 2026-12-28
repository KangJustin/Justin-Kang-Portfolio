# Draws the pixel maps behind "Where I built them" on the home page: coast,
# city areas, freeways and bridges. You only need this to change the area or
# detail of a map: pins and place names come from src/data/places.ts.
# Needs Python with shapely, and three unzipped Census files (public domain):
#   https://www2.census.gov/geo/tiger/GENZ2023/shp/cb_2023_us_county_500k.zip
#   https://www2.census.gov/geo/tiger/GENZ2020/shp/cb_2020_us_ua20_corrected_500k.zip
#   https://www2.census.gov/geo/tiger/TIGER2023/PRIMARYROADS/tl_2023_us_primaryroads.zip
#   python scripts/town/make-map.py county.shp ua20.shp primaryroads.shp
# It writes src/assets/map-{bay,la,ca}.svg. Colors are classes, set in simple.css.
import math,random,struct,sys
from pathlib import Path
from shapely import contains_xy
from shapely.geometry import Polygon
from shapely.ops import unary_union
OUT=Path(__file__).resolve().parents[2]/'src'/'assets'
# Same edges as in src/data/places.ts: west, east, south, north, and size in pixels
MAPS={'bay':(-122.780,-121.680,37.262,37.962,164,132),'la':(-118.620,-118.142,33.700,34.176,110,132)}
CA=(-124.9,-113.9,32.2,42.4,30,36)
# Bridges that aren't in the freeway file
BRIDGES={'bay':[('gate',[(-122.4752,37.806),(-122.4797,37.834)]),('road',[(-122.270,37.570),(-122.130,37.632)]),('road',[(-122.150,37.487),(-122.085,37.522)])],'la':[]}

def shapes(path,box):
    """Every shape touching box, as a list of point lists, with its table row."""
    b=open(path,'rb').read();t=open(path[:-3]+'dbf','rb').read()
    head,size=struct.unpack('<HH',t[8:12]);cols=[];o=32;at=1
    while t[o]!=13: cols.append((t[o:o+11].split(b'\0')[0].decode(),at,t[o+16]));at+=t[o+16];o+=32
    o=100;i=0
    while o<len(b):
        n=struct.unpack('>i',b[o+4:o+8])[0]*2;r=b[o+8:o+8+n];o+=8+n;row=t[head+i*size:head+(i+1)*size];i+=1
        x0,y0,x1,y1=struct.unpack('<4d',r[4:36])
        if x1<box[0] or x0>box[1] or y1<box[2] or y0>box[3]: continue
        parts,total=struct.unpack('<2i',r[36:44]);q=44+4*parts
        starts=[*struct.unpack(f'<{parts}i',r[44:q]),total]
        pts=[struct.unpack('<2d',r[q+16*k:q+16*k+16]) for k in range(total)]
        yield {c:row[a:a+w].decode('utf-8','replace').strip() for c,a,w in cols},[pts[a:c] for a,c in zip(starts,starts[1:])]

def area(path,box,keep=lambda row:True):
    out=None
    polys=[]
    for row,rings in shapes(path,box):
        if not keep(row): continue
        # Clockwise rings are land, the others are holes in it
        rings=[Polygon(p) for p in rings if len(p)>3]
        polys.append(unary_union([p.buffer(0) for p in rings if not p.exterior.is_ccw]).difference(unary_union([p.buffer(0) for p in rings if p.exterior.is_ccw])))
    return unary_union(polys)

def path(cls,cells):
    d='';cells=sorted(cells);i=0
    while i<len(cells):
        y,x=cells[i];w=1
        while i+w<len(cells) and cells[i+w]==(y,x+w): w+=1
        d+=f'M{x} {y}h{w}v1h-{w}z';i+=w
    return f'<path class="{cls}" d="{d}"/>'

def fill(shape,box):
    w,e,s,n,W,H=box
    return {(y,x) for y in range(H) for x in range(W) if contains_xy(shape,w+(x+.5)*(e-w)/W,n-(y+.5)*(n-s)/H)}

def line(pts,box):
    w,e,s,n,W,H=box;cells=set();P=[((lon-w)/(e-w)*W,(n-lat)/(n-s)*H) for lon,lat in pts]
    for (ax,ay),(bx,by) in zip(P,P[1:]):
        k=math.ceil(max(abs(bx-ax),abs(by-ay))*2) or 1
        cells|={(int(ay+(by-ay)*t/k),int(ax+(bx-ax)*t/k)) for t in range(k+1)}
    return {(y,x) for y,x in cells if 0<=y<H and 0<=x<W}

def save(name,box,body): (OUT/f'map-{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {box[4]} {box[5]}" shape-rendering="crispEdges" aria-hidden="true">{body}</svg>')

COUNTY,CITY,ROADS=sys.argv[1:4]
for name,box in MAPS.items():
    W,H=box[4:]
    on=fill(area(COUNTY,box),box);city=fill(area(CITY,box),box)&on
    near=lambda y,x,r:((y+a,x+b) for a in range(-r,r+1) for b in range(-r,r+1) if abs(a)+abs(b)<=r)
    inside=lambda y,x:0<=y<H and 0<=x<W
    sand={c for c in on if any(inside(*q) and q not in on for q in near(*c,1))}
    shallow={(y,x) for y in range(H) for x in range(W) if (y,x) not in on and any(q in on for q in near(y,x,2))}
    road=set()
    for row,lines in shapes(ROADS,box):
        if row['RTTYP'] in 'IU':
            for p in lines: road|=line(p,box)
    gate=set()
    for cls,pts in BRIDGES[name]: (gate if cls=='gate' else road).update(line(pts,box))
    road-=gate;green=on-sand-city-road
    rn=random.Random(7);block=set();tree=set();trunk=set();wave=set()
    for _ in range(W*H//40):
        y,x=rn.randrange(H),rn.randrange(W-3)
        if (y,x) in city-road-sand: block.add((y,x))
        elif all(inside(y,x+k) and (y,x+k) not in on|shallow|road|gate for k in(0,1,2)): wave|={(y,x),(y,x+1),(y,x+2)}
    for _ in range(W*H//60):
        y,x=rn.randrange(2,H-4),rn.randrange(2,W-4)
        spot={(y+a,x+b) for a in range(4) for b in range(3)}
        if spot<=green and not any(q in tree for c in spot for q in near(*c,1)): tree|={(y+a,x+b) for a in range(3) for b in range(3)};trunk.add((y+3,x+1))
    save(name,box,''.join(path('m-'+k,v) for k,v in (('shallow',shallow),('wave',wave),('land',on-sand),('city',city-sand),('block',block),('sand',sand),('tree',tree),('trunk',trunk),('road',road),('gate',gate)) if v))
save('ca',CA,path('m-state',fill(area(COUNTY,CA,lambda row:row['STATEFP']=='06'),CA)))

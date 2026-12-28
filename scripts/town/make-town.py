# Draws the pixel town. To add a building, draw it in build(), add its sign to
# the list near the end, then run (needs Python with fonttools):
#   python scripts/town/make-town.py
# It writes src/assets/town-{day,night}.svg (the whole town, home page) and
# src/assets/road-{day,night}.svg (the strip of road on every other page).
# The build fails if a building links to a case study that doesn't exist.
from pathlib import Path
HERE=Path(__file__).resolve().parent;OUT=HERE.parent.parent/'src'/'assets'
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
FONT={w:instantiateVariableFont(TTFont(HERE/'PixelifySans.ttf'),{'wght':w}) for w in(500,700)}
FONT[500]=TTFont(HERE/'Jersey10.ttf')
def text(s,x,y,size,fill,w=500,anchor='middle'):
    f=FONT[w];gs=f.getGlyphSet();cm=f.getBestCmap();k=size/f['head'].unitsPerEm
    adv=[gs[cm[ord(c)]].width*k for c in s];x0=x-(sum(adv)/2 if anchor=='middle' else 0);d=''
    for c,a in zip(s,adv):
        p=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.'));gs[cm[ord(c)]].draw(TransformPen(p,(k,0,0,-k,x0,y)));d+=p.getCommands();x0+=a
    return f'<path d="{d}" fill="{fill}"/>'
U=4;WU,HU=310,108  # size of one pixel; town size in those pixels
GLOW={'#fff3b0','#ffd866','#f7d774'}
def build(night):
    def C(c):
        if not night or c in GLOW: return c
        r,g,b=(int(c[i:i+2],16) for i in(1,3,5));return '#%02x%02x%02x'%(int(r*.40+8),int(g*.43+12),int(b*.58+30))
    out=[]
    def R(x,y,w,h,c,raw=False,to=None): (out if to is None else to).append(f'<rect x="{x*U:g}" y="{y*U:g}" width="{w*U:g}" height="{h*U:g}" fill="{c if raw else C(c)}"/>')
    def G(cls,body,st=''): return f'<g class="t-{cls}"'+(f' style="{st}"' if st else '')+f'>{"".join(body)}</g>'
    # sky
    if night:
        for i,c in enumerate(['#0f1638','#141d47','#1b2757','#243367']): R(0,i*20,WU,20,c,True)
        import random;rn=random.Random(4)
        for i in range(62):
            q=[];x,y=rn.randrange(2,WU-2),rn.randrange(2,50);R(x,y,1,1,'#ffffff' if i%3 else '#ffd866',True,q);out.append(G('tw',q,f'animation-delay:-{rn.random()*5:.1f}s'))
        for x,y,w in((251,7,6),(249,8,10),(248,10,12),(249,16,10),(251,18,6)): R(x,y,w,2 if y!=10 else 6,'#f4eecf',True)
        for x,y,w,h in((252,10,3,2),(256,14,2,2),(251,15,2,1)): R(x,y,w,h,'#d8d0a8',True)
    else:
        R(0,0,WU,HU,'#8fd3f4');R(0,46,WU,34,'#b9e6f7')
        for x,y,w in((251,6,6),(249,7,10),(248,9,12),(249,15,10),(251,17,6)): R(x,y,w,2 if y!=9 else 6,'#ffe27a',True)
    for i,(y,d,dl) in enumerate(((22,95,12),(26,120,70),(20,105,48),(31,140,118))):
        q=[];cc='#ffffff' if not night else '#34457c'
        for a,b,w,h in((3,0,12,3),(0,3,20,4),(5,-2,6,2)): R(a,y+b,w,h,cc,True,q)
        out.append(G('cloud',q,f'--x:{(20,95,205,150)[i]*U}px;animation-duration:{d}s;animation-delay:-{dl}s'))
    # far hills
    for x,w,h in((0,60,9),(48,80,13),(118,70,8),(170,80,12),(240,70,10)):
        for k in range(h): R(x+k*2,78-k,w-k*4,1,'#a5d98f' if not night else '#7fb98a')
    # ground + road
    ground=len(out)
    R(0,77,WU,31,'#7cc243');R(0,86,WU,16,'#e7c78f');R(0,86,WU,1,'#c9a46a');R(0,101,WU,1,'#c9a46a')
    for i in range(0,WU,9): R(i+(i*7%5),80+(i%3),2,1,'#5fa331');R((i*5+3)%(WU-3),104+(i%3),2,1,'#5fa331')
    for i in range(4,WU,13): R(i,89+(i%9),2,1,'#d2ae76')
    for i,x in enumerate((44,83,130,163,201)): R(x,81,1,1,('#ffffff','#ffd866','#ff9bb3')[i%3])
    ground=out[ground:]
    B=78
    def house(x,w,h,wall,dark,roof,roof2):
        y=B-h;R(x,y,w,h,wall);R(x+w-2,y,2,h,dark);R(x-2,y-2,w+4,3,roof2)
        for k in range(1,6): R(x-2+k*2,y-2-k*2,w+4-k*4,2,roof if k%2 else roof2)
    def door(x,c): R(x,B-11,7,11,c);R(x+5,B-6,1,1,'#f7d774')
    def win(x,y,w=6,h=6): R(x-1,y-1,w+2,h+2,'#4b3a35');R(x,y,w,h,'#fff3b0');R(x+w//2,y,1,h,'#4b3a35')
    def tree(x):
        R(x+3,B-5,2,5,'#7a4b2a');R(x,B-15,8,10,'#3f9a3c');R(x+1,B-17,6,2,'#3f9a3c');R(x+1,B-15,3,3,'#66bd4e')
    # stair house
    house(7,36,36,'#f2e6d8','#d9c6b0','#d1493f','#a93229')
    R(10,B-31,29,31,'#6d5a52')
    if night: R(10,B-31,29,31,'#7a5b3c',True)
    for i in range(7): R(11+i*4,B-3-i*3,28-i*4,3,'#e8b36a',night);R(11+i*4,B-3-i*3,28-i*4,1,'#f8d49a',night)
    q=[]; bx,by=12,B-3
    for a,b,w,h,c in((1,-13,4,4,'#eef3f6'),(2,-12,3,1,'#20262b'),(0,-9,6,5,'#cfd8de'),(-1,-8,1,4,'#9fb0ba'),(6,-8,1,3,'#9fb0ba')): R(bx+a,by+b,w,h,c,True,q)
    l1=[];l2=[]
    R(bx+1,by-4,2,4,'#eef3f6',True,l1);R(bx+4,by-4,2,3,'#cfd8de',True,l1);R(bx+1,by-4,2,3,'#cfd8de',True,l2);R(bx+4,by-4,2,4,'#eef3f6',True,l2)
    out.append(G('climb',q+[G('fa',l1),G('fb',l2)]))
    # tea shop
    house(54,28,24,'#c98d5b','#a86f42','#3f9a78','#2c7459');door(58,'#7a2230');win(70,B-18,8,6)
    for x in(51,82):
        q=[];R(x,B-21,3,1,'#f7d774',True,q);R(x-.5,B-20,4,4,'#ff5a45',True,q);R(x,B-16,3,1,'#f7d774',True,q);out.append(G('sway',q))
    # garage
    R(93,B-27,38,27,'#aab3ba');R(93,B-29,38,3,'#717b83');R(97,B-21,30,21,'#3c444a')
    for k in range(3): R(97,B-21+k*2,30,1,'#59636b')
    ex='#f7b21b';o=102
    R(o,B-5,15,4,'#15191d',True);[R(o+1+k*4,B-4,2,2,'#7e8890',True) for k in range(3)]
    R(o+2,B-12,10,7,ex,True);R(o+3,B-11,4,4,'#bfe6f5',True)
    a1=[];a2=[]
    for x,y,w,h,c in((12,-14,3,3,ex),(14,-16,3,3,ex),(16,-14,3,3,ex),(18,-11,2,4,'#d8930b'),(17,-7,4,3,'#cfd6db')): R(o+x,B+y,w,h,c,True,a1)
    for x,y,w,h,c in((12,-14,3,3,ex),(14,-17,3,3,ex),(17,-18,3,3,ex),(20,-16,2,4,'#d8930b'),(20,-12,4,3,'#cfd6db')): R(o+x,B+y,w,h,c,True,a2)
    out+= [G('da',a1),G('db',a2)]
    # buzzbuddy
    house(141,24,22,'#ffffff','#d8dee3','#3d6fd6','#2a4fa3');door(145,'#2a4fa3');win(156,B-17,5,5)
    # driving school
    R(174,B-24,30,24,'#f6efe2');R(202,B-24,2,24,'#d8cfbd');R(172,B-26,34,3,'#1f3f77')
    for k in range(6): R(174+k*5,B-23,5,4,'#e8503a' if k%2 else '#ffffff')
    door(178,'#1f3f77');win(189,B-15,10,7)
    # tower
    R(212,28,24,B-28,'#51679b');R(233,28,3,B-28,'#3a4c78');R(212,26,24,2,'#2c3a5e');n=0
    for yy in range(32,B-14,7):
        for xx in range(215,231,6):
            q=[];n+=1;lit=(n*7)%5!=0;R(xx,yy,3,4,'#fff3b0' if lit else '#8fd3f4',False,q);out.append(G('blink',q,f'animation-delay:-{n*1.7%11:.1f}s') if lit and n%3==0 else ''.join(q))
    R(219,B-10,8,10,'#2c3a5e')
    for x in(45,86,133,166): tree(x)
    # flux: glasses shop
    house(245,24,22,'#f3d9e4','#d9b6c6','#6a4fb0','#523b8e');door(249,'#523b8e');win(259,B-17,6,5)
    for x in(249,259): R(x,B-37,8,1,'#20262b');R(x,B-32,8,1,'#20262b');R(x,B-36,1,4,'#20262b');R(x+7,B-36,1,4,'#20262b');R(x+1,B-36,6,4,'#bfe6f5',True)
    R(257,B-36,2,1,'#20262b')
    # skyline: cleanroom with an overhead gantry
    R(277,B-30,30,30,'#e4edf1');R(305,B-30,2,30,'#c3d0d7');R(275,B-32,34,3,'#8fa3ad');R(280,B-25,24,25,'#c9dbe3' if not night else '#cfe6ef',night)
    R(280,B-22,24,2,'#22272b',True)
    q=[];R(284,B-24,6,4,'#59636b',True,q);R(286,B-20,2,4,'#7e8890',True,q);[R(282,B-16+k*3,10,2,'#f4f7f8' if k%2 else '#9fb0ba',True,q) for k in range(3)];out.append(G('gantry',q))
    R(280,B-2,24,2,'#8fa3ad',True)
    tree(236);tree(268)
    traffic=len(out)
    # car (oxford)
    q=[]
    for x,y,w,h,c in((3,-5,9,3,'#ffffff'),(4,-4,3,2,'#7fc4e6'),(8,-4,3,2,'#7fc4e6'),(0,-2,16,3,'#ffffff'),(0,0,16,1,'#d5dbe0'),(5,-7,6,2,'#ffcf33'),(2,1,3,2,'#1c1f24'),(11,1,3,2,'#1c1f24'),(15,-2,1,1,'#ff5a45'),(0,-2,1,1,'#fff3b0')): R(x,91+y,w,h,c,True,q)
    if night: R(-7,90,7,1,'#fff3b0',True,q)
    out.append(G('car',q))
    # justin + capybara
    q=[];s1=[];s2=[];cb='#b57a45';cd='#83542d'
    for x,y,w,h,c in((18,-13,6,3,'#241a16'),(17,-11,1,3,'#241a16'),(18,-10,6,3,'#f0c39a'),(20,-9,1,1,'#241a16'),(23,-9,1,1,'#241a16'),(17,-7,8,4,'#2b3138' if not night else '#4a5568'),(0,-7,10,4,cb),(8,-10,5,4,cb),(12,-8,2,2,cd),(9,-11,1,1,cd),(11,-9,1,1,'#241a16')): R(x,100+y,w,h,c,True,q)
    for l,(a,b) in((s1,(0,1)),(s2,(1,0))):
        for x,on in((18,a),(22,b)): R(x,97,2,2+on,'#4a6db0',True,l)
        for x,on in((1,b),(7,a)): R(x,97,2,2+on,cd,True,l)
    out.append(G('walk',q+[G('fa',s1),G('fb',s2)]))
    traffic=out[traffic:]
    # signs + name
    def sign(cx,y,s,slug,box):
        k=25;w=sum(FONT[500].getGlyphSet()[FONT[500].getBestCmap()[ord(c)]].width for c in s)*k/FONT[500]['head'].unitsPerEm+22;x=round((cx*U-w/2)/4)*4;w=round(w/4)*4
        bx,by,bw=box
        out.append(f'<a href="/projects/{slug}" class="place" aria-label="{s}"><rect class="hit" x="{bx*U}" y="{by*U}" width="{bw*U}" height="{(B-by)*U}"/><g class="sign"><rect x="{x-4}" y="{y-4}" width="{w+8}" height="32" fill="#4b3a35"/><rect x="{x}" y="{y}" width="{w}" height="24" fill="#fffbe9"/>'+text(s,x+w/2,y+20,k,'#2a1f1b')+'</g></a>')
    # (sign centre x, sign top y, label, case-study slug, clickable box: x, y, width)
    for a in((25,96,'Stair Master','stairmaster',(5,30,40)),(68,140,'Next Stop','nextstop',(52,42,32)),(112,160,'EXCA-Scan','excascan',(93,49,38)),(153,150,'BuzzBuddy','buzzbuddy',(139,44,28)),(189,170,'Oxford Driving','oxford',(172,52,34)),(224,72,'UrbanPilot','urbanpilot',(212,26,24)),(257,130,'Flux','flux',(243,41,28)),(290,152,'Skyline','skyline',(275,46,34))): sign(*a)
    out.append('<g class="name">'+text('Justin Kang',WU*2,64,60,'#24324f' if not night else '#fff6d6',700)+'</g>')
    kf='0%{transform:translate(0,0);opacity:1}'+''.join(f'{10+i*11}%,{18+i*11}%{{transform:translate({i*16+16 if i<6 else 96}px,{-(i*12+12) if i<6 else -72}px);opacity:1}}' for i in range(6))+'92%{transform:translate(96px,-72px);opacity:1}94%{transform:translate(96px,-72px);opacity:0}96%{transform:translate(0,0);opacity:0}100%{transform:translate(0,0);opacity:1}'
    css=f'''.town .t-cloud{{transform:translateX(var(--x));animation:town-cl linear infinite}}@keyframes town-cl{{from{{transform:translateX(-90px)}}to{{transform:translateX({WU*U+10}px)}}}}
.town .t-walk{{transform:translateX(400px);animation:town-wk 60s linear -22s infinite}}@keyframes town-wk{{from{{transform:translateX(-110px)}}to{{transform:translateX({WU*U+10}px)}}}}
.town .t-car{{transform:translateX(660px);animation:town-cr 20s linear -3s infinite}}@keyframes town-cr{{from{{transform:translateX({WU*U+40}px)}}55%,to{{transform:translateX(-110px)}}}}
.town .t-climb{{transform:translate(48px,-36px);animation:town-cb 9s steps(1,end) infinite}}@keyframes town-cb{{{kf}}}
.town .t-fa,.town .t-da{{animation:town-a .5s steps(1,end) infinite}}.town .t-fb,.town .t-db{{opacity:0;animation:town-b .5s steps(1,end) infinite}}.town .t-da,.town .t-db{{animation-duration:2.4s}}@keyframes town-a{{0%{{opacity:1}}50%,to{{opacity:0}}}}@keyframes town-b{{0%{{opacity:0}}50%,to{{opacity:1}}}}
.town .t-gantry{{animation:town-gn 7s steps(6,end) infinite alternate}}@keyframes town-gn{{from{{transform:none}}to{{transform:translateX(44px)}}}}
.town .t-sway{{animation:town-sw 3s steps(1,end) infinite}}@keyframes town-sw{{0%{{transform:none}}50%,to{{transform:translateY(4px)}}}}
.town .t-blink{{animation:town-bl 11s steps(1,end) infinite}}@keyframes town-bl{{0%{{opacity:1}}70%{{opacity:.25}}85%,to{{opacity:1}}}}
.town .t-tw{{animation:town-tw 5s steps(1,end) infinite}}@keyframes town-tw{{0%{{opacity:1}}60%{{opacity:.3}}75%,to{{opacity:1}}}}
@media (prefers-reduced-motion:reduce){{.town *{{animation:none!important}}}}
.town .hit{{fill:#fff;fill-opacity:0}}.town .place:hover .hit,.town .place:focus-visible .hit{{fill-opacity:.16}}.town .place:hover .sign,.town .place:focus-visible .sign{{transform:translateY(-8px)}}.town .place{{cursor:pointer;outline:none}}.town .place:focus-visible .hit{{stroke:#ffd866;stroke-width:4}}'''
    alt='Pixel-art town where each building is one of Justin’s projects'
    move=[l for l in css.split('\n') if any(k in l for k in('t-walk','t-car','t-fa','reduced-motion'))]
    road=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {83*U} {WU*U} {22*U}" preserveAspectRatio="xMidYMid slice" class="town road" aria-hidden="true"><style>{chr(10).join(move)}</style><g shape-rendering="crispEdges">{"".join(ground+traffic)}</g></svg>'
    return road,f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WU*U} {HU*U}" width="{WU*U}" height="{HU*U}" class="town" role="group" aria-label="{alt}"><style>{css}</style><g shape-rendering="crispEdges">{"".join(out)}</g></svg>'
OUT.mkdir(exist_ok=True)
for n in(0,1):
    for kind,svg in zip(('road','town'),build(n)): (OUT/f'{kind}-{"night" if n else "day"}.svg').write_text(svg)

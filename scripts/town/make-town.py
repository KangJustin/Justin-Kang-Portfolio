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
    R(0,77,WU,31,'#7cc243')
    for i in range(0,WU,9): R(i+(i*7%5),79+(i%3),2,1,'#5fa331');R((i*5+3)%(WU-3),106+(i%2),2,1,'#5fa331')
    for i,x in enumerate((44,83,130,163,201)): R(x,81,1,1,('#ffffff','#ffd866','#ff9bb3')[i%3])
    for y,h in((83,3),(101,4)):  # sidewalks
        R(0,y,WU,h,'#ddd3c3');[R(x,y,1,h,'#c8bca9') for x in range(5,WU,12)]
    R(0,86,WU,15,'#8b919b');R(0,86,WU,1,'#6d737d');R(0,100,WU,1,'#6d737d')
    for x in range(2,WU,12):
        if not 203<x+6<222: R(x,93,7,1,'#ffe27a' if not night else '#a8934a',True)
    for x in(26,97,151,262): R(x,89+x%4*3,3,1,'#7c828c')
    for k in range(6): R(209,87+k*2.25,8,1.25,'#f7f4ea')  # crosswalk
    R(206,94,1,6,'#f7f4ea');R(219,87,1,6,'#f7f4ea')
    R(122,96,4,2,'#6d737d');R(123,96,2,1,'#5b616b')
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
    # next stop: the tea house from the game's river town, with the dragon on its roof
    def eave(x,y,w,c1,c2):
        R(x+3,y,w-6,2,c1);R(x+1,y+2,w-2,2,c2);R(x,y+1,2,2,c2);R(x+w-2,y+1,2,2,c2);R(x-1,y,1,2,c2);R(x+w,y,1,2,c2)
        for k in range(5,w-5,4): R(x+k,y,1,2,c2)
    R(55,B-15,26,15,'#f3e3c3');R(79,B-15,2,15,'#d9c49c')
    for x in(55,62,73,79): R(x,B-15,1.5,15,'#b8332c')
    R(64,B-11,8,11,'#7a2230');R(65,B-10,3,10,'#c4453a');R(68.5,B-10,3,10,'#c4453a');R(67,B-5,1,1,'#f7d774');R(68.5,B-5,1,1,'#f7d774')
    for x in(57,75): R(x-.5,B-12,5,6,'#4b3a35');R(x,B-11.5,4,5,'#fff3b0');R(x+1.5,B-11.5,1,5,'#4b3a35');R(x,B-9.5,4,1,'#4b3a35')
    R(59,B-26,18,8,'#f3e3c3');R(75,B-26,2,8,'#d9c49c');R(59,B-26,1.5,8,'#b8332c');R(75.5,B-26,1.5,8,'#b8332c')
    eave(52,B-19,32,'#3f9a78','#2c7459');eave(56,B-30,24,'#3f9a78','#2c7459');R(60,B-32,16,2,'#2c7459')
    R(64,B-27,8,8,'#f7d774');R(64.5,B-26.5,7,7,'#b8332c',True)
    for k,row in enumerate(('00100','11111','10101','11111','00100')): [R(65.5+m,B-25.5+k,1,1,'#ffe9a8',True) for m,c in enumerate(row) if c=='1']
    for x in(53,80):
        q=[];R(x+.5,B-15,2,1,'#f7d774',True,q);R(x-.5,B-14,4,4,'#ff5a45',True,q);R(x+.5,B-10,2,1,'#f7d774',True,q);out.append(G('sway',q))
    for cls,ph in(('da',0),('db',1)):  # the dragon, in two poses
        q=[]
        for k in range(15): y=B-35+(0,-1,-2,-1)[(k//2+ph*2)%4];R(58+k,y,1,2,'#e0412f',True,q);R(58+k,y+2,1,1,'#ffcf5a',True,q);k%3==1 and R(58+k,y-1,1,1,'#ffcf5a',True,q)
        R(56,B-36+ph,2,1,'#ffcf5a',True,q);R(57,B-35+ph,1,1,'#e0412f',True,q)
        h=B-39+ph;R(72,h+1,5,4,'#e0412f',True,q);R(77,h+3,2,2,'#e0412f',True,q);R(75,h+2,1,1,'#ffffff',True,q);R(72,h,1,1,'#ffcf5a',True,q);R(74,h-1,1,2,'#ffcf5a',True,q);R(73,h+5,3,1,'#ffcf5a',True,q);R(79,h+2+ph,2,1,'#ffcf5a',True,q)
        out.append(G(cls,q))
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
    # buzzbuddy: a phone running the reaction test, next to a beer
    def tiny(s,x,y,c,to):
        F={'T':'111010010010010','A':'010101111101101','P':'110101110100100','4':'101101111001001','3':'111001111001111'}
        for i,ch in enumerate(s):
            for k,on in enumerate(F[ch]):
                if on=='1': R(x+i*4+k%3,y+k//3,1,1,c,True,to)
    R(142,B-38,16,38,'#77828b',True);R(141,B-37,18,37,'#77828b',True);R(142,B-37,16,36,'#0b0d10',True)
    R(147,B-36,6,1,'#2c343b',True);R(142,B-6,16,5,'#1c2126',True)
    for x in(143,146,153,156): R(x,B-4,1,1,'#8b959d',True)
    R(149,B-5,2,3,'#ffcf33',True);R(148,B-4,4,1,'#ffcf33',True)
    s0=[];s1=[];s2=[];s3=[]
    for k,w in enumerate((6,8,10,12,12,12,12,10,8,6)): R(150-w/2,B-26+k,w,1,'#ffcf33',True,s0)
    for k,w in enumerate((1,2,3,4,3,2,1)): R(148.5,B-24.5+k,w,1,'#6b4a00',True,s0)
    for q,c in((s1,'#e8283c'),(s2,'#2fc24a'),(s3,'#1a84f5')): R(143,B-28,14,14,c,True,q);R(147,B-11,6,1,'#8b959d',True,q);R(146,B-32,8,1,'#ffffff',True,q)
    for k in range(3): R(146+k*3,B-22,2,2,'#ffffff',True,s1)
    tiny('TAP',144.5,B-23.5,'#ffffff',s2);tiny('433',144.5,B-23.5,'#ffffff',s3)
    for k,q in enumerate((s0,s1,s2,s3)): out.append(G(f's{k}',q))
    for a in((160,B-9,6,9,'#f2a51d'),(166,B-7,2,1,'#dfe6ea'),(167,B-7,1,5,'#dfe6ea'),(166,B-3,2,1,'#dfe6ea'),(160,B-9,1,9,'#ffc64a'),(159,B-12,8,3,'#ffffff'),(160,B-13,5,1,'#ffffff'),(165,B-9,1,2,'#ffffff')): R(*a,True)
    a1=[];a2=[];R(162,B-3,1,1,'#ffe6a3',True,a1);R(164,B-6,1,1,'#ffe6a3',True,a1);R(162,B-5,1,1,'#ffe6a3',True,a2);R(164,B-2,1,1,'#ffe6a3',True,a2);out+=[G('da',a1),G('db',a2)]
    # driving school: a student-driver car in the garage, a traffic light, a cone
    def car(x,y,q,c='#ffffff',c2='#d5dbe0'):
        for a,b,w,h,k in((3,-5,10,3,c),(4,-4,3,2,'#7fc4e6'),(8,-4,4,2,'#7fc4e6'),(5,-4,1,1,'#3b2a20'),(5,-3,1,1,'#f0c39a'),(9,-4,1,1,'#c98d2b'),(9,-3,1,1,'#e2b08a'),(0,-2,16,3,c),(0,0,16,1,c2),(2,1,3,2,'#1c1f24'),(11,1,3,2,'#1c1f24'),(15,-2,1,1,'#ff5a45'),(0,-2,1,1,'#fff3b0'),(2.5,-8.5,11,3,'#ffcf33')): R(x+a,y+b,w,h,k,True,q)
        q.append(text('STUDENT',(x+8)*U,(y-6)*U,12,'#2a1f1b'))
    R(174,B-24,30,24,'#f6efe2');R(202,B-24,2,24,'#d8cfbd');R(172,B-26,34,3,'#1f3f77')
    for k in range(6): R(174+k*5,B-23,5,4,'#e8503a' if k%2 else '#ffffff')
    R(175,B-15,20,15,'#1f3f77');R(176,B-14,18,14,'#59636b' if not night else '#8a7a52',night);R(176,B-14,18,1,'#fff3b0');R(176,B-1,18,1,'#3c444a')
    car(177,B-3,out)
    win(197,B-14,4,5);R(197,B-1,5,1,'#e8661c',True);R(198,B-3,3,2,'#ff7f2a',True);R(199,B-5,1,2,'#ff7f2a',True);R(198,B-3,3,1,'#ffffff',True)
    R(207,B-12,1,12,'#59636b');R(205,B-23,5,12,'#20262b',True);R(205,B-23,5,1,'#59636b',True)
    for k,(c,d) in enumerate((('#ff4b3a','#5b2a28'),('#ffcf33','#5c4d22'),('#3ddc5b','#1f4f2c'))):
        R(206,B-21+k*3,3,2,d,True);q=[];R(206,B-21+k*3,3,2,c,True,q);out.append(G(f'l{k}',q))
    # urbanpilot: a plain tower that turns green, floor by floor, into its 2040 self
    T=34;R(212,T,24,B-T,'#51679b');R(233,T,3,B-T,'#3a4c78');R(212,T-2,24,2,'#2c3a5e');n=0
    for yy in range(T+4,B-13,7):
        for xx in range(215,231,6):
            q=[];n+=1;lit=(n*7)%5!=0;R(xx,yy,3,4,'#fff3b0' if lit else '#8fd3f4',False,q);out.append(G('blink',q,f'animation-delay:-{n*1.7%11:.1f}s') if lit and n%3==0 else ''.join(q))
    R(219,B-10,8,10,'#2c3a5e')
    g1,g2,g3=('#3f9a3c','#66bd4e','#2f7a35') if not night else ('#2f7d4a','#4fa35c','#235f3c')
    for i,yy in enumerate((65,58,51,44)):
        q=[];R(211,yy-1,26,1,g1,True,q);R(210,yy,28,1,g3,True,q)
        for k in range(9): R(211+k*3,yy-2+(k+i)%2,2,1,g2,True,q)
        for k in(1,4,7): R(211+k*3+i%2,yy+1,1,1+(k+i)%2,g1,True,q)
        out.append(G('grow',q,f'--d:{i*.5}s'))
    q=[];R(211,T-3,26,1,g3,True,q)
    for x in(212,230): R(x+2,T-4,1,1,'#7a4b2a',True,q);R(x,T-7,5,3,g1,True,q);R(x+1,T-8,3,1,g1,True,q);R(x+1,T-7,1,1,g2,True,q)
    for k in range(2): R(219+k*5,T-5,4,2,'#2b6cc4',True,q);R(219+k*5,T-5,4,1,'#7fb7ee',True,q);R(220+k*5,T-3,1,1,'#c3d0d7',True,q)
    out.append(G('grow',q,'--d:2s'))
    for x in(44,86,132,167): tree(x)
    # flux: a house wearing the glasses, listening at the door, with the apps it runs
    house(245,24,24,'#f3d9e4','#d9b6c6','#6a4fb0','#523b8e')
    R(243,B-22,28,2,'#20262b',True)
    for x in(244,258): R(x,B-22,12,8,'#20262b',True);R(x+1,B-14,10,1,'#20262b',True);R(x+2,B-20,8,5,'#bfe6f5',True);R(x+3,B-19,2,1,'#ffffff',True);R(x+3,B-18,1,1,'#ffffff',True)
    R(256,B-20,2,1,'#20262b',True)
    R(252,B-10,10,10,'#523b8e');R(253,B-9,8,9,'#1b1430',True)
    w1=[];w2=[]
    for q,hs in((w1,(2,5,3,1)),(w2,(4,2,6,3))):
        for k,h in enumerate(hs): R(253.5+k*2,B-5+(-h)/2,1,h,'#7cf0c8',True,q)
    out+=[G('fa',w1,'animation-duration:.9s'),G('fb',w2,'animation-duration:.9s')]
    for k,x in enumerate((246,263)):
        R(x,B-9,5,5,'#4b3a35');q=[]
        if k==0: R(x,B-9,5,5,'#ffffff',True,q);R(x,B-9,1,1,'#e8503a',True,q);R(x+4,B-9,1,1,'#e8503a',True,q);R(x+1,B-8,1,1,'#e8503a',True,q);R(x+3,B-8,1,1,'#e8503a',True,q);R(x+2,B-7,1,1,'#e8503a',True,q)
        else: R(x,B-9,5,5,'#ffffff',True,q);R(x,B-9,5,2,'#2f7be0',True,q);[R(x+a,B-6+b,1,1,'#2f7be0',True,q) for a,b in((1,0),(3,0),(1,1))]
        out.append(G('app',q,f'animation-delay:{k*1.5-3}s'))
    # skyline: cleanroom with an overhead gantry
    R(277,B-30,30,30,'#e4edf1');R(305,B-30,2,30,'#c3d0d7');R(275,B-32,34,3,'#8fa3ad');R(280,B-25,24,25,'#c9dbe3' if not night else '#cfe6ef',night)
    R(280,B-22,24,2,'#22272b',True)
    q=[];R(284,B-24,6,4,'#59636b',True,q);R(286,B-20,2,4,'#7e8890',True,q);[R(282,B-16+k*3,10,2,'#f4f7f8' if k%2 else '#9fb0ba',True,q) for k in range(3)];out.append(G('gantry',q))
    R(280,B-2,24,2,'#8fa3ad',True)
    tree(236);tree(269)
    # students walking to their lesson (they go in at the driving school)
    for k,(hair,top,bag) in enumerate((('#5b3a22','#e8661c','#2f7be0'),('#20262b','#7c4fc0','#2fa866'))):
        q=[];s1=[];s2=[]
        for x,y,w,h,c in((1,-10,4,2,hair),(1,-8,4,2,'#e8b98f'),(4,-8,1,1,'#241a16'),(1,-6,4,4,top),(-1,-6,2,3,bag)): R(x,85+y,w,h,c,True,q)
        for l,a in((s1,0),(s2,1)): R(1,83,1,1+a,'#3a4c78',True,l);R(4,83,1,2-a,'#3a4c78',True,l)
        out.append(G('student',q+[G('fa',s1),G('fb',s2)],f'--x:{(600,120)[k]}px;animation-delay:-{6+15*k}s'))
    traffic=len(out)
    # far lane, driving left: student drivers out on a lesson
    for k,(c,c2) in enumerate((('#ffffff','#d5dbe0'),('#3d6fd6','#2a4fa3'))):
        q=[];car(0,90,q,c,c2)
        if night: R(-7,89,7,1,'#fff3b0',True,q)
        out.append(G('left',q,f'--x:{(560,1010)[k]}px;animation-delay:-{8+15*k}s'))
    # near lane, driving right: the Next Stop bus and the RC excavator
    q=[];R(-30,87,30,12,'#d1493f',True,q);R(-30,86,29,1,'#a93229',True,q);R(-30,97,30,2,'#a93229',True,q)
    for k in range(6): R(-29+k*4.75,88,4,3.5,'#bfe6f5' if not night else '#fff3b0',True,q)
    R(-28,89.5,3,2,'#b57a45',True,q);R(-26,89,1,1,'#83542d',True,q)
    for x,h in((-18.5,'#241a16'),(-13,'#8a4b2a')): R(x,89,2,1,h,True,q);R(x,90,2,1.5,'#f0c39a',True,q)
    R(-24,92.5,19,4,'#fffbe9',True,q);q.append(text('NEXT STOP',-14.5*U,95.9*U,15,'#a93229'))
    for x in(-26,-8): R(x,98,4,3,'#1c1f24',True,q);R(x+1,99,2,1,'#8b919b',True,q)
    R(-1,96,1,1,'#fff3b0',True,q)
    if night: R(0,96,8,1,'#fff3b0',True,q)
    out.append(G('right',q,'--x:330px;animation-delay:-8s'))
    q=[];R(-23,97,15,4,'#15191d',True,q);[R(-22+k*4,98,2,2,'#7e8890',True,q) for k in range(3)]
    R(-21,90,10,7,ex,True,q);R(-20,91,4,4,'#bfe6f5',True,q);R(-22,92,1,4,'#d8930b',True,q);R(-20,89,1,1,'#ff5a45',True,q)
    for x,y,w,h,c in((-11,88,3,3,ex),(-9,86,3,3,ex),(-7,88,3,3,ex),(-5,91,2,3,'#d8930b'),(-6,94,5,3,'#20262b'),(-1,95,1,1,'#7cf0c8')): R(x,y,w,h,c,True,q)
    out.append(G('right',q,'--x:1200px;animation-delay:-23s'))
    # near sidewalk: a parcel robot, then justin + capybara
    q=[];R(1,95,7,6,'#d9a566',True,q);R(4,95,1,6,'#b57f45',True,q);R(5.5,98,2,1,'#fffbe9',True,q);R(0,101,9,3,'#eef3f6',True,q);R(1,102,1,1,'#2f7be0',True,q);R(1,104,2,1,'#1c1f24',True,q);R(6,104,2,1,'#1c1f24',True,q)
    out.append(G('parcel',q))
    q=[];s1=[];s2=[];cb='#b57a45';cd='#83542d'
    for x,y,w,h,c in((18,-13,6,3,'#241a16'),(17,-11,1,3,'#241a16'),(18,-10,6,3,'#f0c39a'),(20,-9,1,1,'#241a16'),(23,-9,1,1,'#241a16'),(17,-7,8,4,'#2b3138' if not night else '#4a5568'),(0,-7,10,4,cb),(8,-10,5,4,cb),(12,-8,2,2,cd),(9,-11,1,1,cd),(11,-9,1,1,'#241a16')): R(x,104+y,w,h,c,True,q)
    for l,(a,b) in((s1,(0,1)),(s2,(1,0))):
        for x,on in((18,a),(22,b)): R(x,101,2,2+on,'#4a6db0',True,l)
        for x,on in((1,b),(7,a)): R(x,101,2,2+on,cd,True,l)
    out.append(G('walk',q+[G('fa',s1),G('fb',s2)]))
    traffic=out[traffic:]
    # the stair robot crosses when the light is red
    q=[];l1=[];l2=[]
    for a,b,w,h,c in((1,-13,4,4,'#eef3f6'),(1,-12,4,1,'#20262b'),(0,-9,6,5,'#cfd8de'),(-1,-8,1,4,'#9fb0ba'),(6,-8,1,4,'#9fb0ba'),(2,-7,2,1,'#2f7be0')): R(210+a,85+b,w,h,c,True,q)
    R(211,81,2,4,'#eef3f6',True,l1);R(214,81,2,3,'#cfd8de',True,l1);R(211,81,2,3,'#cfd8de',True,l2);R(214,81,2,4,'#eef3f6',True,l2)
    out.append(G('cross',q+[G('fa',l1),G('fb',l2)]))
    # signs + name
    def sign(cx,y,s,slug,box):
        k=25;w=sum(FONT[500].getGlyphSet()[FONT[500].getBestCmap()[ord(c)]].width for c in s)*k/FONT[500]['head'].unitsPerEm+22;x=round((cx*U-w/2)/4)*4;w=round(w/4)*4
        bx,by,bw=box
        out.append(f'<a href="/projects/{slug}" class="place" aria-label="{s}"><rect class="hit" x="{bx*U}" y="{by*U}" width="{bw*U}" height="{(B-by)*U}"/><g class="sign"><rect x="{x-4}" y="{y-4}" width="{w+8}" height="32" fill="#4b3a35"/><rect x="{x}" y="{y}" width="{w}" height="24" fill="#fffbe9"/>'+text(s,x+w/2,y+20,k,'#2a1f1b')+'</g></a>')
    # (sign centre x, sign top y, label, case-study slug, clickable box: x, y, width)
    for a in((25,96,'Stair Master','stairmaster',(5,30,40)),(68,112,'Next Stop','nextstop',(51,37,34)),(112,160,'EXCA-Scan','excascan',(93,49,38)),(153,124,'BuzzBuddy','buzzbuddy',(139,40,30)),(189,170,'Oxford Driving','oxford',(172,52,39)),(224,72,'UrbanPilot','urbanpilot',(210,26,28)),(257,132,'Flux','flux',(243,42,28)),(290,152,'Skyline','skyline',(275,46,34))): sign(*a)
    out.append('<g class="name">'+text('Justin Kang',WU*2,64,60,'#24324f' if not night else '#fff6d6',700)+'</g>')
    kf='0%{transform:translate(0,0);opacity:1}'+''.join(f'{10+i*11}%,{18+i*11}%{{transform:translate({i*16+16 if i<6 else 96}px,{-(i*12+12) if i<6 else -72}px);opacity:1}}' for i in range(6))+'92%{transform:translate(96px,-72px);opacity:1}94%{transform:translate(96px,-72px);opacity:0}96%{transform:translate(0,0);opacity:0}100%{transform:translate(0,0);opacity:1}'
    css=f'''.town .t-cloud{{transform:translateX(var(--x));animation:town-cl linear infinite}}@keyframes town-cl{{from{{transform:translateX(-90px)}}to{{transform:translateX({WU*U+10}px)}}}}
.town .t-walk{{transform:translateX(400px);animation:town-wk 60s linear -22s infinite}}@keyframes town-wk{{from{{transform:translateX(-110px)}}to{{transform:translateX({WU*U+10}px)}}}}
.town .t-left{{transform:translateX(var(--x));animation:town-lf 30s linear infinite}}@keyframes town-lf{{0%,20%{{transform:translateX({WU*U+40}px)}}40%,50%{{transform:translateX(884px)}}98%,to{{transform:translateX(-110px)}}}}
.town .t-right{{transform:translateX(var(--x));animation:town-rt 30s linear infinite}}@keyframes town-rt{{0%{{transform:translateX(-40px)}}40%,50%{{transform:translateX(818px)}}78%,to{{transform:translateX({WU*U+130}px)}}}}
.town .t-parcel{{transform:translateX(900px);animation:town-pc 48s linear -14s infinite}}@keyframes town-pc{{from{{transform:translateX({WU*U+20}px)}}to{{transform:translateX(-60px)}}}}
.town .t-student{{transform:translateX(var(--x));animation:town-st 30s linear infinite}}@keyframes town-st{{0%{{transform:translateX(-40px);opacity:1}}93%{{transform:translateX(792px);opacity:1}}93.1%,to{{transform:translateX(792px);opacity:0}}}}
.town .t-cross{{animation:town-cx 30s linear -8s infinite}}@keyframes town-cx{{0%,40.5%{{transform:none}}49%,90.5%{{transform:translateY(76px)}}99%,to{{transform:none}}}}
.town .t-climb{{transform:translate(48px,-36px);animation:town-cb 9s steps(1,end) infinite}}@keyframes town-cb{{{kf}}}
.town .t-fa,.town .t-da{{animation:town-a .5s steps(1,end) infinite}}.town .t-fb,.town .t-db{{opacity:0;animation:town-b .5s steps(1,end) infinite}}.town .t-da,.town .t-db{{animation-duration:2.4s}}@keyframes town-a{{0%{{opacity:1}}50%,to{{opacity:0}}}}@keyframes town-b{{0%{{opacity:0}}50%,to{{opacity:1}}}}
.town .t-gantry{{animation:town-gn 7s steps(6,end) infinite alternate}}@keyframes town-gn{{from{{transform:none}}to{{transform:translateX(44px)}}}}
.town .t-sway{{animation:town-sw 3s steps(1,end) infinite}}@keyframes town-sw{{0%{{transform:none}}50%,to{{transform:translateY(4px)}}}}
.town .t-blink{{animation:town-bl 11s steps(1,end) infinite}}@keyframes town-bl{{0%{{opacity:1}}70%{{opacity:.25}}85%,to{{opacity:1}}}}
.town .t-s1,.town .t-s2,.town .t-s3,.town .t-l1,.town .t-l2{{opacity:0}}.town .t-s0{{animation:town-s0 10s steps(1,end) infinite}}.town .t-s1{{animation:town-s1 10s steps(1,end) infinite}}.town .t-s2{{animation:town-s2 10s steps(1,end) infinite}}.town .t-s3{{animation:town-s3 10s steps(1,end) infinite}}@keyframes town-s0{{0%{{opacity:1}}30%,to{{opacity:0}}}}@keyframes town-s1{{0%{{opacity:0}}30%{{opacity:1}}60%,to{{opacity:0}}}}@keyframes town-s2{{0%{{opacity:0}}60%{{opacity:1}}74%,to{{opacity:0}}}}@keyframes town-s3{{0%{{opacity:0}}74%,to{{opacity:1}}}}
.town .t-l0{{animation:town-l0 15s steps(1,end) -8s infinite}}.town .t-l1{{animation:town-l1 15s steps(1,end) -8s infinite}}.town .t-l2{{animation:town-l2 15s steps(1,end) -8s infinite}}@keyframes town-l0{{0%{{opacity:0}}78%,to{{opacity:1}}}}@keyframes town-l1{{0%{{opacity:0}}66%{{opacity:1}}78%,to{{opacity:0}}}}@keyframes town-l2{{0%{{opacity:1}}66%,to{{opacity:0}}}}
.town .t-grow{{animation:town-gr 14s steps(1,end) calc(var(--d) - 4s) infinite backwards}}@keyframes town-gr{{0%{{opacity:0}}20%{{opacity:1}}78%,to{{opacity:0}}}}
.town .t-app{{animation:town-ap 3s steps(1,end) infinite}}@keyframes town-ap{{0%{{opacity:1}}55%,to{{opacity:.35}}}}
.town .t-tw{{animation:town-tw 5s steps(1,end) infinite}}@keyframes town-tw{{0%{{opacity:1}}60%{{opacity:.3}}75%,to{{opacity:1}}}}
@media (prefers-reduced-motion:reduce){{.town *{{animation:none!important}}}}
.town .hit{{fill:#fff;fill-opacity:0}}.town .place:hover .hit,.town .place:focus-visible .hit{{fill-opacity:.16}}.town .place:hover .sign,.town .place:focus-visible .sign{{transform:translateY(-8px)}}.town .place{{cursor:pointer;outline:none}}.town .place:focus-visible .hit{{stroke:#ffd866;stroke-width:4}}'''
    alt='Pixel-art town where each building is one of Justin’s projects'
    move=[l for l in css.split('\n') if any(k in l for k in('t-walk','t-left','t-right','t-parcel','t-fa','reduced-motion'))]
    road=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {80*U} {WU*U} {28*U}" preserveAspectRatio="xMidYMid slice" class="town road" aria-hidden="true"><style>{chr(10).join(move)}</style><g shape-rendering="crispEdges">{"".join(ground+traffic)}</g></svg>'
    return road,f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WU*U} {HU*U}" width="{WU*U}" height="{HU*U}" class="town" role="group" aria-label="{alt}"><style>{css}</style><g shape-rendering="crispEdges">{"".join(out)}</g></svg>'
OUT.mkdir(exist_ok=True)
for n in(0,1):
    for kind,svg in zip(('road','town'),build(n)): (OUT/f'{kind}-{"night" if n else "day"}.svg').write_text(svg)

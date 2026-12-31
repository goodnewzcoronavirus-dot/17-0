# Seattle's art: drawn as flat grey shapes, then printed like the photos in art.py (dot screen, cut by hand)
import random,math
random.seed(12)
def P(pts):return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z'
def noise(x,s):return math.sin(x*.013+s)*.5+math.sin(x*.041+s*2.1)*.3+math.sin(x*.11+s*3.7)*.2
W,H=1800,460
o=[]
# sky glow behind the peak
o.append('<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f4f4f4"/><stop offset=".75" stop-color="#bbb"/><stop offset="1" stop-color="#777"/></linearGradient><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#777"/><stop offset="1" stop-color="#333"/></linearGradient></defs>')
# the mountain, broad and snowy
pk=[(1010,70)];L=[];R=[]
for i in range(1,26):
    t=i/25;L.append((1010-t*470+random.uniform(-6,6)-34*(1-t)**6,70+t**.86*300+random.uniform(-7,7)));R.append((1010+t*510+random.uniform(-6,6)+38*(1-t)**6,70+t**.82*300+random.uniform(-7,7)))
o.append(f'<path d="{P(L[::-1]+[(988,68),(1006,60),(1030,64)]+R+[(1520,390),(540,390)])}" fill="url(#m)"/>')
for k in range(60): # rock ribs running down out of the snow
    a=random.uniform(-1,1);s=random.uniform(.16,.66);l=random.uniform(.08,.3);x=1010+a*470*s;y=70+s**.85*300;x2=1010+a*500*(s+l);y2=70+(s+l)**.85*300;w=random.uniform(4,15)
    o.append(f'<path d="{P([(x,y),(x2-w,y2),(x2+w*.6,y2)])}" fill="#{"333" if a>.0 else "555"}" opacity="{.15+s*.8:.2f}"/>')
# far hills
h=[(x,352+noise(x,1)*16) for x in range(0,1801,20)];o.append(f'<path d="{P(h+[(1800,460),(0,460)])}" fill="#777"/>')
# downtown: our own towers, no real building copied
def tower(x,w,top,shade,kind):
    b=400;s=f'<rect x="{x}" y="{top}" width="{w}" height="{b-top}" fill="{shade}"/><rect x="{x+w*.66}" y="{top}" width="{w*.34}" height="{b-top}" fill="#000" opacity=".32"/>'
    if kind==1:s+=f'<path d="{P([(x,top),(x+w*.5,top-w*.55),(x+w,top)])}" fill="{shade}"/>'
    if kind==2:s+=f'<rect x="{x+w*.18}" y="{top-16}" width="{w*.6}" height="17" fill="{shade}"/><rect x="{x+w*.46}" y="{top-54}" width="3" height="40" fill="#222"/>'
    if kind==3:s+=f'<path d="{P([(x,top),(x+w,top-26),(x+w,top+2)])}" fill="{shade}"/>'
    if kind==4:s+=f'<path d="M{x} {top}Q{x+w/2} {top-34} {x+w} {top}Z" fill="{shade}"/>'
    for r in range(int((b-top-10)/11)):
        for c in range(int(w/9)-1):
            if random.random()<.62:s+=f'<rect x="{x+6+c*9}" y="{top+9+r*11}" width="5" height="6" fill="{"#eee" if random.random()<.5 else "#111"}" opacity=".7"/>'
    return s
x=1120
T=[]
while x<1690:
    w=random.randint(34,66);m=1-abs((x-1390)/330);T.append((x,w,400-(70+max(0,m)*190*random.uniform(.55,1.05)),random.choice(['#3a3a3a','#4c4c4c','#666','#2c2c2c','#808080']),random.choice([0,0,1,2,3,4])));x+=w*random.uniform(.62,.95)
random.shuffle(T);T.sort(key=lambda t:t[2]);o+= [tower(*t) for t in T]
# harbor cranes on the right
for cx in(60,170,290):
    o.append(f'<g stroke="#2a2a2a" stroke-width="7" fill="none"><path d="M{cx} 402V300M{cx+44} 402V300M{cx-50} 300H{cx+100}M{cx+4} 300L{cx+22} 248L{cx+100} 296M{cx+22} 248L{cx-50} 298M{cx} 350L{cx+44} 402M{cx+44} 350L{cx} 402"/></g>')
for i in range(26):
    o.append(f'<rect x="{20+ (i%13)*26}" y="{384-(i//13)*13}" width="24" height="12" fill="#{random.choice(["444","777","999","222"])}"/>')
# evergreens along the shore
def tree(x,y,h):
    pts=[(x,y-h)];n=7
    for i in range(n):
        t=(i+1)/n;pts+=[(x+h*.23*t+random.uniform(-2,2),y-h*(1-t)*.93),(x+h*.12*t,y-h*(1-t)*.93-3)]
    q=[(2*x-a+random.uniform(-2,2),b) for a,b in pts[1:]][::-1];return f'<path d="{P(pts+q)}" fill="{random.choice(["#1a1a1a","#262626","#111"])}"/>'
for i in range(95):
    x=random.choice([random.uniform(330,1010),random.uniform(330,900),random.uniform(1690,1800)]);o.append(tree(x,random.uniform(398,412),random.uniform(38,92)))
sh=[(x,398+noise(x,5)*5) for x in range(0,1801,20)];o.append(f'<path d="{P(sh+[(1800,460),(0,460)])}" fill="#1c1c1c"/>')
o.append('<g>'+''.join(f'<rect x="{x}" y="402" width="{w}" height="20" fill="#555"/><path d="M{x-4} 402L{x+w/2} 388L{x+w+4} 402Z" fill="#222"/>' for x,w in((1130,70),(1230,90),(1350,64),(1440,100),(1570,80)))+'</g>')
back=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{"".join(o)}</svg>'
ferry='''<svg xmlns="http://www.w3.org/2000/svg" width="560" height="220" viewBox="0 0 560 220"><path d="M14 142H546L524 196H36Z" fill="#2a2a2a"/><path d="M14 142H546L543 152H17Z" fill="#ddd"/><path d="M34 100H526V142H34Z" fill="#e4e4e4"/><path d="M70 66H490V100H70Z" fill="#f2f2f2"/><path d="M104 40H176V66H104ZM384 40H456V66H384Z" fill="#ddd"/><path d="M112 48H168V58H112ZM392 48H448V58H392Z" fill="#111"/><path d="M252 22H308V66H252Z" fill="#444"/><path d="M252 34H308V46H252Z" fill="#eee"/>'''+''.join(f'<rect x="{84+i*22}" y="76" width="14" height="13" fill="#1b1b1b"/>' for i in range(18))+''.join(f'<rect x="{52+i*42}" y="110" width="28" height="24" rx="3" fill="#333"/>' for i in range(11))+'<path d="M276 22V2M276 6H300" stroke="#222" stroke-width="3"/></svg>'
fish='''<svg xmlns="http://www.w3.org/2000/svg" width="620" height="250" viewBox="0 0 620 250"><defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b1b"/><stop offset=".34" stop-color="#555"/><stop offset=".62" stop-color="#d8d8d8"/><stop offset="1" stop-color="#fafafa"/></linearGradient></defs><path d="M16 136C70 76 170 44 290 50C390 54 462 84 520 112L604 58C592 100 590 158 608 206L520 150C450 186 380 206 280 206C160 206 66 184 16 136Z" fill="url(#f)"/><path d="M250 52C280 16 330 12 366 26L352 62ZM300 204L336 236L352 200ZM430 178L452 206L468 170Z" fill="#444"/><path d="M128 92C150 116 150 160 126 186" stroke="#333" stroke-width="6" fill="none"/><path d="M150 134C176 122 214 124 236 140C214 158 176 158 150 134Z" fill="#666"/><circle cx="74" cy="116" r="13" fill="#eee"/><circle cx="74" cy="116" r="7" fill="#000"/><path d="M18 138C44 144 66 144 88 140" stroke="#222" stroke-width="4" fill="none"/>'''+''.join(f'<ellipse cx="{170+i*27+ (i%3)*5}" cy="{74+(i%4)*9}" rx="4" ry="3" fill="#0c0c0c"/>' for i in range(12))+''.join(f'<path d="M{165+i*30} {112+j*16}q9 7 0 13" stroke="#777" stroke-width="2" fill="none" opacity=".7"/>' for i in range(11) for j in range(4))+'</svg>'
ice=''.join(f'<path d="{P([(x+random.uniform(-16,16),y+random.uniform(-13,13)) for _ in range(5)])}" fill="{random.choice(["#fff","#eee","#ccc","#ddd","#aaa"])}" stroke="#777" stroke-width="1.2"/>' for x,y in [(random.uniform(30,490),random.uniform(34,86)) for _ in range(150)])
crate=f'<svg xmlns="http://www.w3.org/2000/svg" width="520" height="230" viewBox="0 0 520 230">{ice}'+''.join(f'<path d="{P([(10,y+random.uniform(-3,3)),(510,y+random.uniform(-3,3)),(506,y+42),(14,y+42)])}" fill="{c}"/>'+''.join(f'<path d="M14 {y+8+k*8}Q200 {y+4+k*8+random.uniform(-5,5)} 506 {y+8+k*8}" stroke="#222" stroke-width="1.3" fill="none" opacity=".5"/>' for k in range(4)) for y,c in((78,'#9a9a9a'),(126,'#868686'),(174,'#929292')))+'<path d="M18 72h30v150H18zM472 72h30v150h-30z" fill="#5c5c5c"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#111"/>' for x in(33,487) for y in(98,146,194))+'</svg>'
gull=lambda up:f'<svg xmlns="http://www.w3.org/2000/svg" width="260" height="150" viewBox="0 0 260 150"><path d="{"M128 88C100 40 60 20 8 24C50 36 84 62 104 96ZM136 88C150 40 192 14 250 14C206 34 176 60 160 98Z" if up else "M128 78C92 62 48 72 12 108C56 98 90 98 112 100ZM140 78C176 60 214 68 252 100C210 94 176 96 154 100Z"}" fill="#e8e8e8" stroke="#333" stroke-width="4"/><path d="M92 104C112 80 160 74 188 88L212 92L190 100C168 122 118 126 92 116L66 122Z" fill="#fafafa" stroke="#333" stroke-width="4"/><circle cx="184" cy="91" r="3.5"/></svg>'
for n,s in dict(back=back,ferry=ferry,fish=fish,crate=crate,gull0=gull(1),gull1=gull(0)).items():open(f'/tmp/sea_{n}.svg','w').write(s)

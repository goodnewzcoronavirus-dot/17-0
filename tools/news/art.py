import numpy as np,random,math,json
from PIL import Image,ImageFilter
rng=np.random.default_rng(4)
R='/home/claude/repo/r/'
# newsprint: warm grey stock, fibres, faint show-through of the page behind
N=512
def tile(s,amp):
    a=rng.normal(size=(N,N));f=np.fft.fft2(a);k=np.fft.fftfreq(N)[:,None]**2+np.fft.fftfreq(N)[None]**2
    b=np.real(np.fft.ifft2(f*np.exp(-k*s*s*20)));return b/b.std()*amp
v=tile(14,3.2)+tile(2.2,2.6)+rng.normal(size=(N,N))*2.2
base=np.array([235,226,205.]);im=base+v[...,None]*np.array([1,1,1.1])
fib=np.zeros((N,N));
for _ in range(260):
    x,y,a=rng.random()*N,rng.random()*N,rng.random()*6.28
    for t in range(rng.integers(5,20)):
        fib[int(y)%N,int(x)%N]=rng.choice([-13,9]);x+=math.cos(a);y+=math.sin(a);a+=rng.normal()*.2
im+=fib[...,None]
Image.fromarray(np.clip(im,0,255).astype('uint8')).save(R+'paper.webp',quality=90)
# photos: ink on paper with a dot screen, cut out by hand with a strip of white left around them
src=Image.open(R+'faces.webp').convert('RGBA');S=256;A=np.asarray(src).astype(float);H,W=A.shape[:2]
lum=(A[...,0]*.35+A[...,1]*.45+A[...,2]*.2)/255
out=np.zeros((H,W,4),'uint8')
yy,xx=np.mgrid[0:S,0:S]
for r in range(H//S):
    for c in range(W//S):
        a=A[r*S:r*S+S,c*S:c*S+S,3]/255;l=lum[r*S:r*S+S,c*S:c*S+S]
        head=l[:170][a[:170]>.9];lo,hi=np.percentile(head,3),np.percentile(head,97)
        l=np.clip((l-lo)/(hi-lo),0,1)**.8;l=.10+.86*l
        u=(xx+yy)/math.sqrt(2);w=(xx-yy)/math.sqrt(2);P=4.6
        d=(np.cos(u*2*math.pi/P)+np.cos(w*2*math.pi/P))/4+.5
        ht=np.clip((l-d)*3.2+.5,0,1);g=l*.62+ht*.38
        # shirt a touch darker so numbers and names sit on it
        m=Image.fromarray((np.clip(a,0,1)*255).astype('uint8'));mm=np.asarray(m)>110
        big=Image.fromarray((mm*255).astype('uint8'))
        p=Image.new('L',(S+40,S+40),0);p.paste(big,(20,20));
        ar=np.asarray(p).copy();ar[S+20:]=ar[S+19];p=Image.fromarray(ar)
        cut=np.asarray(p.filter(ImageFilter.GaussianBlur(7)))[20:S+20,20:S+20]/255.
        # scissors wander: simplify the outline with slow noise
        n=tile(9,.035)[:S,:S];edge=np.clip((cut-.12+n)*14,0,1)
        ink=np.array([30,26,23.]);pap=np.array([250,246,236.])
        ph=ink+(pap-ink)*g[...,None];aa=np.clip(a,0,1)[...,None]
        rgb=pap*(1-aa)+ph*aa
        out[r*S:r*S+S,c*S:c*S+S]=np.dstack([rgb,edge*255]).clip(0,255)
Image.fromarray(out,'RGBA').save(R+'cutouts.webp',quality=78,method=6)
# hero for the title page
h=Image.open(R+'hero.jpg').convert('L');print('hero',h.size)
# ink shapes as svg paths, 0..100 boxes
random.seed(7)
def ring(n,f):return ' '.join(('M' if i==0 else 'L')+f'{x:.1f} {y:.1f}' for i,(x,y) in enumerate(f(i/n) for i in range(n)))+'Z'
def stroke(seed,rough,ends):
    random.seed(seed);top=[];bot=[];n=34;t=b=0
    for i in range(n+1):
        x=i/n*100;t=t*.7+random.uniform(-rough,rough);b=b*.7+random.uniform(-rough,rough);top.append((x,7+t));bot.append((x,93+b))
    L=[];R_=[]
    for i in range(1,9):
        y=7+86*i/9;L.append((random.uniform(0,ends),y));R_.append((100-random.uniform(0,ends),y))
    top[0]=(ends*.6,top[0][1]);bot[0]=(ends*.5,bot[0][1]);top[-1]=(100-ends*.7,top[-1][1]);bot[-1]=(100-ends*.5,bot[-1][1])
    P=top+R_+bot[::-1]+L[::-1];return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
def splash(seed):
    random.seed(seed);ph=[random.uniform(0,6.28) for _ in range(6)]
    def f(t):
        a=t*2*math.pi;r=41+3*math.sin(2*a+ph[0])+2.2*math.sin(3*a+ph[1])+1.4*math.sin(7*a+ph[2])+.9*math.sin(13*a+ph[3])+random.uniform(-.7,.7);return 50+r*math.cos(a),50+r*math.sin(a)
    return ring(110,f)
u=lambda d:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='"+d+"'/%3E%3C/svg%3E\")"
css=':root{--stamp:'+u(stroke(3,2.6,3.2))+';--brush:'+u(stroke(9,7,1.6))+';--blob:'+u(splash(5))+';--blob2:'+u(splash(12))+'}\n'
open('shapes.css','w').write(css);print(len(css))
# front page photo: dot screen, rough torn edge
h=np.asarray(Image.open(R+'hero.jpg').convert('L').crop((520,150,1760,990)).resize((1040,704),Image.LANCZOS)).astype(float)/255
h=np.clip((h-.06)/.78,0,1)**.75;yy,xx=np.mgrid[0:704,0:1040];u=(xx+yy)/1.414;w=(xx-yy)/1.414;P=5.6
d=(np.cos(u*6.283/P)+np.cos(w*6.283/P))/4+.5;g=h*.5+np.clip((h-d)*3+.5,0,1)*.5
def ns(n,s,a):
    q=np.interp(np.arange(n),np.linspace(0,n,n//s+2),rng.normal(size=n//s+2));return q*a
l=26+ns(704,9,9)+ns(704,60,12);t=20+ns(1040,9,7)+ns(1040,70,9);b=682-ns(1040,9,7)-ns(1040,70,9)
al=np.clip((xx-l[:,None])/2,0,1)*np.clip((yy-t[None])/2,0,1)*np.clip((b[None]-yy)/2,0,1)
wh=np.clip(1-np.minimum(np.minimum(xx-l[:,None],yy-t[None]),b[None]-yy)/9,0,1)>0
g=np.where(wh,.97,g);ink=np.array([30,26,23.]);pap=np.array([250,246,236.])
Image.fromarray(np.dstack([ink+(pap-ink)*g[...,None],al*255]).astype('uint8'),'RGBA').save(R+'front.webp',quality=72,method=6)

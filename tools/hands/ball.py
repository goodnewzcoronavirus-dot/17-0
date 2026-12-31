import numpy as np,glob,json
from PIL import Image,ImageDraw,ImageFont
rng=np.random.default_rng(5)
HL,R=.1412,.0853
def prof(x): # two shallow arcs meeting in a blunt point, a touch fuller than a plain arc
    rc=(HL**2+R**2)/(2*R);a=np.sqrt(np.maximum(rc**2-x**2,0))-(rc-R);b=R*np.sqrt(np.maximum(1-(x/HL)**2,0));return a*.86+b*.14
# columns bunch up at the seams, rows at the ends
k=np.linspace(-1,1,49);cs=np.sign(k)*(1-(1-np.abs(k))**1.75)  # -1..1 across one panel
NRW=170;t=np.linspace(0,np.pi,NRW);xs=-np.cos(t)*HL*(1-1e-4)
P=[];U=[];Sd=[];I=[];off=0
al=np.concatenate([[0],np.cumsum(np.hypot(np.diff(xs),np.diff(prof(xs))))]);al-=al[-1]/2
for p in range(4):
    r=prof(xs)[:,None];th=(p*90+45+cs*45)*np.pi/180;half=np.pi/4
    dseam=(1-np.abs(cs))[None]*half*r  # metres to the nearest seam
    puff=.0011*(1-np.abs(cs)[None]**3)*np.sin(np.linspace(0,np.pi,NRW))[:,None]**.5
    puck=1+.30*np.sin(al[:,None]*2*np.pi/.0046)
    gro=-.0021*np.exp(-(dseam/.0013)**1.5)*np.clip(r/.02,0,1)-.00035*np.exp(-(dseam/.0045)**2)*puck
    rr=r+puff+gro
    X=np.broadcast_to(xs[:,None],rr.shape);pos=np.stack([X,rr*np.cos(th)[None],rr*np.sin(th)[None]],-1)
    P.append(pos.reshape(-1,3));U.append(np.stack([np.broadcast_to(al[:,None],rr.shape),(cs[None]*half*r)],-1).reshape(-1,2));Sd.append(np.stack([dseam,np.full_like(dseam,p)],-1).reshape(-1,2))
    n=len(cs);a=(np.arange(NRW-1)[:,None]*n+np.arange(n-1)[None]).ravel()+off
    I.append(np.stack([a,a+1,a+n,a+1,a+n+1,a+n],-1).reshape(-1,3));off+=NRW*n
P=np.concatenate(P);U=np.concatenate(U);Sd=np.concatenate(Sd);I=np.concatenate(I)
def nrm(P,I,weld=True):
    N=np.zeros_like(P);c=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])
    for q in range(3):np.add.at(N,I[:,q],c)
    if weld:
        key=np.round(P*1e6).astype(np.int64);_,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel();M=np.zeros((inv.max()+1,3));np.add.at(M,inv,N);N=M[inv]
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-20)
N=nrm(P,I)
if (N*P).sum()<0:I=I[:,::-1];N=nrm(P,I)
kind=np.zeros(len(P))
# ---- laces on the seam at angle 0 (+y): two cords down the middle, eight ties over them
def surf(x,s,h=0): # point on the ball near the top seam: x along, s metres across, h above
    r=prof(np.asarray(x,float));a=s/r;return np.stack([np.asarray(x,float),(r+h)*np.cos(a),(r+h)*np.sin(a)],-1)
LP=[P];LN=[N];LU=[U];LS=[Sd];LI=[I];LK=[kind];base=len(P)
def cord(path,up,w,th,k,seg=14,tex=1.):
    global base
    n=len(path);tg=np.gradient(path,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);sd=np.cross(tg,up);sd/=np.linalg.norm(sd,axis=1,keepdims=True);u2=np.cross(sd,tg)
    a=np.linspace(0,2*np.pi,seg,endpoint=False);ca=np.sign(np.cos(a))*np.abs(np.cos(a))**.75;sa=np.sign(np.sin(a))*np.abs(np.sin(a))**.85
    Q=path[:,None]+sd[:,None]*(ca*w/2)[None,:,None]+u2[:,None]*(sa*th/2)[None,:,None]
    L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]);uv=np.stack([np.broadcast_to(L[:,None],(n,seg)),np.broadcast_to((a/(2*np.pi)*(w+th)*1.6)[None],(n,seg))],-1)
    i=np.arange(n-1)[:,None]*seg+np.arange(seg)[None];j=np.arange(n-1)[:,None]*seg+(np.arange(seg)+1)[None]%seg
    F=np.stack([i,j,i+seg,j,j+seg,i+seg],-1).reshape(-1,3);Q=Q.reshape(-1,3);M=nrm(Q,F,False);c=np.repeat(path,seg,0)
    if ((Q-c)*M).sum()<0:F=F[:,::-1];M=nrm(Q,F,False)
    LP.append(Q);LN.append(M);LU.append(uv.reshape(-1,2));LS.append(np.zeros((len(Q),2)));LK.append(np.full(len(Q),k));LI.append(F+base);base+=len(Q)
SP=.0125;nT=8;x0=-(nT-1)/2*SP
holes=[]
for s in(-1,1):
    x=np.linspace(x0-.007,-x0+.007,150);wig=.0004*np.sin(x*900+s);h=.0016+.0004*np.cos((x-x0)/SP*2*np.pi);e=np.clip((np.abs(x)-(-x0+.0045))/.0025,0,1);path=surf(x,s*.0030+wig,h-e*.004);cord(path,np.stack([0*x,np.cos(s*.003/R)+0*x,0*x],-1),.0054,.0026,1)
for i in range(nT):
    xc=x0+i*SP;sk=rng.normal(0,.0007);W=.0118;v=np.linspace(-1,1,40);s=v*W;h=.0017+.0031*(1-np.clip(np.abs(v)/.72,0,1)**3)-np.clip((np.abs(v)-.86)/.14,0,1)**1.5*.0062
    x=xc+sk*v+.0002*np.sin(v*5+i);path=surf(x,s,h);cord(path,np.stack([0*x,np.cos(s/R),np.sin(s/R)],-1),.0058+rng.normal(0,.0002),.0027,1);holes+= [[xc-sk,-W],[xc+sk,W]]
P=np.concatenate(LP);N=np.concatenate(LN);U=np.concatenate(LU);S_=np.concatenate(LS);K=np.concatenate(LK);I=np.concatenate(LI)
f=lambda a:np.asarray(a,'<f4').tobytes()
open('ball.bin','wb').write(f(P)+f(N)+f(U)+f(S_)+f(K)+np.asarray(I,'<u4').tobytes());json.dump(dict(n=len(P),t=len(I),holes=holes,HL=HL,R=R),open('ball.json','w'));print(len(P),len(I))
# ---- leather: pressed pebbles over the real hide
n=2048
def cells(c,jit):
    j=rng.uniform(-jit,jit,(c,c,2))+.5;y,x=np.mgrid[0:n,0:n]/n*c;ix=x.astype(int);iy=y.astype(int);d1=np.full((n,n),9.);d2=d1.copy();idn=np.zeros((n,n))
    rid=rng.random((c,c))
    for oy in(-2,-1,0,1,2):
        for ox in(-2,-1,0,1,2):
            a,b=(iy+oy)%c,(ix+ox)%c;q=j[a,b];d=np.hypot(ix+ox+q[...,0]-x,iy+oy+q[...,1]-y);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));idn=np.where(m,rid[a,b],idn);d1=np.where(m,d,d1)
    return d2-d1,d1,idn
g,d1,idn=cells(38,.30)   # tile is 65 mm, so bumps are 1.7 mm apart like the scan
e=np.clip(g/.62,0,1);dome=np.sqrt(np.clip(1-(1-e)**2,0,1))*(.80+.20*idn)
hd=np.asarray(Image.open(glob.glob('tex/Leather029/*Displacement*')[0]).convert('L').resize((n,n)),float)/255;hd=(hd-hd.mean())/hd.std()
col=np.asarray(Image.open(glob.glob('tex/Leather029/*Color*')[0]).convert('RGB').resize((n,n)),float)/255;lum=col.mean(-1);fr=np.fft.fftfreq(n)
def G(h,s):return np.real(np.fft.ifft2(np.fft.fft2(h)*np.exp(-2*(np.pi*s)**2*(fr[:,None]**2+fr[None]**2))))
fine=(lum-G(lum,40));fine/=fine.std()
h=G(dome,1.6)+.045*hd+.030*fine
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*9;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*9;z=1/np.sqrt(1+gx*gx+gy*gy)
H=np.clip((h-np.percentile(h,.5))/(np.percentile(h,99.5)-np.percentile(h,.5)),0,1)
Image.fromarray((np.stack([-gx*z*.5+.5,gy*z*.5+.5,H],-1)*255).astype('u1')).save('peb.png')
tone=np.clip(.5+.13*fine+.10*hd+.10*(idn-.5),0,1);Image.fromarray((tone*255).astype('u1')).save('hide.jpg',quality=93)
# ---- our own stamp
im=Image.new('L',(1024,512),0);d=ImageDraw.Draw(im)
import os
F='/tmp/saira.ttf'
from fontTools.ttLib import TTFont
q=TTFont('/home/claude/game/r/saira800.woff2');q.flavor=None;q.save(F)
ft=ImageFont.truetype(F,300);w=d.textlength('17&0',font=ft);d.text(((1024-w)/2,40),'17&0',font=ft,fill=255)
d.rectangle((150,392,874,404),fill=255);f2=ImageFont.truetype(F,64);w=d.textlength('GAME BALL',font=f2);d.text(((1024-w)/2,412),'GAME BALL',font=f2,fill=255);im.save('stamp.png')

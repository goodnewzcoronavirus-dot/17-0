import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
O='/home/claude/game/r/';S='/home/claude/src/'
def load(p,s=None):
    i=Image.open(p).convert('RGB');
    if s:i=i.resize((s,s),Image.LANCZOS)
    return np.asarray(i).astype('f4')/255
def save(a,n,q=88):Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')).save(O+n,quality=q,subsampling=0 if 'n' in n.split('.')[0][-1:] else 2)
def h2n(h,k,wrap=False):
    m='wrap' if wrap else 'nearest';gx=nd.sobel(h,1,mode=m)/8;gy=nd.sobel(h,0,mode=m)/8;n=np.dstack([-gx*k,gy*k,np.ones_like(h)]);return n/np.linalg.norm(n,axis=2,keepdims=True)
# ---- skin: keep only what the uniform leaves showing
tones=[load(S+'skins/young_african_male/young_darkskinned_male_diffuse.png'),load(S+'skins/young_caucasian_male/young_lightskinned_male_diffuse.png')]
rows=[];hands=[]
for t in tones:
    flat=t[1000:1010,100:110].mean((0,1)) if 0 else t[560,300];arm=t[330,200].copy()
    mask=Image.new('L',(2048,2048),255);d=ImageDraw.Draw(mask)
    d.rectangle([225,395,1330,1215],fill=0);d.rectangle([480,0,1070,395],fill=0)   # torso, hips
    d.rectangle([0,700,330,960],fill=0);d.rectangle([0,1680,735,2048],fill=0);d.rectangle([1530,1500,2048,2048],fill=0)
    m=np.asarray(mask.filter(ImageFilter.GaussianBlur(14))).astype('f4')[...,None]/255
    base=nd.gaussian_filter(t,(60,60,0));fill=arm*np.ones_like(t)
    t2=t*m+fill*(1-m)
    rows.append(t2);hands.append(t[1620:2048,720:1580])
sk=np.concatenate([np.asarray(Image.fromarray((r*255).astype('u1')).resize((1024,1024),Image.LANCZOS))/255. for r in rows],1);save(sk,'skin.jpg',88)
def detail(t,s,k):
    g=t.mean(2);h=nd.gaussian_filter(g,s*.35)-nd.gaussian_filter(g,s*4);h=np.clip(h,-.08,.08);return h2n(h,k)
sn=detail(np.maximum(rows[0],0),2.2,26);sn=np.asarray(Image.fromarray(((sn*.5+.5)*255).astype('u1')).resize((1024,1024),Image.LANCZOS))/255.;save(sn,'skin_n.jpg',85)
H=[np.asarray(Image.fromarray((h*255).astype('u1')).resize((1024,512),Image.LANCZOS))/255. for h in hands];save(np.concatenate(H,0),'hand.jpg',90)
hn=detail(hands[0],2.,30);save(np.asarray(Image.fromarray(((hn*.5+.5)*255).astype('u1')).resize((1024,512),Image.LANCZOS))/255.,'hand_n.jpg',88)
# ---- cloth: normal in RG, ambient shade in B
out=[]
for k in('jersey','pants'):
    n=np.asarray(Image.open('/tmp/bk_%s_NORMAL.png'%k).convert('RGB')).astype('f4')/255;a=np.asarray(Image.open('/tmp/bk_%s_AO.png'%k).convert('L')).astype('f4')/255
    bad=nd.binary_dilation(n[...,2]<.62,iterations=6);n[bad]=[.5,.5,1]
    if k=='jersey':a=nd.grey_closing(a,size=(15,15))
    if k=='pants':a=np.maximum(a,.0)
    a[a<.02]=1;a=nd.gaussian_filter(a,1.2);n=nd.gaussian_filter(n,(.7,.7,0));n[...,2]=.35+.65*a;out.append(n)
save(np.concatenate(out,1),'cloth_n.jpg',90)
# ---- helmet height map: u azimuth, v elevation. Vents, ear holes, seams and small screws, laid out on the shell in centimetres
import helmet as HM
s=2048;yy,xx=np.mgrid[0:s,0:s];az=(xx/s-.5)*2*np.pi;el=((1-yy/s)-.5)*np.pi;h=np.zeros((s,s),'f4');dark=np.ones((s,s),'f4')
W=HM.at(az,el).astype('f4');AX=np.abs(W[...,0])
def slot(c,d,ln,wd,depth=1.,soft=.018,taper=0.,through=True): # c centre on the shell, d direction, half length and half width in dm
    global h,dark
    c=np.array(c,float);d=np.array(d,float);d/=np.linalg.norm(d);n=c-HM.C;n/=np.linalg.norm(n);d-=n*(d@n);d/=np.linalg.norm(d);q=np.cross(n,d);v=np.stack([AX,W[...,1],W[...,2]],-1)-c;u=v@d;w=v@q;hw=wd*(1-taper*u/ln);r=np.hypot(np.maximum(np.abs(u)-(ln-wd),0),w)-hw;far=(v**2).sum(-1)>(ln*2.2)**2
    lip=np.clip(1-np.abs(r-.022)/.03,0,1)*.010;m=np.clip(-r/soft+.5,0,1);m[far]=0;lip[far]=0;h=h+lip-m*.055*depth
    if through:dark=dark*(1-m*.96)
side=lambda z,y:HM.at(*[np.array(q) for q in HM.dirz(z,y)])
def top(x,z):
    lo,hi=0.,2.
    for _ in range(36):
        y=(lo+hi)/2;v=np.array([x,y,z-HM.C[2]]);d=np.linalg.norm(v)
        if d<HM.shell_r(np.arctan2(v[0],v[2]),np.arcsin(v[1]/d)):lo=y
        else:hi=y
    return np.array([x,y+HM.C[1],z])
# ear hole: rounded triangle, wide end forward
slot(side(.60,10.47),[0,.35,1],.23,.135,1.2,.02,-.35)
# paired slots along the crown panel, front and back, and two at the rear
slot(top(.60,1.18),[-.12,-.1,1],.21,.048);slot(top(.66,.10),[.0,.1,1],.23,.050);slot(top(.60,-.42),[.10,.5,1],.17,.045)
slot(side(-.45,10.95),[.3,.18,1],.17,.045);slot(side(1.02,11.34),[0,.35,-1],.13,.036)
slot(top(.16,.55),[0,0,1],.10,.030)
# raised lip line over the ear and round the flap, moulded seam behind it
V3=np.stack([AX,W[...,1],W[...,2]],-1)
def line(pts,wid,amp):
    global h
    Q=np.array([HM.at(*[np.array(q) for q in HM.dirz(z,y)]) for z,y in HM.cat(np.c_[np.array(pts),np.zeros(len(pts))],0)[::3,:2]]);d=np.full((s,s),9.,'f4')
    for p in Q:d=np.minimum(d,((V3-p)**2).sum(-1))
    h=h+amp*np.exp(-d/wid**2)
line([(1.02,10.95),(.86,10.72),(.80,10.42),(.88,10.12),(1.0,9.9)],.020,-.014)
line([(.30,10.16),(.24,10.40),(.36,10.66),(.62,10.74),(.80,10.66)],.024,.010)
gn=h2n(nd.gaussian_filter(h,1.6),95);gn[...,2]=0;g=gn*.5+.5;g[...,2]=dark;save(g,'helm_n.jpg',88)
# ---- fabric weaves
j=load(S+'tex/Fabric030/Fabric030_1K-JPG_NormalGL.jpg',512)
yy,xx=np.mgrid[0:512,0:512];mesh=-(np.clip(np.cos(xx/512*2*np.pi*32)*np.cos(yy/512*2*np.pi*32)*1.6-.5,0,1));mesh+= .10*np.sin(yy/512*2*np.pi*128);mn=h2n(mesh.astype('f4'),1.6,True)*.5+.5;mn[...,2]=1+mesh*.5;save(mn,'weave_n.jpg',88)
kn=h2n((np.abs(np.sin(xx/512*np.pi*48+np.sin(yy/512*np.pi*96)*.7))).astype('f4'),1.3,True)*.5+.5;save(kn,'knit_n.jpg',85)
# ---- leather for the ball
lc=load(S+'tex/Leather037/Leather037_1K-JPG_NormalGL.jpg',512);
rng=np.random.default_rng(3);pts=rng.random((1500,2))*512;grid=np.zeros((512,512));
for px,py in pts:grid[int(py),int(px)]=1
dd=nd.distance_transform_edt(np.tile(grid,(3,3))==0)[512:1024,512:1024];peb=np.clip(1-dd/6.5,0,1)**.6;pn=h2n(nd.gaussian_filter(peb,.8).astype('f4'),3.2,True)*.5+.5;pn[...,2]=.6+.4*peb;save(pn,'pebble_n.jpg',88)
# ---- turf
for a,nm in(('Grass001','turf'),):
    c=load(S+'tex/%s/%s_1K-JPG_Color.jpg'%(a,a));low=nd.gaussian_filter(c,(50,50,0),mode='wrap');c=np.clip(c-low+low.mean((0,1)),0,1);save(c,'turf.jpg',88)
    n=load(S+'tex/%s/%s_1K-JPG_NormalGL.jpg'%(a,a));o=load(S+'tex/%s/%s_1K-JPG_AmbientOcclusion.jpg'%(a,a)).mean(2);n[...,2]=o;save(n,'turf_n.jpg',84)

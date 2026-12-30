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
# ---- helmet height map: u azimuth, v elevation
s=1024;yy,xx=np.mgrid[0:s,0:s];az=(xx/s-.5)*2*np.pi;el=((1-yy/s)-.5)*np.pi;h=np.zeros((s,s),'f4');dark=np.ones((s,s),'f4')
def blob(a0,e0,ra,re,rot=0,d=1,soft=.12):
    global h,dark
    for sg in(1,-1):
        u=az-a0*sg;v=el-e0;c,q=np.cos(rot*sg),np.sin(rot*sg);p=(u*c+v*q)/ra;w=(-u*q+v*c)/re;r=(np.abs(p)**2.6+np.abs(w)**2.6)**(1/2.6);m=np.clip((1.0+soft-r)/soft/1.,0,1);h-=m*.05*d;dark*=1-m*.93*(d>.5)
blob(1.66,-.38,.10,.13);                                      # ear
for a0,e0,ra,re,ro in((.55,.92,.13,.045,.2),(1.45,.62,.17,.04,.1),(2.3,.55,.16,.045,-.1),(2.75,.05,.11,.035,.0),(1.05,1.12,.2,.035,.1)):blob(a0,e0,ra,re,ro)
for a0,e0 in((1.18,.17),(1.18,-.42),(1.32,-.52),(1.75,-.72)):       # snaps and screws
    for sg in(1,-1):
        r=np.hypot((az-a0*sg)*1.,el-e0)/.035;m=np.clip((1.15-r)/.15,0,1);h+=m*.02;dark*=1-m*.55
r=np.abs(np.abs(az)*np.cos(el)-.30);h-=.012*np.exp(-(r/.018)**2)*(el>.45)
gn=h2n(nd.gaussian_filter(h,1.3),42);gn[...,2]=0;g=gn*.5+.5;g[...,2]=dark;save(g,'helm_n.jpg',88)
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

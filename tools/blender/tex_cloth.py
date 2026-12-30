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
# ---- cloth: normal in RG, ambient shade in B
out=[]
for k in('jersey','pants'):
    n=np.asarray(Image.open('/tmp/bk_%s_NORMAL.png'%k).convert('RGB')).astype('f4')/255;a=np.asarray(Image.open('/tmp/bk_%s_AO.png'%k).convert('L')).astype('f4')/255
    bad=nd.binary_dilation(n[...,2]<.62,iterations=6);n[bad]=[.5,.5,1]
    if k=='jersey':a=nd.grey_closing(a,size=(15,15))
    if k=='pants':a=np.maximum(a,.0)
    a[a<.02]=1;a=nd.gaussian_filter(a,1.2);n=nd.gaussian_filter(n,(.7,.7,0));n[...,2]=.35+.65*a;out.append(n)
save(np.concatenate(out,1),'cloth_n.jpg',90)

at=Image.new('RGBA',(1024,1024))
for k,(h,f) in enumerate((('afro01','afro_diffuse'),('short01','short01_diffuse'),('short02','short02_diffuse'),('long01','long01_diffuse'))):
    im=Image.open(S+'hair/%s/%s.png'%(h,f)).convert('RGBA').resize((512,512),Image.LANCZOS);a=np.asarray(im).astype('f4')/255;l=a[...,:3].mean(2);m=a[...,3]>.5;l=l/max(np.percentile(l[m],85),.05)*.7
    at.paste(Image.fromarray((np.clip(np.dstack([l,l,l,a[...,3]]),0,1)*255).astype('u1')),(512*(k%2),512-512*(k//2)))
at.save(O+'hair.webp',quality=62);import os;print(os.path.getsize(O+'hair.webp'))

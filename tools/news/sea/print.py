import numpy as np,math
from PIL import Image,ImageFilter
from playwright.sync_api import sync_playwright
import os;R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../../r'))+'/'
rng=np.random.default_rng(3)
def slow(h,w,s):
    a=rng.normal(size=(h,w));f=np.fft.fft2(a);k=np.fft.fftfreq(h)[:,None]**2+np.fft.fftfreq(w)[None]**2;b=np.real(np.fft.ifft2(f*np.exp(-k*s*s*20)));return b/b.std()
def go(n,cut,tint,period=4.4,scale=1):
    im=Image.open(f'/tmp/sea_{n}.png').convert('RGBA');A=np.asarray(im).astype(float);H,W=A.shape[:2];a=A[...,3]/255;l=A[...,:3].mean(2)/255
    l=.08+.9*l;yy,xx=np.mgrid[0:H,0:W];u=(xx+yy)/math.sqrt(2);w=(xx-yy)/math.sqrt(2);d=(np.cos(u*2*math.pi/period)+np.cos(w*2*math.pi/period))/4+.5
    ht=np.clip((l-d)*3.2+.5,0,1);g=(l*.55+ht*.45);ink=np.array(tint,float);pap=np.array([246,240,226.]);rgb=ink+(pap-ink)*g[...,None]
    if cut:
        c=np.asarray(Image.fromarray((np.clip(a*2,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(cut)))/255.;e=np.clip((c-.12+slow(H,W,9)*.03)*14,0,1);rgb=pap*(1-a[...,None])+rgb*a[...,None]
    else:e=a
    o=Image.fromarray(np.dstack([rgb,e*255]).clip(0,255).astype('uint8'),'RGBA')
    if scale!=1:o=o.resize((int(W*scale),int(H*scale)),Image.LANCZOS)
    o.save(R+f'sea_{n}.webp',quality=80,method=6);print(n,o.size,os.path.getsize(R+f'sea_{n}.webp'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page()
    for n in['back','ferry','fish','crate','gull0','gull1']:
        s=open(f'/tmp/sea_{n}.svg').read();pad=0 if n=='back' else 14;g.set_content(f'<body style="margin:0;background:none"><div id=x style="display:inline-block;padding:{pad}px">{s}</div>');g.locator('#x').screenshot(path=f'/tmp/sea_{n}.png',omit_background=True)
    b.close()
go('back',0,(22,40,66));go('ferry',5,(24,34,50));go('fish',6,(26,34,44));go('crate',4,(44,34,24));go('gull0',5,(30,30,34),4);go('gull1',5,(30,30,34),4)

# fine skin relief: the little diamonds and triangles between furrows, plus pores. Tiles.
import numpy as np
from PIL import Image
n=1024;rng=np.random.default_rng(3)
def cells(c,jit):
    j=rng.uniform(-jit,jit,(c,c,2))+.5;y,x=np.mgrid[0:n,0:n]/n*c;ix=x.astype(int);iy=y.astype(int);d1=np.full((n,n),9.);d2=d1.copy()
    for oy in(-2,-1,0,1,2):
        for ox in(-2,-1,0,1,2):
            q=j[(iy+oy)%c,(ix+ox)%c];d=np.hypot(ix+ox+q[...,0]-x,iy+oy+q[...,1]-y);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));d1=np.where(m,d,d1)
    return d2-d1,d1
a,_=cells(38,.42);b,_=cells(84,.45);_,p=cells(30,.45)
h=np.clip(a/.32,0,1)**.6*.62+np.clip(b/.35,0,1)**.7*.38
h-=.75*np.exp(-(p/.10)**2)
def G(h,s,mode=0):
    f=np.fft.fftfreq(n);k=np.exp(-2*(np.pi*s)**2*(f[:,None]**2+f[None]**2));return np.real(np.fft.ifft2(np.fft.fft2(h)*k))
h=G(h,1.1,mode='wrap');h+=.15*G(rng.normal(size=(n,n)),2,mode='wrap')*2
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*3.2;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*3.2
z=1/np.sqrt(1+gx*gx+gy*gy);im=np.stack([-gx*z*.5+.5,gy*z*.5+.5,np.clip((h-h.min())/(h.max()-h.min()),0,1)],-1)
Image.fromarray((im*255).astype('u1')).save('micro.png')

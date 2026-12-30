import numpy as np
from PIL import Image
def rgbe(p):
    f=open(p,'rb');
    while True:
        l=f.readline()
        if l.startswith(b'-Y'):break
    t=l.split();h,w=int(t[1]),int(t[3]);d=np.frombuffer(f.read(),'u1');o=np.zeros((h,w,4),'u1');i=0
    for y in range(h):
        assert d[i]==2 and d[i+1]==2;i+=4
        for c in range(4):
            x=0
            while x<w:
                n=int(d[i]);i+=1
                if n>128:o[y,x:x+n-128,c]=d[i];i+=1;x+=n-128
                else:o[y,x:x+n,c]=d[i:i+n];i+=n;x+=n
    e=np.ldexp(1.,o[...,3].astype(int)-136);return o[...,:3]*e[...,None]
O='/home/claude/game/r/'
for k,n in(('kloofendal_48d_partly_cloudy_puresky','day'),('qwantani_late_afternoon_puresky','gold'),('overcast_soil_puresky','rain'),('qwantani_night_puresky','night')):
    a=rgbe('/home/claude/src/hdri/%s_4k.hdr'%k).astype('f4');h,w,_=a.shape;L=a.mean(2);i=np.argmax(np.where(np.arange(h)[:,None]<h/2,L,0));y,x=divmod(int(i),w);az=(x+.5)/w*360;el=90-(y+.5)/h*180
    up=a[:h//2];med=np.median(up.mean(2));print(n,a.shape,'sun az %.1f el %.1f max %.0f median %.3f mean'%(az,el,L.max(),med),up.mean((0,1)).round(3),'horizon',a[int(h*.47):h//2].mean((0,1)).round(3))
    # visible sky: filmic curve, keep the blue
    ex={'day':1.05,'gold':1.0,'rain':.75,'night':1}[n]*.42/max(med,1e-4) if n!='night' else .10/med
    v=up*ex;v=v/(1+v*.42);v=np.clip(v,0,1)**(1/2.2);im=Image.fromarray((v*255).astype('u1'));im.save(O+'sky_%s.jpg'%n,quality=86)
    # small light probe, sun removed (the sun is a real light), 0..16 range square root coded
    b=a.copy();b=np.minimum(b,med*14);s=np.asarray([np.asarray(Image.fromarray(b[...,c]).resize((256,128),Image.BOX)) for c in range(3)]).transpose(1,2,0)/med*.42;Image.fromarray((np.clip(np.sqrt(s/8),0,1)*255).astype('u1')).save(O+'env_%s.png'%n)

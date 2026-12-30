import sys;sys.path.insert(0,'.');from cloth import *;import rnd,gear
rnd.reset();rnd.world(st=.9)
b=rnd.mesh('b',P[:NB],BF,VT,BFT);b.data.materials.append(rnd.mat('s',img='/home/claude/src/skins/young_african_male/young_darkskinned_male_diffuse.png',rough=.45,sss=.1))
m=gear.helmet();gear.mask(m);gear.strap(m)
for s in(1,-1):gear.shoe(m,s)
V,Fs,UV,p=m.get();print(len(V),sum(len(f)-2 for f in Fs))
mats={3:rnd.mat('sh',(.8,.8,.8),.5),4:rnd.mat('he',(.35,.01,.02),.22,coat=1),5:rnd.mat('fm',(.7,.7,.7),.3,coat=.5),6:rnd.mat('in',(.75,.75,.75),.7),8:rnd.mat('so',(.02,.02,.02),.4),9:rnd.mat('la',(.6,.45,.1),.8)}
for k,mt in mats.items():
    Fk=[f for f in Fs if p[f[0]]==k];o=rnd.mesh('g%d'%k,V,Fk);o.data.materials.append(mt)
rnd.cam((-.9,-1.6,1.35),(0,-.05,1.05),75,(800,800),'/tmp/a.png');rnd.cam((1.6,-.3,1.25),(0,-.05,1.05),75,(800,800),'/tmp/b.png');rnd.cam((-.6,1.5,1.4),(0,-.05,1.05),75,(800,800),'/tmp/c.png');rnd.cam((.9,-1.3,-.35),(.15,-.05,-.75),75,(800,800),'/tmp/d.png')
from PIL import Image
c=Image.new('RGB',(1600,1600))
for i,k in enumerate('abcd'):c.paste(Image.open('/tmp/%s.png'%k),((i%2)*800,(i//2)*800))
c.save('/tmp/g.png')

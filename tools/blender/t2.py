import sys;sys.path.insert(0,'.');from cloth import *
import rnd
for n in ['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','neck03','head','clavicle.L','shoulder01.L','upperarm01.L','upperarm02.L','lowerarm01.L','lowerarm02.L','wrist.L','finger3-1.L','finger3-3.L','pelvis.L','upperleg01.L','upperleg02.L','lowerleg01.L','lowerleg02.L','foot.L','toe1-1.L','toe3-1.L']:
    a,b=J(n);print(n,a.round(2),b.round(2))
rnd.reset();rnd.world(st=.7)
o=rnd.mesh('b',P[:NB],BF,smooth=False);o.location=(0,0,.82);o.data.materials.append(rnd.mat('m',(.6,.6,.6),.8))
w=o.modifiers.new('w','WIREFRAME');w.thickness=.0015;w.use_replace=False;o.data.materials.append(rnd.mat('k',(0,0,0),1));w.material_offset=1
rnd.cam((0,-4,1.3),(0,0,1.1),70,(900,1100),'/tmp/w1.png');rnd.cam((1.5,3.5,1.6),(0,0,1.1),70,(900,1100),'/tmp/w2.png')
from PIL import Image
a=Image.open('/tmp/w1.png');b=Image.open('/tmp/w2.png');c=Image.new('RGB',(1800,1100));c.paste(a,(0,0));c.paste(b,(900,0));c.save('/tmp/w.png')

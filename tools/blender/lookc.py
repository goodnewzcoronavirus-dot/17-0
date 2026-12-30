import sys;sys.path.insert(0,'.');from uniform import *
import rnd,pickle
from PIL import Image
rnd.reset()
with bpy.data.libraries.load('/tmp/sim.blend') as (f,t):t.objects=['J','P']
OB=t.objects;rnd.world(st=.6);bpy.context.scene.cycles.samples=16
b=rnd.mesh('b',P[:NB],BF);b.data.materials.append(rnd.mat('s',(.45,.3,.22),.5))
for o,c in zip(OB,((.75,.75,.76),(.55,.56,.58))):bpy.context.collection.objects.link(o);o.modifiers.clear();o.hide_render=False;o.data.materials.clear();o.data.materials.append(rnd.mat('m',c,.7));o.data.shade_smooth();w=o.modifiers.new('s','SUBSURF');w.levels=w.render_levels=1
im=[]
for k,a in enumerate((0,40,90,180)):
    a=np.radians(a);rnd.cam((np.sin(a)*7,-np.cos(a)*7,.35),(0,0,.12),105,(620,900),f'/tmp/c{k}.png');im.append(Image.open(f'/tmp/c{k}.png').convert('RGB'))
o=Image.new('RGB',(2480,900));[o.paste(q,(i*620,0)) for i,q in enumerate(im)];o.save('/tmp/c.jpg',quality=90)

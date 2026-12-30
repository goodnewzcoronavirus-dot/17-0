import sys;sys.path.insert(0,'.');from shapes import *
import rnd
from PIL import Image
rnd.reset();rnd.world(st=.7);import bpy;bpy.context.scene.cycles.samples=10
sk=rnd.mat('s',(.45,.28,.2),.5)
names=['base']+list(TB);print('height',P[:NB,1].max()-P[:NB,1].min(),'vol',volq(P))
for i,n in enumerate(names):
    V=P if n=='base' else TB[n];print(n,'h %.2f vol %.1f'%(V[:NB,1].max()-V[:NB,1].min(),volq(V)))
    for r in(0,1):
        X=V[:NB].copy()
        if r:X=np.c_[-X[:,2],X[:,1],X[:,0]]
        o=rnd.mesh('b',X,BF);o.data.materials.append(sk);o.location=((i%8-3.5)*1.25,0,-(i//8)*4.3-r*2.05)
rnd.cam((0,-60,-3.1),(0,0,-3.1),180,(1800,1560),'/tmp/bodies.png')

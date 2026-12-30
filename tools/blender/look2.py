import sys;sys.path.insert(0,'.');from body2 import *
import rnd,bpy
from PIL import Image
def row(items,out,res=(2000,900),yaws=(0,40,90,180)):
    rnd.reset();rnd.world(st=.55);sc=bpy.context.scene;sc.cycles.samples=12;mt=rnd.mat('s',(.42,.40,.38),.6)
    n=len(items)
    for j,V in enumerate(items):
        for i,a in enumerate(yaws):
            t=np.radians(-a);X=V[:NB].copy();X=np.c_[X[:,0]*np.cos(t)+X[:,2]*np.sin(t),X[:,1],-X[:,0]*np.sin(t)+X[:,2]*np.cos(t)];X[:,1]-=X[:,1].min();o=rnd.mesh('b',X,BF);o.data.materials.append(mt);o.location=((j*len(yaws)+i-(n*len(yaws)-1)/2)*1.62,0,0)
    rnd.cam((0,-70,1.02),(0,0,1.02),36*70/(n*len(yaws)*1.62+.2),res,out)
if __name__=='__main__':
    X,w,m,g,z,Fl,T=solve(BIG,77,318);print({k:round(v,2) for k,v in w.items()});print('size',z)
    for k in g:print('%-9s want %5.1f got %5.1f in'%(k,g[k]/2.54,m[k]/2.54))
    from shapes_old import volq;print('weight',volq(X)*z**3*1.03*2.2046)
    row([X],'/tmp/b1.png',(1900,640))

import sys;sys.path.insert(0,'.');from uniform import *
import rnd
t0=time.time()
def armsnap(p):
    for s,sg in(('L',1),('R',-1)):
        if p[0]*sg>2.6:
            t,_,a,b,c=armt(p[None],s);d=b-a;return p+d*(SLV-t[0])
def waist(p):return np.array([p[0],3.6,p[2]]) if p[1]<4.6 and abs(p[0])<2.2 else None
def neck(p):
    if p[1]<7.7 or abs(p[0])>2:return None
    a=np.arctan2(p[0],p[2]-.15);c=np.cos(a);return np.array([np.sin(a)*1.02,8.93+(.0 if c<0 else 0)-.62*max(0,c)**3+.1*max(0,-c),.12+c*(1.0 if c>0 else .92)])
X=P[jid]+Nb[jid]*.06;bv=snap_loops(X,jFc,[armsnap,waist,neck])
P2=P.copy();P2[jid]=X-Nb[jid]*.06
JX=drape(P2,bvh,jid,jFc,.07,PADS,bv,45)
X=P[pid].copy();bp=snap_loops(X,pFc,[lambda p:np.array([p[0],4.2,p[2]]) if p[1]>3 else np.array([p[0],yk,p[2]])])
P2=P.copy();P2[pid]=X
TH=[([1.75,.2,1.05],[.62,1.35,.42]),([1.62,-1.55,1.0],[.5,.55,.32]),([.0,2.3,-1.35],[.45,.7,.4])]
PX=drape(P2,bvh,pid,pFc,.05,TH,bp,25)
np.savez('/tmp/cl.npz',JX=JX,PX=PX,jid=jid,pid=pid,bv=bv,bp=bp);import pickle;pickle.dump((jFc,pFc,jT,pT),open('/tmp/clf.pkl','wb'));print('t',time.time()-t0,len(jid),len(pid))
rnd.reset();rnd.world(st=.7)
sk=rnd.mat('s',img='/home/claude/src/skins/young_african_male/young_darkskinned_male_diffuse.png',rough=.45,sss=.1)
for V,Fs,m,vt,ft in((P[:NB],BF,sk,VT,BFT),(JX,jFc,rnd.mat('j',(.6,.02,.04),.7),None,None),(PX,pFc,rnd.mat('p',(.7,.7,.72),.5),None,None)):
    o=rnd.mesh('b',V,Fs,vt,ft);o.location=(0,0,.82);o.data.materials.append(m)
    if vt is None:
        w=o.modifiers.new('s','SUBSURF');w.levels=w.render_levels=2
rnd.cam((-1.4,-3.8,1.3),(0,0,1.05),65,(900,1100),'/tmp/w1.png');rnd.cam((1.5,3.5,1.6),(0,0,1.05),65,(900,1100),'/tmp/w2.png')
from PIL import Image
a=Image.open('/tmp/w1.png');b=Image.open('/tmp/w2.png');c=Image.new('RGB',(1800,1100));c.paste(a,(0,0));c.paste(b,(900,0));c.save('/tmp/w.png')

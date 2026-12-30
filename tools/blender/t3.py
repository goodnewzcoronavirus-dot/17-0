import sys;sys.path.insert(0,'.');from uniform import *
import rnd
t0=time.time()
def armsnap(p):
    for s,sg in(('L',1),('R',-1)):
        if p[0]*sg>2.6:
            t,_,a,b,c=armt(p[None],s);d=b-a;return p+d*(SLV-t[0])
def waist(p):return np.array([p[0],2.78,p[2]]) if p[1]<3.5 and abs(p[0])<2.2 else None
def neck(p):
    if p[1]<7.7 or abs(p[0])>2:return None
    a=np.arctan2(p[0],p[2]-.15);c=np.cos(a);return np.array([np.sin(a)*1.02,8.93+(.0 if c<0 else 0)-.62*max(0,c)**3+.1*max(0,-c),.12+c*(1.0 if c>0 else .92)])
X=P[jid]+Nb[jid]*.06;bv=snap_loops(X,jFc,[armsnap,waist,neck])
P2=P.copy();P2[jid]=X-Nb[jid]*.06
JX=drape(P2,bvh,jid,jFc,.07,PADS,bv,45)
X=P[pid].copy();bp=snap_loops(X,pFc,[lambda p:np.array([p[0],3.48,p[2]]) if p[1]>2.4 else np.array([p[0],yk,p[2]])])
P2=P.copy();P2[pid]=X
TH=[([1.75,.2,1.05],[.62,1.35,.42]),([1.62,-1.55,1.0],[.5,.55,.32]),([.0,2.3,-1.35],[.45,.7,.4])]
PX=drape(P2,bvh,pid,pFc,.05,TH,bp,25)
np.savez('/tmp/cl.npz',JX=JX,PX=PX,jid=jid,pid=pid,bv=bv,bp=bp);import pickle;pickle.dump((jFc,pFc,jT,pT),open('/tmp/clf.pkl','wb'));print('t',time.time()-t0,len(jid),len(pid))

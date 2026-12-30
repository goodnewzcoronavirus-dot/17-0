# clothing is grown from the body's own topology so it deforms and morphs with it
import numpy as np, mh, bpy, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
V0,VT,F,FT,G=mh.load_base()
BI=[i for i,g in enumerate(G) if g=='body'];BF=[F[i] for i in BI];BFT=[FT[i] for i in BI]
NB=13380
W={k:mh.build(V0,*b) for k,b in mh.BUILDS.items()}
def J(n,k='skill'):
    b=mh.SK['bones'][n];return mh.joint(W[k],b['head']),mh.joint(W[k],b['tail'])
# weights matrix
BN=list(mh.SK['bones']);
def wmat():
    M=np.zeros((len(V0),len(BN)),'f4')
    for b,l in mh.WT.items():
        j=BN.index(b)
        for v,w in l:M[v,j]=w
    s=M.sum(1,keepdims=True);s[s==0]=1;return M/s
WM=wmat()
def grp(*names):return WM[:,[i for i,b in enumerate(BN) if any(b.startswith(n) for n in names)]].sum(1)
def normals(V,Fs):
    N=np.zeros_like(V)
    for f in Fs:
        p=V[f];n=np.cross(p[2]-p[0],p[-1]-p[1]);N[f]+=n
    l=np.linalg.norm(N,axis=1,keepdims=True);l[l==0]=1;return N/l
import os as _os
if _os.path.exists('/tmp/w2/P.npy') and not _os.environ.get('RAW'):W['skill']=np.load('/tmp/w2/P.npy')
P=W['skill'];Nb=normals(P,BF)
def armt(P,s,k='skill'):
    a,_=J('upperarm01.'+s,k);b,_=J('lowerarm01.'+s,k);c,_=J('wrist.'+s,k)
    d=b-a;t1=((P-a)@d)/(d@d);e=c-b;t2=((P-b)@e)/(e@e);return t1,t2,a,b,c
def legt(P,s,k='skill'):
    a,_=J('upperleg01.'+s,k);b,_=J('lowerleg01.'+s,k);c,_=J('foot.'+s,k);d=b-a;e=c-b
    return ((P-a)@d)/(d@d),((P-b)@e)/(e@e),a,b,c
arm={s:grp('upperarm01.'+s,'upperarm02.'+s,'lowerarm01.'+s,'lowerarm02.'+s,'wrist.'+s,'finger1-1.'+s,'finger1-2.'+s,'finger1-3.'+s,'finger2-1.'+s,'finger2-2.'+s,'finger2-3.'+s,'finger3-1.'+s,'finger3-2.'+s,'finger3-3.'+s,'finger4-1.'+s,'finger4-2.'+s,'finger4-3.'+s,'finger5-1.'+s,'finger5-2.'+s,'finger5-3.'+s,'metacarpal1.'+s,'metacarpal2.'+s,'metacarpal3.'+s,'metacarpal4.'+s) for s in 'LR'}
leg={s:grp('upperleg01.'+s,'upperleg02.'+s,'lowerleg01.'+s,'lowerleg02.'+s,'foot.'+s,'toe1-1.'+s,'toe1-2.'+s,'toe2-1.'+s,'toe2-2.'+s,'toe2-3.'+s,'toe3-1.'+s,'toe3-2.'+s,'toe3-3.'+s,'toe4-1.'+s,'toe4-2.'+s,'toe4-3.'+s,'toe5-1.'+s,'toe5-2.'+s,'toe5-3.'+s) for s in 'LR'}

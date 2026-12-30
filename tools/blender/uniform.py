from cloth import *
import time
def body_bvh(P):return BVHTree.FromPolygons([Vector(p) for p in P[:NB]],BF)
def body_sdf(bvh,X):
    d=np.empty(len(X));n=np.empty((len(X),3))
    for i,x in enumerate(X):
        c,nn,_,dist=bvh.find_nearest(Vector(x));v=np.array(x)-np.array(c);s=1 if v@np.array(nn)>=0 else -1
        d[i]=s*dist;n[i]=(v/dist*s) if dist>1e-4 else np.array(nn)
    return d,n
def ell(X,c,r):
    q=(X-c)/r;k0=np.linalg.norm(q,axis=1)+1e-9;k1=np.linalg.norm(q/r,axis=1)+1e-9;d=k0*(k0-1)/k1;g=q/r;g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-9;return d,g
# shoulder pads: arch over the collarbone, cap past the shoulder, chest and back plates. centre, half size, squareness, tilt about z, tilt about x
SPADS=[([2.12,8.44,.10],[1.18,.40,1.14],3.2,-24,0),([1.10,8.90,.08],[1.02,.32,1.26],3.,-13,0),([.92,7.45,1.72],[1.16,1.15,.62],4.5,0,-27),([.86,7.50,-1.32],[1.16,1.28,.46],4.,0,8)]
PADS=[(c,r) for c,r,e,a,b in SPADS]
LPADS=[([1.50,.35,1.16],[.60,.95,.40],4.,0,0),([1.62,-1.62,.92],[.50,.46,.34],3.,0,0)]
def WL(z):q=np.clip(np.asarray(z)/1.7,-1,1);return 3.05-.36*np.maximum(q,0)+.34*np.maximum(-q,0)   # the waistband: under the belly in front, up on the back
def rel(X):return X[:,1]-WL(X[:,2])
def region(sel,Fs=BF,FTs=BFT):
    f=[i for i,q in enumerate(Fs) if all(sel[v] for v in q)];return [Fs[i] for i in f],[FTs[i] for i in f]
def compact(Fs):
    ids=np.unique(np.array([v for f in Fs for v in f]));m=-np.ones(NB,int);m[ids]=np.arange(len(ids));return ids,[[int(m[v]) for v in f] for f in Fs]
def adj(n,Fs):
    A=[set() for _ in range(n)]
    for f in Fs:
        for a,b in zip(f,f[1:]+f[:1]):A[a].add(b);A[b].add(a)
    return [np.array(sorted(a)) for a in A]
def bound(Fs):
    from collections import Counter
    c=Counter()
    for f in Fs:
        for a,b in zip(f,f[1:]+f[:1]):c[(min(a,b),max(a,b))]+=1
    e=[k for k,v in c.items() if v==1];return e
def lap(X,A,fix=None):
    Y=np.array([X[a].mean(0) for a in A]);
    if fix is not None:Y[fix]=X[fix]
    return Y
def drape(P,bvh,ids,Fs,off,pads,fixed,it=40,k=.6,pre=None):
    n=len(ids);A=adj(n,Fs);X=P[ids]+Nb[ids]*off;X0=X.copy()
    for t in range(it):
        Y=lap(X,A,fixed);X=X+(Y-X)*k
        d,g=body_sdf(bvh,X);m=d<off;X[m]+=g[m]*(off-d[m])[:,None]
        for c,r in pads:
            for s in(1,-1):
                cc=np.array([c[0]*s,c[1],c[2]]);rr=np.array(r)
                for _q in range(3):
                    d,g=ell(X,cc,rr);m=d<off*.5
                    dirn=np.where(((g*Nb[ids]).sum(1)>.35)[:,None],g,Nb[ids]);X[m]+=dirn[m]*np.minimum(.25,(off*.5-d[m]))[:,None]
        if pre is not None:X=pre(X)
    return X
bvh=body_bvh(P)
# ---- jersey
T={s:armt(P[:NB],s) for s in 'LR'};SLV=.42
isarm=(arm['L'][:NB]+arm['R'][:NB])
hd=grp('neck02','neck03','head','jaw')[:NB]
y=P[:NB,1];x=np.abs(P[:NB,0]);z=P[:NB,2]
okarm=np.ones(NB,bool)
for s,sg in(('L',1),('R',-1)):
    t1=T[s][0];side=P[:NB,0]*sg>1.2;okarm&=~((side)&(arm[s][:NB]>.5)&(t1>SLV+.03))
nk=grp('neck01','neck02','neck03','head')[:NB]
collar=np.linalg.norm(np.c_[x/1.10,(z-.25)/1.12],axis=1)
neckcut=(y>8.75+.0*z)&(collar<1.25)|(collar<.95)&(y>8.2)&(z>.3)
up=(y>WL(z)-.85+.24*np.clip(z/1.6,0,1))&okarm&~neckcut&(hd<.3)
jF,jT=region(up)
def biggest(Fs,Ts):
    n=NB;p=list(range(n))
    def f(a):
        while p[a]!=a:p[a]=p[p[a]];a=p[a]
        return a
    for q in Fs:
        for v in q[1:]:p[f(v)]=f(q[0])
    from collections import Counter
    c=Counter(f(q[0]) for q in Fs);r=c.most_common(1)[0][0];k=[i for i,q in enumerate(Fs) if f(q[0])==r];return [Fs[i] for i in k],[Ts[i] for i in k]
jF,jT=biggest(jF,jT);jid,jFc=compact(jF)
# ---- pants
yk=-1.95
low=(y<WL(z)+.16)&(y>yk-.1)&(isarm<.3)
pF,pT=biggest(*region(low));pid,pFc=compact(pF)
def snap_loops(X,Fs,rules):
    be=bound(Fs);bv=np.unique(np.array(be))
    for v in bv:
        for f in rules:
            r=f(X[v])
            if r is not None:X[v]=r;break
    return bv

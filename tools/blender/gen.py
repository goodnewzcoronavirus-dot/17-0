import sys;sys.path.insert(0,'.');from uniform import *
import rnd,gear,pickle,json,shapes,time
from shapes import TB,SKILL,FL;hv0=np.where((SKILL[:NB,1]>10.4)&(SKILL[:NB,1]<11.4)&(np.abs(SKILL[:NB,0])<1))[0]
gs=gear.ss;S=P[:NB];SA=pickle.load(open('/tmp/asm.pkl','rb'));globals().update({k:SA[k] for k in SA})
FI=['thumb','index','middle','ring','pinky'];BL=[('hips',None),('spine1','hips'),('spine2','spine1'),('chest','spine2'),('neck','chest'),('head','neck')]
CL=['padS','padL','loose','hem','plate','locS']              # clothing only controls
KS=['base']+list(TB)+CL;NK=len(KS)
WV={'base':P,**TB,**{k:P for k in CL}}
W.clear();W.update(WV)
def J(n,k='base'):
    b=mh.SK['bones'][n];return mh.joint(W[k],b['head']),mh.joint(W[k],b['tail'])
exec(open('part_bones.py').read())
exec(open('part_hem.py').read());W['skill']=P
DB={k:WV[k][:NB]-S for k in KS};OH=P[hv0].mean(0)-SKILL[hv0].mean(0);OF={s:J('foot.'+s)[0]-mh.joint(SKILL,mh.SK['bones']['foot.'+s]['head']) for s in 'LR'};print('head moved',OH.round(2),'foot',OF['L'].round(2))
t0=time.time()
# ---------------- clothes refitted on every body
def tris_bvh(V,Fs):return BVHTree.FromPolygons([Vector(p) for p in V],Fs)
def redrape(k,ids,Fs,X0,off,pads,fixed,it,pin=1.,extra=None):
    V=WV[k][:NB];bv=BVHTree.FromPolygons([Vector(p) for p in V],BF);N=normals(V,BF)[ids];X=X0+DB[k][ids]*1.
    if pin!=1.:X[fixed]=X0[fixed]+DB[k][ids[fixed]]*pin
    if extra is not None:X=extra(X)
    A=[a for a in adj(len(ids),Fs)]
    for t in range(it):
        Y=lap(X,A,fixed);X=X+(Y-X)*.5;d,g=body_sdf(bv,X);m=d<off;m[fixed]=False;X[m]+=g[m]*(off-d[m])[:,None]
        for c,r,e in pads:
            for s in(1,-1):
                q=(X-np.array([c[0]*s,c[1],c[2]]))/np.array(r);q0=np.abs(q)+1e-9;l=(q0**e).sum(1)**(1/e);m=(l<1)&(l>.2);m[fixed]=False
                # push along the pad's own surface direction, blended with the cloth normal
                gg=np.sign(q)*q0**(e-1)/np.array(r);gg/=np.linalg.norm(gg,axis=1,keepdims=True)+1e-9;dirn=np.where(((gg*N).sum(1)>.2)[:,None],gg,N)
                X[m]+=dirn[m]*np.minimum(.12,(1-l[m])*min(r))[:,None]
    return X
def jpads(k,g=0.):
    d=np.zeros(3) if k in CL else (J('upperarm01.L',k)[0]-J('upperarm01.L')[0]);c=DB[k][(np.abs(S[:,0])<1.5)&(S[:,1]>6.4)&(S[:,1]<8)&(S[:,2]>.8)].mean(0);b=DB[k][(np.abs(S[:,0])<1.5)&(S[:,1]>6.6)&(S[:,1]<8.4)&(S[:,2]<-.7)].mean(0);o=[]
    for (cc,rr,e,az,ax),m,q in zip(SPADS,(d,d*.6,[0,c[1],c[2]],[0,b[1],b[2]]),([.24,.16,.18],[.12,.14,.16],[.10,.10,.20],[.10,.14,.18])):o.append(([cc[0]+m[0]+(g*.10 if az<-20 else 0),cc[1]+m[1]+g*.04,cc[2]+m[2]],[rr[i]*.96+g*q[i] for i in range(3)],e))
    return o
import taut as TT_;fj_=gs(.30,.02,armc_j) if 0 else (~((np.abs(JL[:,0])>2.0)&(JL[:,1]>6.2))).astype(float)
JL=TT_.taut(JL,jFc,None,fj_,adj(len(jid),jFc),lambda V:normals(V,jFc))
bvJ=np.unique(np.array(bound(jFc)));bvP=np.unique(np.array(bound(pFc)))
J0=redrape('base',jid,jFc,JL,.05,jpads('base'),bvJ,14);TH0=[(LPADS[0][0],LPADS[0][1],3.)];Pp0=redrape('base',pid,pFc,PL,.035,TH0,bvP,10)
JT={'base':JL};PT={'base':PL};ISB=[k for k in KS if k not in CL and k!='base']
for k in ISB:
    JT[k]=JL+redrape(k,jid,jFc,JL,.05,jpads(k),bvJ,14)-J0;pin=.55 if k=='belly' else 1.;PT[k]=PL+redrape(k,pid,pFc,PL,.035,[([c[0]+DB[k][pid].mean(0)[0]*0,c[1],c[2]],r,e) for c,r,e in TH0],bvP,10,pin)-Pp0
JT['padS']=JL+redrape('padS',jid,jFc,JL,.05,jpads('padS',1.),bvJ,16)-J0;PT['padS']=PL
PT['padL']=PL+redrape('padL',pid,pFc,PL,.035,[([1.50,.40,1.24],[.66,1.0,.44],5.),([1.62,-1.55,.98],[.52,.52,.38],4.)],bvP,8)-Pp0;JT['padL']=JL
nn4=np.argsort(((JL[:,None]-PL[None])**2).sum(2),1)[:,:4];lowk=gs(.10,-.20,rel(JL))[:,None]
for k in KS:   # the tucked part of the shirt goes wherever the waistband goes
    if k in JT and k!='base':JT[k]=JL+(JT[k]-JL)*(1-lowk)+(PT[k]-PL)[nn4].mean(1)*lowk
Aq_=adj(len(jid),jFc)
for k in list(JT):
    if k!='base' and k!='hem':JT[k]=JL+TT_.calm(JT[k]-JL,JL,Aq_,fj_)
nJ=normals(JL,jFc);nP=normals(PL,pFc)
fr=np.ones(len(jid));fr[bvJ]=0;Aj=adj(len(jid),jFc)
for _ in range(4):fr=np.array([fr[a].mean() for a in Aj])*.5+fr*.5
sl=np.maximum(gs(1.9,3.,np.abs(JL[:,0]))*(JL[:,1]>6),0);JT['loose']=JL+nJ*(.16*gs(.3,1,fr)*(1-.4*sl)+.24*sl)[:,None]+np.c_[0*sl,-.10*sl-.22*np.exp(-((rel(JL)-.45)/.5)**2)*gs(.0,.35,rel(JL)),0*sl]
yk=-1.95;ky=gs(1.6,-1.95,PL[:,1]);PT['loose']=PL+nP*(.05+.13*gs(-.2,-1.4,rel(PL)))[:,None]*gs(-.02,-.5,rel(PL))[:,None]
# hem: shorter legs, slid up the thigh and refitted
X=PL.copy()
for s,sg in(('L',1),('R',-1)):
    a,b=J('upperleg01.'+s)[0],J('lowerleg01.'+s)[0];m=PL[:,0]*sg>0;d=(b-a)/abs((b-a)[1]);X[m]-=d*(1.25*gs(1.3,-1.95,PL[m,1]))[:,None]
bvb=BVHTree.FromPolygons([Vector(p) for p in S],BF);Ap=adj(len(pid),pFc)
for _ in range(6):
    dd,g=body_sdf(bvb,X);lo=PL[:,1]<1.2;t=.05;m=lo;X[m]+=g[m]*(np.clip(t-dd[m],-.05,.2))[:,None];Y=lap(X,Ap,bvP);X[lo]=X[lo]*.6+Y[lo]*.4
be=[e for e in bound(pFc) if PL[e[0],1]<0];nb={}
for a,b in be:nb.setdefault(a,[]).append(b);nb.setdefault(b,[]).append(a)
for _ in range(6):
    Y=X.copy()
    for v,q in nb.items():Y[v]=.5*X[v]+.5*X[q].mean(0)
    X=Y
PT['hem']=X;JT['hem']=JL
# back plate and rib vest edge showing through the jersey
x,y,z=JL.T;pl=gs(1.0,.72,np.abs(x))*gs(4.3,4.6,y)*gs(6.6,6.2,y)*gs(-.3,-.8,z);JT['plate']=JL+np.c_[0*x,0*x,-pl*.30];PT['plate']=PL;JT['locS']=JL;PT['locS']=PL
print('clothes',time.time()-t0)
# ---------------- vertex soup with one position per control
class Soup:
    def __init__(s):s.X=[];s.B=[];s.Wt=[];s.part=[];s.pat=[];s.hm=[];s.F=[];s.UV=[];s.n=0
    def add(s,B,Wt,part,pat,F,UV,hm=None):
        n=len(B);s.B.append(B.astype('f4'));s.Wt.append(Wt);s.part.append(np.full(n,part) if np.isscalar(part) else part);s.pat.append(np.zeros((n,4)) if pat is None else pat);s.hm.append(np.zeros((n,4)) if hm is None else hm);s.F+=[[int(i)+s.n for i in f] for f in F];s.UV+=UV;s.n+=n
Q=Soup()
def follow(X,ids):return np.stack([X+DB[k][ids] for k in KS],1)
def zuv(F):return [[(0,0)]*len(f) for f in F]
def one(b):
    def f(n):
        w=np.zeros((n,len(BL)));w[:,ix(b)]=1;return w
    return f
# skin, with masks for scalp, beard and brows
hc=np.array([0,10.75,.35]);Xt=S[sid];Xs=Xt-OH;r=Xs-hc;az=np.abs(np.arctan2(r[:,0],r[:,2]));hy=Xs[:,1];onh=(hy>9.0)&(np.abs(Xs[:,0])<1.2)&(armc[sid]==0)
ear=np.exp(-(((np.abs(Xs[:,0])-.80)/.10)**2+((hy-10.62)/.30)**2+((Xs[:,2]-.12)/.25)**2)*.7)
line=np.interp(az,[0,.45,.8,1.05,1.35,1.75,2.2,3.14],[11.40,11.42,11.30,11.0,10.80,10.35,10.0,9.80])
print('head y',Xs[onh,1].max(),'chin?',[ (round(float(a),2)) for a in np.percentile(Xs[onh,1],[0,5,50])])
hm=np.zeros((len(sid),4));hm[:,0]=gs(-.12,.16,hy-line)*onh*(1-np.clip(ear*1.6,0,1))
jawl=np.interp(az,[0,.35,.8,1.2,1.5,1.8],[10.12,10.22,10.25,10.38,10.62,10.70]);bd=gs(.10,-.10,hy-jawl)*gs(9.30,9.62,hy)*gs(1.62,1.42,az)*onh*gs(-.25,.0,Xs[:,2]);
lip=np.exp(-((Xs[:,0]/.25)**2+((Xs[:,1]-9.90)/.10)**2)**2)*(Xs[:,2]>1.2);hm[:,1]=bd*(1-np.clip(ear*1.6,0,1))*(1-lip);hm[:,2]=gs(9.0,9.4,hy)*onh
pat=np.zeros((len(sid),4));pat[:,0]=armc[sid];pat[:,1]=np.where((S[sid,1]<yk+2.1)&(armc[sid]==0)&(S[sid,1]>-9),np.clip((yk+1-S[sid,1])/7,.004,1),0);pat[:,2]=hw[sid]
Xs=Xt-normals(S,BF)[sid]*(.17*gs(.215,.18,armc[sid])*(armc[sid]>0))[:,None]
Xs=Xs-normals(S,BF)[sid]*(.32*gs(8.95,8.45,S[sid,1])*(S[sid,1]>7)*(armc[sid]==0))[:,None] # chest skin drops away under the collar
Xs=Xs-normals(S,BF)[sid]*(.10*gs(yk+.2,yk+.8,S[sid,1])*(S[sid,1]<yk+2.2)*(armc[sid]==0))[:,None] # thigh skin sits just under the pant leg
Q.add(follow(Xs,sid),WB[sid],0,pat,sFc,[[tuple(VT[t]) for t in f] for f in sT],hm)
def subdiv(Fs,uv,n):
    # one Catmull-Clark step as a sparse recipe, so every control gets the same smoothing
    from collections import defaultdict
    E={};ef=defaultdict(list);vf=defaultdict(list);ve=defaultdict(set)
    for fi,f in enumerate(Fs):
        for i in range(4):
            a,b=f[i],f[(i+1)%4];k=(min(a,b),max(a,b));E.setdefault(k,len(E));ef[k].append(fi);vf[a].append(fi);ve[a].add(k);ve[b].add(k)
    m=n+len(E)+len(Fs);M=np.zeros((m,n),'f4');FP=np.zeros((len(Fs),n),'f4')
    for fi,f in enumerate(Fs):
        for v in f:FP[fi,v]+=.25
        M[n+len(E)+fi]=FP[fi]
    for k,i in E.items():
        q=M[n+i];q[k[0]]+=.5;q[k[1]]+=.5
        if len(ef[k])==2:q*=.5;q+=.25*(FP[ef[k][0]]+FP[ef[k][1]])
    for v in range(n):
        be=[k for k in ve[v] if len(ef[k])==1]
        if be:
            M[v,v]=.75
            for k in be[:2]:M[v,k[0] if k[1]==v else k[1]]+=.125
        else:
            N_=len(vf[v]);Fq=FP[vf[v]].mean(0);Rq=np.zeros(n,'f4')
            for k in ve[v]:Rq[k[0]]+=.5/N_;Rq[k[1]]+=.5/N_
            M[v]=(Fq+2*Rq)/N_;M[v,v]+=(N_-3)/N_
    F2=[];U2=[]
    for fi,f in enumerate(Fs):
        u=np.array(uv[fi]);c=u.mean(0);e=(u+np.roll(u,-1,0))/2
        for i in range(4):
            a,b,p=f[i],f[(i+1)%4],f[i-1];e1=n+E[(min(a,b),max(a,b))];e0=n+E[(min(a,p),max(a,p))];F2.append([a,e1,n+len(E)+fi,e0]);U2.append([tuple(u[i]),tuple(e[i]),tuple(c),tuple(e[i-1])])
    return M,F2,U2
def cloth_add(XB,Fs,uv,w,part,pat,ids,inn):
    M_,F3,U=subdiv(Fs,loopuv(Fs,uv),len(XB['base']));XX={k:M_@XB[k] for k in KS};w=M_@w;w=np.clip(w,0,1);pat=np.clip(M_@pat,0,1);n0=normals(XX['base'],F3);X2,F2,U2,src=hem(XX['base'],F3,U,n0,inn);Bk=[]
    for k in KS:Bk.append(hem(XX[k],F3,U,normals(XX[k],F3),inn)[0])
    Q.add(np.stack(Bk,1),w[src],part,pat[src],F3+F2,U+U2);return src
jw=WB[jid].copy()
for s,sg in(('L',1),('R',-1)):
    t1=armt(S[jid],s)[0];arms=[ix('ua'+s),ix('uaT'+s),ix('fa'+s)];keep=.22+.78*gs(.05,.42,t1);side=(S[jid,0]*sg>.8);keep=np.where(side&(JL[:,1]>6.6),keep,1.)
    lost=(jw[:,arms]*(1-keep)[:,None]).sum(1);jw[:,arms]*=keep[:,None];jw[:,ix('clav'+s)]+=lost*.75;jw[:,ix('chest')]+=lost*.25
for _ in range(4):jw=.5*jw+.5*np.stack([jw[a].mean(0) for a in Aj])
jw=jw*(1-gs(.35,-.1,rel(JL)))[:,None]+WB[pid][nn4].mean(1)*gs(.35,-.1,rel(JL))[:,None]
jp=np.zeros((len(jid),4))
for s,sg in(('L',1),('R',-1)):
    t=armt(JL,s)[0];m=(JL[:,0]*sg>1.6)&(WB[jid][:,[ix('ua'+s),ix('uaT'+s)]].sum(1)>.42);jp[m,0]=np.clip(t[m]/.46,0,1)
jp[:,1]=np.clip((JL[:,1]-1.9)/7.6,0,1);cloth_add(JT,jFc,juv,jw,1,jp,jid,.10)
pp=np.zeros((len(pid),4));PN=nP
for s,sg in(('L',1),('R',-1)):
    m=PL[:,0]*sg>0;c=np.interp(PL[:,1],[-2.1,.5,2.2,3.4],[.30,.12,.05,.0]);dz=PL[:,2]-c;out=PN[:,0]*sg;pp[m,0]=np.clip(np.where(out[m]>-.1,.5+dz[m]/3.,np.where(dz[m]>0,1.,0.)),0,1)
pp[:,1]=np.clip((PL[:,1]+2.2)/6.5,0,1);pw=WB[pid].copy()
for _ in range(2):pw=.5*pw+.5*np.stack([pw[a].mean(0) for a in Ap])
cloth_add(PT,pFc,puv,pw,2,pp,pid,.05)
bt=[v for v in bvP if PL[v,1]>1.6];an=np.arctan2(PL[bt,0],PL[bt,2]);bt=np.array(bt)[np.argsort(an)];n=len(bt);Bk=[]
for k in KS:
    X=PT[k][bt];o=X*[1,0,1];o/=np.linalg.norm(o,axis=1,keepdims=True);Bk.append(np.concatenate([X+[0,dy,0]+o*q for dy,q in((.02,.02),(.02,.055),(-.30,.065),(-.30,.0))]))
Fb=[f[::-1] for f in gear.grid(n,4,True)];ub=np.r_[[ [i/n,j/3] for j in range(4) for i in range(n)]];Q.add(np.stack(Bk,1),np.tile(pw[bt],(4,1)),11,None,Fb,[[tuple(ub[i]) for i in f] for f in Fb])
# the man under the uniform, in a base layer
cov=np.zeros(NB,bool);cov[sid]=True;full=(S[:,1]<9.3)&(S[:,1]>-3.4);kF,kT=[],[]
for f,t in zip(BF,BFT):
    if all(full[v] for v in f) and not all(cov[v] and armc[v]>.30 for v in f):kF.append(f);kT.append(t)
kid,kFc=compact(kF);pk=np.zeros((len(kid),4));pk[:,0]=armc[kid];Kp=follow(S[kid]+normals(S,BF)[kid]*.02,kid);Ak=adj(len(kid),kFc);
el=np.array([np.linalg.norm(S[kid[list(a)]]-S[kid[n]],axis=1).mean() for n,a in enumerate(Ak)])
def span(box,r,off=.03): # the shirt runs straight across one small dense spot: solve it as a stretched skin held at the rim
    global Kp
    q=S[kid];b=np.all((q>np.array(box[0]))&(q<np.array(box[1])),1);c=q[np.where(b)[0][np.argsort(el[b])[:6]]].mean(0);print('span',c.round(2));hit=np.where(np.linalg.norm(q-c,axis=1)<r)[0]
    ix_={v:n for n,v in enumerate(hit)};A=np.zeros((len(hit),len(hit)));R=np.zeros((len(hit),)+Kp.shape[1:])
    for n,v in enumerate(hit):
        A[n,n]=len(Ak[v])
        for w_ in Ak[v]:
            if w_ in ix_:A[n,ix_[w_]]-=1
            else:R[n]+=Kp[w_]
    Kp[hit]=np.linalg.solve(A,R.reshape(len(hit),-1)).reshape(R.shape)+normals(S,BF)[c_:=kid[hit]][:,None]*0
for sg_ in(1,-1):span(([min(.5*sg_,1.6*sg_),5.6,.8],[max(.5*sg_,1.6*sg_),7.6,4]),.62)
span(([-.3,1.2,.8],[.3,3.4,4]),.40)
Q.add(Kp,WB[kid],28,pk,kFc,[[tuple(VT[t]) for t in f] for f in kT])
# ---------------- rigid gear
def rigid(m,bonew,anchor,pat=None):
    V,Fs,UV,p=m.get();Fs=gear.outward(V,Fs);Q.add(np.stack([V+anchor(k)-anchor('base') for k in KS],1),bonew(V),p,pat,Fs,[[tuple(UV[i]) for i in f] for f in Fs])
hv=np.where((S[:,1]>10.4)&(S[:,1]<11.4)&(np.abs(S[:,0])<1))[0];HA=lambda k:WV[k][hv].mean(0)
import helmet as HM_
SH=HA('base')-HM_.ANCHOR;hb=[f for f in BF if min(S[v,1] for v in f)>9.2];sk_=HM_.Skin(S-SH,hb);print('helmet moved',SH.round(3))
def fixu(V,Fs,UV): # faces that cross the seam at the back
    o=[]
    for f in Fs:
        q=[tuple(UV[i]) for i in f];us=[c[0] for c in q]
        if max(us)-min(us)>.5:q=[(1. if c[0]<.5 else c[0],c[1]) for c in q]
        o.append(q)
    return o
def helm(m,parts=None):
    V,Fs,UV,p=m.get();V=V+SH;pt=np.zeros((len(V),4));o=np.where((p>=40)&(p<50))[0];pt[o,0]=(p[o]-40)*.1+.05;p=np.where((p>=40)&(p<50),6,p) if parts is None else np.full(len(p),parts)
    chin=np.where((S[:,1]>9.4)&(S[:,1]<9.85)&(S[:,2]>1.35)&(np.abs(S[:,0])<.5))[0];cw=(np.isin(np.round(pt[:,0]*100),(55,65))*gs(.95,1.45,V[:,2]))[:,None] # the cup and the ends of the straps go where the chin goes
    dc=lambda k:((WV[k][chin]-S[chin]).mean(0)-(HA(k)-HA('base')))*1.12*np.array([0,1,1])
    Q.add(np.stack([V+HA(k)-HA('base')+cw*dc(k) for k in KS],1),one('head')(len(V)),p,pt,Fs,fixu(V,Fs,UV))
helm(HM_.shell());m=gear.M();HM_.hardware(m);HM_.strap(m,sk_);HM_.pads(m,sk_);helm(m);helm(HM_.visor())
for st in(0,1,2):helm(HM_.cage(st),[5,13,14][st])
for s,sg in(('L',1),('R',-1)):
    m=gear.M();gear.shoe(m,sg);j0=J('foot.'+s)[0];m.v=[(q+OF[s]-j0)*[1.07,1.0,1.06]+j0 for q in m.v]
    def bw(V,s=s):
        w=np.zeros((len(V),len(BL)));t=gs(1.42,1.95,V[:,2]);w[:,ix('toe'+s)]=t;w[:,ix('foot'+s)]=1-t;return w
    rigid(m,bw,lambda k,s=s:J('foot.'+s,k)[0])
for g in('helper-l-eye','helper-r-eye'):
    fi=[i for i,q in enumerate(G) if q==g];ids=np.unique([v for i in fi for v in F[i]]);mp={v:i for i,v in enumerate(ids)};X=P[ids];c=X.mean(0);u=X-c;rr=np.linalg.norm(u,axis=1).max();uv=np.c_[u[:,0]/rr*.5+.5,u[:,1]/rr*.5+.5]
    Fe=[[mp[v] for v in F[i]] for i in fi if np.mean([u[mp[v],2] for v in F[i]])>-.05];Q.add(np.stack([WV[k][ids] for k in KS],1),one('head')(len(X)),10,None,Fe,[[tuple(uv[v]) for v in f] for f in Fe])
# ---------------- fitted gear: rings measured on each body through the clothes
JSK={};
def surf(k):
    if k not in JSK:
        V=np.concatenate([WV[k][:NB],PT[k],JT[k]]);JSK[k]=(tris_bvh(np.concatenate([WV[k][:NB],PT[k]]),BF+[[i+NB for i in f] for f in pFc]),tris_bvh(V,BF+[[i+NB for i in f] for f in pFc]+[[i+NB+len(pid) for i in f] for f in jFc]),tris_bvh(WV[k][:NB],BF))
    return JSK[k]
def frame_(a,b,fw=np.array([0,0,1.])):
    d=(b-a)/np.linalg.norm(b-a);f=fw-d*(fw@d);f/=np.linalg.norm(f);return d,f,np.cross(d,f)
def ring(k,c,d,f,l,phi,lay,far=2.4,mx=9):
    # outward from the bone: skin, then any cloth lying close over it, never the other leg
    out=[];bv=surf(k)[lay]
    for a in phi:
        q=f*np.cos(a)+l*np.sin(a);t=.02;last=None
        for _ in range(8):
            h=bv.ray_cast(Vector(c+q*t),Vector(q),far-t)
            if h[0] is None or (last is not None and t+h[3]-last>.42):break
            t+=h[3];last=t;t+=.004
        out.append(last if last is not None else .5)
    return np.array(out)
def smr(r,wrap,n=2):
    for _ in range(n):r=(np.roll(r,1)+2*r+np.roll(r,-1))/4 if wrap else np.r_[r[:1],(r[:-2]+2*r[1:-1]+r[2:])/4,r[-1:]]
    return r
def band(k,a,b,t,h,phi,th,lay,wrap,prof=((0,0),(0,1),(1,1),(1,0)),curve=0,off=.012):
    # a strap or shell round a limb: t along the bone, h half height in dm
    d,f,l=frame_(a,b);L=np.linalg.norm(b-a);rs=[]
    for e in(-1,1):rs.append(ring(k,a+d*(t*L+e*h),d,f,l,phi,lay))
    r=smr(np.maximum(rs[0],rs[1]),wrap);V=[]
    for u,o in prof:
        for i,q in enumerate(phi):V.append(a+d*(t*L+(u*2-1)*h+curve*np.cos(q))+(f*np.cos(q)+l*np.sin(q))*(r[i]+o*th+off))
    return np.array(V)
def fitted(fn,F,uv,wt,part,pat=None):Q.add(np.stack([fn(k) for k in KS],1),wt,part,pat,F,[[tuple(uv[i]) for i in f] for f in F])
def bandF(n,m,wrap,close=True):
    F=[f[::-1] for f in gear.grid(n,m,wrap)]
    return F
PH=np.linspace(0,2*np.pi,20,endpoint=False)
for s,sg,PB in(('L',1,15),('R',-1,16)):
    hipj=lambda k,s=s:J('upperleg01.'+s,k)[0];kn=lambda k,s=s:J('lowerleg01.'+s,k)[0];an_=lambda k,s=s:J('foot.'+s,k)[0]
    ws=one('shin'+s);wt_=one('thigh'+s)
    # straps: two above, three below
    for t,hh,up in((.70,.16,1),(.88,.13,1),(.13,.12,0),(.27,.15,0),(.44,.12,0)):
        a,b=(hipj,kn) if up else (kn,an_);fitted(lambda k,a=a,b=b,t=t,hh=hh:band(k,a(k),b(k),t,hh,PH,.05,0,True,((0,0),(.0,.8),(.1,1),(.9,1),(1,.8),(1,0)),0,.012 if a is not hipj else .055+.10*(k=='padL')+.10*(k=='loose')),bandF(20,6,True),np.zeros((120,2)),(wt_ if up else ws)(120),PB)
    # shells on the front of thigh and shin
    ph=np.linspace(-1.25,1.25,11)
    for t,hh,up in((.79,.20,1),(.20,.18,0)):
        a,b=(hipj,kn) if up else (kn,an_);v=np.zeros((66,2));v[:,0]=1;fitted(lambda k,a=a,b=b,t=t,hh=hh:band(k,a(k),b(k),t,hh,ph,.11,0,False,((0,0),(.0,.7),(.12,1),(.88,1),(1,.7),(1,0)),0,.012 if a is not hipj else .055+.10*(k=='padL')+.10*(k=='loose')),bandF(11,6,False),v,(wt_ if up else ws)(66),PB)
    # side bars and hinges
    for sd in(1,-1):
        def bar(k,up,sd=sd):
            a,b,c=hipj(k),kn(k),an_(k);d1,f1,l1=frame_(a,b);d2,f2,l2=frame_(b,c);ang=[sd*np.pi/2]
            ts=(.70,.80,.90,.985) if up else (.03,.12,.22,.42);A0,B0,D,f_,l=(a,b,d1,f1,l1) if up else (b,c,d2,f2,l2);L=np.linalg.norm(B0-A0);pts=[]
            rk=max(ring(k,b+d1*e,d1,f1,l1,[sd*np.pi/2-.15,sd*np.pi/2,sd*np.pi/2+.15],0).max() for e in(-.25,0,.25))
            for t in ts:
                r0=ring(k,A0+D*t*L,D,f_,l,ang,0)[0];r0=max(r0,rk*.97) if (t>.85 if up else t<.16) else r0;pts.append(A0+D*t*L+l*sd*(r0+.13))
            return gear.tube(pts,[.075,.085,.085,.10] if up else [.10,.085,.085,.07],6,sub=3)
        for up in(1,0):
            V,Fq_,uq=bar('base',up);v=np.zeros((len(V),2));v[:,0]=1;fitted(lambda k,up=up,bar=bar:bar(k,up)[0],Fq_,v,(wt_ if up else ws)(len(V)),PB)
        def hinge(k,sd=sd):
            a,b,c=hipj(k),kn(k),an_(k);d1,f1,l1=frame_(a,b);rk=max(ring(k,b+d1*e,d1,f1,l1,[sd*np.pi/2-.15,sd*np.pi/2,sd*np.pi/2+.15],0).max() for e in(-.25,0,.25));V=[]
            for o,rr in((.02,.27),(.16,.27),(.22,.20),(.22,.001)):
                for q in np.linspace(0,2*np.pi,14,endpoint=False):V.append(b+l1*sd*(rk+o)+(f1*np.cos(q)+d1*np.sin(q))*rr)
            return np.array(V)
        Fh=gear.grid(14,4,True);Fh=Fh if sd*1>0 else [f[::-1] for f in Fh];v=np.zeros((56,2));v[:,0]=1
        # orient outward
        V=hinge('base');q=V[Fh[14]];nn=np.cross(q[1]-q[0],q[2]-q[0]);
        w=np.zeros((56,len(BL)));w[:,ix('thigh'+s)]=.5;w[:,ix('shin'+s)]=.5
        if nn@(q.mean(0)-V[:14].mean(0))<0:Fh=[f[::-1] for f in Fh]
        fitted(hinge,Fh,v,w,PB)
    # soft elbow sleeve pad, forearm pad, wrist band
    sh=lambda k,s=s:J('upperarm01.'+s,k)[0];el=lambda k,s=s:J('lowerarm01.'+s,k)[0];wr=lambda k,s=s:J('wrist.'+s,k)[0]
    def tubefit(rows,phi,lay=2):
        def fn(k):
            a,b,c=sh(k),el(k),wr(k);V=[]
            for up,t,o,back in rows:
                A0,B0=(a,b) if up else (b,c);d,f,l=frame_(A0,B0);r=smr(ring(k,A0+d*np.linalg.norm(B0-A0)*t,d,f,l,phi,lay,1.6),True)
                V+= [A0+d*np.linalg.norm(B0-A0)*t+(f*np.cos(q)+l*np.sin(q))*(r[i]+o+back*max(0,-np.cos(q))**2) for i,q in enumerate(phi)]
            return np.array(V)
        return fn
    pe=np.linspace(0,2*np.pi,22,endpoint=False)
    def addsleeve(rows,part,uvx=0):
        fn=tubefit(rows,pe);V=fn('base');bvv=surf('base')[2];ww=[]
        for q in V:
            c,_,fi,_=bvv.find_nearest(Vector(q));ww.append(WB[BF[fi]].mean(0))
        v=np.array([[j/22,i/(len(rows)-1)] for i in range(len(rows)) for j in range(22)]);fitted(fn,bandF(22,len(rows),True),v,np.array(ww),part)
    addsleeve([(1,.78,.0,0),(1,.785,.05,0),(1,.84,.06,.02),(1,.89,.07,.07),(1,.94,.075,.12),(1,.985,.075,.15),(0,.035,.075,.14),(0,.08,.07,.11),(0,.13,.065,.06),(0,.18,.055,.02),(0,.22,.05,0),(0,.225,.0,0)],17 if s=='L' else 18)
    addsleeve([(0,.24,.0,0),(0,.25,.05,0),(0,.40,.10,0),(0,.60,.09,0),(0,.74,.05,0),(0,.75,.0,0)],19)
    addsleeve([(0,.80,.0,0),(0,.805,.055,0),(0,.85,.07,0),(0,.90,.07,0),(0,.945,.055,0),(0,.95,.0,0)],20)
# quarterback wrist coach on the left forearm
def coach(k):
    b,c=J('lowerarm01.L',k)[0],J('wrist.L',k)[0];d,f,l=frame_(b,c);L=np.linalg.norm(c-b);V=[];ph=np.linspace(-.95,.95,7)
    for t,o in((.36,.03),(.37,.13),(.70,.13),(.71,.03)):
        r=smr(ring(k,b+d*L*t,d,f,l,ph,2,1.6),False);V+=[b+d*L*t+(f*np.cos(q)+l*np.sin(q))*(r[i]*.7+r.max()*.3+o) for i,q in enumerate(ph)]
    return np.array(V)
wc=np.zeros((28,len(BL)));wc[:,ix('faL')]=.45;wc[:,ix('faTL')]=.55;fitted(coach,bandF(7,4,False),np.array([[i/6,j/3] for j in range(4) for i in range(7)]),wc,21)
# towel tucked in the belt
def towel(phi,wd,ln,seed):
    nu,nv=9,13
    def fn(k):
        ytop=PT[k][bt[np.argmin(np.abs((np.arctan2(PL[bt,0],PL[bt,2])-phi+np.pi)%(2*np.pi)-np.pi))],1]-.10;V=[];rng=np.linspace(-1,1,nu);rad=[];a=np.array([0,0,.05])
        for q in rng:
            an=phi+q*wd/1.7;dr=np.array([np.sin(an),0,np.cos(an)]);col=[]
            for j in range(nv):
                y=ytop-ln*j/(nv-1);h=surf(k)[0].ray_cast(Vector(np.array([0,y,.05])+dr*4),Vector(-dr),4);col.append(4-h[3] if h[0] is not None else 0)
            rad.append(col)
        rad=np.array(rad);rm=np.maximum.accumulate(rad,1);rm=np.array([smr(q,False,3) for q in rm.T]).T
        for sidee in(0,1):
            for j in range(nv):
                v=j/(nv-1)
                for i,q in enumerate(rng):
                    sq=.42+.58*gs(0,.45,v);an=phi+q*wd/1.7*sq;dr=np.array([np.sin(an),0,np.cos(an)]);fold=.075*np.sin(q*5.3+seed)*(.35+.65*v)+.05*np.sin(q*11+v*3+seed)
                    V.append(np.array([0,ytop+.16*(j==0)-ln*v*(1+.03*np.sin(q*3+seed)),.05])+dr*(max(rm[i,j],rm.mean(0)[j]*.96)+.10+fold+.05*v-.028*sidee))
        return np.array(V)
    g=gear.grid(nu,nv);F=[f[::-1] for f in g]+[[i+nu*nv for i in f] for f in g];V=fn('base');q=V[F[4]]
    if np.cross(q[1]-q[0],q[2]-q[0])@np.array([np.sin(phi),0,np.cos(phi)])<0:F=[f[::-1] for f in F]
    w=np.zeros((2*nu*nv,len(BL)));v=np.tile(np.repeat(np.linspace(0,1,nv),nu),2);t=(.8 if abs(phi)>1.6 else .55)*gs(.05,.8,v);w[:,ix('hips')]=1-t;w[:,ix('thigh'+('L' if phi>0 else 'R'))]=t
    uv=np.array([[i/(nu-1),j/(nv-1)] for _ in(0,1) for j in range(nv) for i in range(nu)]);return fn,F,uv,w
fn,F_t,uv,w=towel(-.42,.42,2.9,1.);fitted(fn,F_t,uv,w,22)
fn,F_t,uv,w=towel(2.05,.36,2.7,2.2);fitted(fn,F_t,uv,w,23)
# neck opening: the pad shell under the collar, and a neck roll
nl=[v for v in bvJ if JL[v,1]>8.0 and abs(JL[v,0])<1.6];an=np.arctan2(JL[nl,0],JL[nl,2]);nl=np.array(nl)[np.argsort(an)];n=len(nl)
def yoke(k):
    X=JT[k][nl]
    for _ in range(3):X=(np.roll(X,1,0)+2*X+np.roll(X,-1,0))/4
    X=np.stack([X,(-np.roll(X,1,0)+9*X+9*np.roll(X,-1,0)-np.roll(X,-2,0))/16],1).reshape(-1,3);c=X.mean(0);u=(X-c)*[1,0,1];r=np.linalg.norm(u,axis=1,keepdims=True);u/=r;return np.concatenate([X-u*.02+[0,-.05,0],X-u*.05+[0,-.015,0],X-u*.13+[0,-.04,0],X-u*.17+[0,-.14,0],X-u*.12+[0,-.8,0]])
n*=2;wy=np.tile(np.repeat(jw[nl],2,0),(5,1));V=yoke('base');Fy=gear.grid(n,5,True);q=V[Fy[n+2]];
if np.cross(q[1]-q[0],q[2]-q[0])[1]<0:Fy=[f[::-1] for f in Fy]
fitted(yoke,Fy,np.array([[i/n,j/4] for j in range(5) for i in range(n)]),wy,24)
def roll(k):
    d=J('neck01',k)[0]-J('neck01')[0];p=[[np.sin(a)*1.12,8.98+.18*max(0,-np.cos(a)),.12-1.0*np.cos(a-np.pi)] for a in np.linspace(.75,2*np.pi-.75,9)];p=np.array(p)+d;return gear.tube(p,[.12,.24,.27,.27,.27,.24,.12],10,sub=3)
V,Fr,uv=roll('base');w=np.zeros((len(V),len(BL)));w[:,ix('chest')]=.8;w[:,ix('neck')]=.2;fitted(lambda k:roll(k)[0],Fr,uv,w,25)
# locs and long hair falling out of the back of the helmet
rng=np.random.default_rng(4)
def strand(k,az0,y0,ln,sd,r0,out):
    H=HA(k)-HA('base')+OH;p=np.array([np.sin(az0)*.86,y0,.30+np.cos(az0)*1.05])+H;bvv=surf(k)[1];pts=[p.copy()];v=np.array([np.sin(az0)*.25,-1,np.cos(az0)*.28]);seg=ln/7
    for i in range(7):
        v=v*np.array([.55,1,.55])+np.array([.09*np.sin(sd*7+i),0,.06*np.cos(sd*5+i)]);v/=np.linalg.norm(v);p=p+v*seg
        for _ in range(2):
            c,nn,_,dist=bvv.find_nearest(Vector(p));dv=p-np.array(c);inside=dv@np.array(nn)<0
            if inside or dist<r0+out:p=np.array(c)+np.array(nn)*(r0+out)
        pts.append(p.copy())
    return pts
def hairset(N,az,ln,r0,part,seg,sub):
    for i in range(N):
        a=az*(2*(i+.5)/N-1)+np.pi+rng.uniform(-.06,.06);y0=10.12+rng.uniform(-.12,.10)-.12*abs(np.cos(a-np.pi)-1);L=ln*rng.uniform(.8,1.08);sd=rng.uniform(0,9);o=.02+rng.uniform(0,.12);rr=r0*rng.uniform(.85,1.15)
        fn=lambda k:gear.tube(strand(k,a,y0,L*(.38 if k=='locS' else 1),sd,rr,o),[rr*.9,rr,rr,rr*1.05,rr,rr*.95,rr*.8,rr*.45],seg,sub=sub)
        V,Fh,uv=fn('base');s_=uv[:,1];w=np.zeros((len(V),len(BL)));t=gs(.05,.75,s_);w[:,ix('head')]=1-t;w[:,ix('neck')]=t*(1-t);w[:,ix('chest')]=t*t;pt=np.zeros((len(V),4));pt[:,0]=np.clip(s_,.004,1);pt[:,1]=0;Q.add(np.stack([fn(k)[0] for k in KS],1),w,part,pt,Fh,[[(float(uv[q,0]),float(uv[q,1])) for q in f] for f in Fh],np.c_[np.zeros(len(V)),np.zeros(len(V)),np.zeros(len(V)),np.full(len(V),i%16/16)])
hairset(17,1.35,2.9,.085,26,5,2);hairset(34,1.42,3.2,.10,27,4,1)
print('gear',time.time()-t0,'verts',Q.n)
# ---------------- helmet-off hair from the MakeHuman community set
HR=[]
for hi,(nm,tx) in enumerate((('afro01','afro_diffuse'),('short01','short01_diffuse'),('short02','short02_diffuse'),('long01','long01_diffuse'))):
    d='/home/claude/src/hair/%s/'%nm;sc={};rows=[];on=False
    for l in open(d+nm+'.mhclo'):
        q=l.split()
        if on and q and q[0][0].isdigit() and len(q) in(1,9):rows.append([float(x) for x in q])
        elif q and q[0] in('x_scale','y_scale','z_scale'):sc[q[0][0]]=(int(q[1]),int(q[2]),float(q[3]))
        elif q and q[0]=='verts':on=True

    def pos(V):
        s_=[abs(V[sc[c][0]][i]-V[sc[c][1]][i])/sc[c][2] for i,c in enumerate('xyz')];o=[]
        for q in rows:o.append(V[int(q[0])] if len(q)==1 else V[int(q[0])]*q[3]+V[int(q[1])]*q[4]+V[int(q[2])]*q[5]+np.array(q[6:9])*s_)
        return np.array(o)
    vt=[];Fh=[];Uh=[]
    for l in open(d+nm+'.obj'):
        if l.startswith('vt '):vt.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('f '):a=[q.split('/') for q in l.split()[1:]];Fh.append([int(q[0])-1 for q in a]);Uh.append([tuple(np.array(vt[int(q[1])-1])%1.0001*[.5,.5]+[.5*(hi%2),.5*(hi//2)]) for q in a])
    Bk=np.stack([pos(WV[k]) for k in KS],1);n=Bk.shape[0];y=Bk[:,0,1];w=np.zeros((n,len(BL)));t=gs(9.9,8.6,y);w[:,ix('head')]=1-t;w[:,ix('neck')]=t*.6;w[:,ix('chest')]=t*.4;HR.append((hi,n));Q.add(Bk,w,30+hi,None,Fh,Uh)
print('nan',np.isnan(np.concatenate(Q.B)).sum(),[(p_,len(b_)) for p_,b_ in zip([int(np.min(a)) for a in Q.part],Q.B) if np.isnan(b_).any()])
print('hair',HR,'total',Q.n,time.time()-t0)
pickle.dump(dict(B=np.concatenate(Q.B),WW=np.concatenate(Q.Wt).astype('f4'),PA=np.concatenate(Q.part).astype(int),PT=np.concatenate(Q.pat),HM=np.concatenate(Q.hm),F=Q.F,UV=Q.UV,KS=KS,NM=NM,BL=BL,JP=JP,JT=JT,PTT=PT),open('/tmp/gen.pkl','wb'))

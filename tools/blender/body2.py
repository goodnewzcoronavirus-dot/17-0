# The body. Real tape measurements drive every region; the sculpt only supplies the surface character.
import numpy as np, mh, json
import cloth as C
from cloth import V0,F,G,BF,NB,WM,BN,grp,normals
AN=json.load(open('/home/claude/an/fit.json'));INCH=2.54
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def want(hin,lb,s=0):
    h=np.log(hin*2.54/AN['h']);w=np.log(lb/2.2046/AN['w']);return {k:float(np.exp(c[0]+c[1]*h+c[2]*w+c[3]*s*AN['sd'])) for k,c in AN['f'].items()}
A=mh.A;Tt=mh.T;M='measure/measure-'
def B(mix,arms=0,legs=0,v=0,prop=.4,hgt=.3,race=(.6,.4),x={}):return mh.build(V0,mix,{'african':race[0],'caucasian':race[1]},{**mh.ARMS(arms),**mh.LEGS(legs),Tt+'torso-vshape-incr':v,**x},prop,hgt)
SKILL=B({'maxmuscle-averageweight':.85,'averagemuscle-averageweight':.15},.45,.55,.4,1)
BIG=B({'averagemuscle-maxweight':.62,'maxmuscle-maxweight':.38},.15,.2,0,.25,x={'neck/neck-double-incr':.5,'head/head-fat-incr':.7,A+'*-upperarm-fat-incr':.35,A+'*-upperleg-fat-incr':.25})
class _N:
    # neighbour sum without scipy
    def __init__(s):
        e=np.unique(np.sort(np.concatenate([np.array(BF)[:,[i,(i+1)%4]] for i in range(4)]),1),axis=0);s.a=np.r_[e[:,0],e[:,1]];s.b=np.r_[e[:,1],e[:,0]];o=np.argsort(s.a,kind='stable');s.a,s.b=s.a[o],s.b[o];s.st=np.flatnonzero(np.r_[True,s.a[1:]!=s.a[:-1]]);s.ids=s.a[s.st]
    def __matmul__(s,Q):R=np.zeros_like(Q);R[s.ids]=np.add.reduceat(Q[s.b],s.st,axis=0);return R
NBR=_N();DEG=np.maximum(np.bincount(NBR.a,minlength=NB),1)[:,None].astype('f4')
def _soft(V,sel,it):
    Q=V[:NB].copy()
    for _ in range(it):Q=Q*(1-sel[:,None]*.5)+(NBR@Q)/DEG*sel[:,None]*.5
    V=V.copy();V[:NB]=Q;return V
def Jt(V,n,e='head'):return mh.joint(V,mh.SK['bones'][n][e])
def frame(V):
    f={}
    for s in 'LR':f[s]=dict(sh=Jt(V,'upperarm01.'+s),el=Jt(V,'lowerarm01.'+s),wr=Jt(V,'wrist.'+s),hp=Jt(V,'upperleg01.'+s),kn=Jt(V,'lowerleg01.'+s),an=Jt(V,'foot.'+s))
    return f
_y,_x,_z=BIG[:NB,1],np.abs(BIG[:NB,0]),BIG[:NB,2]
import os as _o
if _o.path.exists('/tmp/w2/bigs.npy'):BIG=np.load('/tmp/w2/bigs.npy')
else:BIG=_soft(BIG,np.clip(1.5*np.exp(-((_y-6.55)/.62)**2-((_x-.85)/.6)**2),0,1)*ss(.3,1.,_z),2500);np.save('/tmp/w2/bigs.npy',BIG)
# a lineman's middle: rounder low belly, soft lower back
_t=1-np.clip(C.arm['L'][:NB]+C.arm['R'][:NB],0,1);_b=np.where(_y>3.9,np.exp(-((_y-3.9)/1.5)**2),np.exp(-((_y-3.9)/.75)**2))*_t*ss(-.2,.9,_z);BIG[:NB,2]+=_b*.42;BIG[:NB,1]-=_b*.10
armw={s:C.arm[s] for s in 'LR'};legw={s:C.leg[s] for s in 'LR'}
def chain(P,a,b,c):
    # position along a two bone limb (0 root, 1 middle, 2 end) and the nearest axis point
    d=b-a;e=c-b;t1=((P-a)@d)/(d@d);t2=((P-b)@e)/(e@e);n=d/np.linalg.norm(d)+e/np.linalg.norm(e);low=((P-b)@n)>0
    u=np.where(low,1+np.clip(t2,0,None),np.minimum(t1,1));q=np.where(low[:,None],b+np.clip(t2,0,None)[:,None]*e,a+np.minimum(t1,1)[:,None]*d);return u,q
def tent(u,pts):return np.interp(u,[p[0] for p in pts],[p[1] for p in pts])
def tsm(u,pts):
    r=np.zeros_like(u)
    for (a,x),(b,y) in zip(pts[:-1],pts[1:]):
        m=(u>=a)&(u<=b);r[m]=x+(y-x)*ss(a,b,u[m])
    r[u<pts[0][0]]=pts[0][1];r[u>pts[-1][0]]=pts[-1][1];return r
class Fields:
    # unit offsets for each region, for a given sculpt
    def __init__(s,V):
        s.V=V;f=frame(V);s.f=f;n=len(V);D={};X=V;torso=1-np.clip(sum(np.r_[armw[q][:NB],np.zeros(n-NB)] for q in 'LR'),0,1);y,x,z=X[:,1],X[:,0],X[:,2]
        body=np.r_[np.ones(NB),np.zeros(n-NB)];s.torso=torso
        ya,yc,yw,yh=f['L']['sh'][1],None,None,None
        hy=f['L']['hp'][1];s.y=dict(neck=9.35,chest=6.45,under=5.4,waist=3.55,hip=hy-.15);Y=s.y
        legm=np.r_[np.clip(sum(legw[q][:NB] for q in 'LR'),0,1),np.zeros(n-NB)]
        t=torso*body
        ch=tsm(y,[(Y['waist'],0),(Y['under'],.62),(Y['chest'],1),(8.0,.55),(8.75,0)])*t;wa=tsm(y,[(Y['hip']-.1,0),(Y['waist']-.75,.72),(Y['waist'],1),(Y['under'],.42),(Y['chest'],0)])*t;hi=tsm(y,[(Y['hip']-3.0,0),(Y['hip'],1),(Y['waist'],0)])*t
        def vec(i,v):
            o=np.zeros_like(X);o[:,i]=v;return o
        D['chX']=vec(0,x*ch);D['chZ']=vec(2,(z+.42)*ch);D['waX']=vec(0,x*wa);D['waZ']=vec(2,(z+.55)*wa)
        # hips widen as a whole: thighs move out with them, joints included
        out=np.sign(x)*ss(.15,1.1,np.abs(x))*tsm(y,[(-9,1),(hy-.5,1),(Y['waist'],0)])*(np.abs(x)<9)*(1-np.r_[np.clip(armw['L'][:NB]+armw['R'][:NB],0,1),np.zeros(n-NB)])
        nh=np.arange(n)>=NB;out[nh]=(np.sign(x)*ss(.15,1.1,np.abs(x))*tsm(y,[(-9,1),(hy-.5,1),(Y['waist'],0)])*(y<4.2)*(np.abs(x)<3.2))[nh]
        D['hiX']=vec(0,x*hi*.55)+vec(0,out*.62);D['hiZ']=vec(2,np.where(z<0,1.15,.5)*(z-.1)*hi)
        nk=grp('neck01','neck02','neck03')[:NB];nkf=np.r_[nk,np.zeros(n-NB)];nk2=tsm(y,[(8.2,0),(8.95,.75),(9.35,1),(9.75,.8),(10.35,0)])*t*(np.abs(x)<1.7);c0=Jt(V,'neck01');c1=Jt(V,'head');k=np.clip((y-c0[1])/(c1[1]-c0[1]),0,1);cz=c0[2]+(c1[2]-c0[2])*k+.12
        D['neck']=vec(0,x*nk2)+vec(2,(z-cz)*nk2)
        # traps and shoulder girdle
        tr=tsm(y,[(7.6,0),(8.45,1),(9.0,.6),(9.6,0)])*np.exp(-((np.abs(x)-.95)/.62)**2)*t;D['trap']=vec(1,tr*.5)+vec(2,-tr*.22)
        sx=np.sign(x)*ss(.55,1.95,np.abs(x))*np.where(nh,(y>5.0)&(np.abs(x)>1.2),1)*np.where(nh,1,np.clip(tsm(y,[(5.6,0),(7.4,1)])*t+(1-t),0,1));D['shX']=vec(0,sx)
        for nm in('thU','thL','kne','cal','ank','del','bic','elb','for','wri','han'):D[nm]=np.zeros_like(X)
        s.u={}
        for q,sg in(('L',1),('R',-1)):
            g=f[q];lw=np.r_[legw[q][:NB],np.zeros(n-NB)];sd=(x*sg>0);u,ax=chain(X,g['hp'],g['kn'],g['an']);r=X-ax;s.u['leg'+q]=u;lw=np.where(sd,np.maximum(lw,ss(hy+.2,hy-1.0,y)*body*t),0)
            # keep the inner thigh from crossing the midline
            for nm,p in(('thU',[(-.12,0),(.12,1),(.35,.95),(.82,0)]),('thL',[(.35,0),(.80,1),(1.0,.35),(1.08,0)]),('kne',[(.82,0),(1.0,1),(1.12,0)]),('cal',[(1.02,0),(1.27,1),(1.45,.85),(1.9,0)]),('ank',[(1.45,0),(1.88,1),(1.97,.3),(2.0,0)])):
                w=tsm(u,p)*lw;D[nm]+=r*w[:,None]*[1,.12,1]
            aw=np.r_[armw[q][:NB],np.zeros(n-NB)];u,ax=chain(X,g['sh'],g['el'],g['wr']);r=X-ax;s.u['arm'+q]=u
            for nm,p in(('del',[(-.4,.7),(.1,1),(.34,.6),(.55,0)]),('bic',[(.12,0),(.42,.95),(.62,1),(.98,.18),(1.05,0)]),('elb',[(.8,0),(1.0,1),(1.14,0)]),('for',[(1.0,.0),(1.2,1),(1.4,.9),(1.92,0)]),('wri',[(1.45,0),(1.93,1),(2.03,.6),(2.12,0)]),('han',[(1.98,0),(2.12,1),(9,1)])):
                w=tsm(u,p)*aw;D[nm]+=(X-(g['wr'] if nm=='han' else ax))*w[:,None]
        # no field may leave a step in the skin
        for nm in D:
            Q=D[nm][:NB].astype('f4')
            for _ in range(26 if nm in('chX','chZ','waX','waZ','hiX','hiZ','trap','shX') else 7):Q=.5*Q+.5*(NBR@Q)/DEG
            D[nm]=np.r_[Q,D[nm][NB:]]
        s.D=D
# ---- tape measures: a plane through a set of faces, hull perimeter like a tape pulled snug
FQ=np.array(BF)
E_=np.unique(np.sort(np.concatenate([FQ[:,[0,1]],FQ[:,[1,2]],FQ[:,[2,3]],FQ[:,[3,0]]]),1),axis=0)
def hull(P):
    P=P[np.lexsort((P[:,1],P[:,0]))]
    def half(P):
        h=[]
        for p in P:
            while len(h)>1 and (h[-1][0]-h[-2][0])*(p[1]-h[-2][1])-(h[-1][1]-h[-2][1])*(p[0]-h[-2][0])<=0:h.pop()
            h.append(p)
        return h
    a=half(P);b=half(P[::-1]);return np.array(a[:-1]+b[:-1])
class Tape:
    def __init__(s,V,c,d,sel):
        d=np.asarray(d,float);d=d/np.linalg.norm(d);k=(V[:NB]-c)@d;e=E_[sel[E_[:,0]]&sel[E_[:,1]]];a,b=k[e[:,0]],k[e[:,1]];m=(a*b)<0;s.e=e[m];s.t=(a/(a-b))[m];u=np.cross(d,[0,0,1.]);u/=max(np.linalg.norm(u),1e-9);s.u=u;s.v=np.cross(d,u)
    def pts(s,V):p=V[s.e[:,0]]*(1-s.t)[:,None]+V[s.e[:,1]]*s.t[:,None];return np.c_[p@s.u,p@s.v]
    def girth(s,V):h=hull(s.pts(V));return np.linalg.norm(h-np.roll(h,-1,0),axis=1).sum()
    def wide(s,V):p=s.pts(V);return np.ptp(p[:,0]),np.ptp(p[:,1])
def tapes(V,Fl):
    f=Fl.f;tor=(Fl.torso[:NB]>.5);T={};Y=Fl.y;up=np.array([0,1.,0]);noleg=tor
    T['chest']=Tape(V,np.array([0,Y['chest'],0]),up,tor);T['waist']=Tape(V,np.array([0,Y['waist'],0]),up,tor);T['hip']=Tape(V,np.array([0,Y['hip'],0]),up,tor);
    c0,c1=Jt(V,'neck01'),Jt(V,'head');T['neck']=Tape(V,c0+(c1-c0)*.45,c1-c0,tor&(np.abs(V[:NB,0])<1.6)&(V[:NB,1]>8.0))
    g=f['L'];lg=(legw['L'][:NB]>.35)|((V[:NB,0]>0)&(V[:NB,1]<g['hp'][1]-.3));d=g['kn']-g['hp'];e=g['an']-g['kn']
    T['thigh']=Tape(V,g['hp']+d*.20,np.array([0,1.,0]),lg&(V[:NB,0]>-.02));T['lthigh']=Tape(V,g['hp']+d*.83,d,lg);T['knee']=Tape(V,g['kn'],d,lg);T['calf']=Tape(V,g['kn']+e*.30,e,lg);T['ankle']=Tape(V,g['kn']+e*.88,e,lg)
    am=armw['L'][:NB]>.5;d=g['el']-g['sh'];e=g['wr']-g['el'];T['bicep']=Tape(V,g['sh']+d*.60,d,am);T['elbow']=Tape(V,g['el'],d,am);T['forearm']=Tape(V,g['el']+e*.20,e,am);T['wrist']=Tape(V,g['el']+e*.97,e,am)
    return T
def measure(V,T,z):
    m={k:t.girth(V[:NB])*10*z for k,t in T.items()}
    for k in('chest','waist','hip'):m[k+'W'],m[k+'D']=[q*10*z for q in T[k].wide(V[:NB])]
    x=V[:NB,0];y=V[:NB,1];m['shoulder']=np.ptp(x[(y>6.6)&(np.abs(x)<3.4)&((C.arm['L'][:NB]+C.arm['R'][:NB])>.3)&(SLV_[:NB]<.42)])*10*z;return m
SLV_=np.zeros(len(V0))
# listed targets. Football linemen carry more of the same weight in shoulders, arms, thighs and seat, less at the waist than soldiers do.
def goals(hin,lb,s=-1.2,ath=1.):
    w=want(hin,lb,s);k=lambda v,p:v*(1+p*ath);return dict(neck=k(w['neckcircumference'],.03),chest=k(w['chestcircumference'],.02),chestW=k(w['chestbreadth'],.10),waist=w['waistcircumference'],waistW=w['waistbreadth'],hip=k(w['buttockcircumference'],.01),hipW=w['hipbreadth'],thigh=k(w['thighcircumference'],.0),lthigh=w['lowerthighcircumference'],calf=w['calfcircumference'],ankle=w['anklecircumference'],bicep=k(w['bicepscircumferenceflexed'],-.01),forearm=w['forearmcircumferenceflexed'],wrist=w['wristcircumference'],shoulder=k(w['bideltoidbreadth'],.03),knee=w['calfcircumference']*.97,elbow=w['forearmcircumferenceflexed']*.96)
def height(V):return V[:NB,1].max()-V[:NB,1].min()
KEY=dict(neck='neck',chest='chZ',chestW='chX',waist='waZ',waistW='waX',hip='hiZ',hipW='hiX',thigh='thU',lthigh='thL',calf='cal',ankle='ank',bicep='bic',forearm='for',wrist='wri',shoulder='shX',knee='kne',elbow='elb')
def solve(V,hin,lb,s=-1.2,ath=1.,it=16,ex={'trap':1.15}):
    global SLV_
    Fl=Fields(V);SLV_=np.minimum(np.where(V[:,0]>0,Fl.u['armL'],Fl.u['armR']),9);T=tapes(V,Fl);G_=goals(hin,lb,s,ath);w={k:0. for k in Fl.D};w.update(ex);z=hin*2.54/10/height(V)
    P=lambda w:V+sum(w[k]*Fl.D[k] for k in w if w[k])
    for i in range(it):
        X=P(w);m=measure(X,T,z)
        for k,q in KEY.items():
            e=(G_[k]-m[k])
            if q=='shX':w[q]+=e/(20*z)*.9
            elif q in('hiX',):w[q]+=e/m[k]*1.0
            elif q in('chZ','waZ','hiZ'):w[q]+=e/m[k]*1.6
            else:w[q]+=e/m[k]*.95
        w['han']=w['wri']*.6+.06;w['del']=w['bic']*.8
    X=P(w);return X,w,measure(X,T,z),G_,z,Fl,T

def char(lb,hin):
    # sculpt between the lean skill body and the lineman body
    bmi=lb*703/hin**2;t=np.clip((bmi-26)/(37.5-26),0,1.12);return SKILL+(BIG-SKILL)*t

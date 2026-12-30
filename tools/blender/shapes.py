# every body control as a full target body, measured against the guard the uniform was cut for
import os,json,numpy as np, mh
import body2 as B2
from cloth import *
from body2 import SKILL,BIG,Fields,tapes,ss,A,Tt,M
UNIT=dict(chX=.12,chZ=.25,waX=.12,waZ=.30,hiX=.12,hiZ=.25,neck=.14,trap=.5,shX=.35,thU=.12,thL=.12,kne=.12,cal=.12,ank=.12,bic=.14,elb=.12,wri=.12)
FL=Fields(P);D_=FL.D;D_['bic']=D_['bic']+.8*D_['del'];D_['wri']=D_['wri']+.6*D_['han'];D_['for']=D_['for'];UNIT['for']=.14
def plus(d,w=1):
    V=P.copy()
    for k,x in d.items():
        for s in('lr' if '*' in k else 'l'):mh.add(V,k.replace('*',s),x*w)
    return V
def belly():
    V=P.copy();y,x,z=V[:,1],V[:,0],V[:,2];t=FL.torso;th=np.arctan2(x,z+.1);c=np.cos(th);up=np.where(y>3.75,np.exp(-((y-3.75)/1.45)**2),np.exp(-((y-3.75)/.62)**2))*t*(np.abs(x)<2.9);fr=ss(-.2,.8,c);sd=np.exp(-((np.abs(th)-1.4)/.6)**2)
    V[:,2]+=up*fr**.7*.62;V[:,0]+=np.sin(th)*up*(fr*.22+sd*.34);V[:,1]-=up*(fr*.16+sd*.08);return V
def asym():
    V=P.copy();x,y=P[:,0],P[:,1];w=ss(4.5,8.2,y);V[:,1]-=w*np.tanh(x*.55)*.17;V[:,0]+=ss(4,7,y)*.07;V[:,2]+=w*np.tanh(x*.5)*.12;return V
sk=dict(mix={'maxmuscle-averageweight':.85,'averagemuscle-averageweight':.15},arms=.45,legs=.55,v=.4,prop=1)
TB={'lean':P+(SKILL-BIG)}
TB.update({k:P+u*D_[k] for k,u in UNIT.items()})
TB.update({'belly':belly(),'legL':plus({A+'upperlegs-height-incr':.6,A+'lowerlegs-height-incr':.6}),'armL':plus({M+'upperarm-length-incr':.6,M+'lowerarm-length-incr':.6}),'face':P+B2.B(**sk,race=(1.15,-.15))-B2.B(**sk),'jaw':plus({'head/head-square':.7,'head/head-scale-horiz-incr':.3,'head/head-fat-incr':.3}),'asym':asym()})
def export(path):
    f=FL.f['L'];g=f;B2.SLV_=np.minimum(np.where(P[:,0]>0,FL.u['armL'],FL.u['armR']),9);T=tapes(P,FL);K=list(TB);o={'keys':K,'fit':B2.AN,'map':{k:v for k,v in B2.KEY.items()},'tape':{}}
    for n,t in T.items():
        b=t.pts(P[:NB]);an=np.arctan2(b[:,1]-b[:,1].mean(),b[:,0]-b[:,0].mean());q=np.argsort(an);q=q[np.linspace(0,len(q)-1,min(len(q),44)).astype(int)];d={k:(t.pts(TB[k][:NB])-b)[q].round(4).ravel().tolist() for k in K};o['tape'][n]={'b':b[q].round(4).ravel().tolist(),'d':{k:v for k,v in d.items() if max(map(abs,v))>.002}}
    x,y=P[:NB,0],P[:NB,1];s=np.flatnonzero((y>6.6)&(np.abs(x)<3.4)&(arm['L'][:NB]+arm['R'][:NB]>.3)&(B2.SLV_[:NB]<.42));l=s[np.argsort(x[s])];l=np.r_[l[:14],l[-14:]];o['sh']={'b':x[l].round(4).tolist(),'d':{k:(TB[k][l,0]-x[l]).round(4).tolist() for k in K if np.abs(TB[k][l,0]-x[l]).max()>.002}}
    hd=np.argmax(P[:NB,1]);an=lambda V:mh.joint(V,mh.SK['bones']['foot.L']['head'])[1];o['h0']=float(P[hd,1]-an(P)+.88);o['dh']={k:round(float((TB[k][hd,1]-an(TB[k]))-(P[hd,1]-an(P))),4) for k in K};json.dump(o,open(path,'w'),separators=(',',':'));print('tapes',{n:len(v['b'])//2 for n,v in o['tape'].items()},os.path.getsize(path))
if __name__=='__main__':export('/tmp/cal.json')

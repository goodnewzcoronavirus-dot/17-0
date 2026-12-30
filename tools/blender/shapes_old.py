# every body control as a full target body, measured against the base build the clothes were cut for
import numpy as np, mh
from cloth import *   # P (base), W, WM, J, armt, legt, arm, leg, NB, BF ...
A=mh.A;Tt=mh.T;M='measure/measure-'
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
SK=dict(mix={'maxmuscle-averageweight':.85,'averagemuscle-averageweight':.15},arms=.45,legs=.55,v=.4,prop=1,hgt=.3,race=(.6,.4),x={})
def B(**k):
    q={**SK,**k};ex={**mh.ARMS(q['arms']),**mh.LEGS(q['legs']),Tt+'torso-vshape-incr':q['v'],**q['x']}
    return mh.build(V0,q['mix'],{'african':q['race'][0],'caucasian':q['race'][1]},ex,q['prop'],q['hgt'])
def plus(d,w=1):
    V=P.copy()
    for k,x in d.items():
        for s in('lr' if '*' in k else 'l'):mh.add(V,k.replace('*',s),x*w)
    return V
def belly(V0_):
    V=V0_.copy();y,x,z=V[:,1],V[:,0],V[:,2];t=1-np.clip(sum((arm[s][:] if len(arm[s])==len(V) else np.r_[arm[s],np.zeros(len(V)-len(arm[s]))]) for s in 'LR'),0,1)
    th=np.arctan2(x,z-.1);c=np.cos(th)
    up=np.where(y>4.35,np.exp(-((y-4.35)/1.55)**2),np.exp(-((y-4.35)/.62)**2))*t*(np.abs(x)<2.6)
    fr=ss(-.25,.75,c);sd=np.exp(-((np.abs(th)-1.45)/.6)**2);bk=ss(-.4,-1,c)
    V[:,2]+=up*(fr**.7)*.74;V[:,0]+=np.sin(th)*up*(fr*.34+sd*.46);V[:,1]-=up*(fr*.10+sd*.10);V[:,2]-=up*bk*.12
    # upper body follows a little: soft chest and back
    ch=np.exp(-((y-7.05)/.55)**2)*np.exp(-((np.abs(x)-.95)/.6)**2)*ss(.3,1.,z)*t;V[:,2]+=ch*.34;V[:,1]-=ch*.16
    return V
def asym():
    V=P.copy();x,y=P[:,0],P[:,1];w=ss(4.5,8.2,y);V[:,1]-=w*np.tanh(x*.55)*.17;V[:,0]+=ss(4,7,y)*.07;V[:,2]+=w*np.tanh(x*.5)*.12;return V
fat={A+'*-upperarm-fat-incr':.55,A+'*-lowerarm-fat-incr':.45,A+'*-upperleg-fat-incr':.45,A+'*-lowerleg-fat-incr':.35,'neck/neck-double-incr':.8,'head/head-fat-incr':.8}
TG={
 'soft':lambda:B(mix={'averagemuscle-averageweight':1},arms=0,legs=.1,v=0,prop=.35,x={'stomach/stomach-tone-decr':.7}),
 'lean':lambda:B(mix={'maxmuscle-minweight':.45,'averagemuscle-minweight':.55},arms=.1,legs=.15,v=.25),
 'heavy':lambda:B(mix={'averagemuscle-maxweight':.8,'maxmuscle-maxweight':.2},arms=.1,legs=.2,v=0,prop=.2,x={**fat,'stomach/stomach-tone-decr':1,'neck/neck-scale-horiz-incr':.4}),
 'thick':lambda:B(mix={'maxmuscle-maxweight':1},arms=.7,legs=.7,v=.15,prop=.6,x={'neck/neck-scale-horiz-incr':.8,'neck/neck-scale-depth-incr':.6}),
 'belly':lambda:belly(P),
 'frame':lambda:plus({M+'shoulder-dist-incr':.8,Tt+'torso-scale-horiz-incr':.45,Tt+'torso-muscle-dorsi-incr':.5}),
 'arms':lambda:plus({A+'*-upperarm-muscle-incr':.9,A+'*-lowerarm-muscle-incr':.7,A+'*-upperarm-fat-incr':.4,A+'*-lowerarm-fat-incr':.3}),
 'legs':lambda:plus({A+'*-upperleg-muscle-incr':.8,A+'*-lowerleg-muscle-incr':.9,A+'*-upperleg-fat-incr':.5}),
 'glute':lambda:plus({'buttocks/buttocks-volume-incr':1.,'hip/hip-scale-horiz-incr':.5,'hip/hip-scale-depth-incr':.35}),
 'neck':lambda:plus({'neck/neck-scale-horiz-incr':1,'neck/neck-scale-depth-incr':.8,'neck/neck-scale-vert-decr':.6}),
 'legL':lambda:plus({A+'upperlegs-height-incr':.6,A+'lowerlegs-height-incr':.6}),
 'armL':lambda:plus({M+'upperarm-length-incr':.6,M+'lowerarm-length-incr':.6}),
 'face':lambda:B(race=(1.15,-.15)),
 'jaw':lambda:plus({'head/head-square':.7,'head/head-scale-horiz-incr':.3,'head/head-fat-incr':.3,'chin/chin-width-incr':.6}),
 'asym':asym}
import os
for k in list(TG):pass
if not os.path.exists(mh.D+'targets/chin/chin-width-incr.target'):TG['jaw']=lambda:plus({'head/head-square':.7,'head/head-scale-horiz-incr':.3,'head/head-fat-incr':.3})
def vol(V):
    v=0.
    for f in BF:
        p=V[f];v+=np.dot(p[0],np.cross(p[1],p[2]))+np.dot(p[0],np.cross(p[2],p[3]))
    return v/6*.001*1000 # litres (dm3)
TR=np.array([[f[0],f[1],f[2]] for f in BF]+[[f[0],f[2],f[3]] for f in BF])
def volq(V):p=V[TR];return abs(np.einsum('ij,ij->i',p[:,0],np.cross(p[:,1],p[:,2])).sum()/6)
TB={k:f() for k,f in TG.items()}

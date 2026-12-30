# volume and height of any blend: an exact cubic, fitted here so the game can solve a listed weight
import sys;sys.path.insert(0,'.');from shapes import *
import json
K=list(TB);D={k:TB[k][:NB]-P[:NB] for k in K};rng=np.random.default_rng(1)
hd=np.argmax(P[:NB,1]);ft=np.argmin(P[:NB,1]);hi=P[hd,1];lo=J('foot.L')[0][1]
h={k:float(TB[k][hd,1]-hi) for k in K};f0=J('foot.L')[0][1]
f={k:float((mh.joint(TB[k],mh.SK['bones']['foot.L']['head']))[1]-f0) for k in K}
R=[];Y=[];rg={'soft':(0,1),'lean':(0,1.2),'heavy':(0,1.7),'thick':(0,1.3),'belly':(-.1,1.4)}
for _ in range(900):
    w=np.array([rng.uniform(*rg.get(k,(-.8,1.2)))*(rng.random()<.75) for k in K]);V=P[:NB]+sum(a*D[k] for a,k in zip(w,K));R.append(w);Y.append(volq(V))
R=np.array(R);Y=np.array(Y);iu=np.triu_indices(len(K));A_=np.c_[np.ones(len(R)),R,R[:,iu[0]]*R[:,iu[1]]];c,*_=np.linalg.lstsq(A_,Y,rcond=None);e=A_@c-Y;print('fit error L',np.abs(e).max(),e.std(),'base',c[0])
json.dump({'k':K,'v':c.round(4).tolist(),'h0':float(hi-f0+.88),'dh':[round(h[k]-f[k],4) for k in K]},open('/tmp/cal.json','w'))

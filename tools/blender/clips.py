import sys;sys.path.insert(0,'.');from mocap import *
from scipy.spatial.transform import Rotation as Ro,Slerp
import mocap
_w=mocap.world
def head(R):h=R[:,:,2];return np.arctan2(h[:,0],h[:,2])
def ry(a):c,s=np.cos(a),np.sin(a);o=np.ones_like(a);z=o*0;return np.moveaxis(np.array([[c,z,s],[z,o,z],[-s,z,c]]),-1,0)
cache={}
def get(c,fps):
    if (c,fps) not in cache:
        mocap.world=lambda q:_w(q,fps);cache[(c,fps)]=retarget(c)
    W,r=cache[(c,fps)];return {k:v.copy() for k,v in W.items()},r.copy()
def reorient(W,root,a0):
    M=ry(np.full(len(root),-a0));W={k:M@v for k,v in W.items()};root=np.einsum('fij,fj->fi',M,root);return W,root
def ground(W,root):
    X=fk(W,root);f=np.minimum.reduce([X[k][:,1] for k in('ttL','ttR')]+[X['foot'+s][:,1]-.06 for s in 'LR']);return X,f
SOLE=.02
def sm(a,k):
    if k<1:return a
    p=np.pad(a,((k,k),)+((0,0),)*(a.ndim-1),mode='edge');ker=np.hanning(2*k+3)[1:-1];ker/=ker.sum();return np.stack([np.convolve(p[:,i],ker,'valid') for i in range(a.shape[1])],1)
def rs(m,t):  # resample rotation track
    r=Ro.from_matrix(m);return Slerp(np.arange(len(m)),r)(np.clip(t,0,len(m)-1))
OUT={};B=bytearray()
def emit(n,W,root,fps,loop,extra={}):
    N=len(root);q=np.zeros((N,len(CB),4))
    for i,b in enumerate(CB):
        L=W[b] if CP[b] is None else np.swapaxes(W[CP[b]],1,2)@W[b];r=Ro.from_matrix(L).as_quat()
        for k in range(1,N):
            if r[k]@r[k-1]<0:r[k]*=-1
        q[:,i]=r
    while len(B)%4:B.append(0)
    o=len(B);B.extend(np.round(q*32767).astype('i2').tobytes());o2=len(B);B.extend(np.round(root*4000).clip(-32767,32767).astype('i2').tobytes())
    OUT[n]=dict(n=N,fps=fps,loop=int(loop),q=o,r=o2,**extra);print(n,N,round(N/fps,2),extra)
def cyc(n,c,a,b,fr=32,lat=False,minT=.4,maxT=1.6,face=None):
    fps=120;W,root=get(c,fps);a*=4;b=min(b*4,len(root));W={k:v[a:b] for k,v in W.items()};root=root[a:b]
    d=root[-1]-root[0];hd=np.arctan2(d[0],d[2]);fh=np.unwrap(head(W['hips'])).mean();W,root=reorient(W,root,fh if lat or face else hd)
    X=fk(W,root);H=np.concatenate([X[k]-root for k in('footL','footR','handL','handR','shinL','shinR')],1)
    best=(1e9,0,0);n_=len(root)
    for T in range(int(minT*fps),min(int(maxT*fps),n_-6),2):
        for s in range(0,n_-T-4,3):
            e=np.abs(H[s]-H[s+T]).mean()+np.abs((H[s+4]-H[s])-(H[s+T+4 if s+T+4<n_ else -1]-H[s+T])).mean()*2
            if e<best[0]:best=(e,s,T)
    e,s,T=best;t=s+np.arange(fr)/fr*T;k=(np.arange(fr)/fr);v=(root[s+T]-root[s])/T*fps
    W2={}
    for b_,m in W.items():
        r=rs(m,t);err=(Ro.from_matrix(m[s])*Ro.from_matrix(m[s+T]).inv()).as_rotvec();W2[b_]=(Ro.from_rotvec(np.outer(k,err))*r).as_matrix()
    ro=np.stack([np.interp(t,np.arange(n_),root[:,i]) for i in range(3)],1)-np.outer(k*T/fps,v*np.array([1,0,1]));ro[:,1]-=k*(root[s+T,1]-root[s,1]);ro[:,[0,2]]-=ro[:,[0,2]].mean(0)
    X,f=ground(W2,ro);ro[:,1]-=np.percentile(f,8)-SOLE
    # phase 0 = left foot furthest forward
    X=fk(W2,ro);p=int(np.argmax(X['footL'][:,2]-X['footR'][:,2])) if not lat else 0
    W2={k_:np.roll(v_,-p,0) for k_,v_ in W2.items()};ro=np.roll(ro,-p,0)
    emit(n,W2,ro,fr/(T/fps),True,dict(T=round(T/fps,3),v=[round(float(v[0]),2),round(float(v[2]),2)],e=round(float(e),3)))
def shot(n,c,a,b,fps=30,face0=None,pp=False,smooth=0,step=1,**ex):
    W,root=get(c,fps);k=fps//30;W={q:v[a*k:b*k:step] for q,v in W.items()};root=root[a*k:b*k:step]
    h=np.unwrap(head(W['hips']));W,root=reorient(W,root,h[0] if face0 is None else (h[-1] if face0=='end' else h.mean()));root[:,[0,2]]-=root[0,[0,2]]
    X,f=ground(W,root);root[:,1]-=np.percentile(f,6)-SOLE
    h=np.unwrap(head(W['hips']));emit(n,W,root,fps/step,pp,dict(turn=round(float(h[-1]-h[0]),2),d=[round(float(root[-1,0]),2),round(float(root[-1,2]),2)],**ex));return W,root
cyc('walk','35_01',0,90);cyc('jog','16_35',0,60);cyc('run','09_01',0,37);cyc('sprint','143_01',0,25,minT=.38,maxT=.7)
cyc('back','136_11',120,300,face=True);cyc('push','82_06',90,215,maxT=2.2)
cyc('shufA','78_30',22,66,lat=True);cyc('shufB','78_30',68,116,lat=True);cyc('shufC','78_30',112,160,lat=True)
shot('ready','140_06',100,300,pp=True,step=2,face0='m');shot('set','76_04',50,92,pp=True,step=2,face0='m');shot('idle','137_28',420,560,pp=True,step=2,face0='m')
shot('throw','79_91',30,106,60);shot('hurdle','127_25',4,43);shot('spinA','78_13',0,40);shot('spinB','78_17',0,42)
shot('fallF','90_16',100,150);shot('fallB','90_18',17,64);shot('getF','140_01',34,170,step=2);shot('getB','140_08',44,200,step=2)
shot('stop','127_05',0,60);shot('start','143_03',30,59);shot('catch','143_22',120,156);shot('jukeA','127_13',8,34);shot('jukeB','127_14',4,30);shot('dive','127_23',4,34)
OUT['_bones']=CB;OUT['_parent']=[CP[b] for b in CB];json.dump(OUT,open('/home/claude/game/r/move.json','w'),separators=(',',':'));open('/home/claude/game/r/move.bin','wb').write(B);print(len(B))

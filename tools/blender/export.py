import sys;sys.path.insert(0,'.');from uniform import *
import rnd,gear,pickle,json,struct
A=pickle.load(open('/tmp/asm.pkl','rb'));globals().update({k:A[k] for k in A});gs=gear.ss;S=P[:NB];OUT='/home/claude/game/r/'
os_=__import__('os');os_.makedirs(OUT,exist_ok=True)
FI=['thumb','index','middle','ring','pinky']
BL=[('hips',None),('spine1','hips'),('spine2','spine1'),('chest','spine2'),('neck','chest'),('head','neck')]
isarm_=(arm['L'][:NB]+arm['R'][:NB])>.5
yy,zz,xx=S[:,1],S[:,2],np.abs(S[:,0])
SRC={'hips':['root','pelvis','spine05'],'spine1':['spine04','spine03'],'spine2':['spine02'],'chest':['spine01','breast'],'neck':['neck'],'head':['head','jaw','oculi','orbic','levator','temporalis','oris','risorius','special','tongue','eye']}
HEADJ={'hips':'root','spine1':'spine04','spine2':'spine02','chest':'spine01','neck':'neck01','head':'head'}
for s in 'LR':
    BL+=[('clav'+s,'chest'),('ua'+s,'clav'+s),('uaT'+s,'ua'+s),('fa'+s,'ua'+s),('faT'+s,'fa'+s),('hand'+s,'fa'+s)]
    SRC.update({'clav'+s:['clavicle.'+s,'shoulder01.'+s],'ua'+s:['upperarm01.'+s],'uaT'+s:['upperarm02.'+s],'fa'+s:['lowerarm01.'+s],'faT'+s:['lowerarm02.'+s],'hand'+s:['wrist.'+s]+['metacarpal%d.%s'%(i,s) for i in range(1,5)]})
    HEADJ.update({'clav'+s:'clavicle.'+s,'ua'+s:'upperarm01.'+s,'uaT'+s:'upperarm02.'+s,'fa'+s:'lowerarm01.'+s,'faT'+s:'lowerarm02.'+s,'hand'+s:'wrist.'+s})
    for i,n in enumerate(FI):
        for j in(1,2,3):
            b=n+str(j)+s;BL.append((b,'hand'+s if j==1 else n+str(j-1)+s));SRC[b]=['finger%d-%d.%s'%(i+1,j,s)];HEADJ[b]='finger%d-%d.%s'%(i+1,j,s)
    BL+=[('thigh'+s,'hips'),('shin'+s,'thigh'+s),('foot'+s,'shin'+s),('toe'+s,'foot'+s)]
    SRC.update({'thigh'+s:['upperleg01.'+s,'upperleg02.'+s],'shin'+s:['lowerleg01.'+s,'lowerleg02.'+s],'foot'+s:['foot.'+s],'toe'+s:['toe%d-%d.%s'%(i,j,s) for i in range(1,6) for j in range(1,4)]})
    HEADJ.update({'thigh'+s:'upperleg01.'+s,'shin'+s:'lowerleg01.'+s,'foot'+s:'foot.'+s,'toe'+s:'toe2-1.'+s})
NM=[b for b,_ in BL];used=set();WB=np.zeros((NB,len(BL)),'f4')
for i,n in enumerate(NM):
    for k,b in enumerate(BN):
        if any(b==q or (b.startswith(q) and not q.endswith(('.L','.R'))) for q in SRC[n]):
            WB[:,i]+=WM[:NB,k];used.add(b)
print('unmapped',[b for b in BN if b not in used and WM[:NB,BN.index(b)].sum()>0]);WB/=WB.sum(1,keepdims=True)
ix=NM.index
def jpos(k):
    R=[]
    for n in NM:
        h,_=J(HEADJ[n],k);
        if n.startswith('thigh'):h=np.array([h[0],h[1]-.05,h[2]])
        R.append(h)
    R=np.array(R)
    tips=[]
    for s in 'LR':
        for i in range(5):tips.append(J('finger%d-3.%s'%(i+1,s),k)[1])
        tips.append(J('toe2-3.'+s,k)[1])
    return R,np.array(tips)
JP={k:jpos(k) for k in W}
# ------- LOD0 soup: verts with (skill pos), per build positions, weights, part, pat, uv
class Soup:
    def __init__(s):s.X=[];s.B=[];s.Wt=[];s.part=[];s.pat=[];s.F=[];s.UV=[];s.n=0
    def add(s,X,B,Wt,part,pat,F,UV):
        s.X.append(X);s.B.append(B);s.Wt.append(Wt);s.part.append(np.full(len(X),part) if np.isscalar(part) else part);s.pat.append(pat);s.F+=[[i+s.n for i in f] for f in F];s.UV+=UV;s.n+=len(X)
Q=Soup();KS=['slim','skill','power','big']
def follow(X,ids):return np.stack([W[k][ids]+(X-S[ids]) for k in KS],1)
# skin
Xs=S[sid];pat=np.zeros((len(sid),4));pat[:,0]=armc[sid];pat[:,1]=np.where((S[sid,1]<yk+1)&(armc[sid]==0)&(S[sid,1]>-9),np.clip((yk+1-S[sid,1])/7,0,1),0);pat[:,2]=hw[sid];pat[:,3]=(np.abs(S[sid,2])<9)*0
Q.add(Xs,follow(Xs,sid),WB[sid],0,pat,sFc,[[tuple(VT[t]) for t in f] for f in sT])
# jersey with hem thickness; pads float over the arm
def hem(X,Fs,UV,N,inn):
    e=bound(Fs);loops={}
    X2=list(X);m={}
    for a,b in e:
        for v in(a,b):
            if v not in m:m[v]=len(X2);X2.append(X[v]-N[v]*inn+0)
    # orient
    ed={}
    for fi,f in enumerate(Fs):
        for i in range(4):
            a,b=f[i],f[(i+1)%4];ed[(a,b)]=(fi,i)
    F2=[];U2=[]
    for a,b in e:
        if (a,b) not in ed:a,b=b,a
        fi,i=ed[(a,b)];ua,ub=UV[fi][i],UV[fi][(i+1)%4];F2.append([b,a,m[a],m[b]]);U2.append([ub,ua,ua,ub])
    src=list(range(len(X)))+[0]*(len(X2)-len(X))
    for v,k in m.items():src[k]=v
    return np.array(X2),F2,U2,np.array(src)
def loopuv(Fs,uv):
    o=[];k=0
    for f in Fs:o.append([tuple(uv[k+i]) for i in range(len(f))]);k+=len(f)
    return o
jw=WB[jid].copy()
for s,sg in(('L',1),('R',-1)):
    t1=a=armt(S[jid],s)[0];arms=[ix('ua'+s),ix('uaT'+s),ix('fa'+s)];keep=.22+.78*gs(.05,.42,t1);side=(S[jid,0]*sg>.8);keep=np.where(side&(JL[:,1]>6.6),keep,1.)
    lost=(jw[:,arms]*(1-keep)[:,None]).sum(1);jw[:,arms]*=keep[:,None];jw[:,ix('clav'+s)]+=lost*.75;jw[:,ix('chest')]+=lost*.25
Aj=adj(len(jid),jFc)
for _ in range(4):jw=.5*jw+.5*np.stack([jw[a].mean(0) for a in Aj])
JN=normals(JL,jFc);U=loopuv(jFc,juv);X2,F2,U2,src=hem(JL,jFc,U,JN,.10)
jp=np.zeros((len(jid),4))
for s,sg in(('L',1),('R',-1)):
    t=armt(JL,s)[0];m=(JL[:,0]*sg>1.6)&(WB[jid][:,[ix('ua'+s),ix('uaT'+s)]].sum(1)>.42);jp[m,0]=np.clip(t[m]/.5,0,1)
jp[:,1]=np.clip((JL[:,1]-3.5)/6,0,1)
Q.add(X2,follow(X2,jid[src]),jw[src],1,jp[src],jFc+F2,U+U2)
# pants
PN=normals(PL,pFc);U=loopuv(pFc,puv);X2,F2,U2,src=hem(PL,pFc,U,PN,.05);pp=np.zeros((len(pid),4))
for s,sg in(('L',1),('R',-1)):
    m=PL[:,0]*sg>0;c=np.interp(PL[:,1],[-2.1,1.9,2.9,4.3],[.34,.25,.05,.05]);dz=PL[:,2]-c;out=PN[:,0]*sg
    pp[m,0]=np.clip(np.where(out[m]>-.1,np.abs(dz[m])/1.5,1),0,1)
pp[:,1]=np.clip((PL[:,1]+2.2)/6.5,0,1);pw=WB[pid].copy();Ap=adj(len(pid),pFc)
for _ in range(2):pw=.5*pw+.5*np.stack([pw[a].mean(0) for a in Ap])
Q.add(X2,follow(X2,pid[src]),pw[src],2,pp[src],pFc+F2,U+U2)
# belt
bt=np.unique(np.array(bound(pFc)));bt=[v for v in bt if PL[v,1]>3.5];an=np.arctan2(PL[bt,0],PL[bt,2]);bt=np.array(bt)[np.argsort(an)]
V=[];n=len(bt)
for dy,o in((.1,.0),(.1,-.05),(-.22,-.06),(-.22,-.08)):V.append(PL[bt]+np.array([0,dy,0])+np.c_[PL[bt,0],0*PL[bt,0],PL[bt,2]]/np.linalg.norm(PL[bt][:,[0,2]],axis=1,keepdims=True)*o)
V=np.concatenate(V)-np.array([0,.3,0]);Fb=[f[::-1] for f in gear.grid(n,4,True)];Q.add(V,follow(V,np.tile(pid[bt],4)),np.tile(pw[bt],(4,1)),11,np.zeros((len(V),4)),Fb,[[(0,0)]*4 for f in Fb])
# rigid gear
def rigid(m,bonew,anchor):
    V,Fs,UV,p=m.get();dl=[]
    for k in KS:dl.append(anchor(k)-anchor('skill'))
    Q.add(V,np.stack([V+q for q in dl],1),bonew(V),p,np.zeros((len(V),4)),Fs,[[tuple(UV[i]) for i in f] for f in Fs])
def one(b):
    def f(V):
        w=np.zeros((len(V),len(BL)));w[:,ix(b)]=1;return w
    return f
hv=np.where(headish&(yy:=S[:,1])>10.3)[0] if False else np.where((S[:,1]>10.4)&(S[:,1]<11.4)&(np.abs(S[:,0])<1))[0]
DET=1
m=gear.M();h=gear.helmet(1);V,Fs,UV,p=h.get()
for q in (4,6):pass
m.add(V,Fs,UV,4);m.p=list(p);gear.mask(m);gear.strap(m);gear.visor(m);rigid(m,one('head'),lambda k:W[k][hv].mean(0))
for s,sg in(('L',1),('R',-1)):
    m=gear.M();gear.shoe(m,sg)
    def bw(V,s=s):
        w=np.zeros((len(V),len(BL)));t=gs(1.35,1.85,V[:,2]);w[:,ix('toe'+s)]=t;w[:,ix('foot'+s)]=1-t;return w
    rigid(m,bw,lambda k:J('foot.'+s,k)[0])
# eyes
for g in('helper-l-eye','helper-r-eye'):
    fi=[i for i,q in enumerate(G) if q==g];ids=np.unique([v for i in fi for v in F[i]]);mp={v:i for i,v in enumerate(ids)};X=P[ids];c=X.mean(0);u=X-c;r=np.linalg.norm(u,axis=1).max()
    uv=np.c_[u[:,0]/r*.5+.5,u[:,1]/r*.5+.5]
    Fe=[[mp[v] for v in F[i]] for i in fi if np.mean([u[mp[v],2] for v in F[i]])>-.05]
    Q.add(X,np.stack([W[k][ids] for k in KS],1),one('head')(X),10,np.zeros((len(X),4)),Fe,[[tuple(uv[v]) for v in f] for f in Fe])
X=np.concatenate(Q.X);B=np.concatenate(Q.B);WW=np.concatenate(Q.Wt);PA=np.concatenate(Q.part).astype(int);PT=np.concatenate(Q.pat);Fq=Q.F;UVq=Q.UV
print('LOD0 tris',sum(len(f)-2 for f in Fq),'verts',len(X))
def tri(Fs,UVs):
    T=[];U=[]
    for f,u in zip(Fs,UVs):
        for i in range(1,len(f)-1):T.append([f[0],f[i],f[i+1]]);U.append([u[0],u[i],u[i+1]])
    return np.array(T),np.array(U,float)
T0,U0=tri(Fq,UVq)
BW=[B[:,i] for i in range(4)]
def nrm(V,T):
    N=np.zeros_like(V);p=V[T];n=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);
    for i in range(3):np.add.at(N,T[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
# ------- LODs through Blender's decimator, one part group at a time
def decim(groups):
    bpy.ops.wm.read_factory_settings(use_empty=True);VV=[];TT=[];UU=[];src=[];n=0
    for parts,ratio in groups:
        sel=np.isin(PA[T0[:,0]],parts)
        if not sel.any() or ratio<=0:continue
        t=T0[sel];u=U0[sel]
        if ratio>=1:
            ids,inv=np.unique(t,return_inverse=True);VV.append(np.c_[ids,np.zeros(len(ids))]);TT.append(inv.reshape(-1,3)+n);UU.append(u);src.append(('v',ids));n+=len(ids);continue
        ids,inv=np.unique(t,return_inverse=True);tt=inv.reshape(-1,3);me=bpy.data.meshes.new('d');me.from_pydata(X[ids].tolist(),[],tt.tolist());uv=me.uv_layers.new(name='UVMap');uv.data.foreach_set('uv',u.astype('f4').ravel())
        o=bpy.data.objects.new('d',me);bpy.context.collection.objects.link(o);md=o.modifiers.new('d','DECIMATE');md.ratio=ratio;md.use_collapse_triangulate=True
        dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);m2=bpy.data.meshes.new_from_object(e);m2.calc_loop_triangles()
        P2=np.empty(len(m2.vertices)*3,'f4');m2.vertices.foreach_get('co',P2);P2=P2.reshape(-1,3);lt=np.array([l.vertices[:] for l in m2.loop_triangles]);ll=np.array([l.loops[:] for l in m2.loop_triangles]);uu=np.empty(len(m2.loops)*2,'f4');m2.uv_layers[0].data.foreach_get('uv',uu);uu=uu.reshape(-1,2)[ll]
        bv=BVHTree.FromPolygons([Vector(q) for q in X[ids]],tt.tolist());rec=[]
        for q in P2:
            c,_,fi,_=bv.find_nearest(Vector(q));a,b,cc=[X[ids[i]] for i in tt[fi]];v0,v1,v2=b-a,cc-a,np.array(c)-a;d00,d01,d11,d20,d21=v0@v0,v0@v1,v1@v1,v2@v0,v2@v1;den=d00*d11-d01*d01+1e-12;v=(d11*d20-d01*d21)/den;w=(d00*d21-d01*d20)/den;rec.append((ids[tt[fi]],np.clip([1-v-w,v,w],0,1)))
        TT.append(lt+n);UU.append(uu);src.append(('b',rec));n+=len(P2)
    # resolve attributes
    R=[]
    for k,r in src:
        if k=='v':R.append((B[r],WW[r],PA[r],PT[r]))
        else:
            I=np.array([a for a,_ in r]);C=np.array([c for _,c in r]);C/=C.sum(1,keepdims=True);R.append((np.einsum('ij,ijkl->ikl',C,B[I]),np.einsum('ij,ijk->ik',C,WW[I]),PA[I[:,0]],np.einsum('ij,ijk->ik',C,PT[I])))
    return tuple(np.concatenate([q[i] for q in R]) for i in range(4))+(np.concatenate(TT),np.concatenate(UU))
def smooth_norm(Bk,T,crease_parts):return nrm(Bk,T)
def write(name,b,w,part,pat,T,UVt,head,blob,bl=range(4)):
    # split on uv
    key={};idx=[];vs=[];uv=[]
    ukey=np.round(UVt*4096).astype(int)
    for t in range(len(T)):
        for c in range(3):
            k=(int(T[t,c]),int(ukey[t,c,0]),int(ukey[t,c,1]));i=key.get(k)
            if i is None:i=key[k]=len(vs);vs.append(k[0]);uv.append(UVt[t,c])
            idx.append(i)
    vs=np.array(vs);uv=np.array(uv);n=len(vs);o={'n':n,'tri':len(T)}
    Ns=[nrm(b[:,i],T) for i in range(4)]
    def put(a,k):
        while len(blob)%4:blob.append(0)
        o[k]=[len(blob),a.size,a.dtype.name];blob.extend(a.tobytes())
    for i in bl:
        put(np.round(b[vs,i]*.1/1.6*32767).astype('i2'),'p%d'%i);q=np.zeros((n,4),'i1');q[:,:3]=np.round(Ns[i][vs]*127);put(q,'n%d'%i)
    uv=np.clip(uv,0,1);put(np.round(uv*65535).astype('u2'),'uv')
    ww=w[vs];o4=np.argsort(-ww,1)[:,:4];wv=np.take_along_axis(ww,o4,1);wv/=wv.sum(1,keepdims=True);wi=np.round(wv*255).astype(int);wi[:,0]+=255-wi.sum(1);put(o4.astype('u1'),'si');put(wi.astype('u1'),'sw')
    pt=np.zeros((n,4),'u1');pt[:,0]=np.round(np.clip(pat[vs,0],0,1)*255);pt[:,1]=np.round(np.clip(pat[vs,1],0,1)*255);pt[:,2]=np.round(np.clip(pat[vs,2],0,1)*255);pt[:,3]=part[vs];put(pt,'pt')
    put(np.array(idx,'u2' if n<65536 else 'u4'),'ix');head[name]=o;print(name,o['n'],o['tri'])
head={'bones':NM,'parent':[NM.index(p) if p else -1 for _,p in BL],'scale':1.6,'builds':KS,'j':{k:(JP[k][0]*.1).round(5).tolist() for k in KS},'tips':{k:(JP[k][1]*.1).round(5).tolist() for k in KS},'foot':{k:float((J('foot.L',k)[0][1]-J('foot.L','skill')[0][1]-8.2)*.1) for k in KS}};blob=bytearray()
allp=[[0],[1],[2],[3],[4],[5],[6],[7],[8],[9],[10],[11]]
write('hero',*decim([([i],1) for i in range(12)]),head,blob)
write('l0',*decim([([0],.40),([1],.8),([2],.8),([3],.6),([4],.55),([5],.55),([6],.4),([7],.5),([8],.45),([9],.5),([10],.5),([11],.6)]),head,blob)
write('l1',*decim([([0],.13),([1],.3),([2],.35),([3],.22),([4],.2),([5],.2),([6],.12),([7],.2),([8],.10),([11],.35)]),head,blob)
write('l2',*decim([([0],.035),([1],.09),([2],.12),([3],.06),([4],.06),([5],.06),([6],.03),([7],.1),([8],.03)]),head,blob)
exec(open('ref.py').read())
open(OUT+'body.bin','wb').write(blob);json.dump(head,open(OUT+'body.json','w'),separators=(',',':'));print(len(blob))

import bpy,numpy as np,json,struct
bpy.ops.wm.open_mainfile(filepath='h1.blend');o=bpy.data.objects['hand'];me=o.data
try:me.free_normals_split()
except Exception:pass
if me.has_custom_normals:
    bpy.context.view_layer.objects.active=o
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.mesh.customdata_custom_splitnormals_clear()
for p in me.polygons:p.use_smooth=True
me.calc_loop_triangles()
J=json.load(open('J.json'));names=['fa','hand']+[f'{f}{k}' for f in('thumb','index','middle','ring','pinky') for k in(1,2,3)]
gi={o.vertex_groups[n].index:i for i,n in enumerate(names)}
nv=len(me.vertices);P=np.array([v.co for v in me.vertices]);W=np.zeros((nv,17));P0=P.copy()
for v in me.vertices:
    for g in v.groups:W[v.index,gi[g.group]]=g.weight
VN=np.array([n.vector for n in me.vertex_normals])
# relax the weights a little so folds are soft
E=np.array([e.vertices for e in me.edges])
deg=np.bincount(E.ravel(),minlength=nv)[:,None]
for _ in range(14):
    S=np.zeros_like(W);np.add.at(S,E[:,0],W[E[:,1]]);np.add.at(S,E[:,1],W[E[:,0]]);W=.5*W+.5*S/np.maximum(deg,1)
# pull the anatomy forward: veins, tendons and knuckles stand further off the broad shape of the hand
def relax(A,k):
    for _ in range(k):
        S=np.zeros_like(A);np.add.at(S,E[:,0],A[E[:,1]]);np.add.at(S,E[:,1],A[E[:,0]]);A=.4*A+.6*S/np.maximum(deg,1)
    return A
ax_=np.array(J['elbow'])-np.array(J['wrist']);FL_=np.linalg.norm(ax_);ax_/=FL_
ua=(P-np.array(J['wrist']))@ax_;st=lambda a,b_,x:np.clip((x-a)/(b_-a),0,1)**2*(3-2*np.clip((x-a)/(b_-a),0,1))
bdr=np.zeros(nv,bool);cnt={}
for p in me.polygons:
    for e in p.edge_keys:cnt[e]=cnt.get(e,0)+1
for e,c in cnt.items():
    if c==1:bdr[list(e)]=1
B1=relax(P,3);B2=relax(B1,45);hand=W[:,1]*1.0+W[:,0]*(1-st(.055,.072,ua))
gain=(hand*(VN[:,2]>-.2)*.95)[:,None];gain=relax(gain,8);det=((B1-B2)*VN).sum(1,keepdims=True);det=np.clip(det,-.0011,.0014)
P=P+np.where(bdr[:,None],0,VN*det*gain)
# veins up the part of the forearm the sculpt does not cover
back_=np.array([0,0,1.])-ax_*ax_[2];back_/=np.linalg.norm(back_);th_=np.array([-1.,0,0]);th_-=ax_*th_.dot(ax_);th_/=np.linalg.norm(th_)
C_=np.array(J['wrist'])+np.outer(ua,ax_);rv=P-C_;ang=np.arctan2(rv@th_,rv@back_);rad=np.linalg.norm(rv,axis=1)
def vein(pts,w,h):
    u=np.array([p[0] for p in pts]);a=np.array([p[1] for p in pts]);uu=np.linspace(u[0],u[-1],200);aa=np.interp(uu,u,a);k=np.ones(25)/25;aa=np.convolve(np.pad(aa,12,'edge'),k,'valid')+.05*np.sin(uu*170+a[0]*9)+.03*np.sin(uu*410+a[0]*5)
    t=np.interp(ua,uu,aa);sl=np.gradient(aa,uu);sl=np.interp(ua,uu,sl)*rad;d=np.abs(np.angle(np.exp(1j*(ang-t))))*rad/np.sqrt(1+sl**2);ends=st(uu[0],uu[0]+.02,ua)*(1-st(uu[-1]-.025,uu[-1],ua));return h*np.exp(-(d/w)**2)*ends
ve=np.zeros(nv)
for v in(([(.02,.95),(.07,1.05),(.12,1.35),(.18,1.75),(.24,2.0)],.0021,.0015),([(.03,-.25),(.08,-.1),(.13,.25),(.18,.75),(.235,1.2)],.0019,.0012),([(.09,.02),(.12,-.3),(.17,-.5),(.23,-.55)],.0016,.0009),([(.10,1.2),(.125,.8),(.15,.45)],.0015,.0009),([(.05,2.3),(.10,2.2),(.16,2.35),(.23,2.6)],.0018,.0011)):ve=np.maximum(ve,vein(*v))
P=P+VN*np.where(bdr,0,ve)[:,None]
VNn=np.zeros((nv,3));T0=np.array([t.vertices for t in me.loop_triangles]);cr=np.cross(P[T0[:,1]]-P[T0[:,0]],P[T0[:,2]]-P[T0[:,0]])
for k in range(3):np.add.at(VNn,T0[:,k],cr)
VNn/=np.maximum(np.linalg.norm(VNn,axis=1,keepdims=True),1e-12);VN=np.where(bdr[:,None],VN,VNn)
# how much blood vessel shows through the skin here
va=np.clip(det[:,0]/.0006,0,1)*gain[:,0]*.55+ve/.0013
top=np.argsort(-W,1)[:,:4];tw=np.take_along_axis(W,top,1);tw/=tw.sum(1,keepdims=True)
uvs=np.array([d.uv for d in me.uv_layers.active.data])
T=np.array([t.vertices for t in me.loop_triangles]);TL=np.array([t.loops for t in me.loop_triangles])
key=np.concatenate([T.ravel()[:,None],np.round(uvs[TL.ravel()]*65535)],1).astype(np.int64)
uq,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
vi=uq[:,0];uv=uvs[TL.ravel()][ix]
print('render verts',len(vi),'tris',len(T))
f32=lambda a:np.asarray(a,'<f4').tobytes()
open('hand.bin','wb').write(f32(P[vi])+f32(VN[vi])+f32(uv)+np.asarray(top[vi],'u1').tobytes()+f32(tw[vi])+f32(np.clip(va,0,1)[vi])+np.asarray(inv,'<u4').tobytes())
# ------- hair: thick on the top and thumb side of the forearm, thinner on the back of the hand, a tuft on each first finger bone
rng=np.random.default_rng(7);tri=P[T];ar=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)/2
j={k:np.array(v) for k,v in J.items()};ax=j['elbow']-j['wrist'];FL=np.linalg.norm(ax);ax/=FL
N=26000;pick=rng.choice(len(T),N,p=ar/ar.sum());r=rng.random((N,2));m=r.sum(1)>1;r[m]=1-r[m];bc=np.c_[1-r.sum(1),r]
Q=(tri[pick]*bc[:,:,None]).sum(1);nn=(VN[T[pick]]*bc[:,:,None]).sum(1);nn/=np.linalg.norm(nn,axis=1,keepdims=True)
Wq=(W[T[pick]]*bc[:,:,None]).sum(1);b=Wq.argmax(1)
back=np.array([0,0,1.])-ax*ax[2];back/=np.linalg.norm(back);th=np.array([-1.,0,0]);th-=ax*th.dot(ax);th/=np.linalg.norm(th)
up=(Q-j['wrist'])@ax
den=np.zeros(N);ln=np.zeros(N);dr=np.zeros((N,3))
sm=lambda a,b_,x:np.clip((x-a)/(b_-a),0,1)**2*(3-2*np.clip((x-a)/(b_-a),0,1))
fa=b==0;side=nn@back;tside=nn@th
den[fa]=.36*sm(.05,.95,side[fa]*.85+tside[fa]*.55)*(.30+.70*sm(0,.07,up[fa]));ln[fa]=.008+.008*sm(.0,.10,up[fa]);dr[fa]=-ax*1.0-th*.75
ha=b==1;den[ha]=.30*sm(.45,.85,nn[ha]@np.array([0,0,1.]))*sm(.0,.5,(Q[ha,0]/.137+.35));ln[ha]=.0075;dr[ha]=-ax-th*.9
for i,f in enumerate(('thumb','index','middle','ring','pinky')):
    q=b==2+i*3;d=j[f+'2']-j[f+'1'];l=np.linalg.norm(d);d/=l;t=((Q-j[f+'1'])@d)/l;bk=np.array([0,0,1.])-d*d[2];bk/=np.linalg.norm(bk)
    k=.62*sm(.62,.92,nn@bk)*sm(.32,.45,t)*(1-sm(.70,.82,t))*(0 if i==0 else 1);den[q]=k[q];ln[q]=.0062;dr[q]=d-th*.7
keep=rng.random(N)<den
Q,nn,ln,dr,pk,bc=Q[keep],nn[keep],ln[keep],dr[keep],pick[keep],bc[keep];n=len(Q)
dr=dr+rng.normal(0,.28,dr.shape);dr-=nn*(dr*nn).sum(1,keepdims=True);dr/=np.linalg.norm(dr,axis=1,keepdims=True)
cv=T[pk][np.arange(n),bc.argmax(1)]
ln*=rng.uniform(.55,1.25,n)
print('hairs',n)
open('hair.bin','wb').write(f32(Q)+f32(nn)+f32(dr)+f32(ln)+np.asarray(top[cv],'u1').tobytes()+f32(tw[cv])+f32(rng.random(n)))
json.dump(dict(names=names,J=J,nv=len(vi),nt=len(T),nh=n),open('hand.json','w'))

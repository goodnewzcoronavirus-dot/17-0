# levels of detail and the binary the game loads: rest shape, one sparse offset list per control
import bpy,bmesh,numpy as np,pickle,json,sys,time
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D=pickle.load(open('/tmp/gen.pkl','rb'));globals().update(D);PT=D['PT'];X=B[:,0].astype(float);NK=len(KS);OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/pk/'
import os;os.makedirs(OUT,exist_ok=True)
T0=[];U0=[]
for f,u in zip(F,UV):
    for i in range(1,len(f)-1):T0.append([f[0],f[i],f[i+1]]);U0.append([u[0],u[i],u[i+1]])
T0=np.array(T0);U0=np.array(U0,float)
PH_=np.concatenate([PT,HM],1)
def nrm(V,T):
    N=np.zeros_like(V);p=V[T];n=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])
    for i in range(3):np.add.at(N,T[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def decim(groups):
    TT=[];UU=[];R=[];n=0
    for parts,ratio in groups:
        sel=np.isin(PA[T0[:,0]],parts)
        if not sel.any() or ratio<=0:continue
        t=T0[sel];u=U0[sel];ids,inv=np.unique(t,return_inverse=True);tt=inv.reshape(-1,3)
        if ratio>=1:TT.append(tt+n);UU.append(u);R.append((B[ids],WW[ids],PA[ids],PH_[ids]));n+=len(ids);continue
        bpy.ops.wm.read_factory_settings(use_empty=True)
        me=bpy.data.meshes.new('d');me.from_pydata(X[ids].tolist(),[],tt.tolist());uv=me.uv_layers.new(name='UVMap');lt0=np.array([l.vertices[:] for p in me.polygons for l in [p]])
        uv.data.foreach_set('uv',u.astype('f4').ravel());o=bpy.data.objects.new('d',me);bpy.context.collection.objects.link(o);md=o.modifiers.new('d','DECIMATE');md.ratio=ratio;md.use_collapse_triangulate=True
        dg=bpy.context.evaluated_depsgraph_get();m2=bpy.data.meshes.new_from_object(o.evaluated_get(dg));m2.calc_loop_triangles()
        P2=np.empty(len(m2.vertices)*3,'f4');m2.vertices.foreach_get('co',P2);P2=P2.reshape(-1,3);lt=np.array([l.vertices[:] for l in m2.loop_triangles]);ll=np.array([l.loops[:] for l in m2.loop_triangles]);uu=np.empty(len(m2.loops)*2,'f4');m2.uv_layers[0].data.foreach_get('uv',uu);uu=uu.reshape(-1,2)[ll]
        # match against faces with the same facing so thin two-sided cloth keeps its sides
        bv=BVHTree.FromPolygons([Vector(q) for q in X[ids]],tt.tolist());I=[];C=[]
        for q in P2:
            c,_,fi,_=bv.find_nearest(Vector(q));a,b,cc=[X[ids[i]] for i in tt[fi]];v0,v1,v2=b-a,cc-a,np.array(c)-a;d00,d01,d11,d20,d21=v0@v0,v0@v1,v1@v1,v2@v0,v2@v1;den=d00*d11-d01*d01+1e-14;v=(d11*d20-d01*d21)/den;w=(d00*d21-d01*d20)/den;I.append(ids[tt[fi]]);C.append(np.clip([1-v-w,v,w],0,1))
        I=np.array(I);C=np.array(C);C/=C.sum(1,keepdims=True);R.append((np.einsum('ij,ijkl->ikl',C,B[I]),np.einsum('ij,ijk->ik',C,WW[I]),PA[I[:,0]],np.einsum('ij,ijk->ik',C,PH_[I])));TT.append(lt+n);UU.append(uu);n+=len(P2)
    return tuple(np.concatenate([q[i] for q in R]) for i in range(4))+(np.concatenate(TT),np.concatenate(UU))
def write(name,b,w,part,pat,T,UVt,head,blob):
    ukey=np.round(UVt*4096).astype(int);k=np.c_[T.ravel(),ukey.reshape(-1,2)];un,fi,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);vs=un[:,0];uv=UVt.reshape(-1,2)[fi];idx=inv.ravel();n=len(vs)
    # order by part so the shader fetches stay close together
    o=np.argsort(part[vs],kind='stable');rk=np.empty(n,int);rk[o]=np.arange(n);vs=vs[o];uv=uv[o];idx=rk[idx];H={'n':n,'tri':len(T)}
    def put(a,k,h=H):
        while len(blob)%4:blob.append(0)
        h[k]=[len(blob),a.size,a.dtype.name];blob.extend(a.tobytes())
    Q=lambda a:np.round(a*.1/1.6*32767).astype('i2')
    p0=Q(b[vs,0]);put(p0,'p');N=np.zeros((n,4),'i1');N[:,:3]=np.round(nrm(b[:,0].astype(float),T)[vs]*127);put(N,'n_')
    # verts that share a point are welded when the normals are worked out
    _,wd=np.unique(vs,return_inverse=True);put(wd.ravel().astype('u2'),'wd')
    H['m']={}
    for i in range(1,len(KS)):
        d=Q(b[vs,i])-p0.astype(int);nz=np.where(np.abs(d).max(1)>3)[0]
        if not len(nz):continue
        h={};put(nz.astype('u2'),'i',h);put(d[nz].astype('i2'),'d',h);H['m'][KS[i]]=[h['i'][0],h['d'][0],len(nz)]
    put(np.round(np.clip(uv,0,1)*65535).astype('u2'),'uv');ww=w[vs];o4=np.argsort(-ww,1)[:,:4];wv=np.take_along_axis(ww,o4,1);wv/=wv.sum(1,keepdims=True);wi=np.round(wv*255).astype(int);wi[:,0]+=255-wi.sum(1);put(o4.astype('u1'),'si');put(wi.astype('u1'),'sw')
    pt=np.zeros((n,4),'u1');pt[:,:3]=np.round(np.clip(pat[vs,:3],0,1)*255);pt[:,3]=part[vs];put(pt,'pt');put(np.round(np.clip(pat[vs,4:8],0,1)*255).astype('u1'),'hm');put(idx.astype('u2'),'ix')
    # runs of triangles by part
    head[name]=H;print(name,n,len(T),len(blob))
blob=bytearray();r5=lambda a:np.round(a*.1,5).tolist()
j0,t0=JP['base'];CAL=json.load(open('/tmp/cal.json'));json.dump(CAL,open(OUT+'tape.json','w'),separators=(',',':'));head={'bones':NM,'parent':[NM.index(p) if p else -1 for _,p in BL],'scale':1.6,'keys':KS[1:],'j':r5(j0),'tips':r5(t0),'dj':{k:r5(JP[k][0]-j0) for k in KS[1:]},'dt':{k:r5(JP[k][1]-t0) for k in KS[1:]}}
ALL=[p for p in range(40) if (PA==p).any()];print(ALL)
g=lambda d:[([p],d[p]) for p in ALL if d.get(p,0)>0]
write('hero',*decim(g({p:1 for p in ALL})),head,blob)
write('l0',*decim(g({0:.32,1:.22,2:.24,3:.40,4:.36,5:.36,6:.26,7:.5,8:.4,9:.4,10:.5,11:.6,13:.36,14:.36,15:.5,16:.5,17:.6,18:.6,19:.6,20:.6,21:.7,22:.7,23:.7,24:.6,25:.5,26:.5,27:.45})),head,blob)
write('l1',*decim(g({0:.11,1:.07,2:.08,3:.14,4:.14,5:.14,6:.06,7:.2,8:.10,11:.35,13:.14,14:.14,15:.16,16:.16,17:.3,18:.3,19:.3,20:.25,21:.4,22:.22,23:.22,24:.3,25:.2,26:.2,27:.16})),head,blob)
write('l2',*decim(g({0:.035,1:.028,2:.034,3:.06,4:.06,5:.06,6:.03,7:.1,8:.03,13:.06,14:.06,22:.06,23:.06,26:.06,27:.05,15:.05,16:.05})),head,blob)
# officials keep their own simpler mesh; only the layout changes
OH=json.load(open('/tmp/old_body.json'));OB=open('/tmp/old_body.bin','rb').read()
for nme in('r0','r1'):
    o=OH[nme];H={'n':o['n'],'tri':o['tri'],'m':{}}
    def rd(k):a=o[k];return np.frombuffer(OB,a[2],a[1],a[0])
    def put(a,k):
        while len(blob)%4:blob.append(0)
        H[k]=[len(blob),a.size,a.dtype.name];blob.extend(a.tobytes())
    p=rd('p1').reshape(-1,3);put(p,'p');put(rd('n1'),'n_');_,wd=np.unique(p,axis=0,return_inverse=True);put(wd.ravel().astype('u2'),'wd');put(rd('uv'),'uv');put(rd('si'),'si');put(rd('sw'),'sw');put(rd('pt'),'pt');put(np.zeros(o['n']*4,'u1'),'hm');put(rd('ix').astype('u2'),'ix');head[nme]=H
open(OUT+'body.bin','wb').write(blob);json.dump(head,open(OUT+'body.json','w'),separators=(',',':'));print('MB',len(blob)/1e6)

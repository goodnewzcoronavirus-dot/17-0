import sys;sys.path.insert(0,'.');from uniform import *
import rnd,gear,pickle
gs=gear.ss
d=np.load('/tmp/cl.npz');jFc,pFc,jT,pT=pickle.load(open('/tmp/clf.pkl','rb'));jid,pid=d['jid'],d['pid']
def hi(n):X=np.load('/tmp/hi_%s.npy'%n);return np.c_[X[:,0],X[:,2],-X[:,1]]*10
def lowfrom(n,X0,bv,Fs,it):
    bpy.ops.wm.open_mainfile(filepath='/tmp/sim.blend');me=bpy.data.objects[n].data
    H=hi(n);e=np.empty(len(me.edges)*2,'i4');me.edges.foreach_get('vertices',e);e=e.reshape(-1,2)
    for _ in range(it):
        S=np.zeros_like(H);c=np.zeros(len(H));np.add.at(S,e[:,0],H[e[:,1]]);np.add.at(S,e[:,1],H[e[:,0]]);np.add.at(c,e[:,0],1);np.add.at(c,e[:,1],1);H=H*.4+.6*S/c[:,None]
    X=H[:len(X0)].copy();X[bv]=X0[bv];return X
JL=lowfrom('J',d['JX'],d['bv'],jFc,14);PL=lowfrom('P',d['PX'],d['bp'],pFc,10)
jN=normals(JL,jFc);pN=normals(PL,pFc);JL=JL+jN*(.02-.17*gs(3.62,3.28,JL[:,1]))[:,None];PL=PL+pN*(.015+.045*gs(2.9,3.3,PL[:,1]))[:,None]
# ---------- parts with body correspondence: list of (V, F, bodyidx, part, uvloops or None)
S=P[:NB];leg_t={s:legt(S,s) for s in 'LR'}
a1={s:armt(S,s) for s in 'LR'}
armc=np.zeros(NB)
for s,sg in(('L',1),('R',-1)):
    m=(arm[s][:NB]>.4)&(S[:,0]*sg>1);t1,t2=a1[s][0],a1[s][1];armc[m]=np.where(t1[m]<1,t1[m]*.5,.5+.5*np.clip(t2[m],0,1))[...]
hand=np.zeros(NB)
for s in 'LR':hand=np.maximum(hand,(a1[s][1]>.985)*(arm[s][:NB]>.5))
# precise wrist: use weights of the hand
hw=sum(WM[:NB,BN.index(b)] for b in BN if b.startswith(('wrist','finger','metacarpal')))
isarm=(arm['L'][:NB]+arm['R'][:NB])>.5
vis=np.zeros(NB,bool)
vis|=isarm&(armc>.17)
yy,zz,xx=S[:,1],S[:,2],np.abs(S[:,0])
hdw=grp('neck01','neck02','neck03','head','jaw','oculi','orbic','levator','temporalis','oris','risorius','special','tongue','eye')[:NB]
headish=(yy>8.05)&(xx<1.25)&~isarm
vis|=headish
vis|=(~isarm)&(yy<yk+.45)&(yy>-7.3)
sF,sT=region(vis);sid,sFc=compact(sF)
print('skin quads',len(sF),'jersey',len(jFc),'pants',len(pFc))
# push skin a touch inside clothing where covered
SL=S[sid].copy()
# ---------- UV unwrap for cloth
bpy.ops.wm.read_factory_settings(use_empty=True)
def unwrap(X,Fs,side,name):
    o=rnd.mesh(name,X,Fs);me=o.data;bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
    sd=[np.mean([side[v] for v in f])>0 for f in Fs]
    for e in bm.edges:
        if len(e.link_faces)==2 and sd[e.link_faces[0].index]!=sd[e.link_faces[1].index]:e.seam=True
    bm.to_mesh(me);bm.free();bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.unwrap(method='ANGLE_BASED',margin=.02);bpy.ops.uv.average_islands_scale();bpy.ops.uv.pack_islands(margin=.015);bpy.ops.object.mode_set(mode='OBJECT')
    uv=np.empty(len(me.loops)*2,'f4');me.uv_layers[0].data.foreach_get('uv',uv);o.select_set(False);return o,uv.reshape(-1,2)
js=jN[:,2]+.0;A_=adj(len(jid),jFc)
for _ in range(6):js=np.array([js[a].mean() for a in A_])*.5+js*.5
jo,juv=unwrap(JL,jFc,js,'JL')
# pants: split at front/back centre and inseam so the side stripe is unbroken
po,puv=unwrap(PL,pFc,PL[:,0],'PL')
# ---------- bake normals + AO
def bake(lo,hiname,Fs_hi,name,size=1024):
    import json
    with bpy.data.libraries.load('/tmp/sim.blend') as (f,t):t.objects=[hiname]
    h=t.objects[0];h.modifiers.clear();bpy.context.collection.objects.link(h);m=h.modifiers.new('s','SUBSURF');m.levels=m.render_levels=1;h.data.shade_smooth()
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=16
    mt=bpy.data.materials.new('bk');mt.use_nodes=True;n=mt.node_tree.nodes.new('ShaderNodeTexImage');mt.node_tree.nodes.active=n;lo.data.materials.clear();lo.data.materials.append(mt)
    for typ in('NORMAL','AO'):
        im=bpy.data.images.new(name+typ,size,size,alpha=False,float_buffer=False);im.colorspace_settings.name='Non-Color';n.image=im
        bpy.ops.object.select_all(action='DESELECT');h.select_set(True);lo.select_set(True);bpy.context.view_layer.objects.active=lo
        if typ=='AO':
            s.cycles.samples=48
            w=bpy.data.worlds.new('w');s.world=w;w.light_settings.distance=.12
        bpy.ops.object.bake(type=typ,use_selected_to_active=True,cage_extrusion=.03,max_ray_distance=.07,margin=8,normal_g='POS_Y');im.filepath_raw='/tmp/bk_%s_%s.png'%(name,typ);im.file_format='PNG';im.save()
    bpy.data.objects.remove(h)
if '--nobake' not in sys.argv:
    po.hide_render=True;bake(jo,'J',None,'jersey');po.hide_render=False;jo.hide_render=True;bake(po,'P',None,'pants')
pickle.dump(dict(JL=JL,PL=PL,jid=jid,pid=pid,sid=sid,jFc=jFc,pFc=pFc,sFc=sFc,sT=sT,juv=juv,puv=puv,armc=armc,hw=hw),open('/tmp/asm.pkl','wb'))

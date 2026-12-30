import sys;sys.path.insert(0,'.');from uniform import *
import rnd,pickle
d=np.load('/tmp/cl.npz');jFc,pFc,jT,pT=pickle.load(open('/tmp/clf.pkl','rb'))
def supermesh(c,r,e,az,ax,sg,name,nu=56,nv=28):
    V=[];sp=lambda v:np.sign(v)*np.abs(v)**(2/e)
    for j in range(nv+1):
        p=-np.pi/2+np.pi*j/nv
        for i in range(nu):t=2*np.pi*i/nu;V.append([r[0]*sp(np.cos(p))*sp(np.cos(t)),r[1]*sp(np.sin(p)),r[2]*sp(np.cos(p))*sp(np.sin(t))])
    V=np.array(V);a,b=np.radians(az),np.radians(ax);x,y,z=V.T;x,y=x*np.cos(a)-y*np.sin(a),x*np.sin(a)+y*np.cos(a);y,z=y*np.cos(b)-z*np.sin(b),y*np.sin(b)+z*np.cos(b);V=np.c_[(x+c[0])*sg,y+c[1],z+c[2]]
    return rnd.mesh(name,V,[[j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i] for j in range(nv) for i in range(nu)])
def solid(P,pads,name):
    o=rnd.mesh(name,P[:NB],BF)
    objs=[o]
    for k,(c,r,e,az,ax) in enumerate(pads):
        for s in(1,-1):objs.append(supermesh(c,r,e,az,ax,s,name+str(k)+str(s)))
    bpy.ops.object.select_all(action='DESELECT')
    for q in objs:q.select_set(True)
    bpy.context.view_layer.objects.active=o;bpy.ops.object.join();bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.008;m2=o.modifiers.new('s','SMOOTH');m2.iterations=5;m2.factor=.5
    bpy.ops.object.modifier_apply(modifier='r');bpy.ops.object.modifier_apply(modifier='s');return o
def simulate(name,X,Fs,sol,pinb,lv,frames,shrink,stiff,bend,grav=1.0,ext=.0):
    o=rnd.mesh(name,X,Fs);bpy.context.view_layer.objects.active=o
    vg=o.vertex_groups.new(name='pin');vg.add([int(i) for i in pinb],1,'REPLACE')
    m=o.modifiers.new('sub','SUBSURF');m.levels=lv;bpy.ops.object.modifier_apply(modifier='sub')
    c=o.modifiers.new('cl','CLOTH');s=c.settings;s.quality=6;s.mass=.18;s.tension_stiffness=s.compression_stiffness=stiff;s.shear_stiffness=stiff*.4;s.bending_stiffness=bend;s.air_damping=2;s.vertex_group_mass='pin';s.pin_stiffness=1;s.shrink_min=shrink;s.effector_weights.gravity=grav
    k=c.collision_settings;k.distance_min=.003;k.collision_quality=3;k.use_self_collision=False
    sol.modifiers.new('col','COLLISION') if 'col' not in [q.type.lower()[:3] for q in sol.modifiers] else None
    sol.collision.thickness_outer=.002;sol.collision.cloth_friction=6
    c.point_cache.frame_end=frames;sc=bpy.context.scene;sc.frame_end=frames
    for f in range(1,frames+1):sc.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);me=bpy.data.meshes.new_from_object(e);o.modifiers.clear();o.data=me;sc.frame_set(1);return o
if __name__=='__main__':
    t0=time.time();rnd.reset()
    Ps=P.copy();A=adj(NB,BF);ch=(P[:NB,2]>.8)&(y>5.2)&(y<8.2)&(np.abs(P[:NB,0])<1.9);
    for _ in range(70):
        Y=lap(Ps[:NB],A);Ps[:NB][ch]=Y[ch]
    sj=solid(Ps,SPADS,'sj');j=simulate('J',d['JX'],jFc,sj,d['bv'],2,50,-.065,9,.12);j.data.shade_smooth();print('jersey',time.time()-t0,len(j.data.vertices))
    sj.hide_render=True;bpy.data.objects.remove(sj)
    sp=solid(P,LPADS,'sp');p=simulate('P',d['PX'],pFc,sp,d['bp'],2,45,-.05,11,.10,.7);p.data.shade_smooth();print('pants',time.time()-t0)
    bpy.data.objects.remove(sp)
    for o in(j,p):
        me=o.data;a=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',a);np.save('/tmp/hi_%s.npy'%o.name,a.reshape(-1,3))
    bpy.ops.wm.save_as_mainfile(filepath='/tmp/sim.blend')

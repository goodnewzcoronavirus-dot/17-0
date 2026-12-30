import sys;sys.path.insert(0,'.');from uniform import *
import rnd,pickle
d=np.load('/tmp/cl.npz');jFc,pFc,jT,pT=pickle.load(open('/tmp/clf.pkl','rb'))
def solid(P,pads,name):
    o=rnd.mesh(name,P[:NB],BF)
    objs=[o]
    for c,r in pads:
        for s in ((1,-1) if c[0] else (1,)):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(c[0]*s*.1,-c[2]*.1,c[1]*.1),scale=(r[0]*.1,r[2]*.1,r[1]*.1));objs.append(bpy.context.object)
    bpy.ops.object.select_all(action='DESELECT')
    for q in objs:q.select_set(True)
    bpy.context.view_layer.objects.active=o;bpy.ops.object.join();bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.008;m2=o.modifiers.new('s','SMOOTH');m2.iterations=10;m2.factor=.5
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
    Ps=P.copy();A=adj(NB,BF);ch=(np.abs(P[:NB,2]-1.4)<1)&(y>5.8)&(y<8);
    for _ in range(12):
        Y=lap(Ps[:NB],A);Ps[:NB][ch]=Y[ch]
    sj=solid(Ps,PADS,'sj');j=simulate('J',d['JX'],jFc,sj,d['bv'],2,45,-.04,10,.2);j.data.shade_smooth();print('jersey',time.time()-t0,len(j.data.vertices))
    sj.hide_render=True;bpy.data.objects.remove(sj)
    TH=[([1.75,.2,1.05],[.62,1.35,.42]),([1.62,-1.55,1.0],[.5,.55,.32])]
    sp=solid(P,TH,'sp');p=simulate('P',d['PX'],pFc,sp,d['bp'],2,40,-.035,12,.12,.6);p.data.shade_smooth();print('pants',time.time()-t0)
    bpy.data.objects.remove(sp)
    for o in(j,p):
        me=o.data;a=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',a);np.save('/tmp/hi_%s.npy'%o.name,a.reshape(-1,3))
    bpy.ops.wm.save_as_mainfile(filepath='/tmp/sim.blend')
    rnd.world(st=.7);b=rnd.mesh('b',P[:NB],BF,VT,BFT);b.data.materials.append(rnd.mat('s',img='/home/claude/src/skins/young_african_male/young_darkskinned_male_diffuse.png',rough=.45,sss=.1))
    j.data.materials.append(rnd.mat('j',(.6,.02,.04),.6));p.data.materials.append(rnd.mat('p',(.7,.7,.72),.5))
    rnd.cam((-1.4,-3.8,.6),(0,0,.25),65,(900,1100),'/tmp/w1.png');rnd.cam((1.5,3.5,.9),(0,0,.25),65,(900,1100),'/tmp/w2.png')
    from PIL import Image
    a=Image.open('/tmp/w1.png');b=Image.open('/tmp/w2.png');c=Image.new('RGB',(1800,1100));c.paste(a,(0,0));c.paste(b,(900,0));c.save('/tmp/w.png')

import bpy,numpy as np,bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
bpy.ops.wm.open_mainfile(filepath='h0.blend');o=bpy.data.objects['hand']
NN=np.array([.852,-.075,.518]);NN/=np.linalg.norm(NN);U=-np.array([.501,-.169,-.8485]);U-=NN*U.dot(NN);U/=np.linalg.norm(U);X=np.cross(U,NN)
B=np.stack([X,U,NN]) # rows: x across, y up the arm, n out of the back
# work in that frame, metres
S=.137
V=np.array([v.co for v in o.data.vertices])@B.T
J=dict(elbow=(.16,2.05,-.33),wrist=(-.02,.28,.19),
 thumb1=(-.27,.12,.06),thumb2=(-.45,-.14,-.02),thumb3=(-.46,-.34,-.11),thumb4=(-.42,-.56,-.21),
 index1=(-.24,-.36,.31),index2=(-.205,-.74,.26),index3=(-.20,-.95,.16),index4=(-.205,-1.13,.06),
 middle1=(-.02,-.40,.32),middle2=(-.01,-.75,.21),middle3=(0,-.95,.04),middle4=(.005,-1.06,-.13),
 ring1=(.14,-.36,.26),ring2=(.17,-.65,.13),ring3=(.17,-.80,.0),ring4=(.175,-.91,-.13),
 pinky1=(.27,-.30,.20),pinky2=(.31,-.53,.10),pinky3=(.31,-.655,.0),pinky4=(.28,-.77,-.085))
J={k:np.array(v,float) for k,v in J.items()}
# settle each finger joint on the middle of the finger there
for f in('thumb','index','middle','ring','pinky'):
    for k in(2,3):
        p=J[f'{f}{k}'];d=J[f'{f}{k+1}']-J[f'{f}{k-1}'];d/=np.linalg.norm(d);q=p.copy()
        for _ in range(6):
            r=V-q;a=r@d;pl=r-np.outer(a,d);m=(abs(a)<.02)&(np.linalg.norm(pl,axis=1)<.092)
            if m.sum()<20:break
            w=pl[m];e1=np.cross(d,[0,0,1]);e1/=np.linalg.norm(e1);e2=np.cross(d,e1);c1=w@e1;c2=w@e2;q=q+.7*(e1*(c1.max()+c1.min())/2+e2*(c2.max()+c2.min())/2)
        print(f,k,np.round(p,3),'->',np.round(q,3),m.sum());J[f'{f}{k}']=q if np.linalg.norm(q-p)<.045 else p+(q-p)*.045/np.linalg.norm(q-p)
me=o.data
me.vertices.foreach_set('co',(V*S).ravel());me.update()
o.matrix_world.identity()
J={k:v*S for k,v in J.items()}
ax=(J['elbow']-J['wrist']);ax/=np.linalg.norm(ax)
# clean cut across the forearm, then carry it on to the elbow
bm=bmesh.new();bm.from_mesh(me)
cut=J['wrist']+ax*.075
r=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=cut,plane_no=ax,clear_outer=True)
bm.verts.ensure_lookup_table();bm.faces.ensure_lookup_table()
uvl=bm.loops.layers.uv.active
src=BVHTree.FromBMesh(bm);nf=len(bm.faces)
from mathutils.geometry import barycentric_transform
loop=[e for e in bm.edges if e.is_boundary]
cv=Vector(cut);lp=[e for e in loop if all(abs((v.co-cv).dot(Vector(ax)))<1e-4 for v in e.verts)];print('ring',len(lp),'boundary',len(loop))
# order ring
adj={}
for e in lp:
    a,b=e.verts;adj.setdefault(a,[]).append(b);adj.setdefault(b,[]).append(a)
st=next(iter(adj));ring=[st];prev=None;cur=st
while True:
    n=[v for v in adj[cur] if v is not prev]
    if not n or n[0] is st:break
    prev,cur=cur,n[0];ring.append(cur)
    if len(ring)>5000:break
print('ordered',len(ring))
P0=np.array([v.co for v in ring]);C0=(P0.max(0)+P0.min(0))/2;C0=cut+((C0-cut)-ax*((C0-cut)@ax))
thumb=np.array([-1,0,0.]);thumb-=ax*thumb.dot(ax);thumb/=np.linalg.norm(thumb);back=np.array([0,0,1.]);back-=ax*back.dot(ax);back/=np.linalg.norm(back)
L=.165;NR=60;rows=[ring];dirs=P0-C0
for i in range(1,NR+1):
    s=L*i/NR;t=s/L;row=[]
    k=1+.42*np.sin(min(1,t/.72)*np.pi/2)**1.6-(.10*max(0,(t-.72)/.28)**1.5)
    for q in dirs:
        u=q/np.linalg.norm(q);br=max(0,u@(thumb*.8+back*.6))**3;fl=max(0,-(u@back))**2;m=np.sin(min(1,t/.75)*np.pi/2)**2
        row.append(bm.verts.new(C0+ax*s+q*(k+.14*br*m+.10*fl*m)))
    rows.append(row)
SF=bm.faces[:]
new=[]
n=len(ring)
for i in range(NR):
    for j in range(n):
        a,b=rows[i][j],rows[i][(j+1)%n];c,d=rows[i+1][(j+1)%n],rows[i+1][j]
        try:f=bm.faces.new((a,b,c,d));f.smooth=True;new.append((f,i,j))
        except ValueError:pass
# same skin, folded back on itself, so there is no seam and no smear
P1=np.roll(P0,-1,0)
bad=0
def mir(s):
    T=.062;s=s%(2*T);return s if s<T else 2*T-s
for f,i,j in new:
    s0,s1=L*i/NR,L*(i+1)/NR;m0,m1=mir(s0),mir(s1)
    if abs(m1-m0)<1e-6:m1=m0+1e-4
    pts=[Vector(P0[j]-ax*m0),Vector(P1[j]-ax*m0),Vector(P1[j]-ax*m1),Vector(P0[j]-ax*m1)]
    c=sum(pts,Vector())/4;h=src.find_nearest(c)
    sf=SF[h[2]];ls=sf.loops;tri=[l.vert.co for l in ls][:3];uv=[Vector((*l[uvl].uv,0)) for l in ls][:3]
    for l,p in zip(f.loops,pts):
        hp=h[0]+ (p-c)-(p-c).dot(sf.normal)*sf.normal
        l[uvl].uv=barycentric_transform(hp,*tri,*uv)[:2]
bmesh.ops.recalc_face_normals(bm,faces=[f for f,_,_ in new])
f0=new[0][0];f0.normal_update()
if f0.normal.dot(f0.calc_center_median()-Vector(C0))<0:bmesh.ops.reverse_faces(bm,faces=[f for f,_,_ in new])
bm.to_mesh(me);bm.free();me.update();print('verts',len(me.vertices))
# bones
arm=bpy.data.armatures.new('rig');ao=bpy.data.objects.new('rig',arm);bpy.context.scene.collection.objects.link(ao);bpy.context.view_layer.objects.active=ao
bpy.ops.object.mode_set(mode='EDIT')
def bone(n,a,b,p=None):
    e=arm.edit_bones.new(n);e.head=a;e.tail=b;e.parent=arm.edit_bones[p] if p else None;return e
bone('fa',J['elbow'],J['wrist']);bone('hand',J['wrist'],(J['index1']+J['middle1']+J['ring1'])/3,'fa')
for f in('thumb','index','middle','ring','pinky'):
    for k in(1,2,3):bone(f'{f}{k}',J[f'{f}{k}'],J[f'{f}{k+1}'],'hand' if k==1 else f'{f}{k-1}')
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT');o.select_set(True);ao.select_set(True);bpy.context.view_layer.objects.active=ao
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
W=np.zeros((len(me.vertices),len(o.vertex_groups)))
for v in me.vertices:
    for g in v.groups:W[v.index,g.group]=g.weight
print([ (g.name,round(W[:,g.index].sum())) for g in o.vertex_groups],'unweighted',(W.sum(1)<.01).sum())
import json;json.dump({k:list(v) for k,v in J.items()},open('J.json','w'))
bpy.ops.wm.save_as_mainfile(filepath='h1.blend')

import sys;sys.path.insert(0,'.');import numpy as np,random,glob,os,bpy;from cloth import *;import rnd
from PIL import Image
S='/home/claude/src/';random.seed(5)
def obj(p):
    V=[];T=[];F=[];FT=[]
    for l in open(p):
        if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '):T.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('f '):
            a=[q.split('/') for q in l.split()[1:]];F.append([int(q[0])-1 for q in a]);FT.append([int(q[1])-1 for q in a])
    return np.array(V),np.array(T),F,FT
def clo(d,B):
    f=glob.glob(S+d+'/*.mhclo')[0];L=open(f).read().split('\n');sc=[1,1,1];rows=[];on=False;dele=[]
    for l in L:
        t=l.split()
        if not t:continue
        if t[0] in('x_scale','y_scale','z_scale'):i='xyz'.index(t[0][0]);sc[i]=abs(B[int(t[1])][i]-B[int(t[2])][i])/float(t[3])
        elif t[0]=='verts':on=True
        elif t[0]=='delete_verts':on=False;md='d'
        elif on and t[0].lstrip('-').isdigit():
            rows.append([float(x) for x in t])
    X=np.zeros((len(rows),3))
    for i,r in enumerate(rows):
        if len(r)==1:X[i]=B[int(r[0])]
        else:X[i]=B[int(r[0])]*r[3]+B[int(r[1])]*r[4]+B[int(r[2])]*r[5]+np.array(r[6:9])*sc
    V,T,F,FT=obj(glob.glob(S+d+'/*.obj')[0]);return X,T,F,FT
WA=WM # all base verts
ND={n:i for i,n in enumerate(BN)}
def kids(b):
    out=[b]
    for k,v in mh.SK['bones'].items():
        if v['parent']==b:out+=kids(k)
    return out
def rotm(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def jt(V,b):return mh.joint(V,mh.SK['bones'][b]['head'])
def pose(V,ua,fa):
    V=V.copy()
    for s,sg in(('L',1),('R',-1)):
        for bn,nx,d in(('upperarm01.'+s,'lowerarm01.'+s,ua[s]),('lowerarm01.'+s,'wrist.'+s,fa[s])):
            p=jt(V,bn);q=jt(V,nx);dd=np.array([d[0]*sg,d[1],d[2]],float);Rm=rotm(q-p,dd);w=WA[:,[ND[k] for k in kids(bn)]].sum(1)[:,None];V=V*(1-w)+((V-p)@Rm.T+p)*w
    return V
POSES=[lambda r:({s:(.14,-1,.05+r()*.1) for s in'LR'},{s:(.0,-1,.25+r()*.3) for s in'LR'}),
 lambda r:({s:(.25,-.75,.6) for s in'LR'},{s:(-.55,.45,.6) for s in'LR'}),
 lambda r:({s:(.45+r()*.3,.85,.1) for s in'LR'},{s:(.05,1,.12) for s in'LR'}),
 lambda r:({'L':(.18,-1,.1),'R':(.4,.9,.2)},{'L':(-.2,-.5,.8),'R':(.05,1,.1)})]
SKM=['young_african_male/young_darkskinned_male_diffuse','young_caucasian_male/young_lightskinned_male_diffuse','middleage_african_male/middleage_darkskinned_male_diffuse','young_caucasian_male2/young_lightskinned_male_diffuse2']
SKF=['young_african_female/young_darkskinned_female_diffuse','young_caucasian_female/young_lightskinned_female_diffuse','young_asian_female/young_lightskinned_female_diffuse3']
os.system('cd %s && unzip -oq mhassets.zip "skins/young_*female/*"'%S)
MC=['male_casualsuit02','male_casualsuit04','male_casualsuit06','male_casualsuit01','male_casualsuit05'];FC=['female_casualsuit01','female_casualsuit02']
HM=['short01','short02','short03','short04','afro01',None];HF=['bob01','bob02','long01','ponytail01','braid01']
# shirts to neutral white so the game can dye them
os.makedirs('/tmp/ct',exist_ok=True)
def dye(n):
    im=np.asarray(Image.open(S+'clothes/%s/%s_diffuse.png'%(n,n)).convert('RGB').resize((1024,1024))).astype(float)/255;mk=np.zeros((1024,1024))
    if n in('male_casualsuit02','male_casualsuit04','female_casualsuit01','female_casualsuit02','female_sportsuit01'):
        b=(im[...,2]>im[...,0]*1.35)&(im[...,2]>.35)|((im[...,0]>.7)&(im[...,2]<.4));yy=np.arange(1024)[:,None]/1024*np.ones((1,1024));xx=yy.T;reg=(yy<.42)|((xx>.72)&(yy<.92));mk=(reg).astype(float);l=np.where(im[...,0]>im[...,2]*.9,.6,im.max(2))
        for c in range(3):im[...,c]=np.where(mk>0,np.clip(.62+(l-.6)*.9,.3,.85),im[...,c])
    elif n=='male_casualsuit06':yy=np.arange(1024)[:,None]/1024*np.ones((1,1024));mk=(yy<.42).astype(float);im=np.where(mk[...,None]>0,np.where((im.max(2)-im.min(2)>.05)[...,None],.82,np.minimum(im,.82)),im)
    Image.fromarray((im*255).astype('u1')).save('/tmp/ct/%s.png'%n);Image.fromarray((mk*255).astype('u1')).save('/tmp/ct/%s_m.png'%n)
for n in MC+FC:dye(n)
def person(i,p,res,path,fem,staff=False):
    r=random.Random(i*7+(100 if staff else 0));g='female' if fem else 'male';V=V0.copy()
    mix={'averagemuscle-averageweight':.6,r.choice(['averagemuscle-maxweight','minmuscle-averageweight','maxmuscle-averageweight']):.4}
    for k,w in mix.items():mh.add(V,mh.MAC+'universal-%s-young-%s'%(g,k),w)
    sk=r.choice(SKF if fem else SKM);eth='african' if 'dark' in sk else 'asian' if 'diffuse3' in sk else 'caucasian';mh.add(V,mh.MAC+'%s-%s-young'%(eth,g),1)
    V=pose(V,*POSES[p](random.Random(i*31+p).random))
    rnd.reset();s=bpy.context.scene;s.cycles.samples=20;s.render.film_transparent=True;s.view_settings.view_transform='Standard'
    rnd.world('/home/claude/src/hdri/overcast_soil_puresky.hdr',.55)
    bd=rnd.mesh('b',V[:NB],BF,VT,BFT);bd.data.materials.append(rnd.mat('s',img=S+'skins/'+sk+'.png',rough=.6))
    c=r.choice(FC if fem else (MC[:3] if not staff else MC[:2]));its=[('clothes/'+c,'/tmp/ct/%s.png'%c,'/tmp/ct/%s_m.png'%c)];h=r.choice(HF if fem else HM)
    if h:its.append(('hair/'+h,glob.glob(S+'hair/%s/*diffuse*'%h)[0],None))
    its.append(('clothes/shoes0%d'%r.choice([1,3,5]),None,None));obs=[(bd,None)]
    # hide skin under clothes: shrink body
    N=normals(V[:NB],BF);me=bd.data
    for d,tx,mk in its:
        X,T,Fc,FTc=clo(d,V);o=rnd.mesh('c',X,Fc,T,FTc);
        if tx is None:tx=glob.glob(S+d+'/*diffuse*')[0]
        m=rnd.mat('c',img=tx,rough=.8)
        if 'hair' in d:
            b=m.node_tree.nodes['Principled BSDF'];ti=[n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'][0];m.node_tree.links.new(ti.outputs[1],b.inputs['Alpha'])
        o.data.materials.append(m);obs.append((o,mk))
    cov=(V[:NB,1]<jt(V,'neck01')[1]-.35)&(WA[:NB][:,[ND[k] for q in('lowerarm01.L','lowerarm01.R') for k in kids(q)]].sum(1)<.4);co=np.c_[V[:NB,0],-V[:NB,2],V[:NB,1]]*.1;nn=np.c_[N[:,0],-N[:,2],N[:,1]];co[cov]-=nn[cov]*.022;me.vertices.foreach_set('co',co.astype('f4').ravel())
    H_=2.45;fl=V[:NB,1].min()*.1;cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=H_;co_=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(co_);a=(r.random()-.5)*.8
    co_.location=(np.sin(a)*8,-np.cos(a)*8,fl+H_/2-.6);from mathutils import Vector
    co_.rotation_euler=(Vector((0,0,fl+H_/2-.03))-co_.location).to_track_quat('-Z','Y').to_euler();s.camera=co_;s.render.resolution_x,s.render.resolution_y=res;s.render.image_settings.color_mode='RGBA';s.render.filepath=path+'.png';bpy.ops.render.render(write_still=True)
    s.cycles.samples=4;s.cycles.use_denoising=False;s.world.node_tree.nodes['Background'].inputs[1].default_value=0
    for o,mk in obs:
        for m in o.data.materials:
            nt=m.node_tree;ou=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0];e=nt.nodes.new('ShaderNodeEmission')
            if mk:
                t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(mk);nt.links.new(t.outputs[0],e.inputs[0])
            else:e.inputs[0].default_value=(0,0,0,1)
            nt.links.new(e.outputs[0],ou.inputs[0])
    s.render.filepath=path+'_m.png';bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    os.makedirs('/tmp/cr',exist_ok=True);A=np.zeros((2048,2048,4),'f4')
    def cell(path,x,y,w,h):
        a=np.asarray(Image.open(path+'.png')).astype('f4')/255;m=np.asarray(Image.open(path+'_m.png').convert('L')).astype('f4')/255;al=a[...,3];o=a.copy();o[...,3]=np.where(al>.5,np.where(m>.5,1.,.72),al*.72)
        # bleed colour outwards so mips stay clean
        k=al>.5;c=o[...,:3]*k[...,None]
        for _ in range(14):
            s=np.zeros_like(c);q=np.zeros(k.shape)
            for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):s+=np.roll(c,(dy,dx),(0,1));q+=np.roll(k,(dy,dx),(0,1))
            f_=(~k)&(q>0);c[f_]=s[f_]/q[f_][:,None];k=k|f_
        o[...,:3]=c;A[y:y+h,x:x+w]=o
    n=0
    for i in range(16):
        for p in range(4):
            f='/tmp/cr/c%d_%d'%(i,p)
            if not os.path.exists(f+'_m.png'):person(i,p,(128,256),f,i%3==1)
            cell(f,i*128,p*256,128,256)
    for i in range(8):
        for p in range(2):
            f='/tmp/cr/s%d_%d'%(i,p)
            if not os.path.exists(f+'_m.png'):person(i,p,(256,512),f,i==6,True)
            cell(f,i*256,1024+p*512,256,512)
    im=Image.fromarray((np.clip(A,0,1)*255).astype('u1'));im.save('/tmp/crowd.png');im.save('/home/claude/game/r/crowd.webp',quality=84,alpha_quality=90,method=6,exact=True)

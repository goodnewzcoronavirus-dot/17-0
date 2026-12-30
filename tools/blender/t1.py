import sys;sys.path.insert(0,'.');import mh,rnd,numpy as np,bpy
s=rnd.reset();rnd.world();V,VT,F,FT,G=mh.load_base();bi=[i for i,g in enumerate(G) if g=='body']
sk=rnd.mat('s',img='/home/claude/src/skins/young_african_male/young_darkskinned_male_diffuse.png',rough=.45,sss=.1)
for j,(k,b) in enumerate(mh.BUILDS.items()):
    W=mh.build(V,*b);o=rnd.mesh(k,W[:13380],[F[i] for i in bi],VT,[FT[i] for i in bi]);o.data.materials.append(sk);o.location=(j*1.5-2.25,0,.82);
g=rnd.mesh('g',np.array([[-99,-.0,-99],[99,-.0,-99],[99,-.0,99],[-99,-.0,99.]]),[[3,2,1,0]]);g.data.materials.append(rnd.mat('g',(.05,.12,.03),1))
rnd.cam((0,-7,1.4),(0,0,1.0),42,(1500,620),'/tmp/b1.png')

import numpy as np
from gear import M,grid,ss,tube
# Helmet in the space of the solved head (decimetres, y up, z forward). Proportions measured from
# photographs of players: shell 24 cm wide, 29.5 cm long, brow edge 2.5 cm above the eyebrows,
# jaw flaps level with the mouth, cage 2.5 cm ahead of the shell, 8 mm coated bars.
# The shape is our own design. No maker's marks.
C=np.array([0,10.86,.55])
ANCHOR=np.array([0,10.66331,1.17050])   # mean of the head vertices these numbers were measured on
EYE=10.68
def shell_r(a,e,detail=True):
    ca,sa=np.cos(a),np.sin(a);ce,se=np.cos(e),np.sin(e);x=sa*ce;z=ca*ce;y=se
    rz=np.where(z>0,1.47,1.50);ry=np.where(y>0,1.42,1.36);k=2.22
    r=(np.abs(x/1.215)**k+np.abs(y/ry)**k+np.abs(z/rz)**k)**(-1/k)
    if not detail:return r
    X=np.abs(x)*r;Y=y*r;Z=z*r
    # flatter forehead, fuller back of the skull
    r=r-.035*np.exp(-((e-.62)/.30)**2)*ss(.9,.2,np.abs(a))
    r=r+.035*np.exp(-((e-.12)/.38)**2)*ss(2.1,2.9,np.abs(a))
    # raised crown panel: narrow over the brow, wide at the back
    w=.44+.14*ss(.6,-1.,Z);r=r+.034*ss(w+.10,w-.10,X)*ss(.10,.42,y)
    # shoulder line from the temple round behind the ear
    ln=.18-.30*ss(.2,1.35,-Z)+.16*ss(.5,1.1,Z);r=r+.050*ss(-.045,.045,Y-ln)*ss(.62,.95,X/1.2+.25*ss(.3,-1.2,Z))*ss(.95,.45,y)
    # jaw flap leaves the head a little
    r=r+.05*ss(-.35,-.85,Y)*ss(.1,.8,Z+.35)
    # flared shelf at the nape
    r=r+.05*np.exp(-((Y+.80)/.13)**2)*ss(2.2,2.7,np.abs(a))
    return r
def at(a,e,off=0.):
    r=shell_r(a,e)+off;return np.stack([np.sin(a)*np.cos(e)*r,np.sin(e)*r,np.cos(a)*np.cos(e)*r],-1)+C
def cat(P,n):
    P=np.array(P,float);Q=[]
    for i in range(len(P)-1):
        p0=P[i-1] if i else 2*P[0]-P[1];p1,p2=P[i],P[i+1];p3=P[i+2] if i+2<len(P) else 2*P[-1]-P[-2]
        for t in np.linspace(0,1,24,endpoint=False):Q.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    Q.append(P[-1]);return np.array(Q)
def dirz(z,y,x0=1.0): # azimuth and elevation of a point on the side of the shell given in profile (z,y)
    lo,hi=0.,1.6
    for _ in range(40):
        x=(lo+hi)/2;v=np.array([x,y-C[1],z-C[2]]);d=np.linalg.norm(v);a=np.arctan2(v[0],v[2]);e=np.arcsin(v[1]/d)
        if d<shell_r(np.array(a),np.array(e)):lo=x
        else:hi=x
    return a,e
# edge of the shell in profile, from the middle of the brow round the face opening, under the flap, to the nape
BROW=[(0.,.205),(.18,.202),(.36,.192),(.54,.172)]                   # azimuth, elevation: brow
SIDE=[(1.46,11.02),(1.26,10.86),(1.17,10.62),(1.20,10.36),(1.29,10.10),(1.30,9.86),(1.17,9.70),(.92,9.655),(.62,9.70),(.36,9.79),(.10,9.88),(-.14,9.94)]
NAPE=[(2.45,-.575),(2.72,-.60),(2.95,-.605),(np.pi,-.605)]
def edge():
    return BROW+[dirz(z,y) for z,y in SIDE]+NAPE
def pol(a,e):q=np.pi/2-e;return np.stack([np.sin(a)*q,np.cos(a)*q],-1)
def unpol(p):q=np.hypot(p[...,0],p[...,1]);return np.arctan2(p[...,0],p[...,1]),np.pi/2-q
def disc(nu,nv):
    E=np.array(edge());c=cat(E,0);W=at(c[:,0],c[:,1]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(W,axis=0),axis=1))]
    p=pol(c[:,0],c[:,1]);tv=np.gradient(p,axis=0);tv/=np.linalg.norm(tv,axis=1,keepdims=True)+1e-9;turn=np.r_[0,np.cumsum(np.abs(np.diff(np.unwrap(np.arctan2(tv[:,0],tv[:,1])))))]
    w=s/s[-1]*1.6+turn/turn[-1]*.8;h=nu//2;tt=np.linspace(0,w[-1],h+1);half=np.stack([np.interp(tt,w,c[:,i]) for i in(0,1)],-1)
    B=pol(half[:,0],half[:,1]);loop=np.concatenate([B,(B*[-1,1])[1:-1][::-1]]);n=len(loop)
    R=np.linspace(0,1,nv)[1:]**.96;G=R[:,None,None]*loop[None];G[:,:,1]+= (1-R)[:,None]*(-.10)
    for _ in range(900):                                    # relax so the rows follow the opening
        N=G.copy();ctr=G[0].mean(0);pr=np.concatenate([np.repeat(ctr[None],n,0)[None],G[:-1]])
        up,dn=pr[:-1],G[1:];N[:-1]=.25*(up+dn+np.roll(G[:-1],1,1)+np.roll(G[:-1],-1,1))*.9+G[:-1]*.1;G=N
    return G,n
def shell(nu=120,nv=30):
    m=M();G,n=disc(nu,nv);a,e=unpol(G);c0=G[0].mean(0);a0,e0=unpol(c0)
    V=np.concatenate([at(a,e).reshape(-1,3),at(a0,e0)[None]]);uv=np.stack([a/(2*np.pi)+.5,e/np.pi+.5],-1).reshape(-1,2);uv=np.r_[uv,[[a0/(2*np.pi)+.5,e0/np.pi+.5]]]
    F=[f[::-1] for f in grid(n,nv-1,True)];k=len(V)-1;F+=[[k,i,(i+1)%n] for i in range(n)]
    m.add(V,F,uv,4)
    # rim: rolls over and turns inside, then the liner
    rim=at(a[-1],e[-1]);nr=np.stack([np.sin(a[-1])*np.cos(e[-1]),np.sin(e[-1]),np.cos(a[-1])*np.cos(e[-1])],-1)
    out=rim-at(a[-3],e[-3]);out/=np.linalg.norm(out,axis=1,keepdims=True)
    m.add(np.concatenate([rim,rim+out*.012-nr*.014,rim+out*.012-nr*.036,rim-nr*.05]),grid(n,4,True),np.tile(np.c_[np.full(n,.5),np.full(n,.02)],(4,1)),40)
    flap=ss(.4,.75,np.abs(a[-1]))*ss(2.3,1.7,np.abs(a[-1]))
    L=[rim-nr*.05]
    for j,d in((0,.085),(1,.13+.0*flap),(3,.17+.13*flap),(6,.19+.16*flap),(11,.19+.08*flap),(18,np.full(n,.18)),(nv-3,np.full(n,.17))):
        jj=nv-2-j;L.append(at(a[jj],e[jj],0)-np.stack([np.sin(a[jj])*np.cos(e[jj]),np.sin(e[jj]),np.cos(a[jj])*np.cos(e[jj])],-1)*np.broadcast_to(d,(n,))[:,None])
    m.add(np.concatenate(L),grid(n,len(L),True),np.zeros((n*len(L),2)),41)
    return m
# ---------------- cage
BZ=lambda y:2.27-.13*ss(10.9,11.35,y)-.05*ss(10.6,11.1,y)-.17*ss(10.15,9.4,y)            # how far forward the middle of the cage is
def Z(x,y):return BZ(y)-(1.15-.10*ss(10.2,9.5,y))*(np.abs(x)/1.20)**2.35
def zs(x,y): # how far forward the shell is at a point seen from the front
    lo,hi=0.,2.
    for _ in range(36):
        z=(lo+hi)/2;v=np.array([x,y-C[1],z]);d=np.linalg.norm(v)
        if d<shell_r(np.arctan2(v[0],v[2]),np.arcsin(v[1]/d)):lo=z
        else:hi=z
    return z+C[2]
def B(x,y):
    z=float(Z(x,y))
    if y>11.0:z=max(z,zs(x,max(y,11.12))+.085*ss(11.0,11.12,y))
    return [x,y,z]
def hbar(x,y0,y1,n=9,p=2.):return [B(t,y0+(y1-y0)*abs(t/x)**p) for t in np.linspace(-x,x,n)]
def on(z,y,off,s=1):
    a,e=dirz(z,y);return (at(np.array(a),np.array(e),off)*[s,1,1]).tolist()
def cage(style,r=.040,seg=8,sub=5):
    L=[]
    top=hbar(.98,11.27,11.20,11);L.append(top)
    # side frame: brow, down past the eye, along the cheek, under the chin and up again
    S=lambda s,p:[[p_[0]*s,p_[1],p_[2]] for p_ in p]
    if style==2:
        L.append(hbar(1.02,11.09,11.03,11))
        L.append(hbar(1.10,10.53,10.62,9))
        L.append(hbar(1.08,10.30,10.36,9))
        L.append(hbar(.97,9.90,9.96,9))
        fr=[B(.98,11.20),B(1.03,10.90),B(1.02,10.55),B(1.00,10.25),B(.95,9.90),B(.78,9.66),B(.45,9.52),B(0,9.475)]
        for x,x2 in((.42,.32),(-.42,-.32)):L.append([B(x,10.545),B((x+x2)/2,10.24),B(x2,9.905)])
        L.append([B(0,10.53),B(0,10.0),B(0,9.475)])
        for x in(.23,-.23):L.append([B(x,11.265),B(x,11.17),B(x,11.09)])
    elif style==1:
        L.append(hbar(1.08,10.42,10.55,9))
        L.append(hbar(1.03,10.02,10.20,9))
        fr=[B(.98,11.20),B(1.04,10.92),B(1.03,10.55),B(.99,10.22),B(.86,9.93),B(.58,9.74),B(0,9.67)]
        L.append([B(0,10.42),B(0,10.05),B(0,9.67)])
        for x in(.28,-.28):L.append([B(x,11.265),B(x*1.3,11.22),B(x*1.9,11.07),B(1.035*np.sign(x),10.92)])
    else:
        L.append(hbar(1.07,10.39,10.52,9))
        fr=[B(.98,11.20),B(1.04,10.92),B(1.02,10.52),B(.95,10.16),B(.80,9.88),B(.52,9.74),B(0,9.69)]
        for x,x2 in((.46,.40),(-.46,-.40)):L.append([B(x,10.41),B((x+x2)/2,10.1),B(x2,9.72)])
        L.append([on(1.27,10.21,.075,-1),B(-1.03,10.18),B(-.90,10.02),B(-.455,9.97)]);L.append([on(1.27,10.21,.075,1),B(1.03,10.18),B(.90,10.02),B(.455,9.97)])
        for x in(.30,-.30):L.append([B(x,11.265),B(x*1.6,11.18),B(1.035*np.sign(x),10.92)])
    L.append(fr+[[-p[0],p[1],p[2]] for p in fr[:-1][::-1]])
    for s in(1,-1):
        ya,yb,xa,xb={2:(10.62,10.36,1.10,1.08),1:(10.55,10.20,1.08,1.03),0:(10.52,10.18,1.07,1.03)}[style]
        L.append([(np.array(B(xa,ya))*[s,1,1]).tolist(),on(1.20,10.50,.09,s),on(1.07,10.45,.055,s),on(1.005,10.35,.05,s),on(1.06,10.25,.055,s),on(1.20,10.22,.09,s),(np.array(B(xb,yb))*[s,1,1]).tolist()])
        L.append(S(s,[B(.98,11.20),on(1.38,11.15,.075),on(1.24,11.12,.05)]))                               # back to the temple
    m=M()
    for l in L:m.add(*tube(l,r,seg,sub=sub),5)
    return m
def slab(c,u,v,n,su,sv,th,part,m,ex=3.2,k=20,crown=.35,uv=(0,0)): # rounded plate: centre, two axes, normal
    c,u,v,n=[np.array(q,float) for q in(c,u,v,n)];n/=np.linalg.norm(n);u-=n*(u@n);u/=np.linalg.norm(u);v=np.cross(n,u);T=np.arange(k)/k*2*np.pi;ct,st=np.cos(T),np.sin(T);q=(np.abs(ct)**ex+np.abs(st)**ex)**(-1/ex);px,py=ct*q,st*q;V=[]
    for s_,h in((1.,-.3),(1.,.55),(.94,.85),(.80,1.),(.35,1.+crown*.2)):V.append(c+np.outer(px*su*s_,u)+np.outer(py*sv*s_,v)+n*th*h)
    V=np.concatenate(V);F=grid(k,5,True);V=np.r_[V,[c+n*th*(1+crown*.25)]];F+=[[4*k+i,4*k+(i+1)%k,5*k] for i in range(k)];m.add(V,F,np.tile(uv,(len(V),1)),part)
def snorm(a,e):
    d=.02;p=at(np.array(a),np.array(e));x=at(np.array(a+d),np.array(e))-p;y=at(np.array(a),np.array(e+d))-p;n=np.cross(x,y);n/=np.linalg.norm(n);return p,n if n@(p-C)>0 else -n,x
def screw(c,n,m,r=.034):
    slab(c,[0,1,.01] if abs(n[1])<.9 else [1,0,0],None if 0 else [1,0,0],n,r,r,.022,42,m,ex=2,k=10)
def hardware(m):
    # front bumper: soft plate over the brow, wraps the edge
    nx=15;ys=[(.60,-.02),(.585,.045),(.53,.062),(.40,.066),(.27,.066),(.215,.060),(.180,.02),(.178,-.06),(.20,-.14)];V=[]
    for e,off in ys:
        for i in range(nx):
            t=-1+2*i/(nx-1);sh=1-.30*max(0,(e-.40)/.2)**2;a=.30*t*sh;edge_=(1-abs(t)**8);V.append(at(np.array(a),np.array(e-.0*abs(t)),off*edge_-.03*(1-edge_)))
    m.add(V,grid(nx,len(ys)),np.zeros((len(V),2)),43)
    # two clear clips over the top bar at the brow with a screw in each
    for s in(1,-1):
        a=.155*s;p,n,x=snorm(a,.40);top=np.array(at(np.array(a),np.array(.50),.07));p2=np.array(at(np.array(a),np.array(.33),.07));bar=np.array(B(.205*s,11.268))
        pts=[top,p2,bar+[0,.075,.0],bar+[0,.045,.055],bar+[0,-.02,.062],bar+[0,-.065,.02],bar+[0,-.06,-.05]];strip(pts,[1,0,0],.085,.022,44,m)
        q=np.array(at(np.array(a),np.array(.44),.095));screw(q,n,m,.045)
        # temple clip
        a_,e_=dirz(1.20,11.10);p,n,_=snorm(a_*1.,e_);p=p*[s,1,1];n=n*[s,1,1];slab(p+n*.03,[0,.15,-1],0*n+1,n,.13,.075,.045,44,m,ex=3);screw(p+n*.07+np.array([0,.0,-.04]),n,m,.036)
        # jaw clip
        a_,e_=dirz(1.10,10.33);p,n,_=snorm(a_,e_);p=p*[s,1,1];n=n*[s,1,1];slab(p+n*.03,[0,.0,-1],0*n+1,n,.15,.125,.055,44,m,ex=2.6);screw(p+n*.085+np.array([0,0,-.05]),n,m,.042)
        # low snaps on the flap and behind the ear
        for z,y in((.86,9.86),(.40,10.02),(.62,10.98)):
            a_,e_=dirz(z,y);p,n,_=snorm(a_,e_);screw(p*[s,1,1],n*[s,1,1],m,.036)
def strip(pts,ax,w,th,part,m,sub=5,uv=0.): # flat strap or clip following a line; ax is the width direction (or one per point)
    P=cat(pts,0)[::max(1,24//sub)];P=np.r_[P,[pts[-1]]] if np.linalg.norm(P[-1]-pts[-1])>1e-6 else P;n=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9
    A=np.array(ax,float);A=np.tile(A,(n,1)) if A.ndim==1 else np.stack([np.interp(np.linspace(0,1,n),np.linspace(0,1,len(A)),A[:,i]) for i in range(3)],-1)
    A-=T*(A*T).sum(1,keepdims=True);A/=np.linalg.norm(A,axis=1,keepdims=True)+1e-9;N=np.cross(T,A);ww=np.full(n,w) if np.isscalar(w) else np.interp(np.linspace(0,1,n),np.linspace(0,1,len(w)),w);V=[]
    for sx,sn in((-1,0),(-.92,1),(.92,1),(1,0),(.92,-1),(-.92,-1)):V.append(P+A*(sx*ww)[:,None]+N*sn*th)
    V=np.stack(V,1).reshape(-1,3);F=[]
    for j in range(n-1):
        for i in range(6):a=j*6+i;b=j*6+(i+1)%6;F.append([a,b,b+6,a+6])
    F.append([5,4,3,2,1,0]);F.append([(n-1)*6+i for i in range(6)])
    # face outward
    c=V.mean(0);q=V[F[1]];nn=np.cross(q[1]-q[0],q[2]-q[0]);
    if nn@N[0]<0:F=[f[::-1] for f in F]
    m.add(V,F,np.c_[np.tile([0,.1,.9,1,.9,.1],n),np.repeat(np.linspace(0,1,n),6)],part)
class Skin:   # distance from the head so straps lie on the cheek
    def __init__(s,V,F):
        import bpy;from mathutils.bvhtree import BVHTree;from mathutils import Vector;s.V=Vector;s.b=BVHTree.FromPolygons([Vector(v) for v in V],[list(map(int,f)) for f in F])
    def out(s,p,d,off):
        d=np.array(d,float);d/=np.linalg.norm(d);o=np.array(p,float)+d*1.6;h=s.b.ray_cast(s.V(o),s.V(-d));return np.array(h[0])+d*off if h[0] is not None else np.array(p,float)
def drape(sk,a,b,n,off=.045,bow=.0):
    o=[]
    for t in np.linspace(0,1,n+2)[1:-1]:
        p=a+(b-a)*t;ax=np.array([0,p[1],.62]);d=p-ax;r=np.linalg.norm(d);q=sk.out(ax,d,off);o.append(ax+d/r*max(r,np.linalg.norm(q-ax)) if np.linalg.norm(q-ax)<r+.45 else p)
    return o
def strap(m,sk,cx=(0,9.72)):
    # moulded cup on the chin
    nu,nv=17,9;V=[];ax=.50;y0,y1=9.42,9.79
    for j in range(nv):
        v=j/(nv-1)
        for i in range(nu):
            u=-1+2*i/(nu-1);w=ax*(1-.28*abs(2*v-1)**2.4);x=u*w;y=y0+(y1-y0)*v+.10*u*u*(1-v)-.02*u*u*v+.03*np.exp(-(u/.25)**2)*v*0;ang=x/.62*.75;lift=np.clip((9.66-y)/.3,0,1);d=np.array([np.sin(ang),-lift*1.0,np.cos(ang)]);p=sk.out([x*.55,y,1.15],d,.075+.03*max(0,1-abs(u)*1.6)*(1-abs(2*v-1)**2));e_=max(abs(u),abs(2*v-1));p-=d/np.linalg.norm(d)*.045*ss(.80,1.,e_);V.append(p)
    V=np.array(V).reshape(nv,nu,3)
    for _ in range(3):V[1:-1,1:-1]=(V[1:-1,1:-1]*2+V[:-2,1:-1]+V[2:,1:-1]+V[1:-1,:-2]+V[1:-1,2:])/6
    m.add(V.reshape(-1,3),[f[::-1] for f in grid(nu,nv)] if np.cross(V[4,9]-V[4,8],V[5,8]-V[4,8])[2]<0 else grid(nu,nv),np.tile([.5,.5],(nu*nv,1)),45)
    for s in(1,-1):
        S=lambda *p:np.array(p)*[s,1,1]
        # high strap: cup, up the cheek inside the cage, out over the edge of the shell, buckle at the temple
        a=V[5,nu-2 if s>0 else 1];pts=[a];ex=np.array(on(1.27,10.60,-.10,s))
        pts+=drape(sk,a,ex,4);pts.append(np.array(on(1.22,10.64,.02,s)))
        for z,y,o in((1.08,10.74,.034),(.94,10.86,.034),(.78,11.0,.034)):pts.append(np.array(on(z,y,o,s)))
        strip(pts,[[0,.9,.3],[0,.75,.6],[0,.7,.72],[0,.7,.72]],.085,.012,46,m,sub=4)
        q=dirz(.88,10.90);p,n,_=snorm(*q);slab(p*[s,1,1]+n*[s,1,1]*.045,S(0,.7,-.72),0*n+1,n*[s,1,1],.135,.115,.035,47,m,ex=4)
        # low strap: cup, along the jaw, under and up over the flap behind the ear hole
        a=V[2,nu-2 if s>0 else 1];pts=[a];ex=np.array(on(.98,9.63,-.03,s))
        pts+=drape(sk,a,ex,3)
        for z,y,o in((.80,9.70,.04),(.62,9.84,.034),(.42,10.0,.034)):pts.append(np.array(on(z,y,o,s)))
        strip(pts,[[0,1,.1],[0,1,.2],[0,.9,.5],[0,.7,.72]],.088,.012,46,m,sub=4)
        q=dirz(.46,9.98);p,n,_=snorm(*q);slab(p*[s,1,1]+n*[s,1,1]*.045,S(0,.7,-.72),0*n+1,n*[s,1,1],.135,.115,.035,47,m,ex=4)
def pads(m,sk):
    # brow pad and jaw pads you can see through the cage
    V=[];nx,ny=13,5
    for j in range(ny):
        for i in range(nx):
            t=-1+2*i/(nx-1);v=j/(ny-1);a=.62*t;e=.17+.30*v;e_=max(abs(t),abs(2*v-1));V.append(at(np.array(a),np.array(e-.03*t*t),-.17-.13*(1-ss(.7,1.,e_))))
    m.add(V,grid(nx,ny),np.zeros((nx*ny,2)),41)
    for s in(1,-1):
        V=[];nx,ny=9,9
        for j in range(ny):
            for i in range(nx):
                u=-1+2*i/(nx-1);v=-1+2*j/(ny-1);z=1.02+.24*u-.02*v+.05*(-v);y=10.18+.42*v;q=dirz(min(z,1.27),max(y,9.72));e_=max(abs(u),abs(v));p=at(np.array(q[0]),np.array(q[1]),-.09-.20*(1-ss(.62,1.,e_)));V.append(p*[s,1,1])
        F=grid(nx,ny);m.add(V,F if s<0 else [f[::-1] for f in F],np.zeros((nx*ny,2)),48)
def visor():
    m=M();nx,ny=21,6;V=[];UV=[]
    for j in range(ny):
        v=j/(ny-1);y=11.17-.62*v
        for i in range(nx):
            t=-1+2*i/(nx-1);x=1.0*t;yy=y+.10*v*t*t-.05*(1-v)*t*t;V.append([x,yy,float(Z(x,yy))-.075]);UV.append([i/(nx-1),v])
    m.add(V,[f[::-1] for f in grid(nx,ny)],UV,7);return m
def full(sk,style=2,vis=False):
    m=shell();h=M();hardware(h);strap(h,sk);pads(h,sk)
    V,F,UV,p=h.get();m.add(V,F,UV,0);m.p=m.p[:-len(V)]+list(p);c=cage(style);V,F,UV,p=c.get();m.add(V,F,UV,5)
    return m

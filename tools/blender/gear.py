import numpy as np
# all in decimetres, y up, z forward, relative to skill build
class M:
    def __init__(s):s.v=[];s.f=[];s.uv=[];s.p=[];s.n=0
    def add(s,V,F,UV,part):
        V=np.asarray(V,float);s.v.append(V);s.f+= [[int(i)+s.n for i in f] for f in F];s.uv.append(np.asarray(UV,float));s.p+=[part]*len(V);s.n+=len(V)
    def get(s):return np.concatenate(s.v),s.f,np.concatenate(s.uv),np.array(s.p)
def grid(nu,nv,wrap=False):
    F=[]
    for j in range(nv-1):
        for i in range(nu if wrap else nu-1):
            a=j*nu+i;b=j*nu+(i+1)%nu;F.append([a,b,b+nu,a+nu])
    return F
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def tube(pts,r,seg=8,closed=False,sub=6):
    P=np.array(pts,float)
    # catmull-rom
    if sub>1:
        Q=[];n=len(P)
        for i in range(n if closed else n-1):
            p0=P[(i-1)%n] if closed or i>0 else 2*P[0]-P[1];p1=P[i];p2=P[(i+1)%n];p3=P[(i+2)%n] if closed or i+2<n else 2*P[-1]-P[-2]
            for k in range(sub):
                t=k/sub;Q.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
        if not closed:Q.append(P[-1])
        P=np.array(Q)
    n=len(P);T=np.roll(P,-1,0)-np.roll(P,1,0)
    if not closed:T[0]=P[1]-P[0];T[-1]=P[-1]-P[-2]
    ln_=np.linalg.norm(T,axis=1,keepdims=True)
    for q_ in range(1,n):
        if ln_[q_]<1e-9:T[q_]=T[q_-1];ln_[q_]=ln_[q_-1]
    T/=np.maximum(ln_,1e-9);u=np.cross(T[0],[0,1,.01]);
    if np.linalg.norm(u)<.1:u=np.cross(T[0],[1,0,0])
    u/=np.linalg.norm(u);V=[];UV=[]
    rr=np.full(n,r) if np.isscalar(r) else np.interp(np.linspace(0,1,n),np.linspace(0,1,len(r)),r)
    for i in range(n):
        u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u);w=np.cross(T[i],u)
        for k in range(seg):
            a=k/seg*2*np.pi;V.append(P[i]+(u*np.cos(a)+w*np.sin(a))*rr[i]);UV.append([k/seg,i/n])
    F=[]
    for j in range(n if closed else n-1):
        for i in range(seg):
            a=j*seg+i;b=j*seg+(i+1)%seg;c=((j+1)%n)*seg+(i+1)%seg;d=((j+1)%n)*seg+i;F.append([a,d,c,b])
    if not closed:F.append(list(range(seg)));F.append([ (n-1)*seg+i for i in range(seg)][::-1])
    return np.array(V),F,np.array(UV)
HC=np.array([0,10.76,.42])  # helmet centre
def shell_r(a,e):
    # a azimuth from front, e elevation
    ca,sa=np.cos(a),np.sin(a);ce,se=np.cos(e),np.sin(e)
    x=sa*ce;z=ca*ce;y=se
    rx,ry=1.2,1.17+.0*z;rz=np.where(z>0,1.38,1.42)
    ryb=np.where(y>0,1.33,1.3);k=2.35
    r=(np.abs(x/rx)**k+np.abs(y/ryb)**k+np.abs(z/rz)**k)**(-1/k)
    # raised centre band and brow bumper, crease above the ears
    r=r+.028*ss(.34,.26,np.abs(x)*r)*ss(-.1,.3,y)
    r=r+.018*np.exp(-((e-.52)/.05)**2)*ss(.5,1.1,np.abs(a))
    return r
def lower(a):
    A=np.abs(a);brow=.40-.05*np.cos(a*1.5)
    side=-.80;back=-.50
    e=np.where(A<1.25,brow+(side-brow)*ss(.99,1.13,A),side+(back-side)*ss(1.75,2.25,A))
    e=e+.10*np.exp(-((A-1.95)/.16)**2)
    return e
def helmet(detail=1):
    m=M();nu=int(72*detail);nv=int(18*detail)
    # azimuth samples, denser round the edge of the face opening
    t=np.linspace(-1,1,nu,endpoint=False);d=lambda q:1+2.6*np.exp(-((np.abs(q)-.337)/.045)**2)
    qq=np.linspace(-1,1,4001);cd=np.cumsum(d(qq));cd=(cd-cd[0])/(cd[-1]-cd[0]);t=np.interp((np.arange(nu)+.0)/nu,cd,qq)
    A=t*np.pi;V=[];UV=[]
    for j in range(nv):
        f=j/(nv-1);f=1-(1-f)**1.05;E=np.pi/2*.985+(lower(A)-np.pi/2*.985)*f;r=shell_r(A,E)
        V.append(np.c_[np.sin(A)*np.cos(E)*r,np.sin(E)*r,np.cos(A)*np.cos(E)*r]);UV.append(np.c_[A/(2*np.pi)+.5,E/np.pi+.5])
    rim=V[-1];n=rim/np.linalg.norm(rim,axis=1,keepdims=True)
    out=np.concatenate(V)+HC;F=grid(nu,nv,True);F=[f[::-1] for f in F];F.append(list(range(nu)))
    m.add(out,F,np.concatenate(UV),4)
    # rim roll and inside
    R=[rim,rim-n*.05+np.array([0,-.012,0]),rim-n*.12]
    for q in(.7,.35,.05):
        E=lower(A)+(np.pi/2-lower(A))*(1-q);rr=shell_r(A,E)-.15;R.append(np.c_[np.sin(A)*np.cos(E)*rr,np.sin(E)*rr,np.cos(A)*np.cos(E)*rr])
    m.add(np.concatenate(R)+HC,[f[::-1] for f in grid(nu,len(R),True)],np.zeros((len(R)*nu,2)),6)
    return m
def mask(m,r=.036,seg=8,sub=5,style=0):
    def P(t,y,k=1.0):  # wraps round the front of the face
        zz=1.62+.10*np.clip((.2-y)*.7,-.2,1);rx=1.18*k
        s=np.sin(t);c=np.cos(t);n=2.6;q=(abs(s/rx)**n+abs(c/zz)**n)**(-1/n);return [HC[0]+s*q,HC[1]+y,HC[2]+c*q]
    L=[]
    H=lambda y0,y1,tm,n=7:[P(t,y1+(y0-y1)*(1-abs(t/tm)**2.2)) for t in np.linspace(-tm,tm,n)]
    L.append(H(.33,.20,1.12,9))      # brow bar
    L.append(H(-.13,-.02,1.16,9))    # under the eyes
    if style<2:L.append(H(-.47,-.42,1.1,9))
    L.append(H(-.80,-.55,1.14,9))    # jaw bar
    L.append([P(1.12,.20),P(1.2,.05),P(1.17,-.25),P(1.14,-.55)]);L.append([P(-1.12,.20),P(-1.2,.05),P(-1.17,-.25),P(-1.14,-.55)])
    for x in((.17,-.17) if style!=1 else (.0,)):L.append([P(x,-.13),P(x,-.47),P(x,-.80)])
    for x in(.62,-.62):L.append([P(x,-.10),P(x*.98,-.45),P(x*.95,-.75)])
    if style==0:L.append([P(0,.33),[HC[0],HC[1]+.45,HC[2]+1.42]])
    for l in L:m.add(*tube(l,r,seg,sub=sub),5)
    # clips
    for s in(1,-1):
        for y in(.12,-.45):
            c=np.array(P(s*1.2,y));m.add(*tube([c+[0.02*s,.07,-.06],c+[0.03*s,0,-.03],c+[0.02*s,-.07,-.06]],.05,6,sub=2),6)
def strap(m,seg=1):
    chin=np.array([0,9.86,1.60])
    # cup
    n=12;V=[];UV=[]
    for j in range(5):
        for i in range(n):
            a=i/n*2*np.pi;rr=.36*(j/4)**.8;x=np.cos(a)*rr;y=np.sin(a)*rr*.7;V.append(chin+[x,y,-.9*x*x-1.3*y*y-(.03 if j==4 else 0)]);UV.append([0,0])
    F=grid(n,5,True);m.add(V,F,UV,6)
    for s in(1,-1):
        for tgt in([1.12*s,10.42,.95],[1.06*s,10.02,.55]):
            a=chin+np.array([.3*s,.03,-.1]);b=np.array(tgt);mid=(a+b)/2+np.array([.17*s,-.06,.12]);pts=[a,mid,b];W=np.array([0,.085,0]);V=[];ts=np.linspace(0,1,7)
            for t in ts:
                p=(1-t)**2*pts[0]+2*t*(1-t)*pts[1]+t*t*pts[2];V+=[p-W,p+W]
            F=[[2*i,2*i+1,2*i+3,2*i+2] for i in range(6)];F+= [f[::-1] for f in F];
            V=np.array(V);m.add(np.r_[V,V],F[:6]+[[q+14 for q in f] for f in F[6:]],np.zeros((28,2)),6)
def visor(m):
    n=17;V=[];UV=[]
    for j in range(5):
        y=.30-.42*j/4
        for i in range(n):
            t=-1.02+2.04*i/(n-1);rx,zz=1.09,1.50+.03*j;s,c=np.sin(t),np.cos(t);q=(abs(s/rx)**2.6+abs(c/zz)**2.6)**(-1/2.6);V.append([HC[0]+s*q,HC[1]+y,HC[2]+c*q]);UV.append([i/(n-1),j/4])
    m.add(V,[f[::-1] for f in grid(n,5)],UV,7)
def shoe(m,s,det=1):
    # profile along z: z, halfwidth, top y, x offset
    K=np.array([[-.62,.20,.55,0],[-.56,.31,1.08,0],[-.35,.40,1.22,0],[0,.43,1.24,0],[.35,.43,1.16,.0],[.7,.44,.96,.01],[1.1,.46,.70,.02],[1.5,.51,.58,.02],[1.9,.50,.50,-.01],[2.2,.42,.42,-.05],[2.42,.28,.33,-.09],[2.52,.10,.24,-.11]])
    nz=int(20*det);nr=int(20*det);nr-=nr%2;zz=np.interp(np.linspace(0,1,nz),np.linspace(0,1,len(K)),K[:,0]);hw=np.interp(zz,K[:,0],K[:,1])*1.1;tp=np.interp(zz,K[:,0],K[:,2]);xo=np.interp(zz,[-.62,0,.8,1.6,2.2,2.52],[0,0,.02,.12,.10,.04])
    def sm(a):
        for _ in range(1):a[1:-1]=(a[:-2]+2*a[1:-1]+a[2:])/4
        return a
    hw,tp=sm(hw),sm(tp);y0=-8.2;x0=2.28*s;V=[];UV=[]
    for i in range(nz):
        spring=.10*ss(1.7,2.5,zz[i])
        for k in range(nr):
            a=k/nr*2*np.pi;c,sn=np.cos(a),np.sin(a);px=np.sign(c)*abs(c)**.72*hw[i];up=(sn+1)/2;py=y0+.16+spring+(tp[i]-.16)*up**.9
            px*=1-.34*ss(.45,1,up)*(1 if zz[i]<.9 else .6)
            V.append([x0+px+xo[i]*s,py,zz[i]]);UV.append([k/nr,i/nz])
    F=grid(nr,nz,True);F=[f[::-1] for f in F];F.append([i for i in range(nr)][::-1] if False else list(range(nr)));F.append([(nz-1)*nr+i for i in range(nr)][::-1]);m.add(V,F,UV,3)
    # sole plate
    V=[];UV=[];n2=nz
    for j,(yy,g) in enumerate(((.19,.035),(.10,.05),(.055,.02),(.05,-.12))):
        for side in(1,-1):
            for i in(range(n2) if side==1 else range(n2-1,-1,-1)):
                spring=.10*ss(1.7,2.5,zz[i]);ext=.03*(i==0)*-1+.03*(i==n2-1);w=max(.02,hw[i]+g);V.append([x0+w*side+xo[i]*s,y0+yy+spring,zz[i]+ext]);UV.append([0,0])
    F=grid(2*n2,4,True);b=3*2*n2;
    for i in range(n2-1):F.append([b+i,b+i+1,b+2*n2-2-i,b+2*n2-1-i])
    m.add(V,F,UV,8)
    if det>=1:
        for zc,xc in((-.35,.2),(-.35,-.2),(.05,.24),(.05,-.24),(1.1,.33),(1.1,-.3),(1.55,.36),(1.55,-.34),(1.95,.28),(1.95,-.3),(2.2,.0)):
            sp=.10*ss(1.7,2.5,zc);m.add(*tube([[x0+xc+.1*s*(zc>1),y0+.08+sp,zc],[x0+xc+.1*s*(zc>1),y0-.05+sp,zc]],[.085,.05],6,sub=1),8)
        for i in range(6):
            z=.42+i*.16;h=np.interp(z,zz,tp);w=.17+.012*i;xq=x0;x0=xq+s*float(np.interp(z,zz,xo));m.add(*tube([[x0-w,y0+h-.055,z],[x0,y0+h+.035,z+.02],[x0+w,y0+h-.055,z]],.020,5,sub=3),9);x0=xq

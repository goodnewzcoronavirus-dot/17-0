import numpy as np
from gear import ss
# The shirt is stretched tight over the pads: between the bottom edge of the pads and the belt it hangs straight
# instead of sinking in, front and back, so the numbers sit on a clean surface.
XS=np.linspace(-2.5,2.5,81);YS=np.linspace(2.0,9.2,117)
def field(V,F,N,side):
    Z=np.full((len(YS),len(XS)),np.nan);dx=XS[1]-XS[0];dy=YS[1]-YS[0]
    for f in F:
        if min(N[v,2]*side for v in f)<.02:continue
        for i in range(1,len(f)-1):
            a,b,c=V[f[0]],V[f[i]],V[f[i+1]];x0,x1=min(a[0],b[0],c[0]),max(a[0],b[0],c[0]);y0,y1=min(a[1],b[1],c[1]),max(a[1],b[1],c[1])
            i0,i1=int(np.ceil((x0-XS[0])/dx)),int(np.floor((x1-XS[0])/dx));j0,j1=int(np.ceil((y0-YS[0])/dy)),int(np.floor((y1-YS[0])/dy))
            if i1<i0 or j1<j0:continue
            i0,j0=max(i0,0),max(j0,0);X,Y=np.meshgrid(XS[i0:i1+1],YS[j0:j1+1]);
            if not X.size:continue
            d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if abs(d)<1e-9:continue
            u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;v=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d;m=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6);z=(a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]))*side
            q=Z[j0:j0+X.shape[0],i0:i0+X.shape[1]];q[m]=np.fmax(q[m],z[m])
    return Z
def hull(t,z):
    ok=np.where(~np.isnan(z))[0]
    if len(ok)<3:return z
    h=[]
    for i in ok:
        while len(h)>1 and (z[h[-1]]-z[h[-2]])*(t[i]-t[h[-2]])<=(z[i]-z[h[-2]])*(t[h[-1]]-t[h[-2]]):h.pop()
        h.append(i)
    o=z.copy();o[ok]=np.interp(t[ok],t[h],z[h]);return o
def blur(Z,s):
    m=~np.isnan(Z);A=np.where(m,Z,0.);W=m.astype(float);r=int(3*s)+1;k=np.exp(-.5*(np.arange(-r,r+1)/s)**2)
    for ax in(0,1):A=np.apply_along_axis(lambda q:np.convolve(q,k,'same'),ax,A);W=np.apply_along_axis(lambda q:np.convolve(q,k,'same'),ax,W)
    return np.where(m,A/np.maximum(W,1e-9),np.nan)
def samp(Z,x,y):
    Z=np.where(np.isnan(Z),0,Z);W=1.;i=np.clip((x-XS[0])/(XS[1]-XS[0]),0,len(XS)-1.001);j=np.clip((y-YS[0])/(YS[1]-YS[0]),0,len(YS)-1.001);a,b=i.astype(int),j.astype(int);u,v=i-a,j-b
    return (Z[b,a]*(1-u)+Z[b,a+1]*u)*(1-v)+(Z[b+1,a]*(1-u)+Z[b+1,a+1]*u)*v
def taut(V,F,N,free,A,nrm,keep=.04):
    V=V.copy();rep=[]
    for step in(0,1):
        if step: # pull the leftover creases at the corners of the pads out of the cloth, then stretch it again
            w=(ss(2.2,1.75,np.abs(V[:,0]))*ss(4.2,5.0,V[:,1])*ss(8.5,7.7,V[:,1])*free)[:,None]
            for _ in range(28):V=V+(np.stack([V[a].mean(0) for a in A])-V)*w*.85
        w=(ss(1.25,1.55,np.abs(V[:,0]))*ss(2.75,2.35,np.abs(V[:,0]))*ss(5.0,5.7,V[:,1])*ss(8.2,7.4,V[:,1]))[:,None]
        for _ in range(45):V=V+(np.stack([V[a].mean(0) for a in A])-V)*w*.8 # the gather under the arm
        N=nrm(V);
        for _ in range(8):N=N+(np.stack([N[a].mean(0) for a in A])-N)*.8
        N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        V=_taut(V,F,nrm(V),N,free,keep)
    return V
def _taut(V,F,N,NS,free,keep):
    V=V.copy();rep=[]
    for side in(1,-1):
        Z=field(V,F,N,side);E=Z.copy();lo,hi=(3.0,8.1) if side>0 else(3.2,8.3)
        J=(YS>=lo)&(YS<=hi);I=np.abs(XS)<=1.95
        for i in np.where(I)[0]:E[J,i]=hull(YS[J],E[J,i])
        for j in np.where(J)[0]:E[j,I]=.35*E[j,I]+.65*hull(XS[I],E[j,I])
        E=np.fmax(E,Z);E=blur(E,3.2);R=E-Z
        w=(NS[:,2]*side>.05)*ss(2.15,1.6,np.abs(V[:,0]))*ss(2.7,3.7,V[:,1])*ss(8.75,8.0,V[:,1])*free*ss(.05,.35,NS[:,2]*side)
        d=samp(np.where(np.isnan(R),0,R),V[:,0],V[:,1]);V[:,2]+=side*w*d*(1-keep);rep.append((float((w*d).max()),float((w*d).min())))
    print('taut',np.round(rep,2));return V
def calm(D,V,A,free,it=26): # changes of size move the chest panel as one piece
    w=(ss(2.1,1.5,np.abs(V[:,0]))*ss(2.4,3.6,V[:,1])*ss(9.0,8.2,V[:,1])*free)[:,None]
    for _ in range(it):D=D+(np.stack([D[a].mean(0) for a in A])-D)*w*.9
    return D

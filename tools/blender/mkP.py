import os;os.environ['RAW']='1'
from look2 import *
X,w,m,g,z,Fl,T=solve(BIG,77,315);np.save('/tmp/w2/P.npy',X);print('miss',max(abs(m[k]-g[k])/2.54 for k in g),'size',z)
f=frame(X)
for k,v in f['L'].items():print(k,v.round(2))
for n in('neck01','head','clavicle.L','spine01','root'):print(n,Jt(X,n).round(2))
n=normals(X,BF);sel=lambda y,x:np.argmin(np.abs(X[:NB,1]-y)*3+np.abs(np.abs(X[:NB,0])-x)-np.where(X[:NB,2]>0,2,0))
for y in(8.4,7.8,7.0,6.4,5.5,4.5,3.5,2.8,1.8):
    q=(np.abs(X[:NB,1]-y)<.12)&(C.arm['L'][:NB]+C.arm['R'][:NB]<.4);print('y',y,'x',X[:NB][q,0].max().round(2),'z',X[:NB][q,2].min().round(2),X[:NB][q,2].max().round(2))
row([X],'/tmp/b1.png',(1900,640))

from look2 import *
from shapes_old import volq
L=[]
for lb in(200,250,318,370):
    X,w,m,g,z,Fl,T=solve(char(lb,77),77,lb);print(lb,'model weighs',round(volq(X)*z**3*1.03*2.2046),{k:round(m[k]/2.54,1) for k in('neck','chest','waist','hip','thigh','calf','bicep','forearm')},'worst miss',max(abs(m[k]-g[k])/2.54 for k in g));L.append(X)
row(L,'/tmp/b2.png',(2200,560),(0,90,180)); row([L[2]],'/tmp/b1.png',(1900,640))

# ---- officials, built on the skill body
y=S[:,1];x=np.abs(S[:,0]);z=S[:,2];RP=S.copy()
okA=np.ones(NB,bool)
for s,sg in(('L',1),('R',-1)):t1=T_[s][0] if 'T_' in globals() else armt(S,s)[0];okA&=~((S[:,0]*sg>1.2)&(arm[s][:NB]>.5)&(t1>.62))
sh=(y>3.55)&okA&~neckcut&(hd<.3);rF,rT=biggest(*region(sh));rid,rFc=compact(rF)
def asnap(p):
    for s,sg in(('L',1),('R',-1)):
        if p[0]*sg>2.6:t,_,a,b,c=armt(p[None],s);return p+(b-a)*(.60-t[0])
def nsnap(p):
    if p[1]<7.7 or abs(p[0])>2:return None
    a=np.arctan2(p[0],p[2]-.15);c=np.cos(a);return np.array([np.sin(a)*.80,8.98-.42*max(0,c)**3+.1*max(0,-c),.14+c*(.82 if c>0 else .74)])
X=S[rid]+Nb[rid]*.06;bv=snap_loops(X,rFc,[asnap,lambda p:np.array([p[0],3.6,p[2]]) if p[1]<4.6 and abs(p[0])<2.2 else None,nsnap])
P2=S.copy();P2[rid]=X;SX=drape(P2,bvh,rid,rFc,.13,[],bv,40)
lp=(y<4.35)&(y>-7.45)&(isarm<.3);qF,qT=biggest(*region(lp));qid,qFc=compact(qF);X=S[qid].copy();bq=snap_loops(X,qFc,[lambda p:np.array([p[0],4.2,p[2]]) if p[1]>3 else (np.array([p[0],-7.2,p[2]]) if p[1]<-6.5 else None)])
for v in bq:
    if X[v,1]<-6:
        s=1 if X[v,0]>0 else -1;c=np.array([2.24*s,-7.2,.2]);d=X[v]-c;X[v]=c+d*1.25
P2=S.copy();P2[qid]=X;TX=drape(P2,bvh,qid,qFc,.16,[],bq,45);TX[:,1:2]=TX[:,1:2];n0=normals(TX,qFc);TX-=n0*(.12*gs(3.35,3.95,TX[:,1]))[:,None]
Q=Soup();vis2=np.zeros(NB,bool);vis2|=(armc>.27)&isarm_;vis2|=(yy>8.0)&(xx<1.3)&~isarm_&((zz>-9)); f2,t2=region(vis2);i2,c2=compact(f2)
p4=np.zeros((len(i2),4));p4[:,0]=armc[i2];p4[:,2]=hw[i2];Q.add(S[i2],follow(S[i2],i2),WB[i2],0,p4,c2,[[tuple(VT[t]) for t in f] for f in t2])
def plainuv(X,F):return [[(float(np.clip(X[v,0]/14+.5,0,1)),float(np.clip((X[v,1]+9)/22,0,1))) for v in f] for f in F]
p4=np.zeros((len(rid),4));p4[:,1]=np.clip((SX[:,1]-3.5)/6,0,1)
for s,sg in(('L',1),('R',-1)):
    m=(SX[:,0]*sg>1.6)&(WB[rid][:,[ix('ua'+s),ix('uaT'+s)]].sum(1)>.42);p4[m,0]=np.clip(armt(SX,s)[0][m],0,1)
n1=normals(SX,rFc);X2,F2,U2,src=hem(SX,rFc,plainuv(SX,rFc),n1,.08);Q.add(X2,follow(X2,rid[src]),WB[rid][src],1,p4[src],rFc+F2,plainuv(X2,rFc+F2))
p4=np.ones((len(qid),4));p4[:,1]=.5;Q.add(TX,follow(TX,qid),WB[qid],2,p4,qFc,plainuv(TX,qFc))
for s,sg in(('L',1),('R',-1)):
    m=gear.M();gear.shoe(m,sg,.8)
    def bw(V,s=s):
        w=np.zeros((len(V),len(BL)));t=gs(1.35,1.85,V[:,2]);w[:,ix('toe'+s)]=t;w[:,ix('foot'+s)]=1-t;return w
    rigid(m,bw,lambda k:J('foot.'+s,k)[0])
# cap: crown and bill
nu=28;V=[];top=np.array([0,11.02,.40])
for j in range(8):
    e=j/7*np.pi/2*.96;rr=np.cos(e);
    for i in range(nu):a=i/nu*2*np.pi;V.append(top+np.array([np.sin(a)*rr*.86,np.sin(e)*.98,np.cos(a)*rr*1.06]))
F_=[f[::-1] for f in gear.grid(nu,8,True)][::1];F_=[f[::-1] for f in F_];F_.append(list(range(7*nu,8*nu)));V=np.array(V);n=len(V);bi=[];bv_=[]
for j in range(4):
    for i in range(11):a=-.95+1.9*i/10;r=1.05+j*.22;bv_.append(top+np.array([np.sin(a)*r*.80,.02-.05*j-.10*np.sin(a)**2,np.cos(a)*r*1.0+.02]))
bv_=np.array(bv_);bf=gear.grid(11,4);allV=np.r_[V,bv_,bv_-[0,.03,0]];allF=F_+[[q+n for q in f] for f in bf]+[[q+n+44 for q in f][::-1] for f in bf]
Q.add(allV,np.repeat(allV[:,None],4,1),one('head')(allV),12,np.zeros((len(allV),4)),allF,[[(0,0)]*len(f) for f in allF])
for g in('helper-l-eye','helper-r-eye'):
    fi=[i for i,q in enumerate(G) if q==g];ids=np.unique([v for i in fi for v in F[i]]);mp={v:i for i,v in enumerate(ids)};Xe=P[ids];c=Xe.mean(0);u=Xe-c;r=np.linalg.norm(u,axis=1).max();uv=np.c_[u[:,0]/r*.5+.5,u[:,1]/r*.5+.5];Fe=[[mp[v] for v in F[i]] for i in fi if np.mean([u[mp[v],2] for v in F[i]])>-.05]
    Q.add(Xe,np.repeat(Xe[:,None],4,1),one('head')(Xe),10,np.zeros((len(Xe),4)),Fe,[[tuple(uv[v]) for v in f] for f in Fe])
X=np.concatenate(Q.X);B=np.concatenate(Q.B);WW=np.concatenate(Q.Wt);PA=np.concatenate(Q.part).astype(int);PT=np.concatenate(Q.pat);T0,U0=tri(Q.F,Q.UV);Fq=Q.F
write('r0',*decim([([0],.45),([1],.9),([2],.9),([3],.7),([8],.5),([9],.5),([10],.6),([12],1)]),head,blob,[1]);write('r1',*decim([([0],.12),([1],.3),([2],.3),([3],.2),([8],.1),([12],.4)]),head,blob,[1])

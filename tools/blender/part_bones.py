isarm_=(arm['L'][:NB]+arm['R'][:NB])>.5
yy,zz,xx=S[:,1],S[:,2],np.abs(S[:,0])
SRC={'hips':['root','pelvis','spine05'],'spine1':['spine04','spine03'],'spine2':['spine02'],'chest':['spine01','breast'],'neck':['neck'],'head':['head','jaw','oculi','orbic','levator','temporalis','oris','risorius','special','tongue','eye']}
HEADJ={'hips':'root','spine1':'spine04','spine2':'spine02','chest':'spine01','neck':'neck01','head':'head'}
for s in 'LR':
    BL+=[('clav'+s,'chest'),('ua'+s,'clav'+s),('uaT'+s,'ua'+s),('fa'+s,'ua'+s),('faT'+s,'fa'+s),('hand'+s,'fa'+s)]
    SRC.update({'clav'+s:['clavicle.'+s,'shoulder01.'+s],'ua'+s:['upperarm01.'+s],'uaT'+s:['upperarm02.'+s],'fa'+s:['lowerarm01.'+s],'faT'+s:['lowerarm02.'+s],'hand'+s:['wrist.'+s]+['metacarpal%d.%s'%(i,s) for i in range(1,5)]})
    HEADJ.update({'clav'+s:'clavicle.'+s,'ua'+s:'upperarm01.'+s,'uaT'+s:'upperarm02.'+s,'fa'+s:'lowerarm01.'+s,'faT'+s:'lowerarm02.'+s,'hand'+s:'wrist.'+s})
    for i,n in enumerate(FI):
        for j in(1,2,3):
            b=n+str(j)+s;BL.append((b,'hand'+s if j==1 else n+str(j-1)+s));SRC[b]=['finger%d-%d.%s'%(i+1,j,s)];HEADJ[b]='finger%d-%d.%s'%(i+1,j,s)
    BL+=[('thigh'+s,'hips'),('shin'+s,'thigh'+s),('foot'+s,'shin'+s),('toe'+s,'foot'+s)]
    SRC.update({'thigh'+s:['upperleg01.'+s,'upperleg02.'+s],'shin'+s:['lowerleg01.'+s,'lowerleg02.'+s],'foot'+s:['foot.'+s],'toe'+s:['toe%d-%d.%s'%(i,j,s) for i in range(1,6) for j in range(1,4)]})
    HEADJ.update({'thigh'+s:'upperleg01.'+s,'shin'+s:'lowerleg01.'+s,'foot'+s:'foot.'+s,'toe'+s:'toe2-1.'+s})
NM=[b for b,_ in BL];used=set();WB=np.zeros((NB,len(BL)),'f4')
for i,n in enumerate(NM):
    for k,b in enumerate(BN):
        if any(b==q or (b.startswith(q) and not q.endswith(('.L','.R'))) for q in SRC[n]):
            WB[:,i]+=WM[:NB,k];used.add(b)
print('unmapped',[b for b in BN if b not in used and WM[:NB,BN.index(b)].sum()>0]);WB/=WB.sum(1,keepdims=True)
ix=NM.index
def jpos(k):
    R=[]
    for n in NM:
        h,_=J(HEADJ[n],k);
        if n.startswith('thigh'):h=np.array([h[0],h[1]-.05,h[2]])
        R.append(h)
    R=np.array(R)
    tips=[]
    for s in 'LR':
        for i in range(5):tips.append(J('finger%d-3.%s'%(i+1,s),k)[1])
        tips.append(J('toe2-3.'+s,k)[1])
    return R,np.array(tips)
JP={k:jpos(k) for k in W}
# ------- LOD0 soup: verts with (skill pos), per build positions, weights, part, pat, uv
class Soup:
    def __init__(s):s.X=[];s.B=[];s.Wt=[];s.part=[];s.pat=[];s.F=[];s.UV=[];s.n=0
    def add(s,X,B,Wt,part,pat,F,UV):
        s.X.append(X);s.B.append(B);s.Wt.append(Wt);s.part.append(np.full(len(X),part) if np.isscalar(part) else part);s.pat.append(pat);s.F+=[[i+s.n for i in f] for f in F];s.UV+=UV;s.n+=len(X)

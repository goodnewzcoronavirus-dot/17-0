import numpy as np,json,os
CM='/home/claude/src/cmu/data/'
def bvh(c):
    s=int(c.split('_')[0]);L=open(CM+'%03d/%s.bvh'%(s,c)).read().split('\n');J=[];st=[];i=0;end=False
    while 'MOTION' not in L[i]:
        t=L[i].split()
        if t:
            if t[0] in('ROOT','JOINT'):J.append(dict(n=t[1],p=st[-1] if st else -1));cur=len(J)-1
            elif t[0]=='End':cur=None
            elif t[0]=='{':st.append(cur if cur is not None else -2)
            elif t[0]=='}':st.pop()
            elif t[0]=='OFFSET':
                if st[-1]!=-2:J[st[-1]]['o']=np.array([float(x) for x in t[1:4]])
                else:J[st[-2]]['e']=np.array([float(x) for x in t[1:4]])
            elif t[0]=='CHANNELS':J[st[-1]]['c']=t[2:]
        i+=1
    n=int(L[i+1].split()[1]);ft=float(L[i+2].split()[2]);D=np.array([[float(x) for x in l.split()] for l in L[i+3:i+3+n] if l.strip()]);return J,D,1/ft
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);o=np.ones_like(a);z=np.zeros_like(a)
    if ax=='X':m=[[o,z,z],[z,c,-s],[z,s,c]]
    elif ax=='Y':m=[[c,z,s],[z,o,z],[-s,z,c]]
    else:m=[[c,-s,z],[s,c,z],[z,z,o]]
    return np.moveaxis(np.array(m),-1,0)
def world(c,fps=30):
    J,D,f=bvh(c);D=D[1:];step=f/fps;idx=np.arange(0,len(D)-1e-6,step).astype(int);
    if step>=2: # light smoothing before resampling
        pass
    D=D[idx];k=0;R={};P={}
    for i,j in enumerate(J):
        m=np.tile(np.eye(3),(len(D),1,1));pos=None
        for ch in j['c']:
            if ch.endswith('position'):
                pos=np.zeros((len(D),3)) if pos is None else pos;pos['XYZ'.index(ch[0])==np.arange(3)] if 0 else None;pos[:,'XYZ'.index(ch[0])]=D[:,k]
            else:m=m@rot(ch[0],np.radians(D[:,k]))
            k+=1
        if j['p']<0:R[j['n']]=m;P[j['n']]=pos
        else:
            q=J[j['p']]['n'];R[j['n']]=R[q]@m;P[j['n']]=P[q]+np.einsum('fij,j->fi',R[q],j['o'])
    off={j['n']:j['o'] for j in J};par={j['n']:(J[j['p']]['n'] if j['p']>=0 else None) for j in J};return R,P,off,par
H=json.load(open('/home/claude/game/r/body.json'));NM=H['bones'];PAR=H['parent'];JR=np.array(H['j']['skill']);ix=NM.index
def fr(d,h):
    d=np.array(d,float);d/=np.linalg.norm(d);h=np.array(h,float);h-=d*(h@d);h/=np.linalg.norm(h);return np.c_[d,h,np.cross(d,h)]
def al(dm,hm,ds,hs):return fr(ds,hs)@fr(dm,hm).T
j=lambda n:JR[ix(n)]
TIP=np.array(H['tips']['skill'])
def aligns(off):
    A={'hips':np.eye(3),'spine1':np.eye(3),'spine2':np.eye(3),'chest':np.eye(3),'neck':np.eye(3),'head':np.eye(3)}
    for s,S,sg in(('L','Left',1),('R','Right',-1)):
        up=j('fa'+s)-j('ua'+s);fo=j('hand'+s)-j('fa'+s);hm=np.cross(up,fo)*1.0;hs=np.array([0,-sg*1.,0]) # flex forward: x cross z
        hs=np.cross([sg,0,0],[0,0,1.])
        A['ua'+s]=al(up,hm,off[S+'ForeArm'],hs);A['fa'+s]=al(fo,hm,off[S+'Hand'],hs)
        k=0 if s=='L' else 6;mid=TIP[k+2]-j('hand'+s);side=j('index1'+s)-j('pinky1'+s);A['hand'+s]=al(mid,side,[sg,0,0],[0,0,1.])
        A['clav'+s]=np.eye(3)
        th=j('shin'+s)-j('thigh'+s);sh=j('foot'+s)-j('shin'+s);A['thigh'+s]=al(th,[1,0,0],off[S+'Leg'],[1,0,0]);A['shin'+s]=al(sh,[1,0,0],off[S+'Foot'],[1,0,0])
        A['foot'+s]=al(j('toe'+s)-j('foot'+s),[1,0,0],off[S+'ToeBase'],[1,0,0]);A['toe'+s]=A['foot'+s]
    return A
MAP={'hips':'Hips','spine1':'LowerBack','spine2':'Spine','chest':'Spine1','neck':'Neck','head':'Head'}
for s,S in(('L','Left'),('R','Right')):MAP.update({'clav'+s:S+'Shoulder','ua'+s:S+'Arm','fa'+s:S+'ForeArm','hand'+s:S+'Hand','thigh'+s:S+'UpLeg','shin'+s:S+'Leg','foot'+s:S+'Foot','toe'+s:S+'ToeBase'})
CB=['hips','spine1','spine2','chest','neck','head']+[b+s for s in 'LR' for b in('clav','ua','fa','hand','thigh','shin','foot','toe')]
CP={b:('hips' if b=='spine1' else NM[PAR[ix(b)]] if b!='hips' else None) for b in CB}
def retarget(c):
    R,P,off,par=world(c);A=aligns(off);W={b:R[MAP[b]]@A[b] for b in CB}
    legS=np.linalg.norm(off['LeftLeg'])+np.linalg.norm(off['LeftFoot']);legM=np.linalg.norm(j('shinL')-j('thighL'))+np.linalg.norm(j('footL')-j('shinL'))
    root=P['Hips']*(legM/legS);return W,root
def fk(W,root):
    X={'hips':root}
    for b in CB[1:]:
        p=CP[b];X[b]=X[p]+np.einsum('fij,j->fi',W[p],JR[ix(b)]-JR[ix(p)])
    for s,k in(('L',0),('R',6)):
        X['fin'+s]=X['hand'+s]+np.einsum('fij,j->fi',W['hand'+s],TIP[k+2]-j('hand'+s));X['tt'+s]=X['toe'+s]+np.einsum('fij,j->fi',W['toe'+s],TIP[k+5]-j('toe'+s))
    X['top']=X['head']+np.einsum('fij,j->fi',W['head'],np.array([0,.2,0.02]));X['nose']=X['head']+np.einsum('fij,j->fi',W['head'],np.array([0,.1,0.16]));return X
SEG=[('hips','spine1'),('spine1','spine2'),('spine2','chest'),('chest','neck'),('neck','head'),('head','top'),('head','nose')]
for s in 'LR':SEG+=[('neck','ua'+s),('ua'+s,'fa'+s),('fa'+s,'hand'+s),('hand'+s,'fin'+s),('hips','thigh'+s),('thigh'+s,'shin'+s),('shin'+s,'foot'+s),('foot'+s,'toe'+s),('toe'+s,'tt'+s)]
def sheet(clips,out,n=14,cw=100,ch=130):
    from PIL import Image,ImageDraw
    im=Image.new('RGB',(cw*n+120,ch*len(clips)),(255,255,255));d=ImageDraw.Draw(im)
    for r,c in enumerate(clips):
        c,a,b=(c if isinstance(c,tuple) else (c,0,None));W,root=retarget(c);X=fk(W,root);N=len(root);b=b or N;fl=min(X['ttL'][a:b,1].min(),X['ttR'][a:b,1].min())
        v=np.linalg.norm(np.diff(root[:,[0,2]],axis=0),axis=1)*30;d.text((3,ch*r+5),'%s\n%d-%d/%d\nv%.1f max%.1f'%(c,a,b,N,np.median(v[a:b]),np.percentile(v[a:b],95)),fill=(0,0,0))
        mv=root[min(b,N)-1]-root[a];hd=W['hips'][a][:,2]
        ax=np.array([hd[0],0,hd[2]]);ax/=np.linalg.norm(ax)+1e-9
        for k in range(n):
            f=int(a+(b-1-a)*k/(n-1));o=root[f]
            for p,q in SEG:
                def pr(z):u=X[z][f]-o;return (120+cw*k+cw/2+(u@ax)*55+(u@np.array([ax[2],0,-ax[0]]))*14,ch*(r+1)-8-(X[z][f][1]-fl)*62)
                d.line([pr(p),pr(q)],fill=(200,40,40) if p.endswith('L') or q.endswith('L') else (40,60,200) if p.endswith('R') or q.endswith('R') else (0,0,0),width=2)
            d.text((122+cw*k,ch*r+2),str(f),fill=(150,150,150))
    im.save(out)

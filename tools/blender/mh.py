import numpy as np, json, os, gzip
D='/home/claude/src/mh/makehuman/data/'
def load_base():
    V=[];VT=[];F=[];FT=[];G=[];g=''
    for l in open(D+'3dobjs/base.obj'):
        if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '):VT.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '):g=l.split()[1]
        elif l.startswith('f '):
            a=[p.split('/') for p in l.split()[1:]];F.append([int(p[0])-1 for p in a]);FT.append([int(p[1])-1 for p in a]);G.append(g)
    return np.array(V),np.array(VT),F,FT,G
def target(p):
    I=[];X=[]
    for l in open(D+'targets/'+p+'.target',encoding='utf8',errors='ignore'):
        if l[0]=='#' or not l.strip():continue
        a=l.split();I.append(int(a[0]));X.append([float(x) for x in a[1:4]])
    return np.array(I,int),np.array(X)
_c={}
def add(V,p,w):
    if p not in _c:_c[p]=target(p)
    i,x=_c[p]
    if len(i):V[i]+=x*w
MAC='macrodetails/'
def build(V0,mix,race,extra,prop=1.0,hgt=0):
    V=V0.copy()
    for k,w in mix.items():
        add(V,MAC+'universal-male-young-%s'%k,w)
        add(V,MAC+'proportions/male-young-%s-idealproportions'%k,w*prop)
        if hgt:add(V,MAC+'height/male-young-%s-maxheight'%k,w*hgt)
    for k,w in race.items():add(V,MAC+'%s-male-young'%k,w)
    for k,w in extra.items():
        if '*' in k:
            for s in 'lr':add(V,k.replace('*',s),w)
        else:add(V,k,w)
    return V
SK=json.load(open(D+'rigs/default.mhskel'));WT=json.load(open(D+'rigs/default_weights.mhw'))['weights']
def joint(V,n):return V[SK['joints'][n]].mean(0)
A='armslegs/';T='torso/'
ARMS=lambda a,s=0:{A+'*-upperarm-muscle-incr':a,A+'*-lowerarm-muscle-incr':a*.8,A+'*-upperarm-shoulder-muscle-incr':a*.8}
LEGS=lambda a:{A+'*-upperleg-muscle-incr':a,A+'*-lowerleg-muscle-incr':a*.8}
RACE={'african':.6,'caucasian':.4}
BUILDS={
 'slim':(dict([('maxmuscle-averageweight',.45),('averagemuscle-averageweight',.35),('maxmuscle-minweight',.2)]),RACE,{**ARMS(.3),**LEGS(.35),T+'torso-vshape-incr':.35},1,.35),
 'skill':(dict([('maxmuscle-averageweight',.85),('averagemuscle-averageweight',.15)]),RACE,{**ARMS(.45),**LEGS(.55),T+'torso-vshape-incr':.4},1,.3),
 'power':(dict([('maxmuscle-averageweight',.6),('maxmuscle-maxweight',.4)]),RACE,{**ARMS(.6),**LEGS(.6),T+'torso-vshape-incr':.3},1,.35),
 'big':(dict([('maxmuscle-maxweight',.92),('averagemuscle-maxweight',.18)]),RACE,{**ARMS(.5),**LEGS(.5)},.8,.45)}

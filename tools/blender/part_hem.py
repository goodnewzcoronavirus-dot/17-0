def hem(X,Fs,UV,N,inn):
    e=bound(Fs);loops={}
    X2=list(X);m={}
    for a,b in e:
        for v in(a,b):
            if v not in m:m[v]=len(X2);X2.append(X[v]-N[v]*inn+0)
    # orient
    ed={}
    for fi,f in enumerate(Fs):
        for i in range(4):
            a,b=f[i],f[(i+1)%4];ed[(a,b)]=(fi,i)
    F2=[];U2=[]
    for a,b in e:
        if (a,b) not in ed:a,b=b,a
        fi,i=ed[(a,b)];ua,ub=UV[fi][i],UV[fi][(i+1)%4];F2.append([b,a,m[a],m[b]]);U2.append([ub,ua,ua,ub])
    src=list(range(len(X)))+[0]*(len(X2)-len(X))
    for v,k in m.items():src[k]=v
    return np.array(X2),F2,U2,np.array(src)
def loopuv(Fs,uv):
    o=[];k=0
    for f in Fs:o.append([tuple(uv[k+i]) for i in range(len(f))]);k+=len(f)
    return o

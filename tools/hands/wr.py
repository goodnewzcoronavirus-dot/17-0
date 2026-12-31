import json,sys,numpy as np
J=json.load(open('hand.json'))['J'];J={k:np.array(v) for k,v in J.items()}
def qR(q):
    x,y,z,w=np.array(q)/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def ang(row,s,sg):
    M=lambda v:np.array([v[0]*sg,v[1],v[2]]);w=M(J['wrist']);R=qR(row[s+3:s+7]);W=R@w+np.array(row[s:s+3]);e=np.array(row[s+7:s+10]);f=(W-e);L=np.linalg.norm(f);f=f/L
    d0=M(J['middle1'])-w;d0/=np.linalg.norm(d0);b0=np.array([0,0,1.])-d0*d0[2];b0/=np.linalg.norm(b0);h=R@d0;b=R@b0;s_=np.cross(h,b)*sg # toward thumb side?
    flex=np.degrees(np.arctan2(f@b,f@h));dev=np.degrees(np.arcsin(np.clip(f@s_,-1,1)));return flex,dev,L,W,h,b
if __name__=='__main__':
    C=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'lite/clips.json'))
    for n,c in C.items():
        print(n);step=max(1,c['n']//14)
        for i in range(0,c['n'],step):
            r=c['d'][i];o=[f"{c['t0']+i/c['fps']:+.2f}"]
            for s,sg,nm in((7,-1,'R'),(42,1,'L')):
                fl,dv,L,W,h,b=ang(r,s,sg);o.append(f"{nm} flex {fl:+5.0f} dev {dv:+5.0f} arm {L*100:4.1f}cm hand->{np.round(h,2)}")
            print('  '.join(o))

import json, re, math, numpy as np
# Regenerates TOPO_INNER for src/components/Home/art.ts from BLOB_PATH there.
# Run from the repo root: python3 docs/redesign/round16/contours.py  (writes topo.json beside it)
import pathlib
ART=pathlib.Path('src/components/Home/art.ts').read_text()
blob=re.search(r"export const BLOB_PATH =\s*'([^']+)'",ART).group(1)
n=[float(x) for x in re.findall(r'-?\d+\.\d+',blob)]; cur=n[:2]; pts=[]
for i in range(2,len(n),6):
    p1,c1,c2,p2=cur,n[i:i+2],n[i+2:i+4],n[i+4:i+6]
    for s in range(60):
        t=s/60;u=1-t
        pts.append((u**3*p1[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t**3*p2[0],u**3*p1[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t**3*p2[1]))
    cur=p2
P=np.array(pts); P[:,1]*=1.25   # units: portrait width = 1, height 1.25
X0,X1,Y0,Y1=-5.5,2.5,-2.0,3.25; R=0.02
xs=np.arange(X0,X1+R/2,R); ys=np.arange(Y0,Y1+R/2,R); GX,GY=np.meshgrid(xs,ys)
A=P; B=np.roll(P,-1,axis=0); D=np.full(GX.shape,1e9)
for a,b in zip(A,B):
    ab=b-a; L=ab@ab
    t=np.clip(((GX-a[0])*ab[0]+(GY-a[1])*ab[1])/L,0,1)
    dx=GX-(a[0]+t*ab[0]); dy=GY-(a[1]+t*ab[1]); D=np.minimum(D,dx*dx+dy*dy)
D=np.sqrt(D)
# inside test (sign)
inside=np.zeros(GX.shape,bool)
for a,b in zip(A,B):
    c=((a[1]>GY)!=(b[1]>GY))&(GX<(b[0]-a[0])*(GY-a[1])/(b[1]-a[1]+1e-12)+a[0]); inside^=c
D[inside]*=-1
# topographic wobble that grows with distance
rng=np.random.default_rng(4); noise=np.zeros_like(D)
for k in range(6):
    f=rng.uniform(.35,1.3); th=rng.uniform(0,math.pi); ph=rng.uniform(0,6.3)
    noise+=np.sin(f*(GX*math.cos(th)+GY*math.sin(th))*2*math.pi/2.2+ph)/(k+1.5)
F=D+0.11*np.clip(D,0,None)**0.85*noise
levels=[0.07,0.17,0.29,0.43,0.59,0.77,0.97,1.19,1.43,1.69,1.97,2.27,2.59,2.93,3.29,3.67,4.07,4.49,4.93]
def march(F,lv):
    H,W=F.shape; segs=[]
    a=F[:-1,:-1]; b=F[:-1,1:]; c=F[1:,1:]; d=F[1:,:-1]
    idx=(a>lv)*1+(b>lv)*2+(c>lv)*4+(d>lv)*8
    jj,ii=np.nonzero((idx>0)&(idx<15))
    def ip(p,q,vp,vq): t=(lv-vp)/(vq-vp); return (p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
    for j,i in zip(jj,ii):
        va,vb,vc,vd=F[j,i],F[j,i+1],F[j+1,i+1],F[j+1,i]
        pa,pb,pc,pd=(i,j),(i+1,j),(i+1,j+1),(i,j+1)
        e={'t':lambda:ip(pa,pb,va,vb),'r':lambda:ip(pb,pc,vb,vc),'b':lambda:ip(pd,pc,vd,vc),'l':lambda:ip(pa,pd,va,vd)}
        k=idx[j,i]
        table={1:['tl'],14:['tl'],2:['tr'],13:['tr'],4:['rb'],11:['rb'],8:['bl'],7:['bl'],3:['lr'],12:['lr'],6:['tb'],9:['tb'],5:['tr','bl'],10:['tl','rb']}
        for pr in table[k]: segs.append((e[pr[0]](),e[pr[1]]()))
    # chain
    key=lambda p:(round(p[0],4),round(p[1],4))
    adj={}
    for s in segs:
        for p,q in (s,s[::-1]): adj.setdefault(key(p),[]).append(q)
    used=set(); lines=[]
    for s in segs:
        k0=(key(s[0]),key(s[1]))
        if k0 in used: continue
        line=[s[0],s[1]]; used.add(k0); used.add(k0[::-1])
        for direction in (0,1):
            while True:
                end=line[-1]; nxt=None
                for q in adj.get(key(end),[]):
                    kk=(key(end),key(q))
                    if kk not in used: nxt=q; used.add(kk); used.add(kk[::-1]); break
                if nxt is None: break
                line.append(nxt)
            line.reverse()
        lines.append(line)
    return lines
def rdp(pts,eps):
    if len(pts)<3: return pts
    a=np.array(pts[0]); b=np.array(pts[-1]); ab=b-a; L=np.hypot(*ab)
    d=[abs(ab[0]*(p[1]-a[1])-ab[1]*(p[0]-a[0]))/L if L>0 else np.hypot(*(np.array(p)-a)) for p in pts]
    i=int(np.argmax(d))
    if d[i]>eps: return rdp(pts[:i+1],eps)[:-1]+rdp(pts[i:],eps)
    return [pts[0],pts[-1]]
S=400  # viewBox units per portrait width
out=[]; total=0
for li,lv in enumerate(levels):
    lines=march(F,lv); subs=[]
    for ln in lines:
        if len(ln)<6: continue
        pts=[((X0+x*R-X0)*S,(Y0+y*R-Y0)*S) for x,y in ln]
        pts=rdp(pts,1.2)
        subs.append('M'+' '.join(f'{x:.0f},{y:.0f}' for x,y in pts))
    if subs:
        sw='1.6' if li%5==4 else '1'
        out.append(f'<path d="{"".join(subs)}" stroke-width="{sw}"/>')
        total+=sum(len(s) for s in subs)
vb=f'0 0 {(X1-X0)*S:.0f} {(Y1-Y0)*S:.0f}'
inner='<g fill="none" stroke="currentColor" stroke-linejoin="round" opacity="0.22">'+''.join(out)+'</g>'
json.dump({'viewBox':vb,'inner':inner,'blob_box':[(0-X0)*S,(0-Y0)*S,S,1.25*S]},open(pathlib.Path(__file__).with_name('topo.json'),'w'))
print(vb,len(inner),len(out))

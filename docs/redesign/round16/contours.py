import json, re, math, sys, numpy as np
SEED=int(sys.argv[1]) if len(sys.argv)>1 else 2  # the seed on the site
SLOPE=0.75; WOB=0.22; WARP=0.42
RISES=[(1.9,-1.3,0.55,0.55),(-2.6,2.6,0.9,0.7)]
# Seeds 2, 4, 6, 8, 12 and 15 are compared in round16/contour-seeds.png; 2 is on the site.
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
# --- terrain ---------------------------------------------------------------
def gauss_blur(A, sig):
    r=int(3*sig)+1; k=np.exp(-0.5*(np.arange(-r,r+1)/sig)**2); k/=k.sum()
    P=np.pad(A,r,mode='edge')
    P=np.apply_along_axis(lambda v:np.convolve(v,k,'valid'),1,P)
    P=np.apply_along_axis(lambda v:np.convolve(v,k,'valid'),0,P)
    return P
rng=np.random.default_rng(SEED)
def noise(nw, fmin, fmax, decay=1.0):
    out=np.zeros_like(GX)
    for k in range(nw):
        f=rng.uniform(fmin,fmax); th=rng.uniform(0,math.pi); ph=rng.uniform(0,6.3)
        out+=np.sin(f*(GX*math.cos(th)+GY*math.sin(th))*2*math.pi+ph)/(1+decay*k)
    return out/np.abs(out).max()
Dp=np.clip(D,0,None)
# 0. Warp the plane so the rings grow lobes and dents instead of copying the blob.
def bilinear(A,fx,fy):
    fx=np.clip(fx,0,A.shape[1]-1.001); fy=np.clip(fy,0,A.shape[0]-1.001)
    x0=fx.astype(int); y0=fy.astype(int); tx=fx-x0; ty=fy-y0
    return (A[y0,x0]*(1-tx)*(1-ty)+A[y0,x0+1]*tx*(1-ty)+A[y0+1,x0]*(1-tx)*ty+A[y0+1,x0+1]*tx*ty)
amp=WARP*(0.08+np.clip(D,0,None))**0.8
wx=noise(4,0.12,0.35)*amp; wy=noise(4,0.12,0.35)*amp
D=bilinear(D,(GX+wx-X0)/R,(GY+wy-Y0)/R)
Dp=np.clip(D,0,None)
# 1. Outer rings smooth out: blend towards a blurred (rounder) distance field as we go out.
sm=gauss_blur(D,0.55/R)
w=np.clip((Dp-0.25)/1.6,0,1)
F=D*(1-w)+sm*w
# 2. Slope varies around the summit: steep (rings bunch up) on some sides, gentle on others.
slope=np.exp(SLOPE*noise(4,0.08,0.22))
F=F*slope
# 3. A second, lower rise nearby, merged with a smooth minimum, so the rings bend around it.
def smin(a,b,k):
    h=np.clip(0.5+0.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
for (px,py,lift,k) in RISES:
    d2=np.hypot(GX-px,(GY-py)*1.15)
    F=smin(F,d2*1.05+lift,k)
# 4. A little wander that grows with distance, so no two rings are copies.
F=F+WOB*(Dp+0.1)**0.9*noise(5,0.18,0.5)
lr=np.random.default_rng(SEED+7); levels=[]; v=0.09
while v<5.6:
    levels.append(v); v+=(0.2+0.09*v)*lr.uniform(0.55,1.7)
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

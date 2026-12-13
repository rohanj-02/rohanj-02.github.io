import math, json, html
E=html.escape
NAME="Rohan Jain"
TAGLINE="I build AI systems and test whether they still work on real data, not just on the benchmark."
SUB="Software engineer (3 years at Goldman Sachs), now an MCS student at UIUC working on LLM evaluation, NLP and robot learning."
SEEK="Looking for Summer 2027 AI engineering, ML and software engineering internships."
EMAIL="rohan.jain02@gmail.com"; LI="https://www.linkedin.com/in/rohanj02/"; GH="https://github.com/rohanj-02"
PAPER="https://aclanthology.org/2024.lrec-main.551"; ARXIV="https://arxiv.org/abs/2403.00141"
PORTRAIT="/images/rohan-portrait.jpg"; WIDE="/images/rohan-wide.jpg"; ALT="Rohan Jain in the Scottish Highlands"
TR={"ai":"AI engineering","nlp":"NLP","robotics":"Robotics and vision"}
PROJECTS=[
 dict(slug="word-before-the-verdict",name="Word Before the Verdict",when="Fall 2026",where="CS 546, UIUC",tracks=["nlp","ai"],
      blurb="Do LLM judges change their verdict based on answer order, source or recency? A bias study across open models, with bias claimed only when it beats re-run noise.",code="https://github.com/rohanj-02/word-before-verdict"),
 dict(slug="binocular",name="Binocular",when="Fall 2026",where="CS 444, UIUC",tracks=["robotics","ai"],
      blurb="Fusing two frozen foundation models, SAM3 and DINOv3, for binary segmentation of hard scenes, with evaluation I could trust before any comparison. With Kinjalk Parth and Yashwin Agrawal.",code=""),
 dict(slug="railtec",name="Track alignment forecasting",when="Fall 2026 to now",where="RailTEC, UIUC",tracks=["robotics","ai"],
      blurb="Machine learning on real railway inspection data: forecasting how track alignment degrades between maintenance cycles.",code=""),
 dict(slug="expense-extractor",name="Expense extractor",when="2026",where="Personal project",tracks=["ai"],
      blurb="An LLM pipeline that turns bank statements and transaction emails into clean expense records, with a ground-truth evaluation set built before the features.",code="https://github.com/rohanj-02/expense-tracker-ai"),
 dict(slug="ifind",name="iFind",when="Undergraduate",where="Android app",tracks=["robotics","ai"],
      blurb="An Android navigation app that combines on-device perception, image captioning and AR spatial tracking.",code=""),
]
ROLES=[
 dict(org="University of Illinois Urbana-Champaign",title="Master of Computer Science, AI systems focus",dates="2026 to 2028",points=["Fall 2026: Deep Learning for Computer Vision and Advanced NLP.","Spring 2027: Autonomous Vehicle System Engineering and Robot Learning."]),
 dict(org="RailTEC, UIUC",title="Data science, track geometry",dates="2026 to now",points=["Forecasting how railway track alignment degrades between maintenance cycles, from repeated inspection-car runs."]),
 dict(org="Goldman Sachs",title="Software Engineer II, Secure-SDLC Engineering",dates="2023 to 2026",points=["Built and ran a high-throughput platform on Spring Boot and AWS: latency, reliability, CI/CD and observability.","Built a retrieval-augmented generation prototype over internal governance policies.","Promoted to Software Engineer II in January 2026."]),
 dict(org="Goldman Sachs",title="Summer Analyst",dates="2022",points=[]),
 dict(org="Memboro",title="Founding engineer",dates="2020 to 2021",points=["Helped build a creator subscription platform from the ground up: Next.js front end, Django back end, Razorpay payments."]),
 dict(org="IIIT Delhi",title="B.Tech in Computer Science, CGPA 9.26",dates="2019 to 2023",points=["NLP research in the LCS2 lab, which led to the paper below."]),
]
def contour_svg(stroke, opacity=1.0, w=1440, h=520, peaks=((1080,200,1.1),(260,470,2.6)), step=34, sw=1.0, extra=""):
    def c(cx,cy,r,seed,n=72):
        pts=[]
        for i in range(n):
            a=2*math.pi*i/n
            rr=r*(1+0.12*math.sin(3*a+seed)+0.06*math.sin(5*a+seed*1.7)+0.035*math.sin(9*a+seed*0.3))
            pts.append((cx+rr*math.cos(a)*1.4, cy+rr*math.sin(a)))
        return "M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in pts)+" Z"
    ps=[]
    for (cx,cy,sd) in peaks:
        for k,r in enumerate(range(24,760,step)):
            ps.append(f'<path d="{c(cx,cy,r,sd)}" stroke-width="{sw*1.8 if k%5==4 else sw}"/>')
    return f'<svg class="topo" aria-hidden="true" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="{stroke}" opacity="{opacity}">{"".join(ps)}</g>{extra}</svg>'
ICON_ARROW='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
FILTER_JS='''<script>
document.querySelectorAll('[data-filter]').forEach(function(group){
  var buttons=group.querySelectorAll('button'); var list=document.getElementById(group.dataset.filter);
  var count=document.getElementById(group.dataset.filter+'-count');
  buttons.forEach(function(b){ b.addEventListener('click',function(){
    buttons.forEach(function(x){x.setAttribute('aria-pressed', x===b?'true':'false')});
    var t=b.dataset.track, n=0;
    list.querySelectorAll('[data-tracks]').forEach(function(item){ var show = t==='all' || item.dataset.tracks.split(' ').indexOf(t)!==-1; item.hidden=!show; if(show) n++; });
    if(count) count.textContent = t==='all' ? 'All 5 projects' : n+' of 5 projects';
  });});
});
</script>'''
def filter_buttons(listid):
    b='<button type="button" data-track="all" aria-pressed="true">Everything</button>'
    for k,v in TR.items(): b+=f'<button type="button" data-track="{k}" aria-pressed="false">{v}</button>'
    return f'<div class="filter" role="group" aria-label="Show projects for one track" data-filter="{listid}">{b}</div><p class="count" id="{listid}-count" aria-live="polite">All 5 projects</p>'
def doc(title, fonts, css, body):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet"><style>{css}</style></head><body>{body}{FILTER_JS}</body></html>'''

def contour_svg(stroke, opacity=1.0, w=1440, h=520, peaks=None, step=None, sw=1.0, extra="", seed=7, levels=14, cell=12):
    # realistic topo lines: height field of a few hills, iso-lines by marching squares, segments joined into polylines
    import random
    rnd=random.Random(seed)
    hills=peaks or [(0.74,0.35,0.30,1.0),(0.18,0.85,0.22,0.8),(0.45,0.05,0.18,0.55),(0.95,0.95,0.2,0.6)]
    hills=[(x*w,y*h,s*max(w,h),a) for (x,y,s,a) in hills]
    ripples=[(rnd.uniform(0,6.28),rnd.uniform(0.004,0.012),rnd.uniform(0.004,0.012)) for _ in range(3)]
    def f(x,y):
        v=0
        for (cx,cy,s,a) in hills: v+=a*math.exp(-((x-cx)**2+(y-cy)**2)/(2*s*s))
        for (ph,kx,ky) in ripples: v+=0.035*math.sin(kx*x+ph)*math.cos(ky*y-ph)
        return v
    nx=int(w/cell)+2; ny=int(h/cell)+2
    G=[[f(i*cell,j*cell) for i in range(nx)] for j in range(ny)]
    lo=min(min(r) for r in G); hi=max(max(r) for r in G)
    out=[]
    for k in range(1,levels+1):
        t=lo+(hi-lo)*k/(levels+1)
        segs=[]
        for j in range(ny-1):
            for i in range(nx-1):
                a,b,c,d=G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]
                idx=(a>t)|((b>t)<<1)|((c>t)<<2)|((d>t)<<3)
                if idx in (0,15): continue
                def lerp(p,q,vp,vq):
                    r=(t-vp)/(vq-vp) if vq!=vp else 0.5
                    return (p[0]+(q[0]-p[0])*r, p[1]+(q[1]-p[1])*r)
                P=[(i*cell,j*cell),((i+1)*cell,j*cell),((i+1)*cell,(j+1)*cell),(i*cell,(j+1)*cell)]
                V=[a,b,c,d]
                E_=[lerp(P[0],P[1],V[0],V[1]),lerp(P[1],P[2],V[1],V[2]),lerp(P[2],P[3],V[2],V[3]),lerp(P[3],P[0],V[3],V[0])]
                table={1:[(3,0)],2:[(0,1)],3:[(3,1)],4:[(1,2)],5:[(3,0),(1,2)],6:[(0,2)],7:[(3,2)],8:[(2,3)],9:[(0,2)],10:[(0,1),(2,3)],11:[(1,2)],12:[(1,3)],13:[(0,1)],14:[(3,0)]}
                for (e1,e2) in table[idx]: segs.append((E_[e1],E_[e2]))
        # join segments
        key=lambda p:(round(p[0],1),round(p[1],1))
        adj={}
        for n,(p,q) in enumerate(segs):
            adj.setdefault(key(p),[]).append(n); adj.setdefault(key(q),[]).append(n)
        used=[False]*len(segs); d=[]
        for n in range(len(segs)):
            if used[n]: continue
            used[n]=True; line=[segs[n][0],segs[n][1]]
            for end in (1,0):
                while True:
                    tip=line[-1] if end else line[0]; nxt=None
                    for m in adj.get(key(tip),[]):
                        if not used[m]: nxt=m; break
                    if nxt is None: break
                    used[nxt]=True; p,q=segs[nxt]; other=q if key(p)==key(tip) else p
                    if end: line.append(other)
                    else: line.insert(0,other)
            d.append("M"+" ".join(f"{x:.0f},{y:.0f}" for x,y in line[::1]))
        out.append(f'<path d="{"".join(d)}" stroke-width="{sw*1.7 if k%5==0 else sw}"/>')
    return f'<svg class="topo" aria-hidden="true" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="{stroke}" stroke-linejoin="round" opacity="{opacity}">{"".join(out)}</g>{extra}</svg>'

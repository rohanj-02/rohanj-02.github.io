"""Round 15: C1's layout, unchanged, with colour grades. Mockup only.
A grade sets the theme colours plus the hero shading, film grain, photo toning, paper tone and grid strength."""
import re, json, pathlib
HERE = pathlib.Path(__file__).parent
src = (HERE.parent/'round12'/'c1.html').read_text()

# name, label, colours, hero gradient, grain, photo filter, grid strength
G = [
 ('racing', 'Racing green, graded',
  dict(ground='#06382c', g2='#0c4637', g3='#1a5c49', metal='#d8bf86', paper='#f3f0e7', paper2='#e8e3d6', ink='#15201b', ink2='#4a5249', line='#d4cfc0', on='#f5f1e6', on2='#bfcabd'),
  'radial-gradient(120% 90% at 85% 0%,#14513f 0%,transparent 60%),linear-gradient(180deg,#06382c,#042a21)', .10, 'saturate(.92) sepia(.08)', '38%'),
 ('teal', 'Teal and amber',
  dict(ground='#0e2f33', g2='#153e42', g3='#1f5257', metal='#e7ad62', paper='#f5efe5', paper2='#ebe2d3', ink='#14211f', ink2='#4b5552', line='#d9cfbf', on='#f6efe2', on2='#bccbc6'),
  'radial-gradient(110% 80% at 90% 10%,#1d4c4c 0%,transparent 60%),radial-gradient(80% 60% at 10% 110%,#3a2d1f 0%,transparent 70%),linear-gradient(180deg,#0e2f33,#0a2427)', .12, 'saturate(.85) sepia(.18) hue-rotate(-6deg)', '34%'),
 ('faded', 'Faded film',
  dict(ground='#2d3a35', g2='#36443e', g3='#445650', metal='#e6c3a5', paper='#efece5', paper2='#e4e0d6', ink='#1f2522', ink2='#565c57', line='#d6d1c6', on='#f1ece3', on2='#c2c8c0'),
  'linear-gradient(180deg,#34433d,#2a3631)', .16, 'saturate(.7) contrast(.9) brightness(1.04) sepia(.12)', '30%'),
 ('moss', 'Moss and bone',
  dict(ground='#2d3a20', g2='#384628', g3='#4a5a34', metal='#dcb257', paper='#f3efe2', paper2='#e9e2cf', ink='#1d2116', ink2='#51553f', line='#d8d0b8', on='#f4efdf', on2='#c9cdb6'),
  'radial-gradient(110% 90% at 80% 0%,#3e4d2b 0%,transparent 62%),linear-gradient(180deg,#2d3a20,#232e19)', .12, 'saturate(.85) sepia(.15)', '36%'),
 ('night', 'Night forest',
  dict(ground='#0f1714', g2='#17231e', g3='#24382f', metal='#9fd6b6', paper='#eef1ee', paper2='#e1e6e2', ink='#121815', ink2='#4a534e', line='#cdd5cf', on='#eef3ef', on2='#b2c0b8'),
  'radial-gradient(90% 70% at 80% 0%,#1d3a2e 0%,transparent 65%),linear-gradient(180deg,#111b17,#0b110e)', .14, 'saturate(.8) brightness(.97)', '40%'),
 ('golden', 'Golden hour',
  dict(ground='#183a2e', g2='#21473a', g3='#2c5848', metal='#f0c27e', paper='#f6f0e5', paper2='#ece3d2', ink='#1b1f1a', ink2='#545448', line='#ddd2bd', on='#fbf3e4', on2='#d3cdb9'),
  'radial-gradient(90% 70% at 95% 100%,#6b4a26 0%,transparent 65%),linear-gradient(170deg,#163a2d 30%,#2d3524 100%)', .12, 'saturate(.95) sepia(.2)', '34%'),
 ('oxide', 'Ink and oxide',
  dict(ground='#15212d', g2='#1d2c3b', g3='#2a3e52', metal='#e38f62', paper='#f2eee7', paper2='#e7e1d6', ink='#151b21', ink2='#4d5359', line='#d6cfc3', on='#f3efe8', on2='#bcc5cc'),
  'radial-gradient(110% 80% at 85% 0%,#243a4e 0%,transparent 60%),linear-gradient(180deg,#15212d,#101a24)', .12, 'saturate(.85) sepia(.1)', '34%'),
]

# contrast checks
def lum(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    c = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la+.05)/(lb+.05)
CHECKS = [('on', 'ground', 7), ('on2', 'ground', 4.5), ('metal', 'ground', 4.5), ('on2', 'g2', 4.5), ('ink', 'paper', 7), ('ink2', 'paper', 4.5),
          ('ground', 'paper', 7), ('ink2', 'paper2', 4.5), ('g3', 'paper', 3)]
report = []
for k, lab, c, *_ in G:
    fails = [f'{a}/{b} {cr(c[a], c[b]):.2f}' for a, b, t in CHECKS if cr(c[a], c[b]) < t]
    report.append((k, fails)); print(f'{k:8s}', 'OK' if not fails else 'FAIL '+', '.join(fails))

css_theme = ''
for i, (k, lab, c, bg, grain, ph, grid) in enumerate(G):
    sel = (':root,' if i == 0 else '') + f'[data-theme="{k}"]'
    css_theme += sel + '{' + ';'.join(f'--{n}:{v}' for n, v in c.items()) + f';--hero:{bg};--grain:{grain};--photo:{ph};--grid:{grid}}}\n'

GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
extra = f'''
.dark{{background:var(--hero,var(--ground))}}.bar{{background:var(--ground)}}
.hero,.contact{{position:relative;isolation:isolate}}
.hero::after,.contact::after{{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:{GRAIN};background-size:220px;opacity:var(--grain);mix-blend-mode:soft-light}}
.id img{{filter:var(--photo)}}
.paper{{background-image:linear-gradient(color-mix(in oklab,var(--line) var(--grid),transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in oklab,var(--line) var(--grid),transparent) 1px,transparent 1px)}}
'''

s = src
start = s.index('<style>')+7
end = s.index('.themer{')
s = s[:start] + css_theme + '\n' + s[end:]
s = s.replace('</style>', extra + '</style>', 1)
s = s.replace('src="img/', 'src="../round12/img/')
s = s.replace("setTheme(q||saved||'racing')", f"setTheme(q||saved||'{G[0][0]}')").replace("'r9theme'", "'r15grade'")
btns = ''.join(f'<button type="button" data-set-theme="{k}" aria-pressed="{str(i==0).lower()}" title="{lab}" aria-label="{lab}" style="background:{c["ground"]};box-shadow:inset 0 0 0 5px {c["ground"]},inset 0 0 0 14px {c["metal"]}"></button>' for i, (k, lab, c, *_) in enumerate(G))
s = re.sub(r'(<div class="themer"[^>]*><span>)Colour(</span>).*?(</div>)', lambda m: m.group(1)+'Grade'+m.group(2)+btns+m.group(3), s, count=1, flags=re.S)
s = re.sub(r'<title>.*?</title>', '<title>Round 15 · C1 colour grades</title>', s, count=1)
(HERE/'grades.html').write_text(s)
(HERE/'grades.json').write_text(json.dumps([dict(key=k, name=lab, **c, fails=dict(report)[k]) for k, lab, c, *_ in G], indent=1))
print('themes in page:', s.count('data-set-theme="'), 'theme-default ok:', f"'{G[0][0]}')" in s)

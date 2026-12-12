"""Round 13: colour combinations on the approved C3 layout. Mockup only."""
import math, re, json, pathlib

def oklch_to_hex(L, C, h):
    a, b = C*math.cos(math.radians(h)), C*math.sin(math.radians(h))
    l_ = L+0.3963377774*a+0.2158037573*b; m_ = L-0.1055613458*a-0.0638541728*b; s_ = L-0.0894841775*a-1.2914855480*b
    l, m, s = l_**3, m_**3, s_**3
    r = 4.0767416621*l-3.3077115913*m+0.2309699292*s
    g = -1.2684380046*l+2.6097574011*m-0.3413193965*s
    bb = -0.0041960863*l-0.7034186147*m+1.7076147010*s
    def enc(x):
        x = max(0, min(1, x)); return 12.92*x if x <= 0.0031308 else 1.055*x**(1/2.4)-0.055
    return '#'+''.join('%02x' % round(enc(v)*255) for v in (r, g, bb))

def hex_to_lin(hx):
    c = [int(hx[i:i+2], 16)/255 for i in (1, 3, 5)]
    return [x/12.92 if x <= 0.04045 else ((x+0.055)/1.055)**2.4 for x in c]

def to_oklab(hx):
    r, g, b = hex_to_lin(hx)
    l = (0.4122214708*r+0.5363325363*g+0.0514459929*b)**(1/3)
    m = (0.2119034982*r+0.6806995451*g+0.1073969566*b)**(1/3)
    s = (0.0883024619*r+0.2817188376*g+0.6299787005*b)**(1/3)
    return (0.2104542553*l+0.7936177850*m-0.0040720468*s, 1.9779984951*l-2.4285922050*m+0.4505937099*s, 0.0259040371*l+0.7827717662*m-0.8086757660*s)

def oklab_to_hex(L, a, b):
    C = math.hypot(a, b); h = math.degrees(math.atan2(b, a)); return oklch_to_hex(L, C, h)

def mix(h1, h2, p):  # p share of h1, in oklab
    A, B = to_oklab(h1), to_oklab(h2); return oklab_to_hex(*[A[i]*p+B[i]*(1-p) for i in range(3)])

def lum(hx):
    r, g, b = hex_to_lin(hx); return 0.2126*r+0.7152*g+0.0722*b

def cr(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True); return (x+0.05)/(y+0.05)

def dark(name, label, ground, metal, hue, chroma=0.02):
    """Dark hero palette built from a ground colour, an accent and a hue for the paper."""
    L, a, b = to_oklab(ground); C = math.hypot(a, b); h = math.degrees(math.atan2(b, a))
    return dict(name=name, label=label, ground=ground,
        g2=oklch_to_hex(L+0.045, C*1.02, h), g3=oklch_to_hex(L+0.10, C*1.02, h), metal=metal,
        paper=oklch_to_hex(0.962, chroma*0.45, hue), paper2=oklch_to_hex(0.925, chroma*0.65, hue),
        ink=oklch_to_hex(0.22, min(0.035, C*0.6), h), ink2=oklch_to_hex(0.43, min(0.03, C*0.5), h),
        line=oklch_to_hex(0.865, chroma*0.9, hue), on=oklch_to_hex(0.965, 0.012, h), on2=oklch_to_hex(0.83, 0.03, h))

P = [
  dict(name='racing', label='A · Racing green & brass (current)', ground='#04392d', g2='#0b4a3b', g3='#155c4a', metal='#d9c287',
       paper='#eef3ee', paper2='#e0e9e2', ink='#10201a', ink2='#43544b', line='#c6d4ca', on='#f4f2e8', on2='#b9ccc1'),
  dark('copper', 'B · Racing green & copper', '#04392d', '#e0946a', 160),
  dark('livery', 'C · Racing green & signal red', '#04392d', '#f08a78', 160),
  dark('petrol', 'D · Petrol blue & tangerine', oklch_to_hex(0.33, 0.06, 215), '#f4a95e', 215, 0.016),
  dark('prussian', 'E · Prussian blue & ice', oklch_to_hex(0.29, 0.075, 258), '#b9d9f3', 258, 0.016),
  dark('oxblood', 'F · Oxblood & blush', oklch_to_hex(0.30, 0.095, 18), '#f3c6bc', 30, 0.014),
  dark('aubergine', 'G · Aubergine & sage', oklch_to_hex(0.28, 0.065, 330), '#bfd8b3', 140, 0.014),
  dark('graphite', 'H · Graphite & lime', oklch_to_hex(0.25, 0.012, 150), '#c9e35e', 120, 0.012),
  dict(name='daylight', label='I · Daylight: pale hero, racing-green ink', ground='#e3e9df', g2='#d6dfd1', g3='#c3cfbe', metal='#04392d',
       paper='#f6f8f4', paper2='#eaefe7', ink='#10201a', ink2='#43544b', line='#cdd8cf', on='#0b2a21', on2='#3f5a4e'),
]

rows = []
for p in P:
    pw = mix(p['paper'], p['metal'], 0.90); acc = mix(p['metal'], p['ink'], 0.52)
    checks = {'text on hero': cr(p['on'], p['ground']), 'muted on hero': cr(p['on2'], p['ground']),
              'muted on band': cr(p['on2'], p['g2']), 'accent label on hero': cr(p['metal'], p['ground']),
              'button text': cr(p['ground'], p['metal']), 'body text': cr(p['ink'], pw),
              'muted body': cr(p['ink2'], pw), 'accent numbers': cr(acc, pw)}
    p['checks'] = {k: round(v, 2) for k, v in checks.items()}
    need = {'text on hero': 7, 'muted on hero': 4.5, 'muted on band': 4.5, 'accent label on hero': 4.5, 'button text': 4.5,
            'body text': 7, 'muted body': 4.5, 'accent numbers': 3}
    p['fails'] = [k for k, v in checks.items() if v < need[k]]
    rows.append(p)

keys = ['ground', 'g2', 'g3', 'metal', 'paper', 'paper2', 'ink', 'ink2', 'line', 'on', 'on2']
css = '\n'.join('[data-theme="%s"]{%s}' % (p['name'], ';'.join('--%s:%s' % (k, p[k]) for k in keys)) for p in rows)
btns = ''.join('<button type="button" data-set-theme="%s" aria-pressed="false" title="%s" aria-label="%s" style="background:%s;box-shadow:inset 0 0 0 5px %s,inset 0 0 0 14px %s"></button>'
               % (p['name'], p['label'], p['label'], p['ground'], p['ground'], p['metal']) for p in rows)

src = pathlib.Path(__file__).parent.parent/'round12'/'c3.html'
s = src.read_text()
s, n = re.subn(r'(:root,)?\[data-theme="(racing|brewster|jade|highland)"\]\{[^}]*\}\n?', '', s)
assert n == 4, n
# Daylight keeps a pale hero but the body and footer use racing green, since
# body headings and results are set in the hero colour.
css += '\n[data-theme="daylight"] main,[data-theme="daylight"] footer{--ground:#04392d;--g2:#0b4a3b;--g3:#155c4a;--metal:#d9c287;--on:#f4f2e8;--on2:#b9ccc1}'
s = s.replace('<style>', '<style>:root,'+css+'\n', 1)
s = re.sub(r'(<div class="themer"[^>]*><span>Colour</span>).*?(</div>)', lambda m: m.group(1)+btns+m.group(2), s, count=1, flags=re.S)
s = s.replace('src="img/', 'src="../round12/img/')
s = s.replace("localStorage.getItem('r9theme')", "localStorage.getItem('r13theme')").replace("localStorage.setItem('r9theme'", "localStorage.setItem('r13theme'")
pathlib.Path(__file__).with_name('palettes.html').write_text(s)
pathlib.Path(__file__).with_name('palettes.json').write_text(json.dumps(rows, indent=1))
for p in rows:
    print('%-10s %-6s %s' % (p['name'], 'OK' if not p['fails'] else 'FAIL', p['fails'] or ''), p['ground'], p['metal'], p['paper'])

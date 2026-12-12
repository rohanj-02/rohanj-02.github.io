"""Builds the comparison sheets from shots/*-{d-fold,p-fold,d-eros,d-band}.png."""
import json, sys
SRC = sys.argv[1] if len(sys.argv) > 1 else 'palettes.json'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'palettes'
from PIL import Image, ImageDraw, ImageFont
P = json.load(open(SRC))
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 24)
f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
H, CW = 500, 640
fit = lambda im, h: im.resize((max(1, int(im.width*h/im.height)), h))
fitw = lambda im, w: im.resize((w, max(1, int(im.height*w/im.width))))
def row(p):
    n = p['name']; o = lambda k: Image.open(f'shots/{n}-{k}.png').convert('RGB')
    d, ph = fit(o('d-fold'), H), fit(o('p-fold'), H)
    er, bd = fitw(o('d-eros'), CW), fitw(o('d-band'), CW)
    col = Image.new('RGB', (CW, H), 'white'); col.paste(er, (0, 0)); col.paste(bd, (0, H-bd.height))
    x0 = d.width+ph.width+40
    im = Image.new('RGB', (x0+CW, H+64), 'white'); dr = ImageDraw.Draw(im)
    dr.text((0, 14), p['label'], font=F, fill='#111')
    for i, k in enumerate(['ground', 'g2', 'metal', 'paper', 'ink'] if 'ground' in p else ['accent', 'page', 'paper', 'paper2', 'ink']):
        dr.rectangle([x0+i*42, 12, x0+i*42+34, 46], fill=p[k], outline='#888')
    dr.text((x0+222, 20), '  '.join(p.get(k, '') for k in (['ground', 'metal', 'paper'] if 'ground' in p else ['accent', 'page', 'paper'])), font=f2, fill='#444')
    im.paste(d, (0, 60)); im.paste(ph, (d.width+20, 60)); im.paste(col, (x0, 60))
    return im
rows = [row(p) for p in P]
for i in range(0, len(rows), 3):
    g = rows[i:i+3]; o = Image.new('RGB', (max(r.width for r in g), sum(r.height for r in g)+50*(len(g)-1)), 'white'); y = 0
    for r in g: o.paste(r, (0, y)); y += r.height+50
    o.save(f'shots/{OUT}-{i//3+1}.jpg', quality=84)

# folha de quadros para conferir: python3 ver.py episodio.json trabalho saida.png [t1 t2 ...]
import sys, json, base64, io, time, os
from PIL import Image
from render import abrir
from playwright.sync_api import sync_playwright
ep, T, out = sys.argv[1:4]; tp = json.load(open(T + '/tempos.json')); ts = [float(x) for x in sys.argv[4:]]
if not ts:
    for f in tp['falas']: ts += [f['ini'] + .35 * (f['fim'] - f['ini']), f['fimVoz'] - .05]
with sync_playwright() as p:
    b, pg = abrir(p, ep, T); ims = [Image.open(io.BytesIO(base64.b64decode(pg.evaluate('t=>frame(t)', t)))).resize((360, 640)) for t in ts]; b.close()
C = 6; R = -(-len(ims) // C); S = Image.new('RGB', (C * 366, R * 646))
for i, m in enumerate(ims): S.paste(m, (i % C * 366, i // C * 646))
S.save(out)

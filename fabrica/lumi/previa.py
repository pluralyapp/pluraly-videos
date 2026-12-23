# Prévia sem voz de um roteiro de história: python3 previa.py ../agentes/roteiros-prontos/118_x.md saida.png
import re, sys, json, subprocess, os, base64, io
from PIL import Image
AQ = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1]).read(); P = [x.strip() for x in re.findall(r'^### \d+\.[^\n]*\n([^\n#]+)', s, re.M)]
j = lambda h: (lambda m: json.loads(m[1]) if m else {})(re.search(h + r' \(JSON\)\s*```json\s*([\s\S]*?)```', s)); tela = j('## Tela do app'); t = 0; cenas = []; pal = []
for n, p in enumerate(P):
    a = t
    for w in p.split(): d = .12 + .045 * len(w); pal.append(dict(texto=w, inicio=round(t, 3), fim=round(t + d, 3))); t += d + (.3 if w[-1] in '.!?:' else .03)
    cenas.append(dict(inicio=round(a, 3), fim=round(t, 3))); t += .25
T = '/tmp/previa_' + re.sub(r'\W', '', os.path.basename(sys.argv[1])); os.makedirs(T, exist_ok=True); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', '2', T + '/n.wav'])
cen = re.findall(r'^\d+\.\s*Cen[áa]rio `([^`]+)`', s, re.M); json.dump(dict(dupla=re.search(r'\*\*Dupla:\*\* (.)', s)[1], etiqueta=re.search(r'Etiqueta do topo:\*\* (.*)', s)[1], cenarios=cen, telaPrints=tela.get('prints') or [tela['print']], telaCartao=tela.get('printCartao') or tela.get('print'), cenas=cenas, palavras=pal, duracao=t + 1, audio=T + '/n.wav', noite='noite' in re.search(r'Céu/horário:\*\* (.*)', s)[1], animacao=j('## Anima[çc][ãa]o')), open(T + '/p.json', 'w'))
subprocess.run([sys.executable, AQ + '/historia.py', T + '/p.json', T, '--so-preparar'], check=True)
E = json.load(open(T + '/trabalho_historia/ep.json')); X = json.load(open(T + '/trabalho_historia/tempos.json')); ts = []
for f, x in zip(E['falas'][:5], X['falas']):
    q = f['frases']; ts += [q[0][1] - .1, x['fimVoz'] - .05] if len(q) < 4 else [q[0][1] - .1, q[1][1] - .1, x['fimVoz'] - .05]
subprocess.run([sys.executable, AQ + '/ver.py', T + '/trabalho_historia/ep.json', T + '/trabalho_historia', sys.argv[2], *map(str, ts[:12])])

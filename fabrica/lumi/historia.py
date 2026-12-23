# Vídeo de história (mãe e criança) no motor da Lumi.
# Uso: python3 historia.py props_fofo.json pastaDeSaida   -> final.mp4 e revisao.jpg
# props: as mesmas que o fabricar.mjs já montava (dupla, etiqueta, cenarios, telaPrints, telaCartao, cenas, palavras, audio, noite) + animacao (opcional).
import sys, json, os, re, subprocess, unicodedata, wave
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 48000
nz = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
# palavra da narração -> objeto que aparece no balão (objeto, cor)
MAPA = [('almoco|prato|comida|brocolis|jantar|janta|legume|arroz|comer', 'prato', 'verde'), ('banana|fruta', 'banana', 'amarelo'), ('tablet|tela|desenho|video|televisao|tv', 'tablet', 'azul'), ('sandalia|sapato|tenis', 'tenis', 'rosa'),
 ('banho|chuveiro|agua', 'banho', 'azul'), ('dormir|cama|madrugada|sono|noite|dormiu', 'lua', 'amarelo'), ('minuto|minutos|hora|horas|relogio|atrasada|atrasado|fechado|esperar|tempo', 'relogio', 'laranja'), ('carro|estacionamento', 'carro', 'azul'),
 ('barulho|som|gritou|grita|alto', 'som', 'laranja'), ('papel|laudo|diagnostico|relatorio|pasta|direitos|pedido', 'papel', 'azul'), ('google|pesquiso|pesquisei|procuro|procurei|busca', 'lupa', 'azul'), ('estrela|estrelas|conquista', 'estrela', 'amarelo'),
 ('familia|avo|vo|pai|tia|irmao', 'pessoas', 'azul'), ('grupo|maes|amigas|conversa|perguntar|pergunta', 'balaozinho', 'lilas'), ('clinica|consulta|medico|terapeuta|terapia|fono|lugar|endereco|perto', 'mapa', 'rosa'), ('brinquedo|brinquedos|brincar|blocos', 'castelo', 'azul'), ('camiseta|roupa|uniforme|blusa', 'camiseta', 'rosa'),
 ('escola|mochila|licao', 'lapis', 'amarelo'), ('casa|porta', 'casa', 'laranja'), ('abraco|carinho|sozinha|amor|calma|respirar|respiro', 'coracao', 'rosa'), ('ideia|entender|aprender|explica', 'ideia', 'amarelo'), ('copo', 'copo', 'azul'), ('ursinho|urso', 'urso', 'laranja'), ('fila', 'fila', 'azul')]
MAPA = {w: (o, c) for ws, o, c in MAPA for w in ws.split('|')}
P = json.load(open(sys.argv[1], encoding='utf8')); saida = os.path.abspath(sys.argv[2]); T = saida + '/trabalho_historia'; os.makedirs(T, exist_ok=True)
nome = lambda p: os.path.basename(p).replace('.png', '')
existe = lambda n: os.path.exists(f'{AQUI}/../agentes/motor/public/telas/{n}.png')
telas = [nome(x) for x in P['telaPrints'] if existe(nome(x))] or ['rotina-dia']; fim = nome(P.get('telaCartao') or telas[0]); fim = fim if existe(fim) else telas[0]
anim = P.get('animacao') or {}
W = [dict(w=p['texto'], i=p['inicio'], f=p['fim']) for p in P['palavras']]; falas = []; tf = []; usados = set()
for n, c in enumerate(P['cenas'][:6]):
    prox = P['cenas'][n + 1]['inicio'] if n < 5 else P['duracao']; pal = [w for w in W if c['inicio'] - .02 <= w['i'] < prox - .02]
    if not pal: pal = [dict(w='', i=c['inicio'], f=c['inicio'] + .1)]
    fr = []; g = []
    for k, w in enumerate(pal):
        g.append(w)
        if re.search(r'[.?!]["”]?$', w['w']) or k == len(pal) - 1: fr.append(g); g = []
    itens = []
    if anim.get(str(n + 1)):   # [[palavra, objeto, cor, rótulo], ...] vindo do roteiro
        ult = 0
        for a in anim[str(n + 1)]:
            h = next((w['i'] for w in pal if w['i'] >= ult and nz(w['w']) == nz(a[0])), None) or next((w['i'] for w in pal if w['i'] >= ult and nz(w['w']).startswith(nz(a[0])[:5])), None)
            if h is not None: itens.append([round(h, 3), a[1], a[2] if len(a) > 2 else 'azul', a[3] if len(a) > 3 else a[0]]); ult = h + .01
    elif n in (0, 1, 4):
        for w in pal:
            m = MAPA.get(nz(w['w']))
            if m and m[0] not in usados and (not itens or w['i'] - itens[-1][0] > 1.1): itens.append([round(w['i'], 3), *m, '']); usados.add(m[0])
    splash = []
    if n in (0, 1, 4):
        for j, q in enumerate(fr):
            s = ' '.join(w['w'] for w in q)
            if j and len(q) <= 3 and len(s) <= 16 and len(splash) < 2: splash.append([q[0]['i'], (fr[j + 1][0]['i'] - .06) if j + 1 < len(fr) else prox - .1, s.upper()])
    txt = ' '.join(w['w'] for w in pal).lower(); clima = 'crise' if re.search(r'crise|grit|explod|desab|jogou|bate|bateu', txt) else 'choro' if re.search(r'chor|lágrima', txt) else 'recusa' if re.search(r'empurr|não quer|recus|nega|diz: não|disse não', txt) else 'cansaco'
    clima = (anim.get('clima') or {}).get(str(n + 1), clima); so = (n + 1) in (anim.get('semCrianca') or [])
    falas.append(dict(so=so, cena=f'h{n+1}', lugar=(P['cenarios'] + [P['cenarios'][-1]] * 6)[n], itens=itens, splash=splash, clima=clima, frases=[[q[0]['i'], q[-1]['f'], ' '.join(w['w'] for w in q)] for q in fr], duvida=bool(re.search(r'\?|sem saber|não sei|não sabia|me pergunto', txt))))
    tf.append(dict(ini=0.0 if n == 0 else c['inicio'], fimVoz=max(w['f'] for w in pal), fim=prox, palavras=pal))
for k in range(5): falas[k]['lugar'] = 'sala' if falas[k]['lugar'] == 'cartao' else falas[k]['lugar']
et = P['etiqueta'] if isinstance(P['etiqueta'], str) else ''.join(P['etiqueta'])
EP = dict(id=os.path.basename(saida), historia=1, dupla=P['dupla'], etiqueta=et, noite=bool(P.get('noite')), telas=list(dict.fromkeys(telas + [fim])), telasCena=telas, telaFinal=fim, falas=falas, legenda='')
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', P['audio'], '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout, np.int16)
dur = float(P['duracao']); v = np.zeros(int(dur * SR), np.int16); k = min(len(v), len(a)); v[:k] = a[:k]
with wave.open(T + '/voz.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(v.tobytes())
v = v.astype(np.float32) / 32768; h = SR // 60; e = np.array([np.sqrt(np.mean(v[q * h:(q + 1) * h] ** 2)) for q in range(len(v) // h)]); e = np.convolve(e, [.25, .5, .25], 'same'); e = np.clip(e / (np.percentile(e, 92) + 1e-6), 0, 1.15) ** .8; e[e < .12] = 0
json.dump(EP, open(T + '/ep.json', 'w'), ensure_ascii=False); json.dump(dict(dur=dur, falas=tf, boca=[round(float(x), 2) for x in e]), open(T + '/tempos.json', 'w'), ensure_ascii=False)
if '--so-preparar' in sys.argv: sys.exit()
subprocess.run([sys.executable, AQUI + '/som.py', T + '/ep.json', T], check=True)
subprocess.run([sys.executable, AQUI + '/render.py', T + '/ep.json', T, saida + '/final.mp4'], check=True)
os.replace(saida + '/final_revisao.jpg', saida + '/revisao.jpg')

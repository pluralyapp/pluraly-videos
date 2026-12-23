# Voz do episódio (edge-tts, grátis) com o tempo real de cada palavra.
import asyncio, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np
ep = json.load(open(sys.argv[1], encoding='utf8')); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
SR = 48000; V = ep.get('voz', {})
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
async def fala(txt, mp3, f):
    import edge_tts
    for tent in range(4):
        try:
            c = edge_tts.Communicate(txt, V.get('nome', 'pt-BR-FranciscaNeural'), rate=f.get('rate', V.get('rate', '+0%')), pitch=f.get('pitch', V.get('pitch', '+0Hz')), boundary='WordBoundary')
            ev = []
            with open(mp3, 'wb') as h:
                async for x in c.stream():
                    if x['type'] == 'audio': h.write(x['data'])
                    elif x['type'] == 'WordBoundary': ev.append((x['text'], x['offset'] / 1e7, (x['offset'] + x['duration']) / 1e7))
            if ev: return ev
        except Exception as e:
            print('tentativa', tent + 1, e); await asyncio.sleep(3 * (tent + 1))
    sys.exit('edge-tts não respondeu')
def pcm(a):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', a, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout, dtype=np.int16).astype(np.float32) / 32768
def fake(txt):
    t = .05; ev = []
    for w in txt.split(): d = .13 + .05 * len(norm(w)); ev.append((w, t, t + d)); t += d + (.28 if w[-1] in '.!?:' else .1 if w[-1] == ',' else .03)
    return ev
t = 0.12; blocos = [np.zeros(int(t * SR), np.float32)]; falas = []
for i, f in enumerate(ep['falas']):
    if '--fake' in sys.argv:
        ev = fake(f['texto']); a = np.zeros(int((ev[-1][2] + .1) * SR), np.float32)
    else:
        mp3 = f'{out}/f{i:02d}.mp3'; ev = asyncio.run(fala(f['texto'], mp3, f)); a = pcm(mp3)
    ini = max(0, ev[0][1] - .05); fim = min(len(a) / SR, ev[-1][2] + .16); a = a[int(ini * SR):int(fim * SR)]
    # junta o texto original (com pontuação) aos tempos medidos
    pal = []; j = 0
    for w in f['texto'].split():
        alvo = norm(w); acc = ''; a0 = None; a1 = None
        while j < len(ev) and len(acc) < len(alvo):
            acc += norm(ev[j][0]); a0 = ev[j][1] if a0 is None else a0; a1 = ev[j][2]; j += 1
        if a0 is None: a0 = a1 = pal[-1]['f'] - t + ini if pal else ini
        pal.append(dict(w=w, i=round(a0 - ini + t, 3), f=round(a1 - ini + t, 3)))
    n = int(.012 * SR); a = a.copy(); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
    d = len(a) / SR; falas.append(dict(ini=round(t, 3), fimVoz=round(t + d, 3), palavras=pal)); blocos += [a, np.zeros(int(f['pausa'] * SR), np.float32)]; t += d + int(f['pausa'] * SR) / SR
for i, x in enumerate(falas): x['fim'] = falas[i + 1]['ini'] if i + 1 < len(falas) else round(t, 3)
v = np.concatenate(blocos)
with wave.open(f'{out}/voz.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
# abertura da boca: volume da voz a 60 quadros por segundo
h = SR // 60; e = np.array([np.sqrt(np.mean(v[k * h:(k + 1) * h] ** 2)) for k in range(len(v) // h)]); e = np.convolve(e, [.25, .5, .25], 'same'); e = np.clip(e / (np.percentile(e, 92) + 1e-6), 0, 1.15) ** .8; e[e < .12] = 0
json.dump(dict(dur=round(len(v) / SR, 3), falas=falas, boca=[round(float(x), 2) for x in e]), open(f'{out}/tempos.json', 'w'), ensure_ascii=False)
print(ep['id'], 'duração', round(len(v) / SR, 2))

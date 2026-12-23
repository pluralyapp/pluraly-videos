# Trilha própria (sintetizada aqui, sem direitos de terceiros) + efeitos nas marcas do episódio + voz. Sai mix.wav
import sys, json, wave, re, unicodedata, subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
ep = json.load(open(sys.argv[1], encoding='utf8')); T = sys.argv[2]; tp = json.load(open(T + '/tempos.json', encoding='utf8')); SR = 48000
F = [{**f, **x} for f, x in zip(ep['falas'], tp['falas'])]; N = int(tp['dur'] * SR); rg = np.random.default_rng(sum(map(ord, ep['id'])))
nz = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
def hit(f, w, d=.35):
    a = nz(w or ''); return next((p['i'] for p in f['palavras'] if nz(p['w']) == a), None) or next((p['i'] for p in f['palavras'] if a and nz(p['w']).startswith(a)), f['ini'] + d)
def add(b, x, t, g=1.):
    i = int(t * SR)
    if i < 0 or i >= len(b): return
    x = x[:len(b) - i]; b[i:i + len(x)] += x * g
tt = lambda d: np.arange(int(d * SR)) / SR
lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x); hp = lambda x, f: sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def kal(m, d=1.3): # kalimba
    t = tt(d); f = hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-3.6*t) + .32*np.sin(2*np.pi*f*2.99*t)*np.exp(-11*t) + .1*np.sin(2*np.pi*f*5.4*t)*np.exp(-26*t)) * np.minimum(1, t/.003)
def baixo(m, d=.5):
    t = tt(d); f = hz(m); return (np.sin(2*np.pi*f*t) + .25*np.sin(4*np.pi*f*t)) * np.exp(-4.5*t) * np.minimum(1, t/.008)
def pad(ms, d):
    t = tt(d + .5); e = np.minimum(1, t/.5) * np.clip((d + .5 - t)/.6, 0, 1); return lp(sum(np.sin(2*np.pi*hz(m)*t*(1+k) + m) + .4*np.sin(4*np.pi*hz(m)*t*(1-k)) for m in ms for k in (-.0016, .0016)), 1500) * e / len(ms) / 2
# seções: alegre / tensa (reação e balões) / terna (pilha, destaque, nome) / alegre
modo = {'h1': 't', 'h2': 't', 'h3': 'e', 'reacao': 'x', 'balao': 't', 'pilha': 't', 'destaque': 'e', 'nome': 'e'}
bt = 60 / 104; mus = np.zeros(N + SR * 3); ac = {'a': [(60, 64, 67), (57, 60, 64), (65, 69, 72), (55, 59, 62)], 't': [(57, 60, 64), (53, 57, 60)], 'e': [(65, 69, 72), (60, 64, 67), (62, 65, 69), (55, 59, 62)]}
def md(t): return next((modo.get(f['cena'], 'a') for f in F if t < f['fim'] - .05), 'a')
ta = next((hit(f, f.get('gatilho')) for f in F if f['cena'] == 'reacao'), 1e9); tb = next((f['fim'] for f in F if f['cena'] == 'reacao'), -1)
mel = [0, 2, 1, 2, 0, 1, 2, 1]; k = 0
while k * bt / 2 < tp['dur']:
    t = k * bt / 2 + .12; m = md(t); bar = k // 8
    if not (ta - .05 < t < tb):
        m = 'a' if m == 'x' else m; A = ac[m][bar % len(ac[m])]; h = rg.uniform(.75, 1)
        if k % 8 == 0: add(mus, pad(A, bt * 4), t, .26 if m == 'e' else .16)
        if m == 'a':
            add(mus, kal(A[mel[k % 8]] + 12), t, .23 * h)
            if k % 8 in (0, 3, 4, 6): add(mus, baixo(A[0] - 24), t, .34)
            if k % 2: x = hp(rg.normal(0, 1, int(.05 * SR)), 6500) * np.exp(-90 * tt(.05)); add(mus, x, t, .035)
            if bar % 2 and k % 8 in (2, 5, 7): add(mus, kal(A[(k + bar) % 3] + 24, .8), t, .1 * h)
        elif k % (4 if m == 't' else 2) == 0: add(mus, kal(A[(k // 2) % 3] + (0 if m == 't' else 12)), t, .2 * h)
    k += 1
mus = mus[:N]; ir = rg.normal(0, 1, int(.9 * SR)) * np.exp(-5.5 * tt(.9)); ir = lp(ir, 4200); ir /= np.sqrt((ir ** 2).sum()); mus = mus + .16 * fftconvolve(mus, ir)[:N]
# efeitos
fx = np.zeros(N)
def popx(f=520): t = tt(.12); return np.sin(2*np.pi*(f*t + f*2.2*t*t*2)) * np.exp(-30*t) * np.minimum(1, t/.002)
def whoosh(d=.36): n = rg.normal(0, 1, int(d*SR)); t = tt(d); return lp(hp(n, 500), 3600) * np.sin(np.pi*np.clip(t/d, 0, 1)) ** 2
def tum(): t = tt(.35); return np.sin(2*np.pi*(150*t - 130*t*t)) * np.exp(-11*t)
def brilho(): return sum(np.pad(kal(m, .9), (int(i*.055*SR), 0))[:int(1.2*SR)] if False else np.concatenate([np.zeros(int(i*.055*SR)), kal(m, .9), np.zeros(int((4-i)*.055*SR))])[:int(1.1*SR)] for i, m in enumerate((84, 88, 91, 96)))
def buzz(): t = tt(.28); return lp(np.sign(np.sin(2*np.pi*150*t)) * np.exp(-7*t), 900)
for i, f in enumerate(F):
    c = f['cena']; g = hit(f, f.get('gatilho'))
    if i: add(fx, whoosh(), f['ini'] - .16, .16)
    if c == 'capa': add(fx, brilho(), next(p['i'] for p in f['palavras'][-3:]), .16)
    if c == 'troca':
        a = hit(f, 'pia'); add(fx, popx(300), a, .3)
        for j in range(5): add(fx, popx(700 + 160 * j), a + .12 + j * .09, .1)
        add(fx, popx(430), g, .34)
    if c == 'compara':
        for n, q in f['marcas']: add(fx, popx(760) if q == 'ok' else buzz(), hit(f, n), .3 if q == 'ok' else .26)
    if c == 'reacao': add(fx, tum(), g, .8); add(fx, whoosh(.7), g, .2)
    if c == 'balao':
        for j in range(len(f['baloes'])): add(fx, popx(300 - 40 * j), f['ini'] + .15 + j * .5, .3)
    if c == 'pilha':
        for _, n in f['itens']: add(fx, tum(), hit(f, n) + .12, .6)
    if c in ('destaque', 'nome'): add(fx, brilho(), g, .15)
    if c == 'dica': add(fx, popx(560), g, .32); add(fx, popx(700), g + .18, .32); add(fx, brilho(), g + .2, .12)
    if c == 'aviso':
        for w in f['gatilhos']: add(fx, popx(560), hit(f, w), .3)
    if c == 'humor': add(fx, popx(260), g, .34)
    if c == 'convite': add(fx, popx(420), hit(f, 'aplicativo') - .2, .3); add(fx, brilho(), hit(f, 'lista'), .16)
    for x in f.get('itens', []) if c[0] == 'h' and c[1:].isdigit() else []: add(fx, popx(520), x[0], .26)
    for x in f.get('splash', []): add(fx, tum(), x[0], .5)
    if c == 'h1' and f.get('clima') in ('crise', 'choro') and len(f['frases']) > 1: add(fx, tum(), f['frases'][1][0], .5)
    if c in ('h4', 'h5', 'h6'): add(fx, brilho(), f['ini'] + .35, .15)
    if c == 'h4': add(fx, popx(620), (f['frases'][1] if len(f['frases']) > 1 else f['frases'][0])[0] + .35, .26)
    if c == 'final': add(fx, brilho(), f['fimVoz'] - .25, .18)
w = wave.open(T + '/voz.wav'); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768; v = np.pad(v, (0, max(0, N - len(v))))[:N]
v = hp(v, 90); v *= .16 / np.sqrt(np.mean(v[np.abs(v) > .01] ** 2)); v = np.tanh(v * 1.25) / 1.25
env = np.abs(v); env = np.convolve(env, np.ones(SR // 12) / (SR // 12), 'same'); duck = 1 - .5 * np.clip(env / .06, 0, 1); duck = np.convolve(duck, np.ones(SR // 6) / (SR // 6), 'same')
mus *= .11 / np.sqrt(np.mean(mus ** 2)); x = v + mus * duck * .55 + fx * .5; fo = np.ones(N); z = int(.7 * SR); fo[-z:] = np.linspace(1, 0, z); x *= fo; x = np.tanh(x)
with wave.open(T + '/pre.wav', 'wb') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes())
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', T + '/pre.wav', '-af', 'loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', T + '/pre.wav', '-af', f"loudnorm=I=-14:TP=-1.2:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', '-ac', '2', T + '/mix.wav'], check=True)
import os; os.remove(T + '/pre.wav'); rm = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9); q = env > .02
print('voz', round(rm(v[q]), 1), 'dB; trilha sob a voz', round(rm((mus * duck * .55)[q]), 1), 'dB')

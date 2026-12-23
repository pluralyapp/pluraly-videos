# Renderiza o episódio a 60 quadros por segundo e junta com o som.
import sys, json, base64, subprocess, os, time, multiprocessing as mp, shutil
from playwright.sync_api import sync_playwright
AQUI = os.path.dirname(os.path.abspath(__file__)); FPS = 60
def abrir(p, ep, T):
    exe = next((x for x in ('/usr/bin/google-chrome', '/usr/bin/google-chrome-stable') if os.path.exists(x)), None)
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox', '--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('pageerror', lambda e: print('ERRO', e, flush=True)); pg.goto('file://' + AQUI + '/pagina.html')
    pg.evaluate('([a,b])=>{window.EP=a;window.TP=b}', [json.load(open(ep, encoding='utf8')), json.load(open(T + '/tempos.json', encoding='utf8'))])
    pg.evaluate("Promise.all([document.fonts.load('800 60px Sora'),document.fonts.load('700 60px Sora')]).then(()=>1)")
    E = json.load(open(ep, encoding='utf8')); telas = E.get('telas') or [E.get('tela', 'lumi')]
    pg.evaluate('t=>{window.TELAS_B64=t}', [[n, base64.b64encode(open(f'{AQUI}/../agentes/motor/public/telas/{n}.png', 'rb').read()).decode()] for n in telas])
    for s in ('lumi.js', 'motor.js') + (('historia.js',) if E.get('historia') else ()): pg.add_script_tag(path=f'{AQUI}/{s}')
    pg.wait_for_function('window.READY', timeout=20000); return b, pg
def parte(a):
    k, i0, i1, ep, T = a
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-g', '60', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-video_track_timescale', '60000', f'{T}/p{k}.mp4'], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b, pg = abrir(p, ep, T)
        for i in range(i0, i1): ff.stdin.write(base64.b64decode(pg.evaluate('t=>frame(t)', i / FPS)))
        b.close()
    ff.stdin.close(); assert ff.wait() == 0
if __name__ == '__main__':
    ep, T = sys.argv[1:3]; E = json.load(open(ep, encoding='utf8')); dur = json.load(open(T + '/tempos.json'))['dur']; N = int(dur * FPS); w = os.cpu_count() or 2; t0 = time.time()
    c = [round(N * i / w) for i in range(w + 1)]
    with mp.Pool(w) as pool: pool.map(parte, [(k, c[k], c[k + 1], ep, T) for k in range(w)])
    open(T + '/l.txt', 'w').write(''.join(f"file 'p{k}.mp4'\n" for k in range(w))); sai = sys.argv[3] if len(sys.argv) > 3 else f"{AQUI}/prontos/{E['id']}.mp4"; os.makedirs(AQUI + '/prontos', exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', T + '/l.txt', '-i', T + '/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', '-shortest', sai], check=True)
    open(sai[:-4] + '.txt', 'w').write(E['legenda'] + '\n'); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sai, '-vf', f'fps=12/{dur},scale=270:-1,tile=6x2', '-frames:v', '1', sai[:-4] + '_revisao.jpg'], check=True)
    for f in os.listdir(T):
        if f.startswith('p') or f == 'l.txt' or f.endswith('.mp3'): os.remove(f'{T}/{f}')
    print(E['id'], N, 'quadros em', round(time.time() - t0), 's')

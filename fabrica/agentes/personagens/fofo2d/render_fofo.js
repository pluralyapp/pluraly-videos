// Uso: FOFO_PROPS=props_fofo.json node render_fofo.js <pasta-de-saida>
// Gera final.mp4 (quadros do Fofo + narracao.wav) e revisao.jpg. Usa o Chrome do Windows (puppeteer-core) ou CHROME_PATH.
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const saida = path.resolve(process.argv[2] || '.');
const P = JSON.parse(fs.readFileSync(process.env.FOFO_PROPS, 'utf8'));
const { frame } = require('./scene_fofo');
(async () => {
  let launch;
  if (process.env.USE_PLAYWRIGHT) { const { chromium } = require(process.env.USE_PLAYWRIGHT); launch = async () => { const b = await chromium.launch({ args: ['--no-sandbox'] }); const pg = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 }); return { b, pg }; }; }
  else { const puppeteer = require('./node_modules/puppeteer-core'); launch = async () => { const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] }); const pg = await b.newPage(); await pg.setViewport({ width: 540, height: 960, deviceScaleFactor: 2 }); return { b, pg }; }; }
  const fps = 24, total = Math.round(P.duracao * fps);
  const dir = path.join(saida, 'frames_fofo'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const { b, pg } = await launch();
  await pg.setContent('<!DOCTYPE html><html><body style="margin:0;background:#000;overflow:hidden;"><div id="c"></div></body></html>');
  const t0 = Date.now();
  const lim = Number(process.env.FOFO_QUADROS || total);
  for (let i = 0; i < lim; i++) {
    await pg.evaluate((s) => { document.getElementById('c').innerHTML = s; }, frame(i / fps));
    await pg.screenshot({ path: path.join(dir, `f_${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 85 });
    if (i % 120 === 0) console.log(`quadro ${i}/${total} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  await b.close();
  if (process.env.FOFO_QUADROS) { console.log('teste de quadros pronto'); return; }
  const out = path.join(saida, 'final.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, 'f_%04d.jpg'), '-i', P.audio, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-af', 'apad', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-t', String(P.duracao), '-movflags', '+faststart', out], { stdio: 'inherit' });
  try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-vf', 'fps=1/5,scale=270:-1,tile=4x2', '-frames:v', '1', path.join(saida, 'revisao.jpg')]); } catch {}
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('Fofo pronto:', out);
})();

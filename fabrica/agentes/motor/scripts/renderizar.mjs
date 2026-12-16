// Renderiza uma cena específica (cena_XX.png + cena_XX.mp4) ou o vídeo inteiro (final.mp4)
// a partir de uma pasta de vídeo (ex.: ../videos/2026-11-14_hora-de-sair-de-casa).
// Uso:
//   node scripts/renderizar.mjs ../videos/AAAA-MM-DD_tema --cena 1
//   node scripts/renderizar.mjs ../videos/AAAA-MM-DD_tema --final
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const motor = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const pastaArg = args.find((a) => !a.startsWith('--'));
if (!pastaArg) {
  console.log('Uso: node scripts/renderizar.mjs <pasta-do-video> [--cena N | --final]');
  process.exit(0);
}
const pastaVideo = path.resolve(process.cwd(), pastaArg);

execFileSync(process.execPath, [path.join(motor, 'scripts', 'preparar.mjs'), pastaVideo], { stdio: 'inherit' });
const propsPath = path.join(motor, 'src', 'video-atual.json');
const props = JSON.parse(fs.readFileSync(propsPath, 'utf8'));
const fps = 30;
const remotionCli = path.join(motor, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');

const idxCena = args.indexOf('--cena');
if (idxCena !== -1) {
  const n = Number(args[idxCena + 1] || 1);
  const cena = props.cenas.find((c) => c.numero === n);
  if (!cena) throw new Error(`Cena ${n} não encontrada em ${propsPath}`);
  const iniF = Math.round(cena.inicio * fps);
  const fimF = Math.max(iniF + 1, Math.round(cena.fim * fps) - 1);
  let meioF = Math.round((iniF + fimF) / 2);
  // Garante que o quadro parado do meio da cena pegue uma palavra ativa em amarelo na legenda
  const palavrasCena = (props.palavras || []).filter((w) => w.inicio >= cena.inicio && w.fim <= cena.fim);
  if (palavrasCena.length) {
    const tMeio = meioF / fps;
    const wAtiva = palavrasCena.find((w) => tMeio >= w.inicio && tMeio < w.fim);
    if (!wAtiva) {
      let bestW = palavrasCena[0];
      let bestDist = Infinity;
      for (const w of palavrasCena) {
        const wMid = (w.inicio + w.fim) / 2;
        const d = Math.abs(wMid - tMeio);
        if (d < bestDist) {
          bestDist = d;
          bestW = w;
        }
      }
      meioF = Math.round(((bestW.inicio + bestW.fim) / 2) * fps);
    }
  }
  const dirCenas = path.join(pastaVideo, 'cenas');
  fs.mkdirSync(dirCenas, { recursive: true });
  const tag = String(n).padStart(2, '0');
  const pngOut = path.join(dirCenas, `cena_${tag}.png`);
  const mp4Out = path.join(dirCenas, `cena_${tag}.mp4`);
  execFileSync(process.execPath, [remotionCli, 'still', 'Video', pngOut, `--props=${propsPath}`, `--frame=${meioF}`, '--gl=angle'], { cwd: motor, stdio: 'inherit' });
  execFileSync(process.execPath, [remotionCli, 'render', 'Video', mp4Out, `--props=${propsPath}`, `--frames=${iniF}-${fimF}`, '--codec=h264', '--gl=angle', '--concurrency=8'], { cwd: motor, stdio: 'inherit' });
} else if (args.includes('--final')) {
  const finalOut = path.join(pastaVideo, 'final.mp4');
  execFileSync(process.execPath, [remotionCli, 'render', 'Video', finalOut, `--props=${propsPath}`, '--codec=h264', '--gl=angle', '--concurrency=8'], { cwd: motor, stdio: 'inherit' });
}

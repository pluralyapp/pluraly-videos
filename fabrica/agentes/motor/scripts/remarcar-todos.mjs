// Troca o nome da marca nos vídeos já prontos (01 a 11): refaz só a frase final e o cartão, renderiza
// e substitui em videos-prontos/para-postar (o antigo vai para videos-prontos/backup/nome-antigo).
// Uso (dentro de agentes/motor):  node scripts/remarcar-todos.mjs --fundo
// Roda um vídeo por vez. Leva ~5 min por vídeo. Avisos vão para canal/para_claude.md.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const motor = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

if (args.includes('--fundo')) {
  const log = fs.openSync(path.join(motor, '..', 'canal', 'remarcar.log'), 'a');
  const filho = spawn(process.execPath, [fileURLToPath(import.meta.url), ...args.filter((a) => a !== '--fundo')], { cwd: motor, detached: true, stdio: ['ignore', log, log], windowsHide: true, env: process.env });
  filho.unref();
  console.log('remarcar-todos rodando em segundo plano (veja canal/para_claude.md e canal/remarcar.log)');
  process.exit(0);
}

// NN_tema (nome em para-postar) -> pasta do vídeo em agentes/videos
const LISTA = [
  ['01_desligar-a-tv', '2026-11-15_desligar-a-tv'],
  ['02_ida-ao-medico', '2026-11-15_ida-ao-medico-6942'],
  ['03_hora-do-banho', '2026-11-15_hora-do-banho'],
  ['04_dizer-o-que-sente', '2026-11-15_dizer-o-que-sente'],
  ['05_crise-que-nao-e-birra', '2026-11-15_crise-que-nao-e-birra'],
  ['06_supermercado', '2026-11-16_supermercado'],
  ['07_seletividade-alimentar', '2026-11-16_seletividade-alimentar'],
  ['08_passeio-em-lugar-novo', '2026-11-16_passeio-em-lugar-novo'],
  ['09_cansaco-e-solidao-de-quem-cuida', '2026-11-17_cansaco-e-solidao-de-quem-cuida'],
  ['10_manha-de-escola', '2026-11-17_manha-de-escola'],
  ['11_fim-de-semana-sem-rotina', '2026-11-17_fim-de-semana-sem-rotina'],
];

const so = args.find((a) => /^\d\d$/.test(a)); // ex.: node scripts/remarcar-todos.mjs 03  -> só o 03
const extra = args.filter((a) => a.startsWith('--') && a !== '--fundo');
for (const [saida, pasta] of LISTA) {
  if (so && !saida.startsWith(so)) continue;
  console.log(`\n=== ${saida} (${pasta}) ===`);
  try {
    execFileSync(process.execPath, [path.join(motor, 'scripts', 'fabricar.mjs'), '--pasta', `../videos/${pasta}`, '--remarcar', '--saida', saida, ...extra], { cwd: motor, stdio: 'inherit' });
  } catch (e) {
    console.log(`falhou ${saida}: ${e.message}`);
  }
}
console.log('\nremarcar-todos terminou');

// Sincroniza o motor com a pasta agentes/: nome e chamada do MARCA.md,
// fontes de identidade-visual/fontes/ e prints de identidade-visual/telas/.
// Uso: node scripts/sincronizar.mjs   (rodar antes de cada render)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const motor = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const agentes = path.resolve(motor, '..');

// MARCA.md
const marcaMd = fs.readFileSync(path.join(agentes, 'MARCA.md'), 'utf8');
const campo = (rotulo) => {
  const m = marcaMd.match(new RegExp(`^-\\s*${rotulo}\\s*:\\s*(.+)$`, 'mi'));
  return m ? m[1].trim() : null;
};
const nome = campo('Nome do app');
const cta = campo('Chamada final \\(CTA\\)');
const logo = campo('Logo');
if (!nome || !cta) throw new Error('Não achei "Nome do app" ou "Chamada final (CTA)" no MARCA.md');
const temLogo = logo && !/não existe/i.test(logo) && fs.existsSync(path.join(agentes, 'identidade-visual', 'logo.png'));
fs.writeFileSync(path.join(motor, 'src', 'marca.json'), JSON.stringify({ nome, cta, temLogo: !!temLogo }, null, 2));

// fontes
const fontes = path.join(agentes, 'identidade-visual', 'fontes');
const dest = path.join(motor, 'public', 'fontes');
fs.mkdirSync(dest, { recursive: true });
fs.copyFileSync(path.join(fontes, 'Sora[wght].ttf'), path.join(dest, 'Sora.ttf'));
fs.copyFileSync(path.join(fontes, 'AtkinsonHyperlegible-Regular.ttf'), path.join(dest, 'Atkinson-Regular.ttf'));
fs.copyFileSync(path.join(fontes, 'AtkinsonHyperlegible-Bold.ttf'), path.join(dest, 'Atkinson-Bold.ttf'));

// prints reais das telas
const telas = path.join(agentes, 'identidade-visual', 'telas');
const destTelas = path.join(motor, 'public', 'telas');
fs.mkdirSync(destTelas, { recursive: true });
const prints = fs.existsSync(telas) ? fs.readdirSync(telas).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)) : [];
for (const f of prints) fs.copyFileSync(path.join(telas, f), path.join(destTelas, f));

console.log(JSON.stringify({ nome, cta, temLogo: !!temLogo, prints }, null, 0));

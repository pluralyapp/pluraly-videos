const fs = require('fs');
const { mae, crianca, LOOKS } = require('./chars');

const { PAPER_FILTER: paper } = require("./chars");
const font = (f) => `../identidade-visual/fontes/${f.split('/').pop()}`;
const W = 2000, H = 1640;
const nomes = { a: ['Mãe branca, cabelo claro', 'menino'], b: ['Mãe branca, cabelo escuro', 'menina'], c: ['Mãe negra', 'menino'], d: ['Mãe parda', 'menina'] };
let body = '';
['a', 'b', 'c', 'd'].forEach((k, i) => {
  const x = 40 + i * 490;
  for (const [row, y0, mm, mp, km, kp, fones] of [[0, 170, 'calma', 'parada', 'feliz', 'parada', k === 'a' || k === 'c'], [1, 870, 'cansada', 'cansada', 'aflita', 'ouvidos', false]]) {
    body += `<g transform="translate(${x} ${y0})"><rect width="460" height="660" rx="34" fill="#fff" opacity=".72"/>
      <ellipse cx="230" cy="600" rx="190" ry="20" fill="#13204A" opacity=".07"/>
      <g filter="url(#papel)">${mae({ mood: mm, pose: mp, x: 150, y: 600, scale: 0.74, look: LOOKS.mae[k] })}${crianca({ mood: km, pose: kp, x: 352, y: 600, scale: 0.74, look: LOOKS.crianca[k], fones })}</g></g>`;
  }
  body += `<text x="${x + 230}" y="${H - 50}" text-anchor="middle" class="t">${nomes[k][0]}</text><text x="${x + 230}" y="${H - 18}" text-anchor="middle" class="s">com ${nomes[k][1]}</text>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${paper}
<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE6FF"/><stop offset=".45" stop-color="#E6F2FF"/><stop offset="1" stop-color="#F3F8FF"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#ceu)"/>
<text x="60" y="84" class="h">As 4 mães do Plural, cada uma com seu filho ou filha</text>
<text x="60" y="126" class="s2">Em cima: o dia tranquilo. Embaixo: o momento difícil que abre o vídeo.</text>
${body}
<style>@font-face{font-family:Sora;src:url(${font('ofl/sora/Sora[wght].ttf')})}@font-face{font-family:Atk;src:url(${font('ofl/atkinsonhyperlegible/AtkinsonHyperlegible-Regular.ttf')})}
.h{font-family:Sora;font-weight:600;font-size:46px;fill:#13204A;letter-spacing:-.02em}.t{font-family:Sora;font-weight:600;font-size:28px;fill:#13204A}.s{font-family:Atk;font-size:22px;fill:#566894}.s2{font-family:Atk;font-size:26px;fill:#566894}</style></svg>`;
fs.writeFileSync('sheet2.html', `<!doctype html><html><body style="margin:0">${svg}</body></html>`);

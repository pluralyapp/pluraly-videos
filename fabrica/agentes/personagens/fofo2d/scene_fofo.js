// Fofo automático (03/12): gera quadros do estilo Fofo a partir de props.json (feito pelo fabricar.mjs --fofo).
// Generaliza scene_cabelo.js: dupla, etiqueta, cenários, tela do app, tempos e legendas vêm das props.
const { mae, crianca, place } = require('./fig');
const BG1 = require('./bgs');
const BG2 = require('./bgs2');
const fs = require('fs');
const path = require('path');
const INK = '#2E2433';
const P = JSON.parse(fs.readFileSync(process.env.FOFO_PROPS, 'utf8'));
const MOTOR_PUBLIC = process.env.MOTOR_PUBLIC || path.resolve(__dirname, '..', '..', 'motor', 'public');
const b64 = (rel) => { try { return fs.readFileSync(path.join(MOTOR_PUBLIC, rel)).toString('base64'); } catch { return fs.readFileSync(path.join(__dirname, 'tela.png')).toString('base64'); } };
const TELAS = (P.telaPrints && P.telaPrints.length ? P.telaPrints : [P.telaPrint]).map(b64);
const TELA_CARTAO = b64(P.telaCartao || P.telaPrint || P.telaPrints[0]);
const NOITE = P.noite !== false;
const IN = P.cenas.map((c) => c.inicio);          // início de cada uma das 6 cenas
const FIM_CENAS = IN[5];                           // a cena 6 é o cartão final
const PALAVRAS = P.palavras;

const bg = (nome, t, shot) => {
  const n = (nome || 'sala').replace('consultório', 'consultorio').replace('sala de espera', 'salaespera').replace('portão da escola', 'portao').replace('portão', 'portao');
  const f = BG2[n] || BG1[n] || BG1.sala;
  return f(t, shot);
};

// legenda: 2 linhas por trecho (até 24 caracteres por linha), SEM atravessar fronteira de cena
const LINHAS = (() => {
  const out = [];
  for (let c = 0; c < 5; c++) {
    const ini = IN[c], fim = IN[c + 1];
    const idxs = PALAVRAS.map((p, k) => k).filter((k) => PALAVRAS[k].inicio >= ini - 0.001 && PALAVRAS[k].inicio < fim - 0.001);
    let i = 0;
    while (i < idxs.length) {
      const grupo = [];
      for (let linha = 0; linha < 2; linha++) {
        let txt = ''; const idx = [];
        while (i < idxs.length && (txt + ' ' + PALAVRAS[idxs[i]].texto).trim().length <= 24) { txt = (txt + ' ' + PALAVRAS[idxs[i]].texto).trim(); idx.push(idxs[i]); i++; }
        if (!idx.length && i < idxs.length) { idx.push(idxs[i]); i++; }
        grupo.push(idx);
      }
      const all = grupo.flat();
      if (!all.length) break;
      out.push({ ini: PALAVRAS[all[0]].inicio, fim: Math.min(PALAVRAS[all[all.length - 1]].fim, fim), limite: fim, l1: grupo[0], l2: grupo[1] });
    }
  }
  return out;
})();

function lumi(x, y, r = 38, t = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 === 0 ? r : r * 0.55; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  let d = '';
  for (let i = 0; i < 10; i++) {
    const prev = pts[(i + 9) % 10], p = pts[i], next = pts[(i + 1) % 10];
    const a = [p[0] + (prev[0] - p[0]) * 0.22, p[1] + (prev[1] - p[1]) * 0.22];
    const b = [p[0] + (next[0] - p[0]) * 0.22, p[1] + (next[1] - p[1]) * 0.22];
    d += `${i === 0 ? 'M' : 'L'} ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
  }
  d += 'Z';
  const e = r * 0.16, floatY = Math.sin(t * 2.2) * 8, rot = Math.sin(t * 1.6) * 4;
  return `<g transform="translate(${x} ${y + floatY}) rotate(${rot})"><defs><radialGradient id="lumiG" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F6F0FF"/><stop offset=".5" stop-color="#CDB9FF"/><stop offset="1" stop-color="#9378F2"/></radialGradient></defs>
  <path d="${d}" fill="url(#lumiG)" stroke="#1A1440" stroke-width="${(r * 0.07).toFixed(1)}" stroke-linejoin="round"/>
  <ellipse cx="${(-r * 0.2).toFixed(1)}" cy="${(r * 0.02).toFixed(1)}" rx="${(e * 0.7).toFixed(1)}" ry="${e.toFixed(1)}" fill="#1A1440"/><ellipse cx="${(r * 0.2).toFixed(1)}" cy="${(r * 0.02).toFixed(1)}" rx="${(e * 0.7).toFixed(1)}" ry="${e.toFixed(1)}" fill="#1A1440"/>
  <circle cx="${(-r * 0.23).toFixed(1)}" cy="${(-r * 0.05).toFixed(1)}" r="${(e * 0.32).toFixed(1)}" fill="#fff"/><circle cx="${(r * 0.17).toFixed(1)}" cy="${(-r * 0.05).toFixed(1)}" r="${(e * 0.32).toFixed(1)}" fill="#fff"/>
  <path d="M ${(-r * 0.1).toFixed(1)} ${(r * 0.2).toFixed(1)} Q 0 ${(r * 0.3).toFixed(1)} ${(r * 0.1).toFixed(1)} ${(r * 0.2).toFixed(1)}" fill="none" stroke="#1A1440" stroke-width="${(r * 0.06).toFixed(1)}" stroke-linecap="round"/>
  <ellipse cx="${(-r * 0.36).toFixed(1)}" cy="${(r * 0.2).toFixed(1)}" rx="${(r * 0.1).toFixed(1)}" ry="${(r * 0.06).toFixed(1)}" fill="#FF8FB8" opacity=".6"/><ellipse cx="${(r * 0.36).toFixed(1)}" cy="${(r * 0.2).toFixed(1)}" rx="${(r * 0.1).toFixed(1)}" ry="${(r * 0.06).toFixed(1)}" fill="#FF8FB8" opacity=".6"/></g>`;
}
function iphone(cx, cy, s, rot, img, id) {
  const L = 426, A = 880, tl = 390, ta = 844, b = 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s}) rotate(${rot}) translate(${-L / 2} ${-A / 2})">
  <rect x="8" y="14" width="${L}" height="${A}" rx="52" fill="#13204A" opacity="0.35"/>
  <rect x="0" y="0" width="${L}" height="${A}" rx="52" fill="#13204A" stroke="#0B1230" stroke-width="4"/>
  <clipPath id="${id}"><rect x="${b}" y="${b}" width="${tl}" height="${ta}" rx="36"/></clipPath>
  <rect x="${b}" y="${b}" width="${tl}" height="${ta}" rx="36" fill="#F8F6FF"/>
  <image href="data:image/png;base64,${img}" x="${b}" y="${b}" width="${tl}" height="${ta}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id})"/>
  <rect x="${L / 2 - 46}" y="${b + 10}" width="92" height="22" rx="11" fill="#13204A"/></g>`;
}
function cartaoFinal(t) {
  const rel = t - FIM_CENAS;
  const pop = Math.min(1, Math.max(0, (rel - 0.1) * 3));
  let dots = '';
  for (let i = 0; i < 34; i++) { const x = (i * 97.3) % 540, y = (i * 211.7) % 960, r = 1 + (i % 3) * 0.7; dots += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="#fff" opacity="${(0.45 + 0.4 * Math.sin(t * 2 + i)).toFixed(2)}"/>`; }
  const c1 = NOITE ? '#14173F' : '#BFE0FA', c2 = NOITE ? '#2C2F78' : '#EAF2FF', tx = NOITE ? '#FFFFFF' : '#14224A', tx2 = NOITE ? '#C9C9E8' : '#4A5688';
  if (!NOITE) dots = '';
  return `<defs><linearGradient id="ceuN" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
  <rect width="540" height="960" fill="url(#ceuN)"/>${dots}
  <g opacity="${pop}"><text x="270" y="190" text-anchor="middle" font-family="Sora,Inter,Arial,sans-serif" font-weight="800" font-size="74" fill="${tx}" letter-spacing="-2">Pluraly</text>
  <text x="270" y="246" text-anchor="middle" font-family="Atkinson Hyperlegible,Inter,Arial,sans-serif" font-weight="700" font-size="25" fill="${tx}">Entre na lista de espera,</text>
  <text x="270" y="278" text-anchor="middle" font-family="Atkinson Hyperlegible,Inter,Arial,sans-serif" font-weight="700" font-size="25" fill="${tx}">link na bio.</text>
  <text x="270" y="312" text-anchor="middle" font-family="Atkinson Hyperlegible,Inter,Arial,sans-serif" font-weight="400" font-size="15" fill="${tx2}">Salve para mandar para outra mãe</text></g>
  <g transform="translate(270 ${560 - (1 - pop) * 30}) scale(${0.9 + pop * 0.1}) translate(-270 -560)">${iphone(270, 560, 0.5, 0, TELA_CARTAO, 'clipC')}</g>${lumi(450, 520, 46, t)}`;
}
function legenda(t) {
  if (t >= FIM_CENAS) return '';
  const seg = LINHAS.find((l) => t >= l.ini - 0.05 && t <= Math.min(l.fim + 0.35, l.limite - 0.02));
  if (!seg) return '';
  const lin = (idx) => idx.map((k) => { const p = PALAVRAS[k]; const ativa = t >= p.inicio && t <= p.fim + 0.08; return `<tspan fill="${ativa ? '#FFE27A' : '#FFFFFF'}">${p.texto.replace(/&/g, '&amp;')} </tspan>`; }).join('');
  const st = `font-family="Inter,Arial,sans-serif" font-weight="900" font-size="25" stroke="${INK}" stroke-width="6.5" stroke-linejoin="round" paint-order="stroke"`;
  return `<g><text x="270" y="640" text-anchor="middle" ${st}>${lin(seg.l1)}</text>${seg.l2.length ? `<text x="270" y="672" text-anchor="middle" ${st}>${lin(seg.l2)}</text>` : ''}</g>`;
}

const kidArms = [{ s: [-46, -246], c: [-52, -214], h: [-50, -178] }, { s: [46, -246], c: [52, -214], h: [50, -178] }];
function cenaAtores(t, ci) {
  const L = P.dupla;
  const br = 1 + Math.sin(t * 2.2) * 0.008, bl = ((t + 0.7) % 3.1) < 0.12 ? 1 : 0, blK = ((t + 1.8) % 3.3) < 0.12 ? 1 : 0, sway = Math.sin(t * 1.1) * 0.5;
  const talkM = Math.max(0, Math.sin(t * 14));
  const cen = P.cenarios[Math.min(ci, P.cenarios.length - 1)];
  let camScale = 1, camY = 0, mx = 195, kx = 360, mMood = 'aflita', kMood = 'aflita';
  let mArms = [{ s: [-70, -360], c: [-90, -290], h: [-50, -260] }, { s: [70, -360], c: [85, -290], h: [40, -260] }];
  let ph = '';
  if (ci === 1) { camScale = 1.05; camY = 10; mx = 190; mArms = [{ s: [-70, -360], c: [-80, -270], h: [-30, -380] }, { s: [70, -360], c: [85, -290], h: [40, -260] }]; }
  if (ci === 2) { mx = 205; kx = 350; mMood = 'calma'; kMood = 'calma'; mArms = [{ s: [-70, -360], c: [-80, -290], h: [-40, -250] }, { s: [70, -360], c: [90, -310], h: [kx - mx - 20, -270] }]; }
  if (ci === 3) {
    camScale = 1.02; mx = 140; kx = 410; mMood = 'calma'; kMood = 'calma';
    mArms = [{ s: [-70, -360], c: [-90, -290], h: [-50, -260] }, { s: [70, -360], c: [105, -330], h: [135, -285] }];
    const rel = (t - IN[3]) / Math.max(0.1, IN[4] - IN[3]);
    const img = TELAS[Math.min(TELAS.length - 1, Math.floor(rel * TELAS.length))];
    ph = iphone(272, 400, 0.40, -3, img, 'clipP');
  }
  if (ci === 4) { mx = 195; kx = 355; mMood = 'feliz'; kMood = 'feliz'; mArms = [{ s: [-70, -360], c: [-90, -300], h: [-75, -240] }, { s: [70, -360], c: [90, -320], h: [kx - mx - 10, -260] }]; }
  const M = mae({ look: L, mood: mMood, blink: bl, talk: talkM, lookX: 1, arms: mArms });
  const K = crianca({ look: L, mood: kMood, blink: blK, phones: 0, arms: kidArms, cordao: !!P.cordao });
  const pM = place(M, { x: mx, y: 790, s: 0.82, sway, breath: br, tilt: Math.sin(t * 1.3) * 1.5, bob: Math.sin(t * 2.2) });
  const pK = place(K, { x: kx, y: 800, s: 0.80, sway: -sway, breath: 1 + Math.sin(t * 2.2 + 1) * 0.008, tilt: Math.sin(t * 1.5) * 1.5, bob: Math.sin(t * 2.2 + 1) });
  return { cam: `translate(${270 - 270 * camScale} ${480 - 480 * camScale + camY}) scale(${camScale})`, bgContent: bg(cen, t, ci === 0 ? 0 : 1), actors: pM + pK + ph };
}
function frame(t) {
  const filt = `<filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="${Math.floor(t * 8) % 4}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .4  0 0 0 .14 0"/></filter>
  <radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#2E2433" stop-opacity="0"/><stop offset="1" stop-color="#2E2433" stop-opacity=".18"/></radialGradient>`;
  const [dest, resto] = P.etiqueta;
  const w = Math.max(300, Math.min(480, (dest.length + resto.length) * 13 + 40));
  const label = `<g><rect x="${270 - w / 2}" y="143" width="${w}" height="40" rx="20" fill="#14224A"/><text x="270" y="170" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="19" letter-spacing=".5"><tspan fill="#FFE27A">${dest}</tspan><tspan fill="#FFFFFF">${resto}</tspan></text></g>`;
  if (t >= FIM_CENAS) return `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="960" viewBox="0 0 540 960"><defs>${filt}</defs>${cartaoFinal(t)}<rect width="540" height="960" filter="url(#grain)"/><rect width="540" height="960" fill="url(#vg)"/></svg>`;
  let ci = 0; for (let i = 0; i < 5; i++) if (t >= IN[i]) ci = i;
  const { cam, bgContent, actors } = cenaAtores(t, ci);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="960" viewBox="0 0 540 960"><defs>${filt}</defs><g transform="${cam}"><g filter="url(#rough)">${bgContent}${actors}</g></g><rect width="540" height="960" filter="url(#grain)"/><rect width="540" height="960" fill="url(#vg)"/>${label}${legenda(t)}</svg>`;
}
module.exports = { frame, duracao: P.duracao };

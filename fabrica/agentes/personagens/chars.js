// Biblioteca de personagens do Plural (bonecos de papel, desenhados em código).
// Uso: const { mae, crianca, lumi, LOOKS, PAPER_FILTER } = require('./chars');
// mae({ mood, pose, x, y, scale, flip, look: LOOKS.mae.a }) devolve um <g> SVG com os pés em (x, y).
// crianca({ mood, pose, x, y, scale, flip, fones, look: LOOKS.crianca.a })
// mood: calma | cansada | feliz | aflita | aliviada
// pose da mãe: parada | cansada | mochila | celular · pose da criança: parada | ouvidos | pulo | aponta
// Exemplo completo: exemplo_folha.js (gera a folha com as 4 duplas).
// Personagens do Plural em 2D com volume suave (sem imagem gerada por IA).
// Cada função devolve um <g> SVG com os pés em (0,0).

const C = {
  skin: '#F3C7A6', skinL: '#FADCC4', skinD: '#E3A887', skinLine: '#C98466',
  skin2: '#B9785A', skin2L: '#CF916F', skin2D: '#9C6047', skin2Line: '#7E4A35',
  hairM: '#3D2A2A', hairML: '#6B4B45', hairMLine: '#2A1C1E',
  hairK: '#5A3A28', hairKL: '#8A6040', hairKLine: '#3B2618',
  eye: '#2B1F33', ink: '#3A2A3E',
  cardi: '#F5B833', cardiL: '#FFD36E', cardiD: '#D9971A', cardiLine: '#A8700E',
  tee: '#FFFFFF', teeD: '#E6E9F5', teeLine: '#B9BFD6',
  pants: '#2C3A66', pantsL: '#3E4F85', pantsLine: '#1B2546',
  kidTee: '#5B9BFF', kidTeeL: '#86B6FF', kidTeeD: '#3F7FE6', kidTeeLine: '#2A5DB8',
  kidShort: '#9B7BFF', kidShortLine: '#6A4FD0',
  shoe: '#3B2E45', shoeL: '#5A4866', sock: '#FFFFFF',
  blush: '#FF8F8F', star: '#FFC93C', starLine: '#D99A12',
};


// ---------------- os 4 pares mãe e criança ----------------
const TEE = {
  azul: { tee: '#5B9BFF', teeL: '#86B6FF', teeD: '#3F7FE6', teeLine: '#2A5DB8' },
  verde: { tee: '#46C383', teeL: '#7FDCA8', teeD: '#2E9E66', teeLine: '#1F6E4C' },
  rosa: { tee: '#FF8FB8', teeL: '#FFB6D0', teeD: '#E86C9A', teeLine: '#B8456F' },
  amarela: { tee: '#FFC93C', teeL: '#FFDD80', teeD: '#E8A91E', teeLine: '#A8700E' },
};
const SHORT = { lilas: { short: '#9B7BFF', shortLine: '#6A4FD0' }, azul: { short: '#2C3A66', shortLine: '#1B2546' }, coral: { short: '#FF8A5C', shortLine: '#B8522E' } };
const PELE = {
  clara: { skin: '#F7D3BA', skinL: '#FDE6D6', skinD: '#E8B395', skinLine: '#CC8E70' },
  media: { skin: '#F3C7A6', skinL: '#FADCC4', skinD: '#E3A887', skinLine: '#C98466' },
  parda: { skin: '#D9A07A', skinL: '#E8B892', skinD: '#C2845F', skinLine: '#9C6046' },
  negra: { skin: '#9A5F42', skinL: '#B47657', skinD: '#7E4A32', skinLine: '#5E3524' },
};
const CABELO = {
  loiro: { hair: '#C9944A', hairL: '#E6BE78', hairLine: '#8E6026' },
  castanhoClaro: { hair: '#A06C3E', hairL: '#C8925E', hairLine: '#6E4522' },
  escuro: { hair: '#3D2A2A', hairL: '#6B4B45', hairLine: '#2A1C1E' },
  preto: { hair: '#231A1E', hairL: '#4A3A40', hairLine: '#120C0F' },
};
const CARDI = {
  amarelo: { cardi: '#F5B833', cardiL: '#FFD36E', cardiD: '#D9971A', cardiLine: '#A8700E' },
  lilas: { cardi: '#9B7BFF', cardiL: '#BFA9FF', cardiD: '#7C5CE6', cardiLine: '#5A3FC0' },
  coral: { cardi: '#FF8A5C', cardiL: '#FFAE8A', cardiD: '#E86A3C', cardiLine: '#B04A22' },
  verde: { cardi: '#46C383', cardiL: '#7FDCA8', cardiD: '#2E9E66', cardiLine: '#1F6E4C' },
};
const LOOKS = {
  mae: {
    a: { ...PELE.clara, ...CABELO.loiro, ...CARDI.lilas, style: 'rabo' },
    b: { ...PELE.media, ...CABELO.escuro, ...CARDI.amarelo, style: 'bob' },
    c: { ...PELE.negra, ...CABELO.preto, ...CARDI.coral, style: 'black' },
    d: { ...PELE.parda, ...CABELO.escuro, ...CARDI.verde, style: 'longo' },
  },
  crianca: {
    a: { ...PELE.clara, ...CABELO.castanhoClaro, ...TEE.verde, ...SHORT.azul, style: 'liso' },
    b: { ...PELE.media, ...CABELO.escuro, ...TEE.amarela, ...SHORT.lilas, style: 'marias' },
    c: { ...PELE.negra, ...CABELO.preto, ...TEE.azul, ...SHORT.lilas, style: 'cachos' },
    d: { ...PELE.parda, ...CABELO.escuro, ...TEE.rosa, ...SHORT.azul, style: 'coque' },
  },
};

let uid = 0;
const id = (p) => `${p}${++uid}`;

function defsFace(skin, skinL, skinD) {
  const g = id('face');
  return {
    id: g,
    svg: `<radialGradient id="${g}" cx="38%" cy="32%" r="75%">
      <stop offset="0" stop-color="${skinL}"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${skinD}"/></radialGradient>`,
  };
}
function lin(c1, c2, angle = 90) {
  const g = id('lg');
  const [x1, y1, x2, y2] = angle === 90 ? [0, 0, 0, 1] : [0, 0, 1, 0];
  return { id: g, svg: `<linearGradient id="${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>` };
}

// olhos grandes e brilhantes; mood: calma | cansada | feliz | aflita | aliviada
function eyes(mood, x, y, s, skin, line, lookX = 0, lookY = 0) {
  const rx = 16 * s, ry = 21 * s;
  const gx = lookX * s, gy = lookY * s;
  let out = '';
  for (const side of [-1, 1]) {
    const cx = x * side, cy = y;
    if (mood === 'feliz' || mood === 'aliviada') {
      // olhos fechados sorrindo (meia-lua)
      out += `<path d="M ${cx - rx} ${cy + 2 * s} Q ${cx} ${cy - 16 * s} ${cx + rx} ${cy + 2 * s}" fill="none" stroke="${C.eye}" stroke-width="${5.5 * s}" stroke-linecap="round"/>`;
      continue;
    }
    if (mood === 'cansada') {
      // olho meio fechado: só a metade de baixo, pálpebra pesada por cima
      const top = cy - 2 * s;
      out += `<path d="M ${cx - rx} ${top} A ${rx} ${ry} 0 0 0 ${cx + rx} ${top} Q ${cx} ${top - 7 * s} ${cx - rx} ${top} Z" fill="${C.eye}"/>`;
      out += `<circle cx="${cx - 5 * s}" cy="${cy + 4 * s}" r="${4.5 * s}" fill="#fff"/>`;
      out += `<path d="M ${cx - rx - 3 * s} ${top + 1 * s} Q ${cx} ${top - 9 * s} ${cx + rx + 3 * s} ${top + 1 * s}" fill="none" stroke="${C.eye}" stroke-width="${4.2 * s}" stroke-linecap="round"/>`;
      out += `<path d="M ${cx - rx + 1 * s} ${cy + ry + 7 * s} Q ${cx} ${cy + ry + 13 * s} ${cx + rx - 1 * s} ${cy + ry + 7 * s}" fill="none" stroke="${line}" stroke-width="${2.6 * s}" stroke-linecap="round" opacity=".55"/>`;
      continue;
    }
    out += `<ellipse cx="${cx + gx * 0.6}" cy="${cy + gy * 0.4}" rx="${rx}" ry="${ry}" fill="${C.eye}"/>`;
    out += `<ellipse cx="${cx + gx}" cy="${cy + 6 * s + gy}" rx="${rx * 0.62}" ry="${ry * 0.5}" fill="#4A3550" opacity=".9"/>`;
    out += `<circle cx="${cx - 5 * s + gx * 1.6}" cy="${cy - 8 * s + gy}" r="${6.2 * s}" fill="#fff"/>`;
    out += `<circle cx="${cx + 6 * s - gx * 0.8}" cy="${cy + 6 * s + gy}" r="${2.8 * s}" fill="#fff" opacity=".9"/>`;
    {
      // cílio de cima
      const ex = cx + gx * 0.6;
      out += `<path d="M ${ex - rx - 2 * s} ${cy - ry * 0.35} Q ${ex - rx * 0.2} ${cy - ry - 5 * s} ${ex + rx + 2 * s} ${cy - ry * 0.5}" fill="none" stroke="${C.eye}" stroke-width="${3.6 * s}" stroke-linecap="round"/>`;
    }
  }
  return out;
}

function brows(mood, x, y, s, color) {
  let out = '';
  for (const side of [-1, 1]) {
    const cx = x * side;
    let d;
    if (mood === 'aflita') d = `M ${cx - side * 16 * s} ${y + 2 * s} Q ${cx} ${y - 2 * s} ${cx + side * 16 * s} ${y - 12 * s}`; // ponta de dentro sobe
    else if (mood === 'cansada') d = `M ${cx - side * 16 * s} ${y - 4 * s} Q ${cx} ${y - 8 * s} ${cx + side * 16 * s} ${y + 2 * s}`;
    else d = `M ${cx - 16 * s} ${y} Q ${cx} ${y - 9 * s} ${cx + 16 * s} ${y}`;
    if (mood === 'aflita' || mood === 'cansada') {
      // a ponta de dentro fica perto do centro
      const inner = cx - side * 16 * s, outer = cx + side * 16 * s;
      d = mood === 'aflita'
        ? `M ${inner} ${y - 10 * s} Q ${cx} ${y - 6 * s} ${outer} ${y + 2 * s}`
        : `M ${inner} ${y - 6 * s} Q ${cx} ${y - 9 * s} ${outer} ${y + 1 * s}`;
    }
    out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${6.5 * s}" stroke-linecap="round"/>`;
  }
  return out;
}

function mouth(mood, y, s, line) {
  switch (mood) {
    case 'feliz': return `<path d="M ${-17 * s} ${y - 3 * s} Q 0 ${y + 20 * s} ${17 * s} ${y - 3 * s} Z" fill="#7A2E3A" stroke="${C.eye}" stroke-width="${3 * s}" stroke-linejoin="round"/><path d="M ${-9 * s} ${y + 7 * s} Q 0 ${y + 3 * s} ${9 * s} ${y + 7 * s} Q 0 ${y + 13 * s} ${-9 * s} ${y + 7 * s}" fill="#FF8F8F"/>`;
    case 'aliviada': return `<path d="M ${-13 * s} ${y} Q 0 ${y + 10 * s} ${13 * s} ${y}" fill="none" stroke="${C.eye}" stroke-width="${4 * s}" stroke-linecap="round"/>`;
    case 'cansada': return `<path d="M ${-11 * s} ${y + 4 * s} Q 0 ${y} ${11 * s} ${y + 4 * s}" fill="none" stroke="${C.eye}" stroke-width="${4 * s}" stroke-linecap="round"/>`;
    case 'aflita': return `<path d="M ${-14 * s} ${y + 8 * s} Q ${-7 * s} ${y - 6 * s} 0 ${y} Q ${7 * s} ${y - 6 * s} ${14 * s} ${y + 8 * s} Q 0 ${y + 18 * s} ${-14 * s} ${y + 8 * s} Z" fill="#7A2E3A" stroke="${C.eye}" stroke-width="${3 * s}" stroke-linejoin="round"/>`;
    default: return `<path d="M ${-11 * s} ${y} Q 0 ${y + 8 * s} ${11 * s} ${y}" fill="none" stroke="${C.eye}" stroke-width="${4 * s}" stroke-linecap="round"/>`;
  }
}

function headBase({ s, skin, skinL, skinD, line }) {
  const f = defsFace(skin, skinL, skinD);
  const W = 118 * s, H = 124 * s;
  // rosto mais cheio nas bochechas, queixo macio
  const face = `M 0 ${-H} C ${W * 0.62} ${-H} ${W} ${-H * 0.62} ${W} ${-H * 0.05} C ${W} ${H * 0.55} ${W * 0.58} ${H} 0 ${H} C ${-W * 0.58} ${H} ${-W} ${H * 0.55} ${-W} ${-H * 0.05} C ${-W} ${-H * 0.62} ${-W * 0.62} ${-H} 0 ${-H} Z`;
  const ears = [-1, 1].map((sd) => `<ellipse cx="${sd * (W - 4 * s)}" cy="${12 * s}" rx="${17 * s}" ry="${22 * s}" fill="${skinD}" stroke="${line}" stroke-width="${3 * s}"/>`).join('');
  return { defs: f.svg, ears, face: `<path d="${face}" fill="url(#${f.id})" stroke="${line}" stroke-width="${3.2 * s}"/>` };
}

function blush(s) {
  return [-1, 1].map((sd) => `<ellipse cx="${sd * 66 * s}" cy="${48 * s}" rx="${19 * s}" ry="${10 * s}" fill="${C.blush}" opacity=".38"/>`).join('');
}

function nose(s, line) {
  return `<path d="M ${-5 * s} ${36 * s} Q 0 ${42 * s} ${6 * s} ${35 * s}" fill="none" stroke="${line}" stroke-width="${3.2 * s}" stroke-linecap="round" opacity=".8"/>`;
}

// ---------------- MÃE ----------------
function mae({ mood = 'calma', pose = 'parada', x = 0, y = 0, scale = 1, flip = false, prop = null, look = LOOKS.mae.b } = {}) {
  const L = look;
  const s = 1;
  const hb = headBase({ s, skin: L.skin, skinL: L.skinL, skinD: L.skinD, line: L.skinLine });
  const hair = lin(L.hairL, L.hair);
  const cardi = lin(L.cardiL, L.cardi);
  const pants = lin(C.pantsL, C.pants);
  const HY = -555; // centro da cabeça
  const defs = hb.defs + hair.svg + cardi.svg + pants.svg;

  // cabelo de trás: ondulado, na altura do ombro
  let backHair = `<path d="M -128 -560 C -150 -700 150 -700 128 -560 C 140 -500 150 -450 132 -410 C 120 -385 100 -398 96 -420 C 86 -395 64 -398 66 -430 L -66 -430 C -64 -398 -86 -395 -96 -420 C -100 -398 -120 -385 -132 -410 C -150 -450 -140 -500 -128 -560 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2"/>`;

  let frontOverride = null;
  if (L.style === 'rabo') {
    // rabo de cavalo: cabelo rente atrás e o rabo saindo pelo lado
    backHair = `<path d="M -126 -556 C -140 -690 140 -690 126 -556 C 128 -520 118 -500 104 -500 L -104 -500 C -118 -500 -128 -520 -126 -556 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2"/>
      <path d="M 96 -640 C 170 -650 196 -560 168 -470 C 156 -430 136 -420 128 -440 C 146 -500 140 -570 98 -600 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="104" cy="-626" r="12" fill="#FF8A5C" stroke="#B8522E" stroke-width="3"/>`;
  } else if (L.style === 'black') {
    // cabelo crespo volumoso
    const pts = [[-130,-560],[-140,-610],[-118,-660],[-80,-700],[-30,-722],[24,-724],[74,-706],[114,-668],[138,-616],[132,-560],[-138,-510],[136,-510],[-120,-470],[118,-470]];
    backHair = `<g fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2">${pts.map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="46"/>`).join('')}</g><g fill="url(#${hair.id})">${pts.map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="43.5"/>`).join('')}</g>`;
    frontOverride = `<g fill="url(#${hair.id})"><circle cx="-84" cy="-636" r="40"/><circle cx="-36" cy="-660" r="42"/><circle cx="18" cy="-664" r="42"/><circle cx="70" cy="-646" r="40"/><circle cx="104" cy="-608" r="32"/><circle cx="-112" cy="-600" r="30"/></g>
      <path d="M 26 -706 q 20 -10 40 -2" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".18"/>`;
  } else if (L.style === 'longo') {
    // cabelo longo ondulado até o peito
    backHair = `<path d="M -128 -560 C -150 -700 150 -700 128 -560 C 146 -480 160 -420 140 -360 C 132 -330 110 -336 108 -360 C 98 -336 74 -340 76 -372 L -76 -372 C -74 -340 -98 -336 -108 -360 C -110 -336 -132 -330 -140 -360 C -160 -420 -146 -480 -128 -560 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2"/>`;
  }

  // braços (traço grosso com contorno)
  const arm = (pts, w = 40) => {
    const d = `M ${pts.map((p) => p.join(' ')).join(' L ')}`;
    return `<path d="${d}" fill="none" stroke="${L.cardiLine}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${L.cardi}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const hand = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="23" fill="${L.skin}" stroke="${L.skinLine}" stroke-width="3"/>`;

  let armsBack = '', armsFront = '', propSvg = '';
  if (pose === 'parada') {
    armsFront = arm([[-96, -390], [-114, -300], [-118, -228]]) + hand(-118, -214) + arm([[96, -390], [114, -300], [118, -228]]) + hand(118, -214);
  } else if (pose === 'cansada') {
    // ombros caídos, uma mão na testa
    armsFront = arm([[-96, -388], [-112, -300], [-116, -226]]) + hand(-116, -212);
    armsFront += arm([[96, -390], [150, -440], [70, -598]]) ;
    propSvg += hand(62, -604);
  } else if (pose === 'mochila') {
    // segura a mochila numa mão e o celular na outra
    armsFront = arm([[-96, -390], [-130, -310], [-150, -240]]) + hand(-152, -228);
    propSvg += mochila(-178, -232);
    armsFront += arm([[96, -390], [140, -330], [92, -300]]) + hand(84, -300);
    propSvg += chaves(84, -318);
  } else if (pose === 'celular') {
    // virada para a criança, mostrando a tela do Plural para ela
    armsFront = arm([[-96, -390], [-28, -310], [64, -284]]) + hand(72, -284);
    armsFront += arm([[96, -390], [154, -332], [148, -288]]) + hand(144, -288);
    propSvg += `<g transform="translate(114 -304) rotate(8)">${celular(0, 0, true)}</g>`;
  }

  const torso = `
    <path d="M -84 -420 Q -104 -418 -108 -396 L -112 -262 Q -112 -240 -90 -240 L 90 -240 Q 112 -240 112 -262 L 108 -396 Q 104 -418 84 -420 Z" fill="${C.tee}" stroke="${C.teeLine}" stroke-width="3"/>
    <path d="M -84 -420 Q -104 -418 -108 -396 L -112 -262 Q -112 -240 -90 -240 L -26 -240 L -30 -360 Q -32 -400 -48 -420 Z" fill="url(#${cardi.id})" stroke="${L.cardiLine}" stroke-width="3"/>
    <path d="M 84 -420 Q 104 -418 108 -396 L 112 -262 Q 112 -240 90 -240 L 26 -240 L 30 -360 Q 32 -400 48 -420 Z" fill="url(#${cardi.id})" stroke="${L.cardiLine}" stroke-width="3"/>
    <path d="M -30 -330 Q -28 -300 -27 -250" fill="none" stroke="${L.cardiD}" stroke-width="3" opacity=".5"/>`;
  const neck = `<path d="M -22 -450 L -22 -412 Q 0 -398 22 -412 L 22 -450 Z" fill="${L.skinD}" stroke="${L.skinLine}" stroke-width="3"/>`;
  const legs = `
    <rect x="-76" y="-250" width="68" height="224" rx="30" fill="url(#${pants.id})" stroke="${C.pantsLine}" stroke-width="3"/>
    <rect x="8" y="-250" width="68" height="224" rx="30" fill="url(#${pants.id})" stroke="${C.pantsLine}" stroke-width="3"/>
    <path d="M -86 -6 Q -86 -40 -44 -40 Q -8 -40 -6 -14 Q -6 2 -26 2 L -70 2 Q -86 2 -86 -6 Z" fill="${C.shoe}" stroke="#241B2C" stroke-width="3"/>
    <path d="M 86 -6 Q 86 -40 44 -40 Q 8 -40 6 -14 Q 6 2 26 2 L 70 2 Q 86 2 86 -6 Z" fill="${C.shoe}" stroke="#241B2C" stroke-width="3"/>`;

  // franja e topo do cabelo (sobre a testa), com risca de lado
  let frontHair = `<path d="M -126 -548 C -134 -640 -70 -692 4 -690 C 84 -688 136 -636 126 -548 C 118 -580 104 -604 84 -618 C 64 -632 44 -638 22 -640 C -6 -626 -40 -604 -74 -598 C -100 -592 -116 -576 -126 -548 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M -64 -660 Q -6 -690 64 -666" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22"/>
    <path d="M 22 -640 Q 30 -668 20 -686" fill="none" stroke="${L.hairLine}" stroke-width="2.5" opacity=".55"/>`;
  const hairShadow = `<path d="M -110 -560 C -96 -584 -60 -594 -30 -604 C -2 -616 16 -630 24 -634 C 50 -630 84 -616 112 -572 C 92 -596 60 -612 26 -620 C -10 -598 -60 -584 -110 -560 Z" fill="${L.skinD}" opacity=".5"/>`;
  if (frontOverride) frontHair = frontOverride;

  const virada = pose === 'celular';
  const headTr = virada ? `translate(12 ${HY}) rotate(6)` : `translate(0 ${HY})`;
  const faceTr = virada ? `translate(28 ${HY + 4}) rotate(6)` : `translate(0 ${HY})`;
  const hairTr = virada ? `translate(12 0) rotate(6 0 ${HY})` : '';
  const head = `<g transform="${headTr}">${hb.ears}${hb.face}</g>`;
  const face = `<g transform="${faceTr}">${blush(1)}${eyes(mood, 42, 6, 1, L.skin, L.skinLine, virada ? 7 : 0, virada ? 5 : 0)}${brows(mood, 42, -40, 1, L.hair)}${nose(1, L.skinLine)}${mouth(mood, 62, 1, L.skinLine)}</g>`;

  const sx = flip ? -scale : scale;
  return `<g transform="translate(${x} ${y}) scale(${sx} ${scale})"><defs>${defs}</defs>
    <g transform="${hairTr}">${backHair}</g>${neck}${legs}${torso}${armsBack}${head}<g transform="${hairTr}">${L.style === 'black' ? '' : hairShadow}</g>${face}<g transform="${hairTr}">${frontHair}</g>${armsFront}${propSvg}</g>`;
}

// ---------------- CRIANÇA ----------------
function cordaoAutismo() {
  const cY = '#FFD13B'; // amarelo suave do autismo
  const cB = '#2C68F6'; // azul
  const cR = '#E84D4D'; // vermelho
  const cG = '#3CB371'; // verde
  const stroke = '#2B1F33';

  // Fita descendo de (-22, -288) e (22, -288) até (0, -178)
  const w = 10;
  const segs = [
    { y1: -288, y2: -261, cL: cB, cR: cY },
    { y1: -261, y2: -234, cL: cR, cR: cG },
    { y1: -234, y2: -206, cL: cY, cR: cB },
    { y1: -206, y2: -178, cL: cG, cR: cR },
  ];

  let ribbonL = '';
  let ribbonR = '';
  for (const s of segs) {
    const t1 = (s.y1 - (-288)) / (-178 - (-288));
    const t2 = (s.y2 - (-288)) / (-178 - (-288));
    const xl1 = -22 + t1 * 19;
    const xl2 = -22 + t2 * 19;
    const xr1 = 22 - t1 * 19;
    const xr2 = 22 - t2 * 19;

    ribbonL += `<polygon points="${(xl1 - w/2).toFixed(1)},${s.y1} ${(xl1 + w/2).toFixed(1)},${s.y1} ${(xl2 + w/2).toFixed(1)},${s.y2} ${(xl2 - w/2).toFixed(1)},${s.y2}" fill="${s.cL}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`;
    const yMid = (s.y1 + s.y2) / 2;
    const xmL = (xl1 + xl2) / 2;
    ribbonL += `<circle cx="${xmL.toFixed(1)}" cy="${yMid.toFixed(1)}" r="2.8" fill="${s.cL}" stroke="${stroke}" stroke-width="1.5"/>`;

    ribbonR += `<polygon points="${(xr1 - w/2).toFixed(1)},${s.y1} ${(xr1 + w/2).toFixed(1)},${s.y1} ${(xr2 + w/2).toFixed(1)},${s.y2} ${(xr2 - w/2).toFixed(1)},${s.y2}" fill="${s.cR}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`;
    const xmR = (xr1 + xr2) / 2;
    ribbonR += `<circle cx="${xmR.toFixed(1)}" cy="${yMid.toFixed(1)}" r="2.8" fill="${s.cR}" stroke="${stroke}" stroke-width="1.5"/>`;
  }

  const clip = `
    <rect x="-6" y="-178" width="12" height="7" rx="2" fill="#D8DEE9" stroke="${stroke}" stroke-width="2"/>
    <ellipse cx="0" cy="-171" rx="4" ry="3" fill="none" stroke="${stroke}" stroke-width="1.8"/>
  `;

  const badge = `
    <g transform="translate(0 -170)">
      <rect x="-16" y="0" width="32" height="42" rx="5" fill="#FFFFFF" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="-6" y="3" width="12" height="2.5" rx="1.2" fill="#A0AEC0"/>
      <rect x="-10" y="8" width="9" height="9" rx="2" fill="${cB}"/>
      <circle cx="-1" cy="12.5" r="1.8" fill="${cB}"/>
      <rect x="1" y="8" width="9" height="9" rx="2" fill="${cY}"/>
      <circle cx="5.5" cy="17" r="1.8" fill="${cY}"/>
      <rect x="-10" y="19" width="9" height="9" rx="2" fill="${cR}"/>
      <circle cx="-5.5" cy="17" r="1.8" fill="${cR}"/>
      <rect x="1" y="19" width="9" height="9" rx="2" fill="${cG}"/>
      <circle cx="1" cy="23.5" r="1.8" fill="${cG}"/>
      <rect x="-10" y="31" width="20" height="2.2" rx="1" fill="#CBD5E0"/>
      <rect x="-7" y="35" width="14" height="2" rx="1" fill="#E2E8F0"/>
    </g>
  `;

  return `<g class="cordao">${ribbonL}${ribbonR}${clip}${badge}</g>`;
}

function crianca({ mood = 'calma', pose = 'parada', x = 0, y = 0, scale = 1, flip = false, fones = false, cordao = false, look = LOOKS.crianca.c } = {}) {
  const L = look;
  const s = 0.9;
  const hb = headBase({ s, skin: L.skin, skinL: L.skinL, skinD: L.skinD, line: L.skinLine });
  const tee = lin(L.teeL, L.tee);
  const hair = lin(L.hairL, L.hair);
  const HY = -395;
  const defs = hb.defs + tee.svg + hair.svg;

  const arm = (pts) => {
    const d = `M ${pts.map((p) => p.join(' ')).join(' L ')}`;
    return `<path d="${d}" fill="none" stroke="${L.skinLine}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${L.skin}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const sleeve = (cx, cy, rot) => `<rect x="${cx - 24}" y="${cy - 18}" width="48" height="44" rx="20" fill="${L.tee}" stroke="${L.teeLine}" stroke-width="3" transform="rotate(${rot} ${cx} ${cy})"/>`;
  const hand = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="18" fill="${L.skin}" stroke="${L.skinLine}" stroke-width="3"/>`;

  let arms = '', armsOver = '';
  if (pose === 'ouvidos') {
    // mãos tapando os ouvidos
    arms = arm([[-62, -262], [-118, -300], [-104, -388]]) + arm([[62, -262], [118, -300], [104, -388]]);
    armsOver = hand(-104, -392) + hand(104, -392);
  } else if (pose === 'pulo') {
    arms = arm([[-62, -262], [-110, -330], [-118, -390]]) + hand(-118, -396) + arm([[62, -262], [110, -330], [118, -390]]) + hand(118, -396);
  } else if (pose === 'aponta') {
    arms = arm([[-62, -262], [-80, -200], [-82, -160]]) + hand(-82, -150) + arm([[62, -262], [120, -280], [160, -300]]) + hand(166, -302);
  } else {
    arms = arm([[-62, -262], [-80, -200], [-82, -160]]) + hand(-82, -150) + arm([[62, -262], [80, -200], [82, -160]]) + hand(82, -150);
  }

  const body = `
    <path d="M -60 -282 Q -76 -280 -78 -262 L -82 -150 Q -82 -134 -64 -134 L 64 -134 Q 82 -134 82 -150 L 78 -262 Q 76 -280 60 -282 Z" fill="url(#${tee.id})" stroke="${L.teeLine}" stroke-width="3"/>
    <path d="M 0 -232 l 9 18 20 3 -14 14 3 20 -18 -9 -18 9 3 -20 -14 -14 20 -3 Z" fill="${C.star}" stroke="${C.starLine}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M -76 -150 L -78 -96 Q -78 -82 -62 -82 L -8 -82 L -4 -112 L 4 -112 L 8 -82 L 62 -82 Q 78 -82 78 -96 L 76 -150 Z" fill="${L.short}" stroke="${L.shortLine}" stroke-width="3"/>`;
  const legs = `
    <rect x="-56" y="-96" width="40" height="80" rx="18" fill="${L.skin}" stroke="${L.skinLine}" stroke-width="3"/>
    <rect x="16" y="-96" width="40" height="80" rx="18" fill="${L.skin}" stroke="${L.skinLine}" stroke-width="3"/>
    <path d="M -72 -4 Q -72 -34 -36 -34 Q -8 -34 -8 -10 Q -8 2 -24 2 L -60 2 Q -72 2 -72 -4 Z" fill="#FF8A5C" stroke="#B8522E" stroke-width="3"/>
    <path d="M 72 -4 Q 72 -34 36 -34 Q 8 -34 8 -10 Q 8 2 24 2 L 60 2 Q 72 2 72 -4 Z" fill="#FF8A5C" stroke="#B8522E" stroke-width="3"/>
    <path d="M -66 -14 L -14 -14 M 14 -14 L 66 -14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const neck = `<rect x="-17" y="-300" width="34" height="26" rx="8" fill="${L.skinD}" stroke="${L.skinLine}" stroke-width="3"/>`;

  // cabelo cacheado: nuvem de círculos
  const curls = [];
  const pts = [[-92, -440], [-70, -478], [-36, -500], [4, -506], [42, -498], [76, -476], [96, -440], [-100, -400], [100, -400], [-52, -470], [20, -480]];
  for (const [cx, cy] of pts) curls.push(`<circle cx="${cx}" cy="${cy}" r="${cy < -490 ? 34 : 32}"/>`);
  let hairBack = `<g fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3">${curls.join('')}</g><g fill="url(#${hair.id})">${pts.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${(cy < -490 ? 34 : 32) - 2.5}"/>`).join('')}</g>`;
  let fringe = `<g fill="url(#${hair.id})"><circle cx="-66" cy="-470" r="22"/><circle cx="-30" cy="-484" r="22"/><circle cx="10" cy="-488" r="22"/><circle cx="48" cy="-478" r="22"/><circle cx="76" cy="-460" r="18"/></g>
    <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".22"><path d="M -36 -520 q 12 -8 24 -4"/><path d="M 30 -514 q 12 -6 22 2"/></g>`;

  if (L.style === 'liso') {
    hairBack = `<path d="M -108 -410 C -120 -520 120 -520 108 -410 C 100 -440 70 -470 0 -470 C -70 -470 -100 -440 -108 -410 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3"/>`;
    fringe = `<path d="M -104 -420 C -110 -500 -50 -526 6 -524 C 70 -522 112 -490 104 -420 C 92 -446 70 -462 40 -466 C 46 -452 44 -444 36 -438 C 10 -458 -30 -462 -60 -452 C -82 -446 -98 -436 -104 -420 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M -50 -500 Q 0 -516 50 -502" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".22"/>`;
  } else if (L.style === 'marias') {
    hairBack = `<path d="M -108 -410 C -120 -520 120 -520 108 -410 L -108 -410 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3"/>
      <g fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3"><ellipse cx="-128" cy="-372" rx="30" ry="46" transform="rotate(18 -128 -372)"/><ellipse cx="128" cy="-372" rx="30" ry="46" transform="rotate(-18 128 -372)"/></g>
      <circle cx="-110" cy="-420" r="11" fill="${C.star}" stroke="${C.starLine}" stroke-width="2.5"/><circle cx="110" cy="-420" r="11" fill="${C.star}" stroke="${C.starLine}" stroke-width="2.5"/>`;
    fringe = `<path d="M -104 -420 C -110 -500 -50 -526 6 -524 C 70 -522 112 -490 104 -420 C 80 -452 40 -468 0 -470 C -40 -468 -80 -452 -104 -420 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 0 -470 L 2 -520" stroke="${L.hairLine}" stroke-width="2.5" opacity=".5"/>`;
  } else if (L.style === 'coque') {
    // cachos presos num coque alto
    hairBack = `<g fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3"><circle cx="-20" cy="-540" r="30"/><circle cx="20" cy="-544" r="30"/><circle cx="0" cy="-566" r="28"/></g><g fill="url(#${hair.id})"><circle cx="-20" cy="-540" r="27.5"/><circle cx="20" cy="-544" r="27.5"/><circle cx="0" cy="-566" r="25.5"/></g>
      <path d="M -108 -410 C -120 -520 120 -520 108 -410 L -108 -410 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3"/>
      <rect x="-30" y="-518" width="60" height="14" rx="7" fill="#FF8A5C" stroke="#B8522E" stroke-width="2.5"/>`;
    fringe = `<path d="M -104 -420 C -110 -496 -50 -512 0 -512 C 50 -512 110 -496 104 -420 C 80 -460 40 -476 0 -476 C -40 -476 -80 -460 -104 -420 Z" fill="url(#${hair.id})" stroke="${L.hairLine}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  const fonesSvg = fones ? `<path d="M -104 -400 C -110 -520 110 -520 104 -400" fill="none" stroke="#6A4FD0" stroke-width="16" stroke-linecap="round"/><path d="M -104 -400 C -110 -520 110 -520 104 -400" fill="none" stroke="#9B7BFF" stroke-width="10" stroke-linecap="round"/>
    <rect x="-128" y="-428" width="36" height="58" rx="16" fill="#9B7BFF" stroke="#6A4FD0" stroke-width="3"/><rect x="92" y="-428" width="36" height="58" rx="16" fill="#9B7BFF" stroke="#6A4FD0" stroke-width="3"/>` : '';

  const olha = pose === 'aponta';
  const cHeadTr = olha ? `translate(10 ${HY}) rotate(-5)` : `translate(0 ${HY})`;
  const cFaceTr = olha ? `translate(24 ${HY + 2}) rotate(-5)` : `translate(0 ${HY})`;
  const cHairTr = olha ? `translate(10 0) rotate(-5 0 ${HY})` : '';
  const head = `<g transform="${cHeadTr}">${hb.ears}${hb.face}</g>`;
  const face = `<g transform="${cFaceTr}">${blush(s)}${eyes(mood, 38, 10, s, L.skin, L.skinLine, olha ? 7 : 0, olha ? 3 : 0)}${brows(mood, 38, -30, s, L.hair)}${nose(s, L.skinLine)}${mouth(mood, 62, s, L.skinLine)}${mood === 'aflita' ? `<path d="M ${-58} ${-2} q -6 14 0 20" fill="none" stroke="#7FB8FF" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`;

  const sx = flip ? -scale : scale;
  const cordaoSvg = cordao ? cordaoAutismo() : '';
  return `<g transform="translate(${x} ${y}) scale(${sx} ${scale})"><defs>${defs}</defs>
    <g transform="${cHairTr}">${hairBack}</g>${neck}${legs}${body}${arms}${cordaoSvg}${head}${face}<g transform="${cHairTr}">${fringe}${fonesSvg}</g>${armsOver}</g>`;
}

// ---------------- objetos ----------------
function mochila(x, y) {
  return `<g transform="translate(${x} ${y})"><path d="M -20 -40 Q 0 -66 20 -40" fill="none" stroke="#B8522E" stroke-width="8" stroke-linecap="round"/>
    <rect x="-46" y="-40" width="92" height="104" rx="30" fill="#FF8A5C" stroke="#B8522E" stroke-width="3"/>
    <rect x="-30" y="8" width="60" height="40" rx="14" fill="#FFB08F" stroke="#B8522E" stroke-width="3"/>
    <path d="M -12 -20 l 5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1 Z" fill="${C.star}" stroke="${C.starLine}" stroke-width="2"/></g>`;
}
function celular(x, y, plural) {
  const w = plural ? 96 : 50, h = plural ? 168 : 88;
  let screen = `<rect x="${-w / 2 + 6}" y="${-h / 2 + 8}" width="${w - 12}" height="${h - 16}" rx="10" fill="#CFE6FF"/>`;
  if (plural) {
    // mini tela da rotina: céu + constelação + etapa agora
    screen = `<defs><linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC3FF"/><stop offset="1" stop-color="#E7F4FF"/></linearGradient></defs>
      <rect x="${-w / 2 + 6}" y="${-h / 2 + 8}" width="${w - 12}" height="${h - 16}" rx="12" fill="url(#scr)"/>
      <g stroke="#fff" stroke-width="1.6" fill="none" stroke-dasharray="2 3" opacity=".9"><path d="M -26 -50 L -4 -62 L 18 -46 L 26 -22"/></g>
      <g fill="#FFE27A" stroke="#fff" stroke-width="1.4"><circle cx="-26" cy="-50" r="4"/><circle cx="-4" cy="-62" r="4"/></g><g fill="none" stroke="#fff" stroke-width="1.6"><circle cx="18" cy="-46" r="3.6"/><circle cx="26" cy="-22" r="3.6"/></g>
      <rect x="-36" y="-6" width="72" height="62" rx="12" fill="#fff"/>
      <rect x="-14" y="2" width="28" height="26" rx="8" fill="#D3F5E2"/><path d="M -6 15 l 4 4 8 -9" fill="none" stroke="#1F6E4C" stroke-width="3" stroke-linecap="round"/>
      <rect x="-22" y="36" width="44" height="6" rx="3" fill="#13204A"/><rect x="-16" y="46" width="32" height="4" rx="2" fill="#8A97B5"/>`;
  }
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="#13204A" stroke="#0B1230" stroke-width="3"/>${screen}</g>`;
}
function chaves(x, y) {
  return `<g transform="translate(${x} ${y}) rotate(14)" fill="none" stroke="#B57A16" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="-10" cy="-14" r="14" fill="#FFE27A" stroke="#B57A16" stroke-width="7"/>
    <path d="M -2 -4 L 24 22 L 40 6 M 20 18 L 29 9"/>
  </g>`;
}

function lumi(x, y, r = 40, mood = 'feliz') {
  const g = id('lumi');
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.55;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  // estrela de pontas arredondadas
  let d = '';
  for (let i = 0; i < 10; i++) {
    const p = pts[i], n = pts[(i + 1) % 10];
    const m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2];
    d += (i === 0 ? `M ${m[0]} ${m[1]}` : '') ;
  }
  d = '';
  for (let i = 0; i < 10; i++) {
    const prev = pts[(i + 9) % 10], p = pts[i], next = pts[(i + 1) % 10];
    const a = [p[0] + (prev[0] - p[0]) * 0.22, p[1] + (prev[1] - p[1]) * 0.22];
    const b = [p[0] + (next[0] - p[0]) * 0.22, p[1] + (next[1] - p[1]) * 0.22];
    d += `${i === 0 ? 'M' : 'L'} ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
  }
  d += 'Z';
  const e = r * 0.16;
  return `<g transform="translate(${x} ${y})"><defs><radialGradient id="${g}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F6F0FF"/><stop offset=".5" stop-color="#CDB9FF"/><stop offset="1" stop-color="#9378F2"/></radialGradient></defs>
    
    <path d="${d}" fill="url(#${g})" stroke="#6A4FD0" stroke-width="${r * 0.06}" stroke-linejoin="round"/>
    <ellipse cx="${-r * 0.2}" cy="${r * 0.02}" rx="${e * 0.7}" ry="${e}" fill="#1A1440"/><ellipse cx="${r * 0.2}" cy="${r * 0.02}" rx="${e * 0.7}" ry="${e}" fill="#1A1440"/>
    <circle cx="${-r * 0.23}" cy="${-r * 0.05}" r="${e * 0.32}" fill="#fff"/><circle cx="${r * 0.17}" cy="${-r * 0.05}" r="${e * 0.32}" fill="#fff"/>
    <path d="M ${-r * 0.1} ${r * 0.2} Q 0 ${r * 0.3} ${r * 0.1} ${r * 0.2}" fill="none" stroke="#1A1440" stroke-width="${r * 0.06}" stroke-linecap="round"/>
    <ellipse cx="${-r * 0.36}" cy="${r * 0.2}" rx="${r * 0.1}" ry="${r * 0.06}" fill="#FF8FB8" opacity=".6"/><ellipse cx="${r * 0.36}" cy="${r * 0.2}" rx="${r * 0.1}" ry="${r * 0.06}" fill="#FF8FB8" opacity=".6"/></g>`;
}

// Acabamento de papel recortado: coloque dentro de <defs> e use filter="url(#papel)" no grupo dos personagens.
const PAPER_FILTER = `<filter id="papel" x="-20%" y="-20%" width="140%" height="140%">
  <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="grossa"/>
  <feFlood flood-color="#FFFDF8"/><feComposite in2="grossa" operator="in" result="borda"/>
  <feGaussianBlur in="grossa" stdDeviation="7" result="sb"/>
  <feOffset in="sb" dx="5" dy="10" result="so"/>
  <feFlood flood-color="#13204A" flood-opacity=".22"/><feComposite in2="so" operator="in" result="sombra"/>
  <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="ruido"/>
  <feColorMatrix in="ruido" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .10 0" result="grao"/>
  <feComposite in="grao" in2="SourceGraphic" operator="in" result="graoIn"/>
  <feMerge><feMergeNode in="sombra"/><feMergeNode in="borda"/><feMergeNode in="SourceGraphic"/><feMergeNode in="graoIn"/></feMerge>
</filter>`;

module.exports = { PAPER_FILTER, mae, crianca, lumi, mochila, celular, cordaoAutismo, C, LOOKS };

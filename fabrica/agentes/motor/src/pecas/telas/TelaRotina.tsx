import React from 'react';
import { ATK, COR, SORA } from '../../lib/tema';

// Tela da Rotina visual desenhada em código no visual Espaço (enquanto não houver
// print em identidade-visual/telas/rotina.png). Unidades: 360 x 740.
export const TELA_L = 360;
export const TELA_A = 740;

const estrela = (cx: number, cy: number, r: number) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.48;
    d += `${i === 0 ? 'M' : 'L'} ${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + 'Z';
};

// Ícones simples (caixa 44x44 centrada em 0,0), na cor da função rotina.
const ICONES: Record<string, (c: string) => React.ReactNode> = {
  sol: (c) => (
    <g>
      <circle r={9} fill={c} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={Math.cos(a) * 13} y1={Math.sin(a) * 13} x2={Math.cos(a) * 18} y2={Math.sin(a) * 18} stroke={c} strokeWidth={3.5} strokeLinecap="round" />;
      })}
    </g>
  ),
  xicara: (c) => (
    <g>
      <path d="M -14 -6 L 10 -6 L 8 12 Q 7 16 3 16 L -9 16 Q -13 16 -14 12 Z" fill={c} />
      <path d="M 10 -2 Q 19 -2 18 6 Q 17 12 8 11" fill="none" stroke={c} strokeWidth={3.5} />
      <path d="M -6 -12 q -3 -4 0 -8 M 2 -12 q -3 -4 0 -8" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  ),
  dente: (c) => (
    <g transform="rotate(-35)">
      <rect x={-4} y={-18} width={8} height={34} rx={4} fill={c} />
      <rect x={-7} y={-22} width={14} height={9} rx={3} fill="#fff" stroke={c} strokeWidth={3} />
    </g>
  ),
  tenis: (c) => (
    <g>
      <path d="M -19 10 L -19 -9 Q -19 -13 -15 -13 L -6 -13 Q -2 -3 9 -1 L 16 1 Q 20 3 20 8 L 20 10 Z" fill={c} />
      <rect x={-21} y={9} width={43} height={6} rx={3} fill={COR.rotina.linha} />
      <path d="M -9 -8 l 5 2 M -7 -3 l 5 2" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  ),
  carro: (c) => (
    <g>
      <path d="M -20 6 L -20 -2 Q -20 -6 -16 -7 L -10 -15 Q -8 -17 -4 -17 L 8 -17 Q 12 -17 14 -14 L 18 -7 Q 21 -6 21 -2 L 21 6 Z" fill={c} />
      <path d="M -8 -13 L 10 -13 L 13 -7 L -11 -7 Z" fill="#fff" opacity={0.85} />
      <circle cx={-10} cy={7} r={5.5} fill={COR.rotina.linha} />
      <circle cx={11} cy={7} r={5.5} fill={COR.rotina.linha} />
    </g>
  ),
  banho: (c) => (
    <g>
      <path d="M -16 -14 L -10 -14 L -10 4 Q -10 14 0 14 L 10 14 Q 14 14 14 10 L 14 8 L -4 8" fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={10} cy={-12} r={3} fill={c} />
      <circle cx={16} cy={-6} r={2.4} fill={c} />
      <rect x={-18} y={14} width={36} height={6} rx={3} fill={c} />
    </g>
  ),
  livro: (c) => (
    <g>
      <path d="M 0 -10 Q -10 -15 -19 -12 L -19 10 Q -10 7 0 12 Q 10 7 19 10 L 19 -12 Q 10 -15 0 -10 Z" fill={c} />
      <line x1={0} y1={-10} x2={0} y2={12} stroke="#fff" strokeWidth={2.6} />
      <path d="M -13 -5 h 9 M -13 0 h 9 M 4 -5 h 9 M 4 0 h 9" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </g>
  ),
  lua: (c) => (
    <g>
      <path d="M 6 -16 A 17 17 0 1 0 16 8 A 13 13 0 0 1 6 -16 Z" fill={c} />
      <circle cx={14} cy={-10} r={2} fill="#FFE27A" />
    </g>
  ),
};

const ETAPAS = [
  { hora: '07:00', nome: 'Acordar', icone: 'sol' },
  { hora: '07:10', nome: 'Café da manhã', icone: 'xicara' },
  { hora: '07:25', nome: 'Escovar os dentes', icone: 'dente' },
  { hora: '07:35', nome: 'Calçar o tênis', icone: 'tenis' },
  { hora: '07:45', nome: 'Ir para o carro', icone: 'carro' },
];

const ETAPAS_NOITE = [
  { hora: '19:30', nome: 'Tomar banho', icone: 'banho' },
  { hora: '19:50', nome: 'Escovar os dentes', icone: 'dente' },
  { hora: '20:05', nome: 'História', icone: 'livro' },
  { hora: '20:20', nome: 'Dormir', icone: 'lua' },
];

const Check: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 13 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={COR.estrela} />
    <path d={`M ${-r * 0.42} 0 l ${r * 0.3} ${r * 0.32} ${r * 0.58} ${-r * 0.62}`} fill="none" stroke="#fff" strokeWidth={r * 0.28} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const TelaRotina: React.FC<{ etapaAtual?: number; idPrefixo?: string; noite?: boolean; hora?: number; minuto?: number; texto?: { titulo?: string; subtitulo?: string; etapas?: { hora: string; nome: string; icone?: string }[]; etapaAtual?: number } }> = ({
  etapaAtual = 3,
  idPrefixo = 'tr',
  noite = false,
  hora,
  minuto,
  texto,
}) => {
  const etapasTexto = texto?.etapas?.length
    ? texto.etapas.map((e) => ({ hora: e.hora, nome: e.nome, icone: e.icone && ICONES[e.icone] ? e.icone : 'sol' }))
    : null;
  const etapas = etapasTexto ?? (noite ? ETAPAS_NOITE : ETAPAS);
  if (texto?.etapaAtual !== undefined) etapaAtual = texto.etapaAtual;
  const txt = noite ? '#F1EFFF' : COR.navy;
  const txtSec = noite ? '#C9C4FF' : COR.sec;
  const destaque = noite ? '#B39AFF' : COR.rotina.destaque;
  const fundoEtapa = noite ? '#3A3F8F' : COR.rotina.fundo;
  const linhaEtapa = noite ? '#8F7AE0' : COR.rotina.linha;
  const feitas = Math.min(etapaAtual, etapas.length - 1);
  const agora = etapas[feitas];
  const depois = etapas[feitas + 1];
  const g = `${idPrefixo}-ceu`;
  const sombra = `${idPrefixo}-sombra`;
  const pts: [number, number][] = [
    [48, 196],
    [112, 162],
    [180, 184],
    [246, 150],
    [310, 178],
  ];
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          {noite ? (
            <>
              <stop offset="0" stopColor={COR.noite[0]} />
              <stop offset="1" stopColor={COR.noite[1]} />
            </>
          ) : (
            <>
              <stop offset="0" stopColor={COR.ceu[0]} />
              <stop offset=".45" stopColor={COR.ceu[1]} />
              <stop offset="1" stopColor={COR.ceu[2]} />
            </>
          )}
        </linearGradient>
        <filter id={sombra} x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#4F6BF0" floodOpacity=".16" />
        </filter>
      </defs>
      <rect width={TELA_L} height={TELA_A} fill={`url(#${g})`} />
      {noite &&
        [
          [60, 120],
          [140, 88],
          [232, 132],
          [304, 96],
          [196, 214],
          [322, 168],
          [78, 244],
        ].map(([x, y], i) => (
          <circle key={`e${i}`} cx={x} cy={y} r={i % 3 === 0 ? 3.4 : 2.2} fill="#FFFFFF" opacity={0.85} />
        ))}
      {/* barra de status */}
      <text x={26} y={34} fontFamily={SORA} fontWeight={600} fontSize={15} fill={txt}>
        {hora !== undefined ? `${hora}:${String(minuto ?? 0).padStart(2, '0')}` : agora.hora}
      </text>
      <rect x={300} y={23} width={30} height={13} rx={4} fill="none" stroke={txt} strokeWidth={2} />
      <rect x={303} y={26} width={19} height={7} rx={2} fill={txt} />
      {/* cabeçalho */}
      <text x={26} y={80} fontFamily={ATK} fontSize={16} fill={txtSec}>
        {texto?.subtitulo ?? (noite ? 'Já é quase hora de dormir' : 'Manhã de sexta')}
      </text>
      <text x={26} y={112} fontFamily={SORA} fontWeight={600} fontSize={28} fill={txt} letterSpacing="-0.02em">
        {texto?.titulo ?? (noite ? 'Rotina da noite' : 'Rotina da manhã')}
      </text>
      {/* constelação: estrelas acendem a cada etapa feita */}
      <path d={`M ${pts.map((p) => p.join(' ')).join(' L ')}`} fill="none" stroke="#fff" strokeWidth={2.4} strokeDasharray="3 6" strokeLinecap="round" />
      {pts.slice(0, etapas.length).map(([x, y], i) =>
        i < feitas ? (
          <g key={`s${i}`}>
            <circle cx={x} cy={y} r={18} fill={COR.estrelaAcesa} opacity={0.35} />
            <path d={estrela(x, y, 14)} fill={COR.estrela} stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
          </g>
        ) : (
          <path key={`s${i}`} d={estrela(x, y, 12)} fill={i === feitas ? '#fff' : 'none'} stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        ),
      )}
      {/* progresso */}
      <text x={26} y={248} fontFamily={ATK} fontWeight={700} fontSize={16} fill={txt}>
        {feitas} de {etapas.length} etapas
      </text>
      <rect x={26} y={258} width={308} height={10} rx={5} fill="#fff" />
      <rect x={26} y={258} width={(308 * feitas) / etapas.length} height={10} rx={5} fill={COR.estrela} />
      {/* agora */}
      <g filter={`url(#${sombra})`}>
        <rect x={20} y={288} width={320} height={176} rx={24} fill="#fff" />
      </g>
      <rect x={38} y={306} width={64} height={26} rx={13} fill={destaque} />
      <text x={70} y={324} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={14} fill="#fff">
        Agora
      </text>
      <text x={322} y={324} textAnchor="end" fontFamily={ATK} fontWeight={700} fontSize={16} fill={txtSec}>
        {agora.hora}
      </text>
      <rect x={38} y={346} width={96} height={96} rx={22} fill={fundoEtapa} />
      <g transform="translate(86 394) scale(1.9)">{ICONES[agora.icone](destaque)}</g>
      <text x={150} y={388} fontFamily={SORA} fontWeight={600} fontSize={25} fill={COR.navy} letterSpacing="-0.02em">
        {agora.nome.split(' ').slice(0, 1).join(' ')}
      </text>
      <text x={150} y={418} fontFamily={SORA} fontWeight={600} fontSize={25} fill={COR.navy} letterSpacing="-0.02em">
        {agora.nome.split(' ').slice(1).join(' ')}
      </text>
      {/* depois */}
      {depois && (
        <g>
          <g filter={`url(#${sombra})`}>
            <rect x={20} y={478} width={320} height={74} rx={24} fill="#fff" />
          </g>
          <rect x={34} y={490} width={50} height={50} rx={15} fill={fundoEtapa} />
          <g transform="translate(59 515)">{ICONES[depois.icone](destaque)}</g>
          <text x={98} y={509} fontFamily={ATK} fontSize={14} fill={txtSec}>
            Depois
          </text>
          <text x={98} y={533} fontFamily={SORA} fontWeight={600} fontSize={19} fill={COR.navy}>
            {depois.nome}
          </text>
          <text x={322} y={533} textAnchor="end" fontFamily={ATK} fontWeight={700} fontSize={15} fill={txtSec}>
            {depois.hora}
          </text>
        </g>
      )}
      {/* feitas */}
      {etapas
        .slice(0, feitas)
        .slice(-3)
        .map((e, i) => (
          <g key={e.nome} transform={`translate(0 ${572 + i * 36})`}>
            <Check x={40} y={0} r={12} />
            <text x={62} y={6} fontFamily={ATK} fontSize={17} fill={txtSec}>
              {e.nome}
            </text>
            <text x={322} y={6} textAnchor="end" fontFamily={ATK} fontSize={15} fill={txtSec}>
              {e.hora}
            </text>
          </g>
        ))}
      {/* botão */}
      <rect x={60} y={676} width={240} height={44} rx={22} fill={COR.navy} />
      <text x={180} y={704} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={17} fill="#fff">
        Modo criança
      </text>
    </g>
  );
};

import React from 'react';
import { AbsoluteFill } from 'remotion';
import marca from '../marca.json';
import { carregarFontes } from '../lib/fontes';
import { LOOKS, crianca, mae, PAPER_FILTER } from '../lib/chars';
import { ATK, COR, H, SORA, W } from '../lib/tema';
import type { Cena, Dupla, Palavra } from '../lib/tipos';
import { CartaoFinal } from '../pecas/CartaoFinal';
import { CenaView } from '../pecas/Cena';
import { Etiqueta } from '../pecas/Etiqueta';
import { Legenda } from '../pecas/Legenda';

// Composições de teste do motor (relatorios/teste_motor/). Dados de EXEMPLO.

export const ETIQUETA_TESTE = 'AUTISMO E A HORA DE SAIR';

// Tempos de exemplo: no quadro 28 (~0.93s) o bloco inteiro "Sete da manhã. De novo."
// está na tela com "Sete da manhã." na 1ª linha, "De novo." na 2ª linha, e "manhã" em amarelo #FFC93C.
export const PALAVRAS_TESTE: Palavra[] = [
  { texto: 'Sete', inicio: 0.15, fim: 0.45 },
  { texto: 'da', inicio: 0.45, fim: 0.65 },
  { texto: 'manhã.', inicio: 0.65, fim: 1.55 },
  { texto: 'De', inicio: 1.65, fim: 2.1 },
  { texto: 'novo.', inicio: 2.1, fim: 3.6 },
];

const camCozinha = [
  { em: 0, zoom: 1, fx: 540, fy: 980 },
  { em: 2.2, zoom: 1.08, fx: 440, fy: 920 },
  { em: 4, zoom: 1.03, fx: 520, fy: 960 },
];

export const cenaCozinha = (comTroca: boolean): Cena => ({
  numero: 1,
  inicio: 0,
  fim: 4,
  cenario: 'cozinha',
  hora: 7,
  minuto: 0,
  camera: comTroca ? camCozinha : undefined,
  personagens: [
    {
      tipo: 'mae',
      x: 370,
      y: 1490,
      escala: 1.24,
      entrada: comTroca ? 0 : undefined,
      estados: comTroca
        ? [
            { em: 0, mood: 'cansada', pose: 'cansada' },
            { em: 2.0, mood: 'aliviada', pose: 'parada' },
          ]
        : [{ em: 0, mood: 'cansada', pose: 'cansada' }],
    },
    {
      tipo: 'crianca',
      x: 745,
      y: 1490,
      escala: 1.24,
      entrada: comTroca ? 0.15 : undefined,
      estados: comTroca
        ? [
            { em: 0, mood: 'aflita', pose: 'ouvidos' },
            { em: 2.3, mood: 'calma', pose: 'parada' },
          ]
        : [{ em: 0, mood: 'aflita', pose: 'ouvidos' }],
    },
  ],
});

// 1) cozinha parada com a dupla b, etiqueta e legenda com "manhã" em amarelo
export const TesteCozinha: React.FC = () => {
  carregarFontes();
  return (
    <AbsoluteFill>
      <CenaView cena={cenaCozinha(false)} dupla="b" />
      <Etiqueta texto={ETIQUETA_TESTE} />
      <Legenda palavras={PALAVRAS_TESTE} y={1690} />
    </AbsoluteFill>
  );
};

// 5) 4 segundos com movimento de boneco de papel (respiração, balanço, troca de "cansada" para "aliviada")
export const TesteMovimento: React.FC = () => {
  carregarFontes();
  return (
    <AbsoluteFill>
      <CenaView cena={cenaCozinha(true)} dupla="b" />
      <Etiqueta texto={ETIQUETA_TESTE} />
      <Legenda palavras={PALAVRAS_TESTE} y={1690} />
    </AbsoluteFill>
  );
};

// 3) momento da virada: mãe da dupla b virada para a criança mostrando o celular (7:35, igual ao relógio da parede),
// e a criança virada para a mãe/celular olhando e apontando para a tela da rotina.
export const TesteCelular: React.FC = () => {
  carregarFontes();
  const cena: Cena = {
    numero: 3,
    inicio: 0,
    fim: 4,
    cenario: 'cozinha',
    hora: 7,
    minuto: 35,
    personagens: [
      { tipo: 'mae', x: 165, y: 1600, escala: 1.12, estados: [{ em: 0, mood: 'calma', pose: 'celular' }] },
      { tipo: 'crianca', x: 520, y: 1600, escala: 1.12, flip: true, estados: [{ em: 0, mood: 'calma', pose: 'aponta' }] },
    ],
    celular: { tela: 'rotina', em: 0, x: 845, y: 940, largura: 380, rotacao: 3, etapaAtual: 3 },
  };
  return (
    <AbsoluteFill>
      <CenaView cena={cena} dupla="b" />
      <Etiqueta texto={ETIQUETA_TESTE} />
    </AbsoluteFill>
  );
};

// 4) cartão final
export const TesteCartao: React.FC = () => {
  carregarFontes();
  return <CartaoFinal nome={marca.nome} cta={marca.cta} funcao="rotina" />;
};

// 2) as 4 duplas lado a lado (a, b, c, d), na pose parada
export const TesteDuplas: React.FC = () => {
  carregarFontes();
  const nomes: Record<Dupla, [string, string]> = {
    a: ['Mãe branca, cabelo loiro', 'com menino'],
    b: ['Mãe branca, cabelo escuro', 'com menina'],
    c: ['Mãe negra', 'com menino'],
    d: ['Mãe parda', 'com menina'],
  };
  const duplas: Dupla[] = ['a', 'b', 'c', 'd'];
  const cw = 480,
    ch = 640;
  const pos = (i: number) => ({ x: 40 + (i % 2) * (cw + 40), y: 270 + Math.floor(i / 2) * (ch + 135) });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <g dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
          <linearGradient id="ceuD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={COR.ceu[0]} />
            <stop offset=".45" stopColor={COR.ceu[1]} />
            <stop offset="1" stopColor={COR.ceu[2]} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ceuD)" />
        <text x={W / 2} y={135} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={56} fill={COR.navy} letterSpacing="-0.02em">
          As 4 duplas do Plural
        </text>
        <text x={W / 2} y={192} textAnchor="middle" fontFamily={ATK} fontSize={30} fill={COR.sec}>
          mãe e criança lado a lado, sempre da mesma dupla (a, b, c, d)
        </text>
        {duplas.map((k, i) => {
          const { x, y } = pos(i);
          const s = 0.72;
          const pe = y + ch - 46;
          return (
            <g key={k}>
              <rect x={x} y={y} width={cw} height={ch} rx={34} fill="#fff" opacity={0.78} />
              <ellipse cx={x + cw / 2} cy={pe} rx={195} ry={18} fill="#13204A" opacity={0.07} />
              <g
                filter="url(#papel)"
                dangerouslySetInnerHTML={{
                  __html:
                    mae({ mood: 'calma', pose: 'parada', x: x + 150, y: pe, scale: s, look: LOOKS.mae[k] }) +
                    crianca({ mood: 'calma', pose: 'parada', x: x + 352, y: pe, scale: s, look: LOOKS.crianca[k] }),
                }}
              />
              <rect x={x + cw - 150} y={y + 22} width={126} height={46} rx={23} fill={COR.navy} />
              <text x={x + cw - 87} y={y + 53} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={24} fill="#FFFFFF">
                Dupla {k}
              </text>
              <text x={x + cw / 2} y={y + ch + 44} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={27} fill={COR.navy}>
                {nomes[k][0]}
              </text>
              <text x={x + cw / 2} y={y + ch + 78} textAnchor="middle" fontFamily={ATK} fontSize={24} fill={COR.sec}>
                {nomes[k][1]}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

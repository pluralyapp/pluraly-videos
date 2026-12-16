import React from 'react';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { PAPER_FILTER } from '../lib/chars';
import { H, SEGURA, W } from '../lib/tema';
import { TELA_A, TELA_L, TelaRotina } from './telas/TelaRotina';
import { TelaEmocoes, TelaLista, TelaModoCrianca, TelaTimer } from './telas/OutrasTelas';
import type { TextoTela } from '../lib/tipos';

// Celular desenhado em código com a tela da função. Se existir print real em
// public/telas/<tela>.png (copiado de identidade-visual/telas/), usa o print.
export const CELULAR_PROP = TELA_A / TELA_L;

export const Celular: React.FC<{
  tela: string;
  texto?: TextoTela;
  x: number; // centro
  y: number;
  largura: number;
  rotacao?: number;
  etapaAtual?: number;
  em?: number; // segundos: entra com "pop"
  print?: string | null; // caminho em public/ de um print real
  id?: string;
  noite?: boolean; // tela da rotina da noite (céu noturno)
  hora?: number; // relógio da tela: bate com o da cena
  minuto?: number;
}> = ({ tela, texto, x, y, largura, rotacao = 0, etapaAtual = 3, em, print, id = 'cel', noite = false, hora, minuto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let pop = 1;
  if (em !== undefined) {
    const k = Math.floor((frame - Math.round(em * fps)) / SEGURA) * SEGURA;
    if (k < 0) return null;
    if (k < 12) pop = [0.82, 1.06, 0.98, 1][Math.floor(k / 3)];
  }
  // Tela real do app: um print fixo, ou vários que se sucedem ao longo da cena (a princesa andando até o castelo).
  if (!print && texto?.prints?.length) {
    const n = texto.prints.length;
    const ini = em !== undefined ? Math.round(em * fps) : 0;
    const total = Math.max(1, Math.round((texto.durS ?? n) * fps) - ini);
    const i = Math.min(n - 1, Math.max(0, Math.floor(((frame - ini) / total) * n)));
    print = texto.prints[i];
  } else if (!print && texto?.print) {
    print = texto.print;
  }
  const borda = 18;
  const L = TELA_L + borda * 2;
  const A = TELA_A + borda * 2;
  const s = (largura / L) * pop;
  const flutua = Math.sin((Math.floor(frame / SEGURA) * SEGURA) / fps * 1.6) * 6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <defs dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={borda} y={borda} width={TELA_L} height={TELA_A} rx={34} />
        </clipPath>
      </defs>
      <g transform={`translate(${x} ${y + flutua}) rotate(${rotacao}) scale(${s}) translate(${-L / 2} ${-A / 2})`}>
        <g filter="url(#papel)">
          <rect width={L} height={A} rx={52} fill="#13204A" stroke="#0B1230" strokeWidth={4} />
          <g clipPath={`url(#${id}-clip)`}>
            <g transform={`translate(${borda} ${borda})`}>
              {print ? (
              <image href={staticFile(print)} width={TELA_L} height={TELA_A} preserveAspectRatio="xMidYMin slice" />
            ) : tela === 'modo-crianca' ? (
              <TelaModoCrianca agora={texto?.agora} depois={texto?.depois} />
            ) : tela === 'timer' ? (
              <TelaTimer hora={hora} minuto={minuto} rotulo={texto?.rotulo} tempo={texto?.tempo} />
            ) : tela === 'emocoes' ? (
              <TelaEmocoes />
            ) : ['gatilhos', 'escada', 'lugares', 'comunidade', 'conquistas', 'familia'].includes(tela) ? (
              <TelaLista funcao={tela} titulo={texto?.titulo} subtitulo={texto?.subtitulo} destaque={texto?.destaque} itens={texto?.itens} botao={texto?.botao} hora={hora} minuto={minuto} />
            ) : (
              <TelaRotina etapaAtual={etapaAtual} idPrefixo={id} noite={noite} hora={hora} minuto={minuto} texto={texto} />
            )}
            </g>
          </g>
          <rect x={L / 2 - 46} y={borda + 10} width={92} height={22} rx={11} fill="#13204A" />
        </g>
      </g>
    </svg>
  );
};

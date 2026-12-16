import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { COR, H, SORA, W } from '../lib/tema';
import type { Palavra } from '../lib/tipos';

// Agrupa as palavras respeitando os limites de frase (. ! ? …), combinando apenas
// duas frases muito curtas (ex.: "Sete da manhã. De novo.") ou dividindo uma frase
// longa na vírgula/conjunção mais equilibrada, sem nunca misturar o fim de uma frase
// com o começo da próxima.
export const agrupar = (palavras: Palavra[], maxCurtaCombinada = 26, maxBloco = 38) => {
  const frases: Palavra[][] = [];
  let atual: Palavra[] = [];
  for (const w of palavras) {
    atual.push(w);
    if (/[.!?…]$/.test(w.texto)) {
      frases.push(atual);
      atual = [];
    }
  }
  if (atual.length) frases.push(atual);

  const frasesCombinadas: Palavra[][] = [];
  for (let i = 0; i < frases.length; i++) {
    const f1 = frases[i];
    const f2 = frases[i + 1];
    const chars1 = f1.map((w) => w.texto).join(' ').length;
    if (f2) {
      const chars2 = f2.map((w) => w.texto).join(' ').length;
      const pausa = f2[0].inicio - f1[f1.length - 1].fim;
      if (chars1 + 1 + chars2 <= maxCurtaCombinada && f1.length <= 4 && f2.length <= 4 && pausa < 0.8) {
        frasesCombinadas.push([...f1, ...f2]);
        i++;
        continue;
      }
    }
    frasesCombinadas.push(f1);
  }

  const blocos: Palavra[][] = [];
  for (const f of frasesCombinadas) {
    const texto = f.map((w) => w.texto).join(' ');
    if (texto.length <= maxBloco && f.length <= 8) {
      blocos.push(f);
      continue;
    }
    let splitIdx = -1;
    const meio = Math.floor(f.length / 2);
    for (let d = 0; d <= meio - 2; d++) {
      for (const cand of [meio - d, meio + d]) {
        if (cand >= 2 && f.length - cand >= 2 && /[,;:]$/.test(f[cand - 1].texto)) {
          splitIdx = cand;
          break;
        }
      }
      if (splitIdx !== -1) break;
    }
    if (splitIdx === -1) {
      for (let d = 0; d <= meio - 2; d++) {
        for (const cand of [meio - d, meio + d]) {
          if (cand >= 2 && f.length - cand >= 2 && /^(e|para|de|que|no|na)$/i.test(f[cand].texto)) {
            splitIdx = cand;
            break;
          }
        }
        if (splitIdx !== -1) break;
      }
    }
    if (splitIdx === -1) splitIdx = meio;
    const p1 = f.slice(0, splitIdx);
    const p2 = f.slice(splitIdx);
    for (const p of [p1, p2]) {
      if (p.map((w) => w.texto).join(' ').length > maxBloco && p.length >= 6) {
        const m2 = Math.floor(p.length / 2);
        blocos.push(p.slice(0, m2), p.slice(m2));
      } else {
        blocos.push(p);
      }
    }
  }
  return blocos;
};

// Divide uma frase em até 2 linhas equilibradas sem nunca deixar 1 palavra sozinha na última linha.
const equilibrarFrase = (palavras: (Palavra & { idx: number })[], maxLinha = 19) => {
  const totalChars = palavras.reduce((s, w) => s + w.texto.length, 0) + Math.max(0, palavras.length - 1);
  if (palavras.length <= 2 || totalChars <= maxLinha) return [palavras];

  let bestIdx = Math.ceil(palavras.length / 2);
  let bestDiff = Infinity;
  const minW = palavras.length >= 4 ? 2 : 1;
  for (let i = minW; i <= palavras.length - minW; i++) {
    const l1 = palavras
      .slice(0, i)
      .map((w) => w.texto)
      .join(' ').length;
    const l2 = palavras
      .slice(i)
      .map((w) => w.texto)
      .join(' ').length;
    const commaBonus = /[,;:]$/.test(palavras[i - 1].texto) ? -4 : 0;
    const diff = Math.abs(l1 - l2) + commaBonus + (Math.max(l1, l2) > maxLinha ? (Math.max(l1, l2) - maxLinha) * 3 : 0);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return [palavras.slice(0, bestIdx), palavras.slice(bestIdx)];
};

// Quebra o bloco por frase (. ! ? …) quando há duas frases curtas, ou equilibra a frase em 2 linhas.
export const quebrarLinhas = (bloco: Palavra[]) => {
  const frases: (Palavra & { idx: number })[][] = [];
  let fraseAtual: (Palavra & { idx: number })[] = [];
  bloco.forEach((w, idx) => {
    fraseAtual.push({ ...w, idx });
    if (/[.!?…]$/.test(w.texto)) {
      frases.push(fraseAtual);
      fraseAtual = [];
    }
  });
  if (fraseAtual.length) frases.push(fraseAtual);
  if (frases.length > 1) return frases;
  return equilibrarFrase(frases[0]);
};

// Legenda karaokê renderizada em SVG <text>/<tspan> para garantir stroke-linejoin="round"
// e stroke-linecap="round" reais no Chromium (sem pontinhas escuras entre as letras/palavras),
// espaçamento >= 0.35em entre palavras, quebra por frase e sem palavra sozinha na última linha.
export const Legenda: React.FC<{ palavras: Palavra[]; y?: number; ate?: number; cenas?: { inicio: number; fim: number; legendaY?: number }[] }> = ({ palavras, y = 1305, ate, cenas }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const blocos = useMemo(() => agrupar(palavras), [palavras]);
  if (ate !== undefined && t >= ate) return null;

  let bloco: Palavra[] | null = null;
  for (let i = 0; i < blocos.length; i++) {
    const b = blocos[i];
    const ini = b[0].inicio - 0.08;
    const prox = blocos[i + 1];
    const fim = Math.min(prox ? prox[0].inicio - 0.08 : Infinity, b[b.length - 1].fim + 1.2);
    if (t >= ini && t < fim) bloco = b;
  }
  if (!bloco) return null;

  let ativo = -1;
  bloco.forEach((w, i) => {
    const prox = bloco![i + 1];
    const ate2 = prox ? prox.inicio : w.fim + 0.25;
    if (t >= w.inicio && t < ate2) ativo = i;
  });

  const linhas = quebrarLinhas(bloco);
  const lineH = 88;
  const cenaAtual = cenas?.find((c) => t >= c.inicio && t < c.fim);
  const yEfetivo = cenaAtual?.legendaY ?? y;
  const startY = yEfetivo - ((linhas.length - 1) * lineH) / 2;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 8px 0 rgba(19,32,74,.20))',
      }}
    >
      {linhas.map((linha, li) => {
        const ly = startY + li * lineH;
        return (
          <text
            key={li}
            x={W / 2}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily={SORA}
            fontWeight={700}
            fontSize={70}
            wordSpacing="0.36em"
            letterSpacing="-0.01em"
            stroke={COR.navy}
            strokeWidth={16}
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ paintOrder: 'stroke fill' }}
          >
            {linha.map((w, wi) => {
              const on = w.idx === ativo;
              return (
                <tspan key={w.idx} fill={on ? COR.estrela : '#FFFFFF'}>
                  {wi > 0 ? ` ${w.texto}` : w.texto}
                </tspan>
              );
            })}
          </text>
        );
      })}
    </svg>
  );
};

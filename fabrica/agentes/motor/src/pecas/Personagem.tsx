import React, { useMemo } from 'react';
import { random, useCurrentFrame, useVideoConfig } from 'remotion';
import { crianca, LOOKS, mae, PAPER_FILTER } from '../lib/chars';
import { H, SEGURA, W } from '../lib/tema';
import type { Dupla, PersonagemCena } from '../lib/tipos';

// Boneco de papel: o SVG oficial de chars.js com o filtro de papel e
// movimento de stop motion (respiração, balanço, pulinho ao entrar e "pop" na troca).
export const Personagem: React.FC<{ p: PersonagemCena; dupla: Dupla; seed?: string }> = ({ p, dupla, seed = 'p' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const passo = Math.floor(frame / SEGURA);
  const f = passo * SEGURA; // quadro "segurado"
  const t = f / fps;

  const estados = [...p.estados].sort((a, b) => a.em - b.em);
  let idx = 0;
  for (let i = 0; i < estados.length; i++) if (Math.round(estados[i].em * fps) <= frame) idx = i;
  const est = estados[idx];
  const trocaFrame = idx > 0 ? Math.round(estados[idx].em * fps) : null;

  const look = LOOKS[p.tipo][dupla];
  const markup = useMemo(() => {
    const fn = p.tipo === 'mae' ? mae : crianca;
    return fn({ mood: est.mood, pose: est.pose, x: p.x, y: p.y, scale: p.escala, flip: !!p.flip, fones: !!p.fones, cordao: !!p.cordao, look });
  }, [p.tipo, est.mood, est.pose, p.x, p.y, p.escala, p.flip, p.fones, p.cordao, look]);

  // respiração e balanço (lentos, sobre os pés)
  const fase = p.fase ?? (p.tipo === 'mae' ? 0 : 1.7);
  const resp = Math.sin((2 * Math.PI * t) / 3.2 + fase);
  let sy = 1 + 0.013 * resp;
  let sx = 1 - 0.005 * resp;
  let rot = 1.2 * Math.sin((2 * Math.PI * t) / 4.6 + fase * 0.7);
  let dy = 0;
  let dx = 0;

  // tremidinha de stop motion: muda só a cada desenho novo
  rot += (random(`${seed}-r-${passo}`) - 0.5) * 0.4;
  dx += (random(`${seed}-x-${passo}`) - 0.5) * 2;
  dy += (random(`${seed}-y-${passo}`) - 0.5) * 1.4;

  // pulinho ao entrar
  let visivel = true;
  let sombra = 1;
  if (p.entrada !== undefined) {
    const e = Math.round(p.entrada * fps);
    if (frame < e) visivel = false;
    const k = Math.floor((frame - e) / SEGURA) * SEGURA;
    const dur = 15;
    if (k >= 0 && k < dur) {
      const q = k / dur;
      dy -= 80 * Math.sin(Math.PI * q);
      sombra = 1 - 0.45 * Math.sin(Math.PI * q);
      if (k === 0) {
        sy *= 0.93;
        sx *= 1.04;
      }
    } else if (k >= dur && k < dur + 6) {
      sy *= k < dur + 3 ? 0.95 : 1.02;
      sx *= k < dur + 3 ? 1.04 : 0.99;
    }
  }

  // "pop" na troca de pose/expressão
  let pop = 1;
  if (trocaFrame !== null) {
    const k = Math.floor((frame - trocaFrame) / SEGURA) * SEGURA;
    if (k >= 0 && k < 12) {
      pop = [1.07, 0.97, 1.02, 1][Math.floor(k / 3)];
      if (k < 3) dy -= 16;
    }
  }

  if (!visivel) return null;
  const tr = `translate(${p.x + dx} ${p.y + dy}) rotate(${rot}) scale(${sx * pop} ${sy * pop}) translate(${-p.x} ${-p.y})`;
  const largura = (p.tipo === 'mae' ? 150 : 120) * p.escala;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <defs dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
      <ellipse cx={p.x} cy={p.y + 6} rx={largura * sombra} ry={22 * p.escala * sombra} fill="#13204A" opacity={0.1 * sombra} />
      <g transform={tr}>
        <g filter="url(#papel)" dangerouslySetInnerHTML={{ __html: markup }} />
      </g>
    </svg>
  );
};

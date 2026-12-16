import React from 'react';
import { PAPER_FILTER } from '../../lib/chars';
import { COR, H, W } from '../../lib/tema';

// Base comum dos cenários: parede em tom pastel do céu do app, chão, grão de papel.
// Os móveis vão dentro de <Recorte>, que aplica o PAPER_FILTER de chars.js.
export const Recorte: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#papel)">{children}</g>;

export const BaseCenario: React.FC<{
  parede?: [string, string];
  chao?: string;
  linhaChao?: string;
  yChao?: number;
  children?: React.ReactNode;
  frente?: React.ReactNode; // desenhado depois do chão
  azulejo?: boolean;
}> = ({ parede = [COR.ceu[1], COR.ceu[2]], chao = '#D7E2F4', linhaChao = '#C5D3EC', yChao = 1420, children, frente, azulejo = true }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
    <defs>
      <g dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
      <linearGradient id="parede" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={parede[0]} />
        <stop offset="1" stopColor={parede[1]} />
      </linearGradient>
      <pattern id="bolinhas" width="56" height="56" patternUnits="userSpaceOnUse">
        <circle cx="14" cy="14" r="3" fill="#FFFFFF" opacity=".55" />
        <circle cx="42" cy="42" r="3" fill="#FFFFFF" opacity=".55" />
      </pattern>
      <filter id="grao" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.12  0 0 0 0 0.29  0 0 0 .07 0" />
      </filter>
    </defs>
    <rect x={-300} y={-300} width={W + 600} height={yChao + 300} fill="url(#parede)" />
    <rect x={-300} y={-300} width={W + 600} height={yChao + 300} fill="url(#bolinhas)" />
    {children}
    <rect x={-300} y={yChao} width={W + 600} height={H - yChao + 300} fill={chao} />
    {azulejo &&
      Array.from({ length: 9 }).map((_, i) => (
        <line key={`h${i}`} x1={-300} x2={W + 300} y1={yChao + 40 + i * i * 9 + i * 40} y2={yChao + 40 + i * i * 9 + i * 40} stroke={linhaChao} strokeWidth={4} />
      ))}
    {azulejo &&
      Array.from({ length: 13 }).map((_, i) => {
        const xTop = -180 + i * 120;
        const xBot = W / 2 + (xTop - W / 2) * 1.9;
        return <line key={`v${i}`} x1={xTop} y1={yChao} x2={xBot} y2={H + 300} stroke={linhaChao} strokeWidth={4} />;
      })}
    <rect x={-300} y={yChao - 14} width={W + 600} height={22} fill="#FFFFFF" />
    <rect x={-300} y={yChao + 8} width={W + 600} height={6} fill="#13204A" opacity=".06" />
    {frente}
    <rect x={-300} y={-300} width={W + 600} height={H + 600} filter="url(#grao)" />
  </svg>
);

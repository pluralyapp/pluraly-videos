import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { lumi, PAPER_FILTER } from '../lib/chars';
import { ATK, COR, H, SEGURA, SORA, W } from '../lib/tema';
import { Celular } from './Celular';
import type { TextoTela } from '../lib/tipos';

// Cartão final: céu do dia, celular com a tela da função, a Lumi flutuando,
// o nome (de MARCA.md) em Sora, a chamada e "Salve para mandar para outra mãe".
// Nunca desenha logo: só o nome em Sora enquanto MARCA.md disser que o logo não existe.
// Layout (zona segura da seção 3): nada importante acima de y=250, abaixo de y=1450
// ou nos 150 px da direita (x > 930); a legenda karaokê da frase de acolhimento
// fica em y≈1261..1349, então o celular termina em y≤1244.
type TelaCartao = string;
export const CartaoFinal: React.FC<{ nome: string; cta: string; funcao?: string; tela?: TelaCartao; hora?: number; minuto?: number; noite?: boolean; celularLayout?: 'padrao' | 'centro'; texto?: TextoTela }> = ({ nome, cta, tela = 'modo-crianca', hora, minuto, noite = false, celularLayout = 'padrao', texto }) => {
  const frame = useCurrentFrame();
  const modoNoite = noite || tela === 'rotina-noite';
  const telaEfetiva = modoNoite && (tela === 'rotina' || tela === 'rotina-noite') ? 'rotina-noite' : tela;
  const etapaCartao = modoNoite ? 1 : 3; // noite: Agora = Escovar os dentes (idx 1), Depois = História
  // Layout opção 'centro' (Piloto 2): celular reto, centralizado e grande; Lumi ao lado direito.
  const layoutCentro = celularLayout === 'centro';
  const celX = layoutCentro ? 540 : 210;
  const celY = layoutCentro ? 950 : 970; // centro: celular termina em ~y=1220, acima da legenda karaokê (y≈1261..1349)
  const celLargura = layoutCentro ? 290 : 280;
  const celRotacao = layoutCentro ? 0 : -4;
  const lumiX = layoutCentro ? 830 : 700; // entre x=790 e x=880, sem invadir x>930
  const textoTop = 280;
  const nomeTam = layoutCentro ? 160 : 184; // reduzido para caber até y=650
  const ctaTam = layoutCentro ? 50 : 60;
  const ctaMarginTop = layoutCentro ? 22 : 26;
  const salveTam = layoutCentro ? 26 : 30;
  const salveMarginTop = layoutCentro ? 18 : 20;
  const { fps, durationInFrames } = useVideoConfig();
  // Permanece parado nos últimos 2,6 segundos (78 quadros) do cartão final
  const maxAnimFrame = Math.max(0, durationInFrames - 78);
  const fEfetivo = Math.min(frame, maxAnimFrame);
  const fq = Math.floor(fEfetivo / SEGURA) * SEGURA;
  const t = fq / fps;
  const ly = Math.sin(t * 1.4) * 16;
  const lr = Math.sin(t * 1.1) * 5;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute' }}>
        <defs>
          <g dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
          {modoNoite ? (
            <linearGradient id="ceuNoite" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={COR.noite[0]} />
              <stop offset="1" stopColor={COR.noite[1]} />
            </linearGradient>
          ) : (
            <linearGradient id="ceuDia" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={COR.ceu[0]} />
              <stop offset=".45" stopColor={COR.ceu[1]} />
              <stop offset="1" stopColor={COR.ceu[2]} />
            </linearGradient>
          )}
          <filter id="graoCartao" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="11" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.12  0 0 0 0 0.29  0 0 0 .06 0" />
          </filter>
        </defs>
        <rect width={W} height={H} fill={`url(#${modoNoite ? 'ceuNoite' : 'ceuDia'})`} />
        {!modoNoite && (
          <g filter="url(#papel)" fill="#FFFFFF">
            <g opacity={0.95}>
              <ellipse cx={170} cy={270} rx={110} ry={36} />
              <ellipse cx={210} cy={244} rx={66} ry={42} />
            </g>
            <g opacity={0.95}>
              <ellipse cx={930} cy={1040} rx={120} ry={34} />
              <ellipse cx={890} cy={1016} rx={64} ry={38} />
            </g>
          </g>
        )}
        {[
          [120, 560, 7],
          [960, 290, 6],
          [80, 980, 5],
          [1000, 780, 5],
          [240, 1080, 4],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={modoNoite ? '#FFFFFF' : COR.estrelaAcesa} opacity={0.9} />
        ))}
        <rect width={W} height={H} filter="url(#graoCartao)" />
      </svg>
      <Celular tela={telaEfetiva} x={celX} y={celY} largura={celLargura} rotacao={celRotacao} etapaAtual={texto?.etapaAtual ?? etapaCartao} texto={texto} id="celCartao" noite={modoNoite} hora={hora} minuto={minuto} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <defs dangerouslySetInnerHTML={{ __html: PAPER_FILTER }} />
        <g transform={`translate(0 ${ly}) rotate(${lr} ${lumiX} 900)`}>
          <g filter="url(#papel)" dangerouslySetInnerHTML={{ __html: lumi(lumiX, 900, 100) }} />
        </g>
      </svg>
      <div style={{ position: 'absolute', top: textoTop, left: 80, right: 80, textAlign: 'center' }}>
        <div style={{ fontFamily: SORA, fontWeight: 600, fontSize: nomeTam, color: modoNoite ? '#F1EFFF' : COR.navy, letterSpacing: '-0.04em', lineHeight: 1 }}>{nome}</div>
        <div style={{ marginTop: ctaMarginTop, fontFamily: ATK, fontWeight: 700, fontSize: ctaTam, color: modoNoite ? '#F1EFFF' : COR.navy, lineHeight: 1.14 }}>
          {cta.split(/,\s*/).map((parte, i, arr) => (
            <span key={i}>
              {parte}
              {i < arr.length - 1 ? ',\u00A0' : ''}
              {i < arr.length - 1 ? <br /> : null}
            </span>
          ))}
        </div>
        <div style={{ marginTop: salveMarginTop, fontFamily: ATK, fontWeight: 400, fontSize: salveTam, color: modoNoite ? '#C9C4FF' : COR.sec }}>Salve para mandar para outra mãe</div>
      </div>
    </AbsoluteFill>
  );
};

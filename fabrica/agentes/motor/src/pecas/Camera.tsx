import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { CameraKey } from '../lib/tipos';

// Câmera suave (sem stop motion): zoom em torno de um ponto e deslize.
export const Camera: React.FC<{ keys?: CameraKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!keys || keys.length === 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  const ks = [...keys].sort((a, b) => a.em - b.em);
  const t = frame / fps;
  let a = ks[0];
  let b = ks[0];
  for (let i = 0; i < ks.length - 1; i++) {
    if (t >= ks[i].em) {
      a = ks[i];
      b = ks[i + 1];
    }
  }
  if (t >= ks[ks.length - 1].em) a = b = ks[ks.length - 1];
  const q = a === b ? 0 : interpolate(t, [a.em, b.em], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const mix = (u: number, v: number) => u + (v - u) * q;
  const z = mix(a.zoom, b.zoom);
  const fx = mix(a.fx, b.fx);
  const fy = mix(a.fy, b.fy);
  const dx = mix(a.dx ?? 0, b.dx ?? 0);
  const dy = mix(a.dy ?? 0, b.dy ?? 0);
  return (
    <AbsoluteFill style={{ transformOrigin: `${fx}px ${fy}px`, transform: `translate(${dx}px, ${dy}px) scale(${z})` }}>
      {children}
    </AbsoluteFill>
  );
};

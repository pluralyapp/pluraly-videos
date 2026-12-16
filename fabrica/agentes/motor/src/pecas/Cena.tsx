import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { Cena, Dupla } from '../lib/tipos';
import { Camera } from './Camera';
import { Celular } from './Celular';
import { Cenario } from './cenarios';
import { Personagem } from './Personagem';

// Horários de cada etapa da rotina da manhã (para sincronizar o relógio da parede com o celular).
const HORARIOS_ROTINA: [number, number][] = [
  [7, 0],
  [7, 10],
  [7, 25],
  [7, 35],
  [7, 45],
];

// Uma cena: cenário + personagens dentro da câmera; o celular grande fica por cima.
export const CenaView: React.FC<{ cena: Cena; dupla: Dupla; cenarioProps?: Record<string, any> }> = ({ cena, dupla, cenarioProps }) => {
  const etapa = cena.celular?.etapaAtual ?? 3;
  const [hCel, mCel] = HORARIOS_ROTINA[etapa] ?? [7, 35];
  const noite = cena.noite ?? false;
  const hora = cena.hora ?? (cena.celular && !noite ? hCel : 7);
  const minuto = cena.minuto ?? (cena.celular ? mCel : 0);
  return (
    <AbsoluteFill style={{ backgroundColor: noite ? '#0B0F2E' : '#E6F2FF', overflow: 'hidden' }}>
      <Camera keys={cena.camera}>
        <Cenario nome={cena.cenario} hora={hora} minuto={minuto} noite={noite} {...(cenarioProps ?? {})} />
        {cena.personagens.map((p, i) => (
          <Personagem key={i} p={p} dupla={dupla} seed={`c${cena.numero}-${i}`} />
        ))}
      </Camera>
      {cena.celular && <Celular {...cena.celular} noite={noite || cena.celular.tela === 'rotina-noite'} hora={cena.celular.hora ?? hora} minuto={cena.celular.minuto ?? minuto} id={`cel${cena.numero}`} />}
    </AbsoluteFill>
  );
};

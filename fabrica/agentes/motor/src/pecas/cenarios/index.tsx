import React from 'react';
import { BaseCenario } from './Base';
import { Cozinha } from './Cozinha';
import { Carro, Consultorio, Mercado, Parque, Porta, Quarto, Sala } from './Outros';

// Todos os cenários do dia a dia (BIBLIA_PLURAL.md, seção 3).
export const CENARIOS: Record<string, React.FC<any>> = {
  cozinha: Cozinha,
  sala: Sala,
  quarto: Quarto,
  porta: Porta,
  'porta de casa': Porta,
  carro: Carro,
  parque: Parque,
  consultorio: Consultorio,
  consultório: Consultorio,
  mercado: Mercado,
};

export const Cenario: React.FC<{ nome: string; [k: string]: any }> = ({ nome, ...rest }) => {
  const C = CENARIOS[(nome || '').toLowerCase().trim()];
  if (!C) return <BaseCenario />;
  return <C {...rest} />;
};

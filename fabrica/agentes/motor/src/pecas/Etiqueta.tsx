import React from 'react';
import { COR, SORA } from '../lib/tema';

// Etiqueta do topo, desde o primeiro quadro. A palavra AUTISMO ganha a estrela acesa.
export const Etiqueta: React.FC<{ texto: string }> = ({ texto }) => {
  const up = texto.toUpperCase();
  const partes = up.split(/(AUTISMO)/);
  return (
    <div style={{ position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <div
        style={{
          maxWidth: 940,
          padding: '22px 44px 24px',
          borderRadius: 999,
          background: COR.navy,
          color: '#fff',
          fontFamily: SORA,
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: '0.035em',
          lineHeight: 1.15,
          textAlign: 'center',
          boxShadow: `0 0 0 7px ${COR.papel}, 0 14px 26px rgba(19,32,74,.28)`,
        }}
      >
        {partes.map((p, i) => (
          <span key={i} style={p === 'AUTISMO' ? { color: COR.estrelaAcesa, fontWeight: 700 } : undefined}>
            {p}
          </span>
        ))}
      </div>
    </div>
  );
};

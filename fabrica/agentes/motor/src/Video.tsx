import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { carregarFontes } from './lib/fontes';
import type { VideoProps } from './lib/tipos';
import { CartaoFinal } from './pecas/CartaoFinal';
import { CenaView } from './pecas/Cena';
import { Etiqueta } from './pecas/Etiqueta';
import { Legenda } from './pecas/Legenda';

// O vídeo inteiro, montado a partir das props geradas por scripts/preparar.mjs
// (que lê cenas.md, audio/tempos.json e audio/narracao.wav da pasta do vídeo).
export const VideoPlural: React.FC<VideoProps> = (v) => {
  carregarFontes();
  const { fps } = useVideoConfig();
  const cartao = v.cenas.find((c) => c.cenario === 'cartao');
  const inicioCartao = cartao ? cartao.inicio : v.duracao;
  // Quando a cena final tem uma frase de acolhimento antes do CTA ("Entre na lista..."),
  // a legenda karaokê permanece visível até o início do CTA (que já está impresso no CartaoFinal).
  const idxCta = v.palavras.findIndex(
    (w, i) => /^entre$/i.test(w.texto.replace(/[.,!?…]/g, '')) && v.palavras[i + 1] && /^na$/i.test(v.palavras[i + 1].texto),
  );
  const fimLegenda = idxCta !== -1 ? v.palavras[idxCta].inicio - 0.05 : inicioCartao;
  // Pedido do Yuri (15/11): a legenda karaokê vai até a última palavra, incluindo a chamada.
  const fimLegendaTotal = v.palavras.length ? v.palavras[v.palavras.length - 1].fim + 0.4 : fimLegenda;

  return (
    <AbsoluteFill style={{ backgroundColor: '#E6F2FF' }}>
      {v.audio ? <Audio src={staticFile(v.audio)} /> : null}
      {v.cenas.map((c) => {
        const from = Math.round(c.inicio * fps);
        const dur = Math.max(1, Math.round(c.fim * fps) - from);
        return (
          <Sequence key={c.numero} from={from} durationInFrames={dur} name={`Cena ${c.numero}`}>
            {c.cenario === 'cartao' ? (
              <CartaoFinal
                nome={v.marca.nome}
                cta={v.marca.cta}
                funcao={v.funcao}
                tela={c.telaCartao}
                hora={c.hora}
                minuto={c.minuto}
                noite={c.noite || c.telaCartao === 'rotina-noite'}
                celularLayout={c.celularLayout}
                texto={c.textoCartao}
              />
            ) : <CenaView cena={c} dupla={v.dupla} />}
          </Sequence>
        );
      })}
      <Sequence durationInFrames={Math.max(1, Math.round(inicioCartao * fps))} name="Etiqueta">
        <Etiqueta texto={v.etiqueta} />
      </Sequence>
      <Legenda palavras={v.palavras} ate={fimLegendaTotal} cenas={v.cenas} y={v.cenas[0]?.legendaY ?? 1270} />
    </AbsoluteFill>
  );
};

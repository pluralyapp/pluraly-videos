import React from 'react';
import { Composition } from 'remotion';
import { FPS, H, W } from './lib/tema';
import type { VideoProps } from './lib/tipos';
import { TesteCartao, TesteCelular, TesteCozinha, TesteDuplas, TesteMovimento } from './testes/Testes';
import { VideoPlural } from './Video';
import marca from './marca.json';

const vazio: VideoProps = {
  etiqueta: 'Autismo e ...',
  dupla: 'b',
  cenas: [{ numero: 1, inicio: 0, fim: 3, cenario: 'cartao', personagens: [] }],
  palavras: [],
  audio: null,
  duracao: 3,
  marca,
  funcao: 'rotina',
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Video"
      component={VideoPlural as any}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={FPS * 3}
      defaultProps={vazio}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil((props as VideoProps).duracao * FPS) })}
    />
    <Composition id="TesteCozinha" component={TesteCozinha} width={W} height={H} fps={FPS} durationInFrames={30} />
    <Composition id="TesteDuplas" component={TesteDuplas} width={W} height={H} fps={FPS} durationInFrames={30} />
    <Composition id="TesteCelular" component={TesteCelular} width={W} height={H} fps={FPS} durationInFrames={30} />
    <Composition id="TesteCartao" component={TesteCartao} width={W} height={H} fps={FPS} durationInFrames={30} />
    <Composition id="TesteMovimento" component={TesteMovimento} width={W} height={H} fps={FPS} durationInFrames={FPS * 4} />
  </>
);

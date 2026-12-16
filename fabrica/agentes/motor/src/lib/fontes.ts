import { continueRender, delayRender, staticFile } from 'remotion';

// Fontes oficiais (copiadas de identidade-visual/fontes/ por scripts/sincronizar.mjs).
let carregado = false;
export const carregarFontes = () => {
  if (carregado || typeof document === 'undefined') return;
  carregado = true;
  const h = delayRender('fontes do Plural');
  const fontes = [
    new FontFace('Sora', `url(${staticFile('fontes/Sora.ttf')})`, { weight: '100 800' }),
    new FontFace('Atkinson', `url(${staticFile('fontes/Atkinson-Regular.ttf')})`, { weight: '400' }),
    new FontFace('Atkinson', `url(${staticFile('fontes/Atkinson-Bold.ttf')})`, { weight: '700' }),
  ];
  Promise.all(fontes.map((f) => f.load()))
    .then((ok) => {
      ok.forEach((f) => (document as any).fonts.add(f));
      return (document as any).fonts.ready;
    })
    .then(() => continueRender(h))
    .catch((e) => {
      console.error('Falha ao carregar fontes', e);
      continueRender(h);
    });
};

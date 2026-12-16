# Motor de vídeo do Plural (`agentes/motor/`)

Projeto Remotion (React), 1080×1920, 30 fps, que monta os vídeos verticais no estilo de bonecos de papel usando sempre os rostos oficiais de `../personagens/chars.js` (`mae`, `crianca`, `lumi`, `LOOKS`, `PAPER_FILTER`) e as fontes de `../identidade-visual/fontes/`.

## Estrutura

- `src/lib/chars.ts`: ponte direta para `../personagens/chars.js` (sem copiar nem redesenhar rostos).
- `src/lib/tema.ts`: dimensões (1080×1920, 30 fps, `SEGURA = 3` quadros para stop motion), paleta do visual Espaço e famílias tipográficas (`Sora` e `Atkinson`).
- `src/lib/fontes.ts`: carrega `Sora[wght].ttf`, `AtkinsonHyperlegible-Regular.ttf` e `AtkinsonHyperlegible-Bold.ttf`.
- `src/pecas/`:
  - `Personagem.tsx`: boneco de papel com `PAPER_FILTER`, respiração leve, balanço, pulinho ao entrar e troca de expressão/pose com "pop" em stop motion (segurando cada desenho 3 quadros).
  - `Camera.tsx`: zoom e deslize suaves (`cubic` in-out).
  - `Etiqueta.tsx`: etiqueta do topo desde o primeiro quadro, destacando `AUTISMO` em `#FFE27A`.
  - `Legenda.tsx`: legenda karaokê em `Sora` branca com contorno `#13204A` e palavra falada em `#FFC93C`, posicionada no terço inferior sem cobrir rostos.
  - `Celular.tsx` e `telas/TelaRotina.tsx`: celular desenhado com a tela da função no visual Espaço (usa prints de `../identidade-visual/telas/` quando existirem; senão desenha em código).
  - `CartaoFinal.tsx`: céu do dia, celular com a tela da função, Lumi flutuando, nome do `MARCA.md` em `Sora` e chamada final.
  - `cenarios/`: `cozinha`, `sala`, `quarto`, `porta`, `carro`, `parque`, `consultorio`, `mercado` em tons pastel do céu do app com `PAPER_FILTER`.
- `src/Video.tsx`: componente `VideoPlural` que recebe `VideoProps` (lidas de `cenas.md`, `audio/tempos.json` e `audio/narracao.wav`) e monta o vídeo completo.
- `scripts/sincronizar.mjs`: sincroniza `MARCA.md`, fontes e prints de `identidade-visual/`.
- `scripts/preparar.mjs`: lê uma pasta `../videos/AAAA-MM-DD_tema/` (`roteiro.md`, `cenas.md`, `audio/tempos.json`, `audio/narracao.wav`) e gera `src/video-atual.json`.

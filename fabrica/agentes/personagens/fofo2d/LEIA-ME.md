# Estilo 2D "desenho único" (aprovado pelo Yuri em 23/11)

Bonecos de UMA peça só (sem emenda de braço), contorno escuro, cores chapadas, textura de papel. Movimento: só piscar, respirar, inclinar a cabeça de leve, mexer a boca. Poses fixas, corte seco entre elas.

## Arquivos
- `fig.js`: bonecos. `mae({look,mood,blink,talk,lookX,arms})`, `crianca({look,mood,blink,phones,arms})`, `place(obj,{x,y,s,flip,sway,breath,tilt,bob})`.
  - look: a (mãe branca loira + menino), b (mãe branca morena + menina de marias), c (mãe negra afro + menino), d (mãe parda cabelo longo + menina de coque).
  - mood: aflita | feliz | calma. arms: lista de {s: ombro, c: controle, h: mão} em coordenadas locais (pés em 0,0, y negativo para cima).
- `bgs.js`: cenários `sala`, `cozinha`, `quarto`, `mercado` (`(t,shot)`).
- `scene_h.js`: cena de exemplo (8s, 2 poses). Variáveis DUO=a|b|c|d e SET=sala|cozinha|quarto|mercado.
- `render.js`: `DUO=a SET=cozinha FR=pasta SCN=./scene_h node render.js 24` gera os quadros (JPG 1080x1920). Depois ffmpeg monta o MP4.

## Regras
- Nunca mexer na escala por arredondamento (bug antigo): use toFixed.
- Legenda na área segura (y<=725 de 960), gancho de abertura no topo.
- Para usar no motor Remotion: renderize cada SVG de `frame(t)` como quadro, ou porte `fig.js` para um componente.

## Atualização 23/11 (12h40)
- Toda mãe agora tem UM FILHO e UMA FILHA (família de 3). `FAM` em `scene_h.js`: a, b, c, d, cada uma com mãe + menino + menina.
- Cabelo longo (mãe d) agora fica atrás do corpo (camada `back`).
- Cenário por família: a=cozinha, b=mercado, c=sala, d=quarto (pode trocar com SET).

## Correção 23/11 (13h20) — VALE ESTA REGRA
Cada vídeo mostra a mãe com UM filho só: ou o menino ou a menina, nunca os dois. Cada mãe tem as duas opções (4 mães x 2 = 8 versões).
Uso: `DUO=a|b|c|d KID=boy|girl SET=... FR=pasta SCN=./scene_h node render.js 24`. (Sem KID cai no modo antigo de 3 pessoas, não usar.)
Alternar boy/girl entre os vídeos de cada mãe.

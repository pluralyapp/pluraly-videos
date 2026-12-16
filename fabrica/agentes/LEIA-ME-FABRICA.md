# Fábrica de vídeos do Plural

Monta um vídeo inteiro **sem gastar IA**: pega o próximo roteiro de `roteiros-prontos/`, gera a voz no Azure (Francisca, calm), monta as 6 cenas no motor, renderiza o `final.mp4` e gera `revisao.jpg` (8 quadros) para o Revisor.

## Uma vez só (Yuri)
1. Dois cliques em `INSTALAR-FABRICA.bat`.
2. Dois cliques em `CADASTRAR-CHAVE-AZURE.bat` e cole a Key 1 do Azure. Depois feche e abra o OpenBot.

## Para fazer um vídeo
- Dois cliques em `FABRICAR-VIDEO.bat`, ou o agente roda dentro de `agentes/motor`:
  `node scripts/fabricar.mjs`
- Outras opções:
  - `node scripts/fabricar.mjs --roteiro 05_crise-que-nao-e-birra.md` (um roteiro específico)
  - `node scripts/fabricar.mjs --pasta ../videos/AAAA-MM-DD_tema` (refaz só a montagem e o render, sem gastar voz)
- Leva alguns minutos (o render é a parte mais longa). Avisa no `canal/para_claude.md` quando começa, termina ou dá erro.

## Depois
- O Revisor olha **só** `videos/.../revisao.jpg` (uma imagem). Se estiver ok, escreve no status.md: "vídeo final aprovado pelo revisor".
- Social media usa `legenda.txt`.

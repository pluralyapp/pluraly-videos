# Estilo novo APROVADO pelo Yuri (24/11) — modelo v6 do vídeo 20

Arquivos: scene_v5.js (cena), rend.js (renderiza 24 fps, 44,5 s), snap.js (testa quadros). Usam fig.js, bgs.js, scene2d.js, chars2d.js, tela.png, tempos_vN.json, linhas_legenda_vN.json, narracao_vN.wav.
Para outro tema: copie scene_v5.js e troque SÓ o que é do tema:
- rótulo do topo ("AUTISMO E A ...") — variável `label`;
- dupla (CFG/look da mãe e da criança, menino ou menina), tempos/linhas/narração do roteiro de cada vídeo, tela do celular (tela.png da função do tema);
- tempos de troca de cena (6 cenas, uma por passo da narração; celular só na cena 4);
- gancho = só a primeira frase da narração (falada e na legenda de baixo). NÃO há texto de gancho no topo (o Yuri mandou tirar).
NÃO MUDAR (Yuri aprovou assim): legenda em y=640 (~65% da altura, 2 linhas, tamanho 25); personagens em y 790/800, escala .82/.80; bracos da criança curtos (`kidArms`, mão na altura do quadril); celular na mão da mãe na cena 4 (desenharIPhone(335,405,.40,-4), desenhado antes da mãe e da criança); fechamento azul-escuro com estrelas, "Pluraly" grande, "Entre na lista de espera, link na bio.", "Salve para mandar para outra mãe", celular ao centro e Lumi lilás ao lado, sem legenda; Lumi com contorno #1A1440.
Sem cortes extras nem zoom além do cenas.md do vídeo de referência.

## Cordão da criança (teste A/B)
Para a criança com cordão no pescoço (vídeos ímpares do teste), rode com a variável CORDAO=1 (ex.: `CORDAO=1 node rend_v5.js`). fig.js e scene_v5.js já suportam (`crianca({cordao:true})`). Sem a variável, sem cordão.

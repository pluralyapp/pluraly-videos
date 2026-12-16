# PADRÃO APROVADO — v11B "Autismo e a hora de sair do parquinho" (Yuri, 26/11 13:52: "é exatamente isso que eu quero")
(Cópia da seção 14 da BIBLIA_3D.md. NÃO editar nem sobrescrever: só o Claude/Yuri alteram.)

Este é o MODELO de todo vídeo 3D daqui em diante. Arquivo de referência: `videos-prontos\teste-pixar\2026-11-26_pixar_v11B_parquinho_cortes_rapidos.mp4` (38 s). Em dúvida, comparar com ele. Esta seção vale acima das anteriores quando houver conflito.

### 14.1 Ferramenta e projeto
- **Google Vids** (vids.google.com) enquanto o Flow estiver sem crédito: Vídeo em branco, 9:16, um projeto NOVO por vídeo, nome `AAAA-MM-DD Pluraly vXX - tema (Vids)`. Clipes: Vídeo com IA → Criar, com as imagens de referência anexadas em TODO clipe. Som do clipe ativado.
- O Vids não tem "Voices": a voz fica igual copiando o MESMO texto de voz em todo clipe do mesmo personagem (o do `v11B\prompts.md`, aprovado pelo Yuri).
- Gerar 1 clipe por vez. O clipe 1 vai primeiro para o Claude/Yuri aprovarem (personagem, expressão, VOZ); ele vira a referência dos outros. Só então gerar 2 a 7.

### 14.2 Personagens (fixos)
- **Davi = o do v8B**: pele parda clara, cabelo castanho-escuro enrolado/ondulado solto, olhos castanho-escuros, rosto fofo. Referência: `referencias\personagens\davi_v8B_referencia.png` e o `v11B\clipes\clipe_1_v3.mp4`. Camiseta amarela (a estrela pode faltar, sem problema), cordão de girassol com crachá LISO (sem foto, sem texto), bermuda jeans, tênis AZUL e branco (só 2). Loiro: NÃO.
- **Clara**: cabelo castanho-escuro ondulado até os ombros, cardigã verde, camiseta branca, calça AZUL-MARINHO (não jeans claro).

### 14.3 Roteiro e emoção
- 7 falas curtas, 1ª pessoa, tom do v8B. Clipe 1 com mãe e filho juntos. Último clipe: "Que bom que existe o Pluraly. Entre na lista de espera, link na bio."
- **Arco de emoção coerente com a história**, escrito no roteiro.md ANTES de gerar, com começo → fim de cada clipe. Modelo v11B: 1 contente → triste/emburrado (a mãe disse "vamos embora") · 2 triste · 3 Clara séria/cansada lembrando · 4 Davi calmo e atento · 5 alívio, sorriso pequeno · 6 Clara serena, sorriso fechado · 7 Davi feliz para a câmera.
- Fala sobre dificuldade = rosto sério, com "NOT smiling, NOT laughing" no prompt. Sorriso só em fala de alívio/alegria. Conferir o ÚLTIMO quadro de cada clipe.
- **Gesto com sentido.** O app/timer está no CELULAR: a mãe mostra o celular à criança com a tela virada para ela, a câmera vê só a parte de trás (capinha lisa, sem logo). A tela NUNCA aparece. Nada de mão vazia "mostrando", nada de objeto sem sentido (ex.: porta-retrato no banco, ampulheta).
- **Sem música** em nenhum clipe (prompt: "NO music at any moment, no jingle, no melody; only the spoken line and very quiet ambient sound").

### 14.4 Montagem (feita com o script `montar_cortes_rapidos.py`, nesta pasta)
- `python montar_cortes_rapidos.py vXX\plano.json saida.mp4` (exemplo: `plano_v11B.json`). Precisa de ffmpeg com libass, numpy e as fontes Anton e Montserrat (variável FONTES = pasta das fontes).
- **Cortes rápidos**: cada clipe começa ~0,2 s antes da 1ª palavra e termina ~0,4 s depois da última (detecção automática da fala). Sem tempo parado. Corte seco entre cenas. Exceção: o clipe 1 pode começar ~0,8 s antes da fala para mostrar a emoção inicial (`inicio_min`). O fim parado de cada clipe (onde o Vids põe musiquinha) sai.
- Vídeo final ~35–40 s, 1080x1920, 24 fps.
- **Título** com AUTISMO no topo, 0–4 s: tag amarela (#FFD700), letra Anton preta, 2 linhas ("AUTISMO E A HORA DE / SAIR DO PARQUINHO"), dentro da zona segura.
- **Legenda**: Montserrat negrito branca com contorno preto, 2 linhas no máximo, palavra-chave em AMARELO, em 2 partes por fala, altura ~65% da tela. Exemplo: `legendas_v11B_exemplo.ass`.
- Áudio nativo do clipe (nada de TTS), fade 50/80 ms em cada corte, **-14 LUFS**.
- Cobrir/evitar a estrelinha de marca do Vids no canto quando ela aparecer.

### 14.5 Entrega e QA
- Saída: `videos-prontos\teste-pixar\AAAA-MM-DD_pixar_vXX_tema.mp4` + `.txt`. Não postar sem ordem do Yuri.
- QA: quadros de começo/meio/fim de cada clipe (personagem, roupa, tênis, cordão, tela invisível, expressão final certa), duração 35–40 s, -14 LUFS. O Yuri confere a voz e se sobrou música.

### 14.6 Correções do Yuri (26/11 14:00)
- **Toda fala ouvida tem legenda, inclusive a primeira** (no v11B a Clara diz "Davi, vamos embora?" antes do Davi e estava sem legenda). Se um personagem fala algo fora do roteiro, perguntar o texto exato e legendar (no plano.json: parte com "de"/"ate").
- **Mostrar a função de verdade do app, em palavras.** Timer = o do dinossauro: ele come as frutinhas no caminho; quando chega na árvore, o tempo acabou, e a criança já sabe o que vem depois. A fala da criança descreve isso ("o dinossauro come as frutinhas... quando chega na árvore, acabou" / "eu já sei: agora é hora de..."). Antes de escrever o roteiro, olhar a tela real da função em `agentes\\motor\\public\\telas\\`.
- **Pronúncia: Plu-RÁ-li** (força no RÁ). Na fala do prompt escrever "Plurali" + "pronounce the app name as Plu-RÁ-li, stress on the second syllable"; a legenda continua "Pluraly". O Yuri confere a pronúncia antes da montagem final.
- **Tela do app no vídeo = OPÇÃO B (Yuri, 26/11 14:14):** quando a mãe mostra o celular, a montagem faz um corte rápido (~3,5 s): a cena fica desfocada/escurecida e aparece SÓ um iPhone grande no centro com a tela REAL da função do app animada (ex.: o dino comendo as frutinhas até a árvore, tempo descendo); a voz continua; depois volta para a cena. Nunca cobrir rosto. Feito pelo `montar_cortes_rapidos.py` com "corte_tela" no plano.json e as imagens em `telas_iphone\` (iPhone montado a partir de `agentes\motor\public\telas\`). No clipe, o celular da mãe fica de costas para a câmera.
- **O Davi adora dinossauro** (o timer favorito dele é o do dino); dá para usar isso nas falas.
- **Pronúncia APROVADA (Yuri, 26/11 14:45):** escrever "Plurali" na fala + "pronounce the app name as Plu-RÁ-li, stress on the second syllable" no bloco de voz (como no v11B clipe_7_v2/7_v3). Usar sempre assim. A legenda continua "Pluraly".
- **Musiquinha depois da fala:** se sobrar música no fim de um clipe, cortar logo após a última palavra com "fim_max" no plano.json (no v11B: clipe 2, fim_max 7,75).

### 14.7 VÍDEO MODELO FINAL e checklist do próximo vídeo (Yuri, 26/11 15:14: "tá perfeito, é exatamente assim que quero os próximos")
**Modelo:** `videos-prontos\teste-pixar\2026-11-26_pixar_v11B_parquinho_final_v2.mp4` (42 s). Plano da montagem: `plano_v11B.json`. Clipes usados: 1_v3, 2, 3_v2, 4_v6, 5_v3, 6_v2, 7_v3.
Passo a passo para cada vídeo novo (tema e roteiro NOVOS, outra função do app):
1. **Roteiro** (`vXX\roteiro.md`): 7 falas curtas no tom do v8B; clipe 1 com mãe e filho; arco de emoção escrito começo → fim de cada clipe; a função do app explicada em palavras de criança/mãe, olhando antes a tela real em `agentes\motor\public\telas\`; última fala "Que bom que existe o Plurali. Entre na lista de espera, link na bio." Mostrar ao Claude/Yuri antes de gerar.
2. **Projeto novo no Vids** 9:16; referências do Davi (`davi_v8B_referencia.png` + `davi_referencia_clipe1_v3.png`) e da Clara anexadas em TODO clipe; NADA do Davi loiro no projeto.
3. **Clipe 1 primeiro** → Claude confere quadros, Yuri aprova voz/expressão → depois os outros, um por vez.
4. **Cena com o app:** a mãe mostra o celular de costas; nesse clipe deixar Clara e Davi na metade esquerda, câmera parada.
5. **Conferência de cada clipe** (Claude, quadros começo/meio/fim): Davi cacheado e pardo claro (loiro/liso = refazer), crachá liso, 2 tênis azuis, Clara calça azul-marinho, expressão final certa, nenhuma tela visível, nada sem sentido na cena.
6. **Montagem** (Claude): `montar_cortes_rapidos.py` + plano.json: cortes rápidos, título AUTISMO 0–4 s, legenda de TODA fala (inclusive a da mãe no começo), "corte_tela" com o iPhone da tela real do app (fazer as imagens `telas_iphone\` da função do vídeo, como as do dino), "fim_max" onde sobrar música, -14 LUFS.
7. **Yuri ouve** (voz, pronúncia, música) e aprova. Só teste, não postar sem ordem.

### 14.8 REGRA DO YURI (26/11 17:48): toda correção vira regra
Sempre que o Yuri pedir uma alteração num clipe ou vídeo, o Claude grava aqui o TIPO de alteração, para valer nos próximos clipes e vídeos. Lista de correções:
- **Emoção igual do 1º ao último quadro e coerente com a fala** (v12 clipe 1, aprovado como "literalmente perfeito"): se a fala é de incômodo/tristeza, o personagem NÃO começa sorrindo nem animado (no máximo curiosidade contida) e NÃO ri no meio da frase. Prompt: "NOT smiling, NOT excited, NO laughing, NO giggling at any moment"; AVOID: "laughing, giggle, chuckle, smiling, happy expression".
- **O outro personagem reage ao que a criança sente:** quando o Davi sofre, a Clara fica preocupada (sem sorriso) e acolhe (mão no ombro, abraço). Nunca sorriso leve da mãe enquanto o filho sofre.
- **Lugar reconhecível de cara:** mostrar o ambiente pelo que o identifica (ex.: ENTRADA do espaço kids com placa "KIDS" e balões, crianças e luzes ao fundo), não um lugar genérico que pareça parquinho. Texto na cena: só UMA palavra curta e simples (ex.: "KIDS"); frase nunca.
- **Fala natural de criança, sem frase estranha:** preferir "era tanto barulho e tanta luz que eu não aguentei" a "meus ouvidos doeram"; mostrar o excesso de estímulo, não dor física. O Yuri revisa as falas do roteiro antes de gerar.
- **Fala tem que explicar a função do app de forma concreta** (ex.: "o dinossauro come as frutinhas... quando chega na árvore, o parquinho acabou"): dizer O QUE acaba/acontece, nunca só "acabou".

### 14.9 O que aprendemos com o v12 "Autismo e o espaço de brincar" (Yuri, 26/11 21:11: "tá muito fera, pegou tudo certo")
**2º vídeo modelo:** `videos-prontos\teste-pixar\2026-11-26_pixar_v12_espaco-de-brincar.mp4` (41 s). Plano: `plano_v12.json`. Clipes: 1_v3, 2, 3_v2, 4, 5, 6, 7.
- **Roteiro em tabela para o Yuri ANTES de gerar** (quem/cena · emoção começo→fim · fala). Ele ajusta o tema e as falas na tabela (ex.: trocou "mercado" por "lugar de brincar com sala sensorial e abafador") e isso economiza crédito. Só gerar depois do "aprovado".
- **A virada mostra o lugar BOM de verdade**, concreto e fofo (sala sensorial com tubos de bolhas, almofadas, luz suave), e um objeto que a criança passa a usar (abafador azul) e que aparece em todos os clipes seguintes (no pescoço no final). A dor e a solução acontecem no mesmo tipo de lugar.
- **Texto na cena funciona se for UMA palavra grande e simples** (placa "KIDS" saiu perfeita). O título "AUTISMO E..." no FFmpeg fica logo abaixo e não briga com a placa.
- **Conferência de cada clipe com quadros a cada ~2 s, não só começo/meio/fim:** o sorriso errado do clipe 3 aparecia só perto dos 6 s. Reprovar na hora e pedir o mesmo clipe com "sad for the WHOLE clip".
- **Voz que não está no roteiro:** se aparecer fala/voz extra que não dá para identificar, cortar antes dela ("fim_max") em vez de deixar sem legenda; avisar o Yuri, que confirma o texto se quiser manter.
- **Tela do app com uma só imagem** (sem animação, como Lugares) também funciona no "corte_tela": iPhone parado ~3,5 s enquanto a mãe fala da função (imagens em `telas_iphone_lugares\`). Para cada função nova, montar o iPhone a partir da tela real em `agentes\motor\public\telas\`.
- **Ordem de trabalho que deu certo:** roteiro aprovado → clipe 1 (Yuri ajusta até "perfeito") → clipes 2–7 em lote com as lições do clipe 1 → Claude confere tudo e manda refazer só o que falhar → Claude monta e entrega. Cada pedido de ajuste do Yuri vira linha na 14.8.

### 14.10 O que aprendemos com o v13 "Autismo e o esforço que ninguém vê" (Yuri, 01/12 18:31: "muito bom, perfeito")
**3º vídeo modelo:** `videos-prontos\teste-pixar\2026-12-01_pixar_v13_esforco-que-ninguem-ve.mp4` (46,5 s). Plano: `plano_v13.json`. Função: Estrelas e recompensas (iPhone em `telas_iphone_estrelas\`). Clipes: 1, 2, 3_v2, 4, 5, 6, 7 (6 saíram certos de primeira; só o 3 foi refeito).
- **REGRA (Yuri, 01/12): SEMPRE tirar a estrelinha de marca do Vids do canto inferior direito, em TODOS os clipes.** Está no `montar_cortes_rapidos.py` (cópia atual: `montar_cortes_rapidos_v13.py`): filtro `delogo=x=855:y=1695:w=90:h=90` logo depois do scale, nos dois ramos (clipe normal e clipe com corte_tela). Conferir um quadro do canto depois de montar.
- **Sorriso só quando faz sentido com a fala (Yuri, 01/12).** Não é "nunca sorrir": sorriso é bem-vindo em fala de alívio, carinho ou alegria (clipes 5 a 7). Em fala de culpa, cansaço ou dor (ex.: a Clara lembrando que só corrigia o filho), sorriso é erro. O clipe de memória/culpa da mãe (clipe 3) saiu com sorriso no v12 e de novo no v13: já pedir de primeira "tired, regretful, a little sad for the WHOLE clip, NOT smiling at any moment, NO smirk" e AVOID "smiling, smirk".
- **Limite diário do Vids:** bateu em torno de 35 gerações num dia (aviso "Você atingiu seu limite para gerar conteúdo no Vids", HTTP 429). Voltou depois de alguns dias. Quando aparecer, o OpenBot para só o 3D e avisa; não comprar nada.
- **A fábrica 2D e o 3D são fábricas distintas e rodam juntas.** Uma ordem antiga de pausar o 3D foi desfeita pelo Yuri em 29/11: não parar a 2D ao rodar o 3D, e vice-versa.
- **O `do_claude.md` é sobrescrito pelas outras rotinas do OpenBot.** Para o 3D, a ordem vale nos arquivos `ORDEM_vXX_*.md` em `novo-agente-pixar\`; mandar o BIG BOSS lê-los (e não confiar no do_claude.md).
- **Duração:** com falas longas nos clipes 5 e 7 o vídeo passou de 45 s. Se quiser ~40 s, encurtar essas frases no roteiro antes de gerar.
- **Cena de memória da mãe** (clipe 3) e **corte do iPhone** (clipe 5) funcionam do mesmo jeito dos modelos anteriores: celular de costas na cena, tela real no corte.

### 14.11 v14 "Autismo e o que vem depois" e v15 "Autismo e todos na mesma página" (Yuri, 03/12: "mais do que aprovado")
**4º e 5º vídeos modelo:** `videos-prontos\teste-pixar\2026-12-01_pixar_v14_o-que-vem-depois.mp4` (38,5 s, Rotina visual) e `2026-12-03_pixar_v15_todos-na-mesma-pagina.mp4` (40 s, Avisos da família). Planos: `plano_v14.json`, `plano_v15.json`. iPhones: `telas_iphone_rotina\`, `telas_iphone_avisos\` (tela real de Avisos com Davi, Clara, Vó, Pai). Roteiro/prompts: `v15\roteiro.md`, `v15\prompts.md`. Fechamento fixo: "Comenta EU QUERO que a gente te manda o link da lista de espera." Quem responde os comentários "EU QUERO" é o próprio Yuri.
- **Palavra repetida pelo Vids** (v14 clipe 4, "visual" 2x): o Claude não ouve áudio, o Yuri avisa e o clipe é refeito (v2). Prompt: "Speak the line exactly ONCE... no repeated words, no stutter".
- **Ruído solto depois da fala (hum, respiração):** boca fechada = não é fala. Cortar com `fim_max` (v14 clipe 4; v15 clipes 2, 4, 6, 7). Conferir com zoom na boca + RMS a cada 0,1 s.
- **Personagens novos sem imagem de referência (v15):** descrever em texto fixo, com a Clara só como âncora de estilo; UM personagem novo por clipe. O quadro do clipe aprovado vira a ficha em `referencias\personagens\` (pai_v15.png, vo_v15.png, terapeuta_v15.png; ainda por salvar).
  - Pai: pele marrom média, cabelo preto curto, barba curta aparada, suéter bordô sobre gola branca, jeans escuro.
  - Vó: ~65, cabelo cacheado curto prateado, óculos finos redondos, cardigã lilás sobre blusa creme, colar de pérolas, saia bege.
  - Terapeuta: ~30, pele clara com sardas, cabelo ruivo-escuro em coque baixo, sem óculos, blusa pêssego, calça branca, crachá liso em cordão branco.
- **Fala de preocupação/culpa (terapeuta, clipe 3):** sorriso saiu e foi refeito. Pedir "corners of the mouth level or DOWN, NO closed-mouth smile".
- **Roteiro v15:** 1 Davi+Clara (cozinha, noite) "Cada pessoa que cuida de mim faz de um jeito..." · 2 Pai (prato vazio) "...a vó achou que fui eu, e ele ficou sem." · 3 Terapeuta (meta que não chegava em casa) · 4 Davi+Clara no sofá "Aí a mamãe achou os avisos da família do Plurali." · 5 Clara de costas com celular, casal na metade esquerda + corte_tela · 6 Vó na poltrona "Agora eu vejo o que ele já fez e sei o que falta." · 7 Davi para a câmera + fechamento.
- **Tela do app:** iPhone montado da tela real, nomes adaptados ao roteiro; conferir máscara dos avatares e faixas. Só citar na fala quem aparece na tela (a terapeuta não aparece nos Avisos; Yuri aprovou assim).
- **Crédito do Vids:** ~35 gerações/dia; v15 usou 8 (7 + 1 refeito). Roteiro aprovado antes de gerar economiza crédito.
- **Próximo vídeo:** timer do dino no formato novo ("Autismo e a hora de desligar a TV").

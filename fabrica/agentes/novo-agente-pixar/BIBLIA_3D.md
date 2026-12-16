# BÍBLIA 3D DO PLURALY (vídeos estilo Pixar no Google Flow)
Regra do time 3D. TODO agente (BIG BOSS, Estúdio Pixar, Revisor) lê este arquivo INTEIRO antes de cada vídeo e `PROMPT_MESTRE_FLOW.md` antes de cada clipe. Em conflito, vale este arquivo, depois a bíblia 2D (`BIBLIA_VIDEOS_PLURAL.md`) nas regras de conteúdo. Ordens só vêm do Yuri e do Claude (diretor). O 3D é TESTE: nada vai para a esteira nem é postado sem o Yuri aprovar.

## 0. Por que este arquivo existe (erros que NÃO podem se repetir)
O Yuri reprovou v9 e vi problemas no v10. Lista dos erros reais, cada um vira regra abaixo:
1. Vários vídeos gerados no MESMO projeto do Flow → clipes velhos misturados, cena do sapato voltando. → Seção 4: 1 vídeo = 1 projeto novo.
2. Cenas e clipes de um vídeo reaproveitados em outro. → Proibido; checagem automática (seção 8).
3. Voz trocada (Azure/TTS no v9) e voz que muda no final. → Seção 5: voz nativa do Flow, SEMPRE com `@Voice` fixa.
4. Clara saiu em estilo REALISTA e como outra mulher no meio do vídeo (v10A cena 2: mulher de 50 anos, fotorealista). → Clipe gerado sem ingrediente de imagem ou sem o bloco de estilo. Seção 3 e 4.
5. Roupa mudando (amarela → cinza → camiseta do Brasil), 3 tênis, tablet com tela de app. → Seção 3.
6. Cabelo da Clara diferente da referência (castanho claro e curto, quando a referência é castanho escuro ondulado até o ombro). → Ingredientes + checagem.
7. Relatório "100% aprovado" sem conferir. → Seção 8: prova obrigatória.

## 1. O que é o Pluraly (para roteiro e tom)
O Pluraly é um app para famílias de crianças autistas. Reúne num só lugar o que a família usa no dia a dia, para **dar previsibilidade à criança e tranquilidade a quem cuida**. Público: mães, pais e cuidadores no Brasil. Duas áreas: do adulto e **modo criança** (uma etapa por vez, imagens grandes e voz). Essencial grátis, sem anúncios, design calmo (céu azul, estrelinha Lumi lilás). **Estágio: pré-lançamento. Chamada: "Entre na lista de espera, link na bio."** Nunca dizer que já dá para baixar. Nunca citar preço, plano, equipe, números internos.
Funções (uma por vídeo): rotina visual, modo criança, timer visual (aviso antes do fim), emoções, gatilhos e crises, diário, escada dos alimentos, lugares acolhedores, comunidade anônima, agenda de terapias, histórias sociais, estrelas, contagem de evento, cartões que falam, avisos da família, "para você" (cuidar de quem cuida).
Tema → função: sair do parquinho / desligar a TV / esperar = **timer visual**; loja lotada / lugar barulhento = **lugares acolhedores**; sair de casa / manhã = rotina visual; crise = gatilhos e crises; dizer o que sente = emoções.
No vídeo 3D a TELA do app **NUNCA aparece** (sem tablet, sem tela visível). A função é falada pelo personagem; quando a fala pede, a mãe mostra o celular de costas para a câmera (ver 14.3).

## 2. O que queremos transmitir
Acolhimento, realismo emocional, sem romantizar ("mãe guerreira" NÃO), sem pena, sem culpa na criança nem na mãe. A mãe se vê na cena nos primeiros 3 segundos. Fofo e sincero: o Davi (6 anos) fala de si em 1ª pessoa, doce, curto, concreto ("minha cabeça ficou muito barulhenta", "eu só preciso saber o que vem"). A Clara (mãe) fala calma, humana. Nunca "seu filho autista", nunca "você, mãe de autista" (regra do Meta). Falar em 1ª pessoa ou 3ª. Sem diagnóstico, sem conselho médico, sem prometer resultado. Referência de tom aprovada pelo Yuri: **o vídeo v8B do Davi**.
Palavras proibidas: doença, cura, sofre de autismo, tratar o autismo, "normal" como oposto, anjo azul.

## 3. Estilo visual (inegociável)
Animação 3D de longa-metragem no estilo Pixar/Disney moderno: personagens CGI estilizados, cabeça grande, olhos grandes e expressivos, nariz pequeno, bochechas macias, pele lisa estilizada, cabelo em mechas macias, luz quente e suave, profundidade de campo, cores quentes saturadas, cenário detalhado e aconchegante. **NUNCA fotorrealista, NUNCA pessoa real, NUNCA live action.** Estilo igual do primeiro ao último quadro.
Referências de estilo (nossas, aprovadas): pasta `referencias/estilo-aprovado/` (ex.: davi_v10B_s1_ok.png). Exemplos do que NÃO fazer: pasta `referencias/NAO-FAZER/` (Clara realista). Não baixar nem usar imagens de filmes da Pixar/Disney (direitos): a referência de estilo são os NOSSOS frames aprovados.
**Personagens fixos (bíblia de personagens):**
- **DAVI**, 6 anos, menino autista (Yuri 25/11 19:55: VOLTA o Davi do v8B; referência `referencias/personagens/davi_v8B_referencia.png`): pele clara-morena (parda clara), cabelo castanho-escuro enrolado/ondulado solto, olhos grandes castanho-escuros, rosto fofo. Roupa ÚNICA: camiseta amarela com UMA estrela pequena dourada lisa (sem carinha) no lado esquerdo do peito, cordão de girassol no pescoço, bermuda jeans azul, tênis azul e branco (UM par, 2 tênis, nos pés). Nenhum outro calçado na imagem. Mochila preta só quando a cena for de saída/escola.
- **CLARA**, mãe, ~30 anos: pele parda clara, cabelo castanho-ESCURO ondulado até os ombros, olhos castanhos calorosos, rosto suave. Roupa ÚNICA: cardigã verde de tricô sobre camiseta branca lisa, calça azul-marinho.
- Roupa e cabelo NUNCA mudam entre cenas, nem entre vídeos.
- Referências de imagem (ingredientes): `referencias/personagens/`. Ver seção 4 para preparar o conjunto completo.
**Proibido na imagem:** tablet, celular com tela, tela de TV com texto, texto na imagem, logo, marca d'água, legendas geradas pelo modelo (a legenda é feita depois, por nós), duplicação de objetos, mãos deformadas, mais de 2 tênis, troca de roupa, tela dividida, colagem, faixas pretas.
**Enquadramento:** vertical 9:16, plano médio-fechado (cabeça até meio do peito), UM plano contínuo, UM cenário, câmera fixa ou push-in lento. Tela cheia 1080x1920.

## 4. Como produzir no Google Flow (pesquisado e confirmado na ajuda oficial do Flow)
Fonte: Ajuda do Flow ("Create videos in Flow"), guia de prompts do Veo 3.1 e boas práticas do Veo.
**4.1 Um vídeo = UM PROJETO NOVO no Flow.** v10A e v10B em projetos separados, nome claro ("AAAA-MM-DD Clara loja lotada"). Abrir o projeto e conferir que a galeria está VAZIA. Nunca gerar em projeto antigo. Anotar nome e URL no relatório.
**4.2 Modelo:** o que o Estúdio já usa (Omni Flash / Veo 3.1), modo **Video > Ingredients** em TODO clipe. NUNCA gerar só por texto: texto puro foi o que gerou a Clara realista.
**4.3 Preparar os INGREDIENTES (uma vez por projeto, as mesmas imagens sempre):**
 - Para cada personagem, imagens de referência limpas: fundo liso/neutro, personagem inteiro bem visível, mesma luz e mesmo estilo entre as imagens (a ajuda do Flow diz que "look and feel" consistente entre ingredientes melhora a mistura). Conjunto por personagem (até 3 imagens por clipe): (a) rosto e busto de frente, (b) corpo inteiro de frente mostrando roupa completa e sapatos, (c) ¾ de perfil.
 - Base já existente: `referencias/personagens/clara_ingrediente_base.jpg` e `davi_ingrediente_base.jpg`. Gerar as outras posições a partir delas (ex.: Nano Banana Pro, no próprio Flow/Gemini, com a base como entrada: "same character, full body, plain light-grey background, front view") e SALVAR em `referencias/personagens/` com nomes fixos: `clara_busto.png`, `clara_corpo.png`, `clara_3q.png`, `davi_busto.png`, `davi_corpo.png`, `davi_3q.png`. Aprovar o conjunto (mesmo cabelo, mesma roupa, só 2 tênis) ANTES de gerar clipes.
 - Subir as MESMAS imagens em cada projeto novo (mesmos nomes). No prompt, citar o ingrediente com `@nome`. O texto do prompt deve COMPLEMENTAR as imagens, nunca contradizê-las (ex.: não escrever cabelo claro se a imagem tem cabelo escuro).
 - Cenário: pode usar 1 imagem de cenário como 3º ingrediente (uma por clipe), sem pessoas extras.
**4.4 VOZ: a ferramenta certa existe no Flow.** Voz nativa do Flow, com **Voices** (modelo Omni Flash): Video > Ingredients > Add > Voices → escolher voz base, dar nome ("Davi Pluraly", "Clara Pluraly"), descrever a performance, opcional texto de exemplo (prévia de 8 s), "Sync and Save New Voice". Depois, em TODO clipe com fala, citar no prompt `@Voice: Davi Pluraly` (ou `@Voice: Clara Pluraly`). Isso mantém a MESMA voz em todos os clipes, inclusive o do final do Pluraly (era o que mudava). Só funciona em gerações com ingredientes.
 - Escolher a voz base mais parecida com a do Davi do v8B (infantil, doce, fofa) e da Clara calma e natural. **Prova de voz:** gerar 1 amostra de cada e entregar ao Yuri ouvir e aprovar ANTES de gerar o resto. Depois de aprovada, TRAVAR (nunca trocar de voz no meio do vídeo nem entre vídeos).
 - Pronúncia: Pluraly = "Plu-rá-li". Se o Flow errar, testar "Plurali" na fala (a legenda continua "Pluraly").
**4.5 Gerar 1 clipe por cena (~8 s):** cada clipe = ingredientes (@personagem + @cenário opcional) + `@Voice` + prompt completo de `PROMPT_MESTRE_FLOW.md`. Gerar, conferir com a lista da seção 8 e SÓ ENTÃO aceitar. Clipe ruim: descartar e regenerar o clipe (não montar). Gerar 2 opções por cena se for barato e escolher a melhor.
**4.6 Montagem (local, ffmpeg):** juntar na ordem, normalizar a -14 LUFS, legendas .ass grandes (branco, contorno escuro, palavra-chave em amarelo, 2 linhas no máximo, altura ~65%, dentro da zona segura: nada nos 250 px de cima, 480 px de baixo, 150 px da direita), upscale para 1080x1920. Sem tela de app e sem outro final: o último clipe é o personagem falando a chamada. Preservar o áudio nativo do Flow (nada de TTS).

## 5. Roteiro (formato 3D)
- 7 clipes de ~8 s (≈50-56 s). 1 fala curta por clipe (até ~20 palavras).
- Estrutura: gancho sensorial/emocional (0-5 s, a mãe se vê) → o que sente → o que acontece → virada: o que ajuda (a função do app, FALADA, sem aparecer tela) → ganho → chamada.
- Chamada final (último clipe, o personagem olha para a câmera): "Que bom que existe o Pluraly. Entre na lista de espera, link na bio." Sem "peça pra minha mãe", sem terceiros.
- Tom do v8B: 1ª pessoa, frases curtas e concretas, sensoriais. Nada de aula, jargão ("transição", "previsibilidade"), nem texto longo.
- Cada vídeo tem tema, gancho e roteiro NOVOS e COMPLETOS (nunca colar frase em roteiro velho). Não repetir tema em menos de 10 dias. Funções diferentes entre vídeos seguidos.
- Fatos sobre autismo só com fonte (base científica do Pluraly ou fontes oficiais); sem números não registrados.
- Arquivo de cada vídeo: `agentes/novo-agente-pixar/vXX/roteiro.md` (fala por clipe + cenário + @ingredientes usados) e `prompts.md` (o prompt EXATO colado em cada clipe).

## 6. Texto do post (.txt)
Gancho em 1 frase, 1 frase útil, "Entre na lista de espera, link na bio.", até 5 hashtags. SEM a linha "(Vídeo com recursos gerados por IA)" (a marca de IA é feita no Buffer).

## 7. Pasta e arquivos (tudo aqui, sempre)
`agentes\novo-agente-pixar\`: `BIBLIA_3D.md` (este), `PROMPT_MESTRE_FLOW.md`, `referencias\personagens\` (ingredientes), `referencias\estilo-aprovado\`, `referencias\NAO-FAZER\`, e uma pasta por vídeo (`v10A\`, `v10B\`, depois `v11A\`...) com `roteiro.md`, `prompts.md`, `clipes\`, `frames_qa\`, `relatorio_qa.md`. Saída final: `videos-prontos\teste-pixar\AAAA-MM-DD_pixar_<id>_<tema>.mp4` + `.txt`.
Telas e Lumi do app existem em `agentes\motor\public\telas\` e `agentes\personagens\` (NÃO usar no 3D; só se o Yuri pedir cartão final).

## 8. QA obrigatório (o Revisor só libera com TUDO "sim" e com prova)
Por clipe (antes de aceitar): 1) é CARTOON 3D estilizado, não realista? 2) mesmo rosto da referência? 3) cabelo = castanho-escuro ondulado (Clara) / cacheado curto (Davi)? 4) mesma roupa única? 5) 2 tênis, sem calçado extra? 6) sem tablet/celular/tela/texto/logo? 7) tela cheia, um plano, um cenário? 8) boca sincronizada com a fala, em pt-BR? 9) voz igual à aprovada (@Voice)?
Por vídeo (antes de me avisar): 
 a) **Novidade:** script que compara hash perceptual de 1 quadro por segundo do vídeo novo contra TODOS os vídeos antigos de `teste-pixar\` e das pastas v3–v9; nenhum quadro pode repetir. Salvar o resultado em `relatorio_qa.md`.
 b) **Estilo:** 16 quadros espalhados (inclui meio e fim) em uma folha de contato, descritos um a um; qualquer quadro realista, com outro rosto ou outra roupa reprova o vídeo.
 c) **Voz:** pitch médio e brilho do 1º vs último clipe (e de cada clipe), lado a lado; diferença grande = regenerar.
 d) **Sincronia/áudio:** sem silêncio digital, -14 LUFS, legenda no tempo da fala.
 e) **Projeto:** nome e URL do projeto novo do Flow e nº de clipes gerados nele (deve ser só os do vídeo).
 f) Lista dos prompts usados e dos ingredientes (`prompts.md`).
O Claude confere os quadros e o `relatorio_qa.md` antes de mostrar ao Yuri e devolve se achar reaproveitamento, realismo ou voz trocada. Declarar "100% aprovado" sem a prova é falha do time.

## 9. Créditos e travas
Poucos créditos: 1 clipe por cena (2 se necessário), regenerar só o clipe ruim. Se o Flow pedir plano pago ou acabar o crédito: PARAR e avisar em `canal\para_claude.md`. Nunca digitar senha nem comprar nada.

## 10. Canal
Recados ao Claude em `canal\para_claude.md` (sempre acrescentar no fim, com data, hora e agente). Antes de cada etapa, ler `canal\do_claude.md`.

## 11. Novas Regras Estruturais (Atualização 15:25)
1. **Clipe 1 SEMPRE com a Dupla no Quadro:**
   - Todo vídeo 3D Pixar inicia obrigatoriamente no clipe 1 com Clara (mãe) e Davi (criança) juntos no mesmo enquadramento, estabelecendo o vínculo e a identificação imediata.
2. **Cordão de Girassol Obrigatório no Davi:**
   - Em TODOS os clipes em que o Davi aparece, ele deve estar usando o cordão de girassol (fita verde com girassóis amarelos estampados no pescoço/peito).
   - As imagens canônicas de ingredientes de referência do Davi (eferencias/personagens/davi_*) devem conter o cordão de girassol já incorporado antes da geração.
3. **Título 'AUTISMO E ...' Exclusivo no FFmpeg:**
   - É proibido solicitar ao Google Flow ou embutir no prompt qualquer título, headline ou texto de abertura na imagem.
   - O título ('AUTISMO E O PARQUINHO', 'AUTISMO E A LOJA LOTADA', etc.) é inserido 100% na pós-produção local via FFmpeg/legenda padronizada.
4. **Fidelidade Rigorosa de Figurino e Anatomia:**
   - **Davi:** Camiseta amarela com estrela lisa (proibido estrela com olhos/carinha); bermuda jeans azul (proibido calça comprida); exatamente 2 tênis azul/branco nos pés; cordão de girassol.
   - **Clara:** Cabelo castanho-escuro ondulado na altura dos ombros em todos os clipes (proibido cabelo claro ou corte chanel curto); cardigã verde de tricô sobre camiseta branca.
5. **Isolamento Absoluto da Galeria do Flow:**
   - Qualquer projeto que contiver clipes alheios na galeria (caligrafia, café latte, pessoas realistas) deve ser imediatamente abandonado.
   - Todo vídeo exige galeria 100% virgem e vazia, sem reaproveitamento de nada.


## 12. EXPRESSÕES (Yuri, 25/11 19:55)
O rosto do personagem tem que mostrar o que ele SENTE na fala de cada clipe. Ex.: ter que sair do balanço = bravo/emburrado, testa franzida, beicinho, braços cruzados ou segurando forte a corrente; não sorrir. Calmo = rosto relaxado. Final = sorriso. Escrever a emoção e a expressão no bloco SCENE de cada clipe, e conferir nos quadros.

## 13. DIRETRIZES NOVAS (Yuri, 26/11 01:44) — valem para todo vídeo 3D
1. **Cortes rápidos:** nada de tempo parado. Na montagem, cada clipe é cortado no início da fala (no máximo 0,2 s antes) e logo depois do fim da fala (no máximo 0,4 s depois). Vídeo final fica ~35–45 s, não 70 s.
2. **SEM MÚSICA em nenhum clipe.** Só voz e um ambiente bem baixo. Se aparecer qualquer musiquinha (mesmo curta), o clipe é reprovado e regenerado. No prompt: "no music at any moment, no background music, no jingle, no melody; only the spoken line and very quiet ambient sound".
3. **Gestos com sentido** (ATUALIZADO 26/11 02:10: o timer é no CELULAR. A mãe pode segurar e mostrar um celular para a criança, com a TELA VIRADA para a criança e de costas para a câmera: só se vê a parte de trás do celular. Nunca tela visível. Ampulheta NÃO.): todo gesto tem de corresponder à fala. Se a fala diz que a mãe "mostra" o tempo, ela mostra o CELULAR de costas para a câmera, nunca uma mão vazia. Proibido gesto aleatório. Continua proibido tablet e qualquer tela visível.
4. **Expressão de acordo com a fala, frase por frase:** antes de gerar, escrever no roteiro.md, para cada clipe, qual emoção a frase pede (séria, triste, cansada, aliviada, feliz) e colocar no prompt "NOT smiling, NOT laughing" quando a fala for séria/triste. Fala sobre dificuldade = rosto sério; só sorri quando a fala é de alívio/alegria. Risada só se a fala for engraçada.
5. QA: conferir quadro do meio e do fim de cada clipe contra a emoção escrita. Expressão errada = regenerar.

---
## 14. PADRÃO APROVADO — v11B "Autismo e a hora de sair do parquinho" (Yuri, 26/11 13:52: "é exatamente isso que eu quero")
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

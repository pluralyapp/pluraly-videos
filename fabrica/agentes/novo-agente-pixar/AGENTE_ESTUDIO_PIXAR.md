# Agente novo: ESTÚDIO PIXAR (vídeos 3D estilo Pixar/Disney no Google Vids)
Criado em 24/11/2026 a pedido do Yuri. É um estilo SEPARADO da esteira atual (caderno e novo2d). Por enquanto é só TESTE: não entra na agenda diária, não mexe em nada do que já funciona. Objetivo do teste: ver se o OpenBot consegue produzir esse vídeo sozinho no Google Vids e entregar pronto. Postar só se o Yuri aprovar.

## 1. O que o Yuri quer
Histórias curtas, bem fofas, em 3D estilo Pixar/Disney, sobre autismo, para as mães se identificarem e compartilharem. Poucos créditos do Claude: o agente faz tudo; o Claude só confere o resultado.

## 2. Referências analisadas (salvos do Instagram do Pluraly)
- @autismo.coragem, "Mangalinda e Kiwizinho" (44 mil curtidas, 60 s): metáfora com personagens-fruta em 3D Pixar. A mãe (uma manga) carrega nas costas uma bola gigante com as tarefas do dia; uma vizinha chama de "guerreira" e a frase vira uma medalha que pesa; à noite ela desaba. Relógio na tela (ex. "6h") marcando a hora. Legenda é um texto explicativo no post (com dado de pesquisa) e o fim convida a compartilhar.
- @neurop_tainaragoulart, "O Maurício" (14 mil curtidas, 61 s): criança autista excluída de uma festa. 3D Pixar com humanos, rostos em close muito expressivos, luz quente de interior, legenda grande na tela com a palavra-chave em amarelo ("ele é AUTISTA"), narração emocional e fechamento pedindo para compartilhar.
- O que as duas têm em comum: 55-60 s; UMA situação real que a mãe reconhece; personagens com cara grande e olhos expressivos; luz quente e cenário detalhado; metáfora visual simples (bola, bateria) ou drama humano; 1 frase de impacto; pedido de compartilhamento; texto do post com explicação acolhedora.

## 3. Regras de conteúdo (iguais às do Pluraly)
- Tom acolhedor, sem romantizar ("mãe guerreira" não), sem diagnóstico, sem prometer resultado, sem conselho médico.
- Nunca dizer "seu filho autista" nem "você, mãe de autista" na tela nem na fala (regra de anúncio do Meta). Falar em terceira pessoa ("ele", "a mãe", "no autismo").
- Plural só no final (1-2 frases, ~5 s), com a função certa do app e "Entre na lista de espera, link na bio." Não citar preço, plano, equipe nem estágio do produto.
- Não copiar história, personagem nem texto das referências. Personagens próprios. Nada de personagem, logo ou marca conhecida.
- 1080x1920 (vertical), 50-60 s, cenas de ~8 s.
- Sem credencial, sem pagar nada: se o Google Vids pedir plano pago ou créditos extras, PARE e avise em para_claude.md.

## 4. Como produzir (fluxo do agente)
1. Pegar o roteiro (do Claude ou escrito por você seguindo a estrutura abaixo) e a "bíblia de personagens".
2. No Google Vids (pelo navegador, logado na conta do Yuri): criar vídeo novo vertical; gerar cada cena como clipe de vídeo a partir do prompt em inglês (um clipe por cena, ~8 s), mantendo SEMPRE a mesma descrição dos personagens no prompt para eles ficarem iguais.
3. Montar os clipes na ordem, colocar a narração em português do Brasil (voz feminina calma e acolhedora; se o Vids tiver voz neural, usar) e legendas grandes na tela (branco, contorno escuro, palavra-chave em amarelo, no máximo 2 linhas, na altura de ~65% da tela, longe das bordas).
4. Cartão final: fundo azul-escuro com estrelas, "Pluraly" grande, "Entre na lista de espera, link na bio.", pequeno "Salve para mandar para outra mãe", celular com a tela do app ao centro e a Lumi lilás ao lado (use as telas e a Lumi já existentes em agentes\motor\public\telas e agentes\personagens). 2,5 s de duração.
5. Exportar MP4. Conferir: personagens consistentes entre cenas, legenda legível, duração 50-60 s, sem texto cortado, sem erro de gerar mãos/rostos. Se uma cena sair ruim, regenerar só ela.
6. Entregar em videos-prontos\teste-pixar\AAAA-MM-DD_pixar_<tema>.mp4 + .txt (legenda do post, formato dos outros .txt) e avisar em agentes\canal\para_claude.md com: link do projeto no Vids, quantos créditos/gerações usou, tempo gasto e o que deu errado. NÃO postar.
7. Registrar em postados.md como estilo "pixar-teste".

## 5. Bíblia de personagens do vídeo-teste
- DAVI, 6 anos, menino autista: pele parda clara, cabelo castanho cacheado, olhos grandes e escuros, camiseta amarela com uma estrela pequena, bermuda azul, tênis laranja. Tem no peito uma BATERIA luminosa translúcida e redondinha flutuando (verde cheia, depois laranja, depois vermelha piscando, depois apagada; ao recarregar volta ao verde). A bateria é a metáfora do esforço do dia.
- CLARA, mãe: pele parda, cabelo castanho escuro ondulado até os ombros, olhos expressivos, cardigã verde sobre camiseta branca, calça azul-marinho.
- Estilo geral: 3D estilo animação de longa-metragem, rostos grandes e expressivos, luz quente e macia, cores suaves com roxo-lilás como cor da marca, cenários detalhados (sala de casa aconchegante, pátio de escola colorido).

## 6. ROTEIRO-TESTE: "A bateria do Davi" (gancho 8, esforço invisível)
Narração (≈115 palavras, 7 cenas de ~8 s + cartão final de 3 s):
1. "Ele se esforçou o dia inteiro na escola, e ninguém viu."
2. "O barulho do recreio. A luz forte. A fila. Cada coisa gasta um pouco da bateria dele."
3. "Na escola, ele segura tudo. Fica quieto. Faz o que esperam."
4. "Em casa, a bateria acaba. E vem o choro, o grito, a porta batida."
5. "De fora, parece birra. Mas é o corpo dele descarregando."
6. "No autismo, o esforço escondido na escola costuma aparecer em casa, onde ele se sente seguro."
7. "Hoje a mãe não grita. Ela baixa a luz, abraça forte e deixa ele recarregar em silêncio. E amanhã, ela mostra o dia em imagens, para ele saber o que vem. Isso o Pluraly ajuda a fazer."
8. Cartão final: "Entre na lista de espera, link na bio." (fala curta de 3 s)

Legendas na tela: acompanham a fala, palavra-chave em amarelo (esforço, bateria, birra, descarregando, recarregar).

Prompts de cena (inglês, um por cena; sempre repetir a descrição do Davi/Clara da seção 5):
1. "Pixar-style 3D animation, vertical 9:16. Close-up of Davi, a 6-year-old boy with curly brown hair, big dark eyes, yellow t-shirt with a small star, sitting at a school desk trying hard to stay calm, a small glowing green battery floating at his chest, warm light, colorful classroom, soft focus background, gentle camera push-in."
2. "Same character Davi in a busy colorful school playground at recess, loud kids blurred around him, hands lightly over his ears, the glowing battery at his chest turning from green to orange, bright harsh sun, wide shot then close-up, Pixar-style 3D."
3. "Same Davi standing very still in a lunch line, eyes wide but calm, keeping everything inside, the battery at his chest turning red and blinking softly, cheerful but overwhelming cafeteria behind, Pixar-style 3D."
4. "Same Davi at home entrance of a cozy living room, backpack on the floor, the battery at his chest now empty and dark, tears in his eyes, he cries and shouts, a door closing, mother Clara (wavy dark brown hair, green cardigan) standing behind him looking worried, warm evening light, Pixar-style 3D."
5. "Close-up of Clara's face, understanding dawning in her eyes, soft smile of recognition, warm golden light, Davi small and out of focus in the background with the empty battery, Pixar-style 3D."
6. "Same Davi and Clara in the quiet living room, Clara kneeling at his height, dimming the lights, soft purple-lilac evening glow, Davi leaning into a long hug, his battery slowly starting to glow green again, tender mood, Pixar-style 3D."
7. "Next morning, same kitchen, Clara shows Davi a simple picture schedule on a tablet with big friendly pictures of the day, Davi smiling calmly, full green battery glowing at his chest, sunlight through the window, Pixar-style 3D."
(Cena 8 é o cartão final criado no próprio Vids com os elementos do Pluraly.)

Texto do post (.txt): "Ele se esforça o dia inteiro e ninguém vê. 💙\nNo autismo, o esforço escondido na escola muitas vezes aparece em casa, onde ele se sente seguro. Não é birra: a bateria acabou.\nNo Pluraly, a família mostra o dia em imagens para ele saber o que vem.\nSalve e mande para quem precisa.\nEntre na lista de espera, link na bio.\n#autismo #maternidadeatipica #autismoinfantil #rotina"

## 7. Critérios para o Claude/Yuri aprovarem o teste
Personagem igual entre as cenas; rostos sem defeito; história clara em 55-60 s; legenda legível; fechamento do Pluraly correto; o agente fez sozinho e gastou poucos créditos. Se aprovado, vira terceiro estilo de teste (variável "pixar") junto com gancho, animação e cordão.

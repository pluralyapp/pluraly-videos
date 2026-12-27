# Lumi explica (formato aprovado pelo Yuri em 22/12/2026)

Regras do Yuri
- **A Lumi é a especialista que AJUDA a criança; ela nunca é a criança.** Quem vive a cena é a criança; a Lumi voa ao lado, explica, consola e entrega a ferramenta.
- Todo episódio tem a cena `intro`: "Eu sou a Lumi, especialista em entender criança autista. Hoje vim ajudar o/a <Nome>." Nunca chamar a Lumi de psicóloga, terapeuta, médica ou profissional.
- **Criança diferente do episódio anterior**, com nome. Personagens: `cachos` (menino, sem nome), `lia`, `caio`, `nina`, `theo` (Théo), `bia`. Ele/ela na narração bate com o desenho.
- **O app só aparece no convite final** (cena `convite`, regra de 22/12). No resto do vídeo, nem tela, nem nome na narração. Às vezes a dica usa uma ideia que o app também tem: timer que mostra o tempo, carinhas de emoção, escada dos alimentos, cartões do que vem depois, registro do que veio antes da crise. A Lumi entrega isso como ferramenta comum.
- Tema bom: um detalhe do dia a dia que muita mãe não percebe e que importa ("o copo azul").
- Voz pt-BR-FranciscaNeural. Vídeo 1080x1920, 60 qps, 50 a 57 s, sem recomprimir.
- "Muita criança autista" ou "tem criança autista que", nunca "todo autista" nem "seu filho autista". Sem promessa, diagnóstico, cura, remédio ou dose. Usar "pode ajudar", "pode ser". Fonte real no campo `base`; número só com fonte conferida na busca.

Estrutura (12 falas): capa (contradição, com "criança autista" na narração) → intro → cena do problema → reacao → balao ("De fora, parece...") → por quê (destaque, pilha, bateria, lupa ou dez) → nome → 1ª dica → 2ª dica → humor → final ("Manda pra quem...", pausa 0.75) → **convite**, sempre a última fala, com este texto: "Te ajudei agora? Eu consigo te ajudar ainda mais no aplicativo. A lista de espera tá no link do perfil." (pausa 1.3). No topo do JSON, `"tela"`: `lumi` (menino) ou `lumi-menina` (menina).

Cenas do motor: capa, intro, fala, troca, compara, reacao, balao, pilha, bateria, lupa, dez, destaque, nome, dica (`um`: true = 1 objeto), timer, escada, carinhas, aviso (3 cartões; `normal`: true; `semSeta`), humor (`gosta`, `fica`), final, convite.
Objetos: copo, som, camiseta, caminho, relogio, coracao, aviaozinho, castelo, tenis, casa, banana, olho, ideia, carro, lapis, tesoura, lua, certo, cabana, lanche, urso, fila, bola, timer. Cores: azul, verde, rosa, amarelo, laranja, lilas, vermelho, cinza, madura.
Copie a sintaxe de um episódio pronto. `gatilho` é uma palavra que existe na `texto` da fala; ela marca a hora em que o desenho entra. Não use nos JSON uma chave chamada `n`, `ini`, `fim` ou `palavras`.
Palavras na tela curtas: título de dica até 22 letras, balão até 20, cartão até 12.

Fazer um episódio
1. `episodios/NNN_tema.json`.
2. `pedido.txt`: 1ª linha comentário com a data, depois `video NNN_tema.json`; push. O GitHub faz em ~3 min e salva em `prontos/` (mp4, txt, _revisao.jpg).
3. Conferir quadros: `python3 ver.py episodios/X.json trabalho/X saida.png` (precisa de playwright) ou tirar quadros do mp4 com ffmpeg, dois por fala. Cabeça da criança e Lumi não cobrem texto, cartão nem o rosto um do outro; nada cortado; desenho combina com a fala.
4. Mudou o texto? Apague `trabalho/NNN_tema` antes, senão a voz antiga é reutilizada.

Feitos: 001 copo azul · 002 cinco minutos · 003 ótimo na escola · 004 não olhou · 005 banana · 006 etiqueta · 007 secador · 008 balançar as mãos · 009 como foi o dia · 010 caminho mudou · 011 corte de cabelo · 012 hora de dormir · 013 festa de aniversário · 014 visita sem avisar
Ideias: o filme que ele sabe de cor; "o não que vira crise"; o cheiro da comida; o abraço que ela não quer; a fila do mercado; o tênis novo; trocar de roupa pro frio ou calor; o dia de chuva (rotina quebrada); a vacina e o dentista; o brinquedo alinhado (ordem); a hora do banho; o sinal da escola; pedir ajuda sem palavras; o irmão que mexe nas coisas dela.

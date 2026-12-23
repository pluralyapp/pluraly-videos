# História (mãe e criança): o estilo antigo com animação nova (22/12/2026)

O roteiro é o mesmo de antes (`fabrica/agentes/roteiros-prontos/NN_tema.md`, 6 passos). O desenho agora é feito pelo motor da Lumi: `historia.py` + `historia.js`.
No `fabrica/pedido.txt`, use `historia NN_tema.md`. Leva cerca de 5 minutos por vídeo, 1080x1920 a 60 qps, com trilha e efeitos. Se o motor novo falhar, a fábrica usa o desenho antigo sozinha.

## Todo roteiro novo termina com este bloco
```
## Animação (JSON)

{"1":[["almoço","prato","verde"]],
 "2":[["mesa","prato","verde"]],
 "3":[["ver","olho","verde","ver"],["cheirar","nariz","verde","cheirar"],["tocar","mao","azul","tocar"]],
 "5":[["degrau","estrela","amarelo"]],
 "clima":{"1":"recusa"}, "semCrianca":[]}
```
(no arquivo, o JSON fica dentro de um bloco ```json)
- Cada item: [palavra que existe naquele passo, objeto, cor, rótulo]. O desenho aparece na hora em que a palavra é falada. Itens na ordem da fala.
- Passo 3: 3 cartões (máximo 4) com rótulo de até 16 letras. Passos 1, 2 e 5: 1 a 3 desenhos no balão, sem rótulo.
- `clima` do passo 1: crise, choro, recusa, cansaco ou calmo. `semCrianca`: passos (1 e/ou 2) em que a mãe está sozinha.
- Objetos: os do LEIA-ME.md e também prato, tablet, papel, estrela, lupa, banho, cama, balaozinho, pessoas, mapa, feliz, bravo, triste, cansado, dente, moeda, nariz, mao.
- Lugares: sala, cozinha, quarto, mercado, parque, carro, consultorio, escola. Frase curta (até 3 palavras) nos passos 1, 2 e 5 vira letreiro.
- Prévia sem voz: `python3 previa.py ../agentes/roteiros-prontos/NN_tema.md saida.png`.

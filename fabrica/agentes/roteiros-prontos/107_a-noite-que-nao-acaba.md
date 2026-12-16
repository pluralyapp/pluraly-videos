# A noite que não acaba

- **Dupla:** c (`LOOKS.mae.c` + `LOOKS.crianca.c`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A HORA DE DORMIR
- **Função do app:** Rotina da noite no modo criança (tela `crianca-rotina`)
- **Céu/horário:** noite, 19:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 112
- **Pronome da criança:** ele
- **Série:** Dores reais 9/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 5 Pergunta nos comentários (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Meia-noite, e ele ainda não dormiu. Banho, pijama, dentes: tudo virou briga.

### 2. O que a mãe sente
No dia seguinte eu estou exausta, e a noite seguinte vai ser igual.

### 3. Por que ajuda (SEM celular)
Problemas de sono são comuns no autismo. E a noite costuma pesar menos quando tem sempre a mesma ordem, com cada passo visível. Porque saber o que vem depois acalma. Sem surpresa, o corpo baixa a guarda.

### 4. O app aparece
Aqui a noite vira uma fila de passos com figura: banho, pijama, história. Ele toca em terminei e ganha uma estrela.

### 5. O ganho dela
Ele sabe o que vem depois. E eu paro de ser a voz que manda.

### 6. Acolhimento e chamada
Uma noite de cada vez. E aí, já tentou isso? Conta aqui nos comentários.

## Texto corrido

Meia-noite, e ele ainda não dormiu. Banho, pijama, dentes: tudo virou briga. No dia seguinte eu estou exausta, e a noite seguinte vai ser igual. Problemas de sono são comuns no autismo. E a noite costuma pesar menos quando tem sempre a mesma ordem, com cada passo visível. Porque saber o que vem depois acalma. Sem surpresa, o corpo baixa a guarda. Aqui a noite vira uma fila de passos com figura: banho, pijama, história. Ele toca em terminei e ganha uma estrela. Ele sabe o que vem depois. E eu paro de ser a voz que manda. Uma noite de cada vez. E aí, já tentou isso? Conta aqui nos comentários.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `quarto` | criança `aflita` de pijama sentada na cama, mãe `cansada` na porta, relógio tarde da noite | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `quarto` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` pose `aponta` mostrando três figuras em fila (banho, pijama, livro) para a criança `calma`; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `quarto` | criança `calma` segurando o celular na altura do peito com a tela virada para a câmera, mãe `calma` ao lado (borda direita até x=930) | tela `crianca-rotina` | Fala do passo 4.
5. Cenário `quarto` | criança `calma` deitada com um livro, mãe `aliviada` sentada ao lado | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Problemas de sono são muito frequentes em crianças autistas (Reynolds & Malow 2011); rotina visual e previsibilidade são práticas com forte evidência (NCAEP 2020). Não dar conselho médico nem sobre suplemento/medicação para dormir. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Meia-noite e ele ainda não dormiu. Banho, pijama, dentes: tudo vira briga.
No Pluraly, a noite vira uma fila de passos com figura, e ele ganha uma estrela.
E aí, já tentou isso? Conta aqui nos comentários.
#autismo #maternidadeatipica #sonoinfantil #rotinavisual

## Tela do app (JSON)

```json
{"print": "telas/crianca-rotina.png"}
```

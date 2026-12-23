# A conta das terapias

- **Dupla:** a (`LOOKS.mae.a` + `LOOKS.crianca.a`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E OS DIREITOS
- **Função do app:** Direitos da família (tela `direito-bpc`)
- **Céu/horário:** noite, 21:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 111
- **Pronome da criança:** ele
- **Série:** Dores reais 14/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Fono, psicólogo, terapia ocupacional. A conta fecha, e a minha renda não fecha com ela.

### 2. O que a mãe sente
Eu já pensei em largar o trabalho. Mas aí a conta piora.

### 3. Por que ajuda (SEM celular)
O que pouca gente conta: existem direitos para famílias de pessoas com deficiência, e o autismo está entre elas. O difícil é saber qual, e por onde começar. Informação certa economiza tempo e angústia.

### 4. O app aparece
Aqui os direitos aparecem em passo a passo: o que é, quem pode pedir e onde fazer o pedido.

### 5. O ganho dela
Eu nem sabia por onde começar. Agora tenho uma lista, e sei o que separar.

### 6. Acolhimento e chamada
Procurar o que é seu não é pedir favor. Siga o perfil, dica nova todo dia.

## Texto corrido

Fono, psicólogo, terapia ocupacional. A conta fecha, e a minha renda não fecha com ela. Eu já pensei em largar o trabalho. Mas aí a conta piora. O que pouca gente conta: existem direitos para famílias de pessoas com deficiência, e o autismo está entre elas. O difícil é saber qual, e por onde começar. Informação certa economiza tempo e angústia. Aqui os direitos aparecem em passo a passo: o que é, quem pode pedir e onde fazer o pedido. Eu nem sabia por onde começar. Agora tenho uma lista, e sei o que separar. Procurar o que é seu não é pedir favor. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `cozinha` | mãe `cansada` à mesa com papéis e uma calculadora, relógio 21:00 | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `cozinha` | zoom suave no rosto da mãe, `aflita` | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` separando documentos em pastas, criança `calma` dormindo no sofá ao fundo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930) | tela `direito-bpc` | Fala do passo 4.
5. Cenário `cozinha` | mãe `aliviada` com uma pasta organizada na mão | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Informação sobre direitos ajuda a família a acessar benefícios; NÃO narrar valores, NÃO narrar números de leis, NÃO prometer aprovação (cada pedido é analisado pelo órgão). Dizer só: o app mostra o passo a passo e onde pedir. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

A conta das terapias não fecha com a renda.
No Pluraly, os direitos aparecem em passo a passo, com onde fazer o pedido.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #direitosdoautista #inclusaofinanceira

## Tela do app (JSON)

```json
{"print": "telas/direito-bpc.png"}
```

## Animação (JSON)

```json
{"1": [["Fono", "balaozinho", "azul"], ["conta", "moeda"]], "2": [["conta", "moeda"]], "3": [["direitos", "papel", "azul", "tem direitos"], ["começar", "caminho", "verde", "por onde ir"], ["tempo", "relogio", "laranja", "economiza tempo"]], "5": [["lista", "papel", "verde"]]}
```

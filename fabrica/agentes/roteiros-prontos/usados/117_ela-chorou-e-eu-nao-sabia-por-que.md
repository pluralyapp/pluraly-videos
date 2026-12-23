# Ela chorou e eu não sabia por quê

- **Dupla:** b (`LOOKS.mae.b` + `LOOKS.crianca.b`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E OS SENTIMENTOS
- **Função do app:** Como estou, emoções (tela `emocoes`)
- **Céu/horário:** dia, tarde
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 100
- **Pronome da criança:** ela
- **Fechamento:** 5 Pergunta nos comentários (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
No parque, ela jogou a sandália longe e gritou. De repente, sem aviso.

### 2. O que a mãe sente
Eu perguntei o que foi, e ela só chorou. E eu sem saber o que ela sente.

### 3. Por que ajuda (SEM celular)
Dizer o que sente é difícil para muitas crianças. Um rostinho para apontar já ajuda. Porque é mais fácil mostrar do que explicar, e sentir que alguém entendeu também acalma.

### 4. O app aparece
Aqui ela escolhe o rostinho de como está. É só apontar.

### 5. O ganho dela
Hoje ela apontou o rostinho de bravo. E eu pude dizer: tudo bem, vamos respirar juntas.

### 6. Acolhimento e chamada
Todo sentimento tem nome. E aí, já tentou isso? Conta aqui nos comentários.

## Texto corrido

No parque, ela jogou a sandália longe e gritou. De repente, sem aviso. Eu perguntei o que foi, e ela só chorou. E eu sem saber o que ela sente. Dizer o que sente é difícil para muitas crianças. Um rostinho para apontar já ajuda. Porque é mais fácil mostrar do que explicar, e sentir que alguém entendeu também acalma. Aqui ela escolhe o rostinho de como está. É só apontar. Hoje ela apontou o rostinho de bravo. E eu pude dizer: tudo bem, vamos respirar juntas. Todo sentimento tem nome. E aí, já tentou isso? Conta aqui nos comentários.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `parque` | criança `aflita` com uma sandália jogada no chão, braços cruzados, mãe `aflita` com as mãos abertas | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `parque` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `parque` | mãe `calma` pose `aponta` para cartões de rostinhos desenhados em papel numa mesa de piquenique, criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `parque` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `emocoes` | Fala do passo 4.
5. Cenário `parque` | criança `calma` apontando para o rosto no cartão, mãe `aliviada` abraçando de lado | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Apoios visuais, como imagens de rostos para identificar emoções, ajudam a criança a mostrar o que sente quando falar é difícil (NCAEP 2020, apoios visuais). Não interpretar emoção por conta própria nem diagnosticar. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Ela chorou e eu não sabia por quê.
No Pluraly, ela aponta o rostinho de como está.
Conta aqui nos comentários.
#autismo #maternidadeatipica #emocoes #comunicacao

## Tela do app (JSON)

```json
{"print": "telas/emocoes.png"}
```

## Animação (JSON)

```json
{"1": [["sandália", "tenis", "rosa"]], "3": [["sente", "triste", "azul", "dizer é difícil"], ["apontar", "mao", "azul", "apontar ajuda"], ["acalma", "coracao", "rosa", "acalma"]], "5": [["bravo", "bravo"], ["respirar", "coracao", "rosa"]], "clima": {"1": "crise"}}
```

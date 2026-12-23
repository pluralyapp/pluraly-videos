# Ele chorou antes de entrar

- **Dupla:** c (`LOOKS.mae.c` + `LOOKS.crianca.c`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E O DENTISTA
- **Função do app:** Histórias sociais (tela `historia-dentista`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 106
- **Pronome da criança:** ele
- **Fechamento:** 1 Lista de espera (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Porta do dentista. Ele segura o meu casaco com as duas mãos e não entra de jeito nenhum.

### 2. O que a mãe sente
Todo mundo olhando. E eu pensando que devia ter preparado melhor.

### 3. Por que ajuda (SEM celular)
Descobri que contar a história antes ajuda. Um bonequinho que mostra cada passo, do começo ao fim. Porque o desconhecido assusta, e o que ele já viu fica menos estranho. E dá para repetir quantas vezes ele quiser.

### 4. O app aparece
Aqui a história do dentista já vem pronta, passo a passo, com o bonequinho.

### 5. O ganho dela
Hoje ele sentou na cadeira. Segurando a minha mão, mas sentou.

### 6. Acolhimento e chamada
Saber o que vem depois acalma. Entre na lista de espera, link na bio.

## Texto corrido

Porta do dentista. Ele segura o meu casaco com as duas mãos e não entra de jeito nenhum. Todo mundo olhando. E eu pensando que devia ter preparado melhor. Descobri que contar a história antes ajuda. Um bonequinho que mostra cada passo, do começo ao fim. Porque o desconhecido assusta, e o que ele já viu fica menos estranho. E dá para repetir quantas vezes ele quiser. Aqui a história do dentista já vem pronta, passo a passo, com o bonequinho. Hoje ele sentou na cadeira. Segurando a minha mão, mas sentou. Saber o que vem depois acalma. Entre na lista de espera, link na bio.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `consultorio` | criança `aflita` agarrada ao casaco da mãe diante da porta, mãe `cansada` | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `consultorio` | zoom suave no rosto da mãe, `aflita` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` pose `aponta` para quatro desenhos de bonequinho em sequência colados na parede (entrar, sentar, abrir a boca, ir embora), criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `historia-dentista` | Fala do passo 4.
5. Cenário `consultorio` | criança `calma` sentada na cadeira segurando a mão da mãe, mãe `aliviada` | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Histórias sociais e apoios visuais que mostram o que vai acontecer são recomendados para preparar a criança para situações novas (NCAEP 2020; evidência moderada). Não prometer que o medo some. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Ele não entrava no dentista.
No Pluraly, a história do dentista aparece passo a passo, com bonequinho.
Entre na lista de espera, link na bio.
#autismo #maternidadeatipica #historiassociais #dentista

## Tela do app (JSON)

```json
{"print": "telas/historia-dentista.png"}
```

## Animação (JSON)

```json
{"1": [["dentista", "dente"]], "2": [["olhando", "olho", "azul"]], "3": [["história", "papel", "rosa", "contar antes"], ["passo", "caminho", "verde", "cada passo"], ["repetir", "certo", "verde", "repetir"]], "5": [["mão", "mao"]], "clima": {"1": "choro"}}
```

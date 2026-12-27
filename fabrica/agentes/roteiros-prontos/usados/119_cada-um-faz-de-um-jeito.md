# Cada um faz de um jeito

- **Dupla:** d (`LOOKS.mae.d` + `LOOKS.crianca.d`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A FAMÍLIA
- **Função do app:** Família com papéis e convites (tela `familia-convites-menina`)
- **Céu/horário:** dia, tarde
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 102
- **Pronome da criança:** ela
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Domingo na casa da avó. Um dá bronca, outro deixa tudo. E ela fica sem saber o que esperar.

### 2. O que a mãe sente
Eu explico de novo, e de novo. E sinto que ninguém escuta.

### 3. Por que ajuda (SEM celular)
Quando todos fazem do mesmo jeito, fica mais fácil para ela. Porque ela sabe o que esperar de cada pessoa, e ninguém precisa adivinhar o que ajuda. Todo mundo no mesmo caminho.

### 4. O app aparece
Aqui eu convido a avó e o pai, e cada um recebe o seu papel.

### 5. O ganho dela
Hoje a vovó seguiu o combinado, e ela ficou tranquila. Eu respirei.

### 6. Acolhimento e chamada
Cuidar junto é mais leve. Siga o perfil, dica nova todo dia.

## Texto corrido

Domingo na casa da avó. Um dá bronca, outro deixa tudo. E ela fica sem saber o que esperar. Eu explico de novo, e de novo. E sinto que ninguém escuta. Quando todos fazem do mesmo jeito, fica mais fácil para ela. Porque ela sabe o que esperar de cada pessoa, e ninguém precisa adivinhar o que ajuda. Todo mundo no mesmo caminho. Aqui eu convido a avó e o pai, e cada um recebe o seu papel. Hoje a vovó seguiu o combinado, e ela ficou tranquila. Eu respirei. Cuidar junto é mais leve. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `sala` | criança `aflita` entre dois adultos que gesticulam diferente (só silhuetas simples ao fundo), mãe `cansada` ao lado | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `sala` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` pose `aponta` para um quadro de combinados simples na parede (desenhos), criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `familia-convites-menina` | Fala do passo 4.
5. Cenário `sala` | criança `calma` de mãos dadas com a avó, mãe `aliviada` | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Consistência entre as pessoas que cuidam, com combinados claros e iguais, favorece a previsibilidade da criança (apoio à generalização, NCAEP 2020). Não prometer mudança de comportamento. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Cada um da família faz de um jeito.
No Pluraly, cada pessoa é convidada e recebe o seu papel.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #familiaatipica #combinados

## Tela do app (JSON)

```json
{"print": "telas/familia-convites-menina.png"}
```

## Animação (JSON)

```json
{"1": [["casa", "casa", "laranja"], ["bronca", "bravo"]], "3": [["todos", "pessoas", "azul", "todos"], ["fácil", "certo", "verde", "do mesmo jeito"], ["caminho", "caminho", "verde", "um caminho só"]], "5": [["combinado", "certo", "verde"], ["tranquila", "coracao", "rosa"]]}
```

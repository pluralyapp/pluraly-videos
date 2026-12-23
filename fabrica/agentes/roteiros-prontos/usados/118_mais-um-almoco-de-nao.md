# Mais um almoço de não

- **Dupla:** c (`LOOKS.mae.c` + `LOOKS.crianca.c`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A COMIDA
- **Função do app:** Escada dos alimentos (tela `escada`)
- **Céu/horário:** dia, meio-dia
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 103
- **Pronome da criança:** ele
- **Fechamento:** 1 Lista de espera (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Hora do almoço. Ele olha o prato, empurra tudo e diz: não. De novo.

### 2. O que a mãe sente
Eu me pergunto o que fiz de errado. E a mesa vira campo de briga.

### 3. Por que ajuda (SEM celular)
O que ajuda é ir devagar, em degraus. Primeiro só ver a comida, depois cheirar, tocar e, um dia, provar. Porque forçar assusta, e chegar perto sem pressão deixa ele mais seguro.

### 4. O app aparece
Aqui a escada mostra cada degrau, e eu marco onde ele está.

### 5. O ganho dela
Hoje ele cheirou o brócolis e riu. Não comeu, mas subiu um degrau, e a mesa ficou em paz.

### 6. Acolhimento e chamada
Cada degrau conta. Entre na lista de espera, link na bio.

## Texto corrido

Hora do almoço. Ele olha o prato, empurra tudo e diz: não. De novo. Eu me pergunto o que fiz de errado. E a mesa vira campo de briga. O que ajuda é ir devagar, em degraus. Primeiro só ver a comida, depois cheirar, tocar e, um dia, provar. Porque forçar assusta, e chegar perto sem pressão deixa ele mais seguro. Aqui a escada mostra cada degrau, e eu marco onde ele está. Hoje ele cheirou o brócolis e riu. Não comeu, mas subiu um degrau, e a mesa ficou em paz. Cada degrau conta. Entre na lista de espera, link na bio.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `cozinha` | criança `aflita` empurrando um prato, mãe `cansada` sentada à frente | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `cozinha` | zoom suave no rosto da mãe, `aflita` | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` pose `aponta` para quatro pratinhos em fila crescente (brócolis só olhando, cheirando, tocando, provando), criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `escada` | Fala do passo 4.
5. Cenário `cozinha` | criança `feliz` cheirando um brócolis, mãe `aliviada` sorrindo | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Apresentar alimentos novos de forma gradual e sem pressão (ver, cheirar, tocar, provar) é abordagem usada na seletividade alimentar; não forçar a criança. Não prometer que ela passará a comer. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Mais um almoço de não.
No Pluraly, a escada dos alimentos mostra cada degrau, sem pressão.
Entre na lista de espera, link na bio.
#autismo #maternidadeatipica #seletividadealimentar #comida

## Tela do app (JSON)

```json
{"print": "telas/escada.png"}
```

## Animação (JSON)

```json
{"1": [["almoço", "prato", "verde"]], "2": [["mesa", "prato", "verde"]], "3": [["ver", "olho", "verde", "ver"], ["cheirar", "nariz", "verde", "cheirar"], ["tocar", "mao", "azul", "tocar"], ["provar", "prato", "verde", "provar"]], "5": [["brócolis", "prato", "verde"], ["degrau", "estrela", "amarelo"]], "clima": {"1": "recusa"}}
```

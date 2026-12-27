# Cada tarefa uma briga

- **Dupla:** c (`LOOKS.mae.c` + `LOOKS.crianca.c`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A HORA DE COMEÇAR
- **Função do app:** Constelação do dia, estrela que voa (tela `crianca-rotina`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 101
- **Pronome da criança:** ele
- **Fechamento:** 5 Pergunta nos comentários (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Seis e meia da manhã. Escovar os dentes, vestir a camisa, calçar o tênis. E cada pedido vira uma briga.

### 2. O que a mãe sente
Eu repito, repito. E termino a manhã sem voz e cheia de culpa.

### 3. Por que ajuda (SEM celular)
Quando ele vê um motivo, fica mais fácil começar. Porque cada tarefa pequena vira algo que ele completa. Porque ele enxerga o caminho todo. Porque o esforço dele aparece.

### 4. O app aparece
Aqui cada tarefa acende uma estrela, e as estrelas formam a constelação do dia dele.

### 5. O ganho dela
Hoje ele mesmo perguntou qual era a próxima estrela. Eu só acompanhei.

### 6. Acolhimento e chamada
Cada estrela conta. E aí, já tentou isso? Conta aqui nos comentários.

## Texto corrido

Seis e meia da manhã. Escovar os dentes, vestir a camisa, calçar o tênis. E cada pedido vira uma briga. Eu repito, repito. E termino a manhã sem voz e cheia de culpa. Quando ele vê um motivo, fica mais fácil começar. Porque cada tarefa pequena vira algo que ele completa. Porque ele enxerga o caminho todo. Porque o esforço dele aparece. Aqui cada tarefa acende uma estrela, e as estrelas formam a constelação do dia dele. Hoje ele mesmo perguntou qual era a próxima estrela. Eu só acompanhei. Cada estrela conta. E aí, já tentou isso? Conta aqui nos comentários.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `cozinha` | criança `aflita` sentada de braços cruzados com o tênis ao lado, mãe `cansada` segurando a camisa; etiqueta desde o 1º frame | sem celular em destaque | Fala do passo 1.
2. Cenário `cozinha` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `quarto` | mãe `calma` pose `aponta` para estrelas de papel coladas em fila na parede, uma para cada tarefa, criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `quarto` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `feliz` | tela `crianca-rotina` | Fala do passo 4.
5. Cenário `cozinha` | criança `feliz` calçando o tênis sozinho, mãe `aliviada` com café quente na mão | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Reforço positivo e apoio visual para completar etapas de uma tarefa favorecem a participação da criança (NCAEP 2020). Não prometer mudança de comportamento. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Cada tarefa da manhã virava uma briga.
No Pluraly, cada tarefa acende uma estrela na constelação do dia dele.
E aí, já tentou isso? Conta aqui nos comentários.
#autismo #maternidadeatipica #rotinavisual #manhadeescola

## Tela do app (JSON)

```json
{"print": "telas/crianca-rotina.png"}
```

## Animação (JSON)

```json
{"1": [["meia", "relogio", "laranja"], ["camisa", "camiseta", "azul"], ["tênis", "tenis", "verde"]], "3": [["pequena", "certo", "verde", "uma tarefa"], ["caminho", "caminho", "verde", "ver o caminho"], ["esforço", "estrela", "amarelo", "o esforço"]], "5": [["estrela", "estrela", "amarelo"]], "clima": {"1": "recusa"}}
```

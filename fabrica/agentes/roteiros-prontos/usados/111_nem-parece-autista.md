# Nem parece autista

- **Dupla:** d (`LOOKS.mae.d` + `LOOKS.crianca.d`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E OS OLHARES
- **Função do app:** Lumi, assistente de dúvidas (tela `lumi`)
- **Céu/horário:** dia, tarde
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 115
- **Pronome da criança:** ela
- **Série:** Dores reais 13/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 4 Salva e manda (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Na fila do banco, uma senhora olha para ela e diz: nem parece autista.

### 2. O que a mãe sente
Eu sorrio sem graça. Queria explicar tudo o que a gente faz para ela ficar bem.

### 3. Por que ajuda (SEM celular)
Autismo não tem cara. Cada criança é diferente, e muita coisa que ela sente não se vê por fora. A gente não precisa explicar tudo para ninguém.

### 4. O app aparece
Quando fico sem palavras, pergunto à Lumi, a assistente do app: como avisar que a atividade vai acabar? Ela dá orientações gerais, sem diagnóstico.

### 5. O ganho dela
Eu me sinto menos sozinha com as dúvidas, e mais calma com os olhares.

### 6. Acolhimento e chamada
O que importa é como ela está, não o que parece. Salve para usar depois e mande para outra mãe.

## Texto corrido

Na fila do banco, uma senhora olha para ela e diz: nem parece autista. Eu sorrio sem graça. Queria explicar tudo o que a gente faz para ela ficar bem. Autismo não tem cara. Cada criança é diferente, e muita coisa que ela sente não se vê por fora. A gente não precisa explicar tudo para ninguém. Quando fico sem palavras, pergunto à Lumi, a assistente do app: como avisar que a atividade vai acabar? Ela dá orientações gerais, sem diagnóstico. Eu me sinto menos sozinha com as dúvidas, e mais calma com os olhares. O que importa é como ela está, não o que parece. Salve para usar depois e mande para outra mãe.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `mercado` | mãe `calma` e criança `calma` na fila, uma senhora (adulta, mesmo estilo) olhando de lado | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `mercado` | zoom suave no rosto da mãe, `aflita` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` abraçando a criança `calma`, respirando fundo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `lumi-menina` | Fala do passo 4.
5. Cenário `mercado` | mãe `aliviada` segurando a mão da criança `feliz` | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Autismo é um espectro e muitas diferenças não são visíveis (DSM-5-TR). A Lumi só dá orientações gerais, não faz diagnóstico e não substitui profissional (texto da própria tela). Sem estereótipos. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

"Nem parece autista." Autismo não tem cara.
No Pluraly, a Lumi ajuda com dúvidas do dia a dia, em orientações gerais.
Salve para usar depois e mande para outra mãe.
#autismo #maternidadeatipica #semrotulo #autismoinvisivel

## Tela do app (JSON)

```json
{"print": "telas/lumi-menina.png"}
```

## Animação (JSON)

```json
{"1": [["fila", "fila"], ["nem", "balaozinho", "lilas"]], "2": [["explicar", "balaozinho", "azul"]], "3": [["cara", "certo", "verde", "sem cara"], ["diferente", "pessoas", "azul", "cada uma é única"], ["fora", "olho", "azul", "nem tudo se vê"]], "5": [["dúvidas", "ideia", "amarelo"], ["calma", "coracao", "rosa"]]}
```

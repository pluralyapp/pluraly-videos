# O sábado sem forma

- **Dupla:** b (`LOOKS.mae.b` + `LOOKS.crianca.b`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E O FIM DE SEMANA
- **Função do app:** Contagem para eventos (tela `evento`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 100
- **Pronome da criança:** ela
- **Série:** Dores reais 11/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Sábado sem aula. Ela acorda e já pergunta: e agora? Um dia inteiro sem forma assusta.

### 2. O que a mãe sente
Eu tento improvisar, mas improviso só aumenta a pergunta.

### 3. Por que ajuda (SEM celular)
Para a criança autista, o tempo é difícil de ver. Quando ela não enxerga o que vem, a espera vira ansiedade. Mostrar quanto falta, e o que acontece antes, deixa o dia concreto.

### 4. O app aparece
Aqui o aniversário aparece com os dias que faltam, e ela marca uma estrela por dia.

### 5. O ganho dela
Ela parou de perguntar toda hora. Agora ela mesma confere o calendário.

### 6. Acolhimento e chamada
Quem sabe o que vem espera melhor. Siga o perfil, dica nova todo dia.

## Texto corrido

Sábado sem aula. Ela acorda e já pergunta: e agora? Um dia inteiro sem forma assusta. Eu tento improvisar, mas improviso só aumenta a pergunta. Para a criança autista, o tempo é difícil de ver. Quando ela não enxerga o que vem, a espera vira ansiedade. Mostrar quanto falta, e o que acontece antes, deixa o dia concreto. Aqui o aniversário aparece com os dias que faltam, e ela marca uma estrela por dia. Ela parou de perguntar toda hora. Agora ela mesma confere o calendário. Quem sabe o que vem espera melhor. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `quarto` | criança `aflita` de pijama na porta, mãe `cansada` esfregando os olhos | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `quarto` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` desenhando um calendário simples com um bolo num dia, criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `evento-menina` | Fala do passo 4.
5. Cenário `sala` | criança `feliz` apontando para o calendário na parede, mãe `aliviada` | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Antecipar eventos e mostrar o tempo de forma visual (cronogramas, contagens) são suportes visuais e intervenções baseadas em antecedentes, práticas com evidência (NCAEP 2020). Não prometer fim das perguntas. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Sábado sem aula e um dia inteiro sem forma.
No Pluraly, o evento aparece com os dias que faltam e ela marca uma estrela por dia.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #rotinaautismo #fimdesemana

## Tela do app (JSON)

```json
{"print": "telas/evento-menina.png"}
```

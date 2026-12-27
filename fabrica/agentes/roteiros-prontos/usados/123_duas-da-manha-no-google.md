# Duas da manhã no Google

- **Dupla:** d (`LOOKS.mae.d` + `LOOKS.crianca.d`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E AS DÚVIDAS
- **Função do app:** Aprender, textos curtos e confiáveis (tela `aprender-menina`)
- **Céu/horário:** noite, 22:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 101
- **Pronome da criança:** ela
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Duas da manhã. Eu, no escuro, lendo um site atrás do outro sobre o que ela faz.

### 2. O que a mãe sente
Cada um diz uma coisa. E eu fico mais perdida do que quando comecei.

### 3. Por que ajuda (SEM celular)
Uma informação curta e confiável vale mais que dez que se contradizem. Porque dá para ler em um minuto. Porque vem de base científica. Porque eu sei o que fazer amanhã.

### 4. O app aparece
Aqui tem textos curtos, com base científica, escritos para quem cuida.

### 5. O ganho dela
Hoje eu li um, entendi e fui dormir. Sem mil abas abertas e sem aquele aperto no peito.

### 6. Acolhimento e chamada
Informação boa acalma. Siga o perfil, dica nova todo dia.

## Texto corrido

Duas da manhã. Eu, no escuro, lendo um site atrás do outro sobre o que ela faz. Cada um diz uma coisa. E eu fico mais perdida do que quando comecei. Uma informação curta e confiável vale mais que dez que se contradizem. Porque dá para ler em um minuto. Porque vem de base científica. Porque eu sei o que fazer amanhã. Aqui tem textos curtos, com base científica, escritos para quem cuida. Hoje eu li um, entendi e fui dormir. Sem mil abas abertas e sem aquele aperto no peito. Informação boa acalma. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `quarto` | mãe `cansada` sentada na cama no escuro, rosto iluminado de leve por uma luz azul (sem mostrar tela), criança `calma` dormindo ao fundo | sem celular em destaque | Fala do passo 1.
2. Cenário `quarto` | zoom suave no rosto da mãe, `aflita` | sem celular | Fala do passo 2.
3. Cenário `quarto` | mãe `calma` pose `aponta` para um caderno com um papel só de anotações curtas, criança `calma` dormindo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `quarto` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930) | tela `aprender-menina` | Fala do passo 4.
5. Cenário `quarto` | mãe `aliviada` apagando a luz do abajur, criança `calma` dormindo tranquila | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Informação curta, clara e baseada em evidências ajuda famílias a decidir com mais segurança; evitar fontes contraditórias. Não prometer resultado clínico nem dizer aprovado por médicos. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Duas da manhã, mil abas abertas e nenhuma resposta.
No Pluraly, textos curtos com base científica, escritos para quem cuida.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #informacaoconfiavel #aprender

## Tela do app (JSON)

```json
{"print": "telas/aprender-menina.png"}
```

## Animação (JSON)

```json
{"1": [["manhã", "lua", "amarelo"], ["site", "lupa", "azul"]], "2": [["perdida", "caminho", "verde"]], "3": [["minuto", "relogio", "laranja", "um minuto"], ["científica", "papel", "azul", "com base"], ["amanhã", "ideia", "amarelo", "sei o que fazer"]], "5": [["entendi", "ideia", "amarelo"], ["dormir", "cama", "azul"]], "semCrianca": [1, 2], "clima": {"1": "cansaco"}}
```

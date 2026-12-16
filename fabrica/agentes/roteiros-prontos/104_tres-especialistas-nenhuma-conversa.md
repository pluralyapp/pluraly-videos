# Três especialistas, nenhuma conversa

- **Dupla:** d (`LOOKS.mae.d` + `LOOKS.crianca.d`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E OS VÁRIOS PROFISSIONAIS
- **Função do app:** Consultas com pauta (tela `consultas`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 115
- **Pronome da criança:** ela
- **Série:** Dores reais 6/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Neuro, fono, psiquiatra. Cada um pergunta uma coisa, e nenhum sabe o que o outro disse.

### 2. O que a mãe sente
E no meio fica eu, tentando lembrar quem pediu o quê e o que mudou desde a última vez.

### 3. Por que ajuda (SEM celular)
Quando vários profissionais cuidam da mesma criança, quem une todos é a mãe. E ela precisa de um lugar só para guardar datas, pedidos e perguntas. Sem isso, sobra memória, e memória falha.

### 4. O app aparece
Aqui eu marco cada consulta, deixo a pauta pronta e depois registro como foi.

### 5. O ganho dela
Na consulta seguinte, a pauta já estava lá. Eu só abri e perguntei.

### 6. Acolhimento e chamada
Decisão de tratamento é sempre com o profissional. Eu só levo tudo organizado. Siga o perfil, dica nova todo dia.

## Texto corrido

Neuro, fono, psiquiatra. Cada um pergunta uma coisa, e nenhum sabe o que o outro disse. E no meio fica eu, tentando lembrar quem pediu o quê e o que mudou desde a última vez. Quando vários profissionais cuidam da mesma criança, quem une todos é a mãe. E ela precisa de um lugar só para guardar datas, pedidos e perguntas. Sem isso, sobra memória, e memória falha. Aqui eu marco cada consulta, deixo a pauta pronta e depois registro como foi. Na consulta seguinte, a pauta já estava lá. Eu só abri e perguntei. Decisão de tratamento é sempre com o profissional. Eu só levo tudo organizado. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `consultorio` | mãe `aflita` com uma pilha de papéis, profissional (adulto gentil) `calma` | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `consultorio` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` organizando papéis coloridos na mesa, criança `calma` desenhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `consultas-menina` | Fala do passo 4.
5. Cenário `consultorio` | mãe `aliviada` com a pauta na mão, profissional `calma` ouvindo | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Coordenação entre profissionais e participação da família são parte das práticas recomendadas; o app organiza agenda e pauta, não orienta tratamento. SEM nomes de remédios, SEM doses, SEM conselho médico. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Neuro, fono, psiquiatra: cada um pergunta uma coisa.
No Pluraly, a agenda guarda a consulta, a pauta e como foi.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #terapia #saudeinfantil

## Tela do app (JSON)

```json
{"print": "telas/consultas-menina.png"}
```

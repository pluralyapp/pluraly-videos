# A semana que eu não lembrei

- **Dupla:** d (`LOOKS.mae.d` + `LOOKS.crianca.d`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A TERAPIA
- **Função do app:** Registro + relatório para a terapia (telas `registro-menina` e `relatorio-menina`)
- **Céu/horário:** dia, tarde
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 105
- **Pronome da criança:** ela
- **Fechamento:** 2 Siga o perfil (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
A terapeuta pergunta: como foi a semana? E eu travo. Foi tanta coisa, e agora não lembro de nada.

### 2. O que a mãe sente
Parece que eu não presto atenção. Mas eu presto o tempo todo.

### 3. Por que ajuda (SEM celular)
O que ajuda é anotar na hora, mesmo pouquinho. Um papel na geladeira já serve. Porque a memória apaga os detalhes, e é com os detalhes que a terapeuta ajusta o caminho.

### 4. O app aparece
Aqui os registros viram um relatório da semana, pronto para mostrar na consulta.

### 5. O ganho dela
Hoje cheguei com a semana inteira na mão. E a terapeuta ouviu o que realmente aconteceu.

### 6. Acolhimento e chamada
Quem cuida também precisa de apoio. Siga o perfil, dica nova todo dia.

## Texto corrido

A terapeuta pergunta: como foi a semana? E eu travo. Foi tanta coisa, e agora não lembro de nada. Parece que eu não presto atenção. Mas eu presto o tempo todo. O que ajuda é anotar na hora, mesmo pouquinho. Um papel na geladeira já serve. Porque a memória apaga os detalhes, e é com os detalhes que a terapeuta ajusta o caminho. Aqui os registros viram um relatório da semana, pronto para mostrar na consulta. Hoje cheguei com a semana inteira na mão. E a terapeuta ouviu o que realmente aconteceu. Quem cuida também precisa de apoio. Siga o perfil, dica nova todo dia.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `consultorio` | mãe `aflita` sentada, mãos apertadas no colo, criança `neutra` brincando no tapete ao lado | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `consultorio` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` pose `aponta` para um papel com anotações curtas preso na geladeira, criança `calma` ao fundo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930) | tela `relatorio-menina` | Fala do passo 4.
5. Cenário `consultorio` | mãe `aliviada` mostrando o celular à terapeuta (só a mão da terapeuta em quadro), criança `calma` | sem tela visível | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Registrar comportamentos e rotina no dia a dia ajuda a equipe de terapia a acompanhar o progresso e ajustar o plano (prática de monitoramento de progresso, NCAEP 2020). Não interpretar nem diagnosticar. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

A terapeuta perguntou como foi a semana, e eu travei.
No Pluraly, os registros viram um relatório para levar à consulta.
Siga o perfil, dica nova todo dia.
#autismo #maternidadeatipica #terapia #relatorio

## Tela do app (JSON)

```json
{"print": "telas/relatorio-menina.png"}
```

## Animação (JSON)

```json
{"1": [["pergunta", "balaozinho", "lilas"]], "2": [["tempo", "relogio", "laranja"]], "3": [["anotar", "lapis", "amarelo", "anotar na hora"], ["papel", "papel", "amarelo", "na geladeira"], ["detalhes", "lupa", "azul", "os detalhes"]], "5": [["semana", "papel", "verde"]], "clima": {"1": "cansaco"}}
```

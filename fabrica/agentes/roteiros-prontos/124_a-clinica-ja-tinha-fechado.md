# A clínica já tinha fechado

- **Dupla:** a (`LOOKS.mae.a` + `LOOKS.crianca.a`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E A SEMANA DE TERAPIAS
- **Função do app:** Agenda: consultas + lembretes junto com a rotina (tela `rotina-dia`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 103
- **Pronome da criança:** ele
- **Fechamento:** 1 Lista de espera (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Terça de manhã. Chegamos na clínica e a porta estava fechada. Eu tinha errado o dia da terapia.

### 2. O que a mãe sente
Semana cheia, cada terapia num horário. E eu, com tudo só na cabeça.

### 3. Por que ajuda (SEM celular)
Quando a semana fica à vista, ninguém é pego de surpresa. Porque eu vejo o que vem antes de chegar. Porque ele também sabe aonde vai. Porque tudo da semana fica num lugar só.

### 4. O app aparece
Aqui eu coloco as consultas, e o lembrete chega junto com a rotina dele.

### 5. O ganho dela
Hoje chegamos na hora, e ele já sabia aonde íamos. Eu respirei.

### 6. Acolhimento e chamada
Semana organizada pesa menos. Entre na lista de espera, link na bio.

## Texto corrido

Terça de manhã. Chegamos na clínica e a porta estava fechada. Eu tinha errado o dia da terapia. Semana cheia, cada terapia num horário. E eu, com tudo só na cabeça. Quando a semana fica à vista, ninguém é pego de surpresa. Porque eu vejo o que vem antes de chegar. Porque ele também sabe aonde vai. Porque tudo da semana fica num lugar só. Aqui eu coloco as consultas, e o lembrete chega junto com a rotina dele. Hoje chegamos na hora, e ele já sabia aonde íamos. Eu respirei. Semana organizada pesa menos. Entre na lista de espera, link na bio.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `consultorio` | mãe `aflita` diante de uma porta fechada com um aviso de fechado, criança `calma` ao lado; etiqueta desde o 1º frame | sem celular em destaque | Fala do passo 1.
2. Cenário `consultorio` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` pose `aponta` para um quadro semanal na geladeira com desenhos de cada terapia em cada dia, criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `rotina-dia` | Fala do passo 4.
5. Cenário `carro` | mãe `aliviada` dirigindo, criança `feliz` no banco de trás olhando pela janela | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Previsibilidade e apoio visual sobre o que vem a seguir ajudam a criança a se preparar para trocas e consultas (NCAEP 2020). Não prometer mudança de comportamento. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Eu errei o dia da terapia e a porta estava fechada.
No Pluraly, consultas e lembretes ficam junto com a rotina dele.
Entre na lista de espera, link na bio.
#autismo #maternidadeatipica #terapias #rotina

## Tela do app (JSON)

```json
{"print": "telas/rotina-dia.png"}
```

## Animação (JSON)

```json
{"1": [["clínica", "mapa", "rosa"], ["dia", "relogio", "laranja"]], "2": [["cabeça", "papel", "azul"]], "3": [["vista", "olho", "azul", "semana à vista"], ["sabe", "ideia", "amarelo", "ele também sabe"], ["lugar", "papel", "verde", "num lugar só"]], "5": [["hora", "relogio", "laranja"], ["respirei", "coracao", "rosa"]], "clima": {"1": "cansaco"}}
```

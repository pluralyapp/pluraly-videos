# Acabou a tela

- **Dupla:** b (`LOOKS.mae.b` + `LOOKS.crianca.b`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E TROCAR DE ATIVIDADE
- **Função do app:** Timer visual (telas `timer-princesa-*`)
- **Céu/horário:** dia, fim de tarde
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 105
- **Pronome da criança:** ela
- **Série:** Dores reais 15/15 (postar em ordem, uma por dia; não pular nem trocar a ordem)
- **Fechamento:** 1 Lista de espera (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Eu falo: desliga o tablet. E ela explode, como se eu tivesse tirado o chão.

### 2. O que a mãe sente
Eu odeio ser a vilã de toda tarde. Mas também não consigo deixar a tela para sempre.

### 3. Por que ajuda (SEM celular)
Parar de repente é difícil, porque ela não via o fim chegando. Ver o tempo passar, e ser avisada antes, ajuda a acabar com menos choque.

### 4. O app aparece
Aqui o timer mostra quanto falta, com aviso antes do fim e som calmo. A decisão passa a ser do relógio.

### 5. O ganho dela
Hoje o relógio manda, e eu só confirmo. Ela ainda reclama, mas desliga.

### 6. Acolhimento e chamada
Avisar antes também é carinho. Entre na lista de espera, link na bio.

## Texto corrido

Eu falo: desliga o tablet. E ela explode, como se eu tivesse tirado o chão. Eu odeio ser a vilã de toda tarde. Mas também não consigo deixar a tela para sempre. Parar de repente é difícil, porque ela não via o fim chegando. Ver o tempo passar, e ser avisada antes, ajuda a acabar com menos choque. Aqui o timer mostra quanto falta, com aviso antes do fim e som calmo. A decisão passa a ser do relógio. Hoje o relógio manda, e eu só confirmo. Ela ainda reclama, mas desliga. Avisar antes também é carinho. Entre na lista de espera, link na bio.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `sala` | criança `aflita` segurando um tablet junto ao peito, mãe `aflita` estendendo a mão | etiqueta desde o 1º frame | sem celular | Fala do passo 1.
2. Cenário `sala` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` pose `aponta` para uma ampulheta de brinquedo, criança `calma` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | timer visual em sequência | Fala do passo 4.
5. Cenário `sala` | criança `calma` entregando o tablet, mãe `aliviada` | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Timer visual e aviso antecipado de transição são suportes visuais e intervenções baseadas em antecedentes (NCAEP 2020; evidência moderada para o timer). Não prometer fim das explosões. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Desliga o tablet, e ela explode.
No Pluraly, o timer visual avisa antes do fim, com som calmo.
Entre na lista de espera, link na bio.
#autismo #maternidadeatipica #timervisual #transicoes

## Tela do app (JSON)

```json
{"rotulo":"Tablet · faltam 5 min","tempo":"05:00","prints":["telas/timer-princesa-0.png","telas/timer-princesa-1.png","telas/timer-princesa-2.png","telas/timer-princesa-3.png","telas/timer-princesa-4.png","telas/timer-princesa-5.png"],"printCartao":"telas/timer-princesa-2.png"}
```

## Animação (JSON)

```json
{"1": [["tablet", "tablet", "azul"]], "2": [["vilã", "triste"], ["tela", "tablet", "azul"]], "3": [["repente", "bravo", "azul", "de repente"], ["tempo", "relogio", "laranja", "ver o tempo"], ["avisada", "som", "laranja", "aviso antes"]], "5": [["relógio", "relogio", "laranja"], ["desliga", "certo", "verde"]], "clima": {"1": "crise"}}
```

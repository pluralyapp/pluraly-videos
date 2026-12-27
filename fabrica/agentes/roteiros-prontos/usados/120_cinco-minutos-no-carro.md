# Cinco minutos no carro

- **Dupla:** a (`LOOKS.mae.a` + `LOOKS.crianca.a`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E O CANSAÇO DE QUEM CUIDA
- **Função do app:** Para você (cuidar de quem cuida) (tela `para-voce`)
- **Céu/horário:** noite, 19:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 112
- **Pronome da criança:** ele
- **Fechamento:** 4 Salva e manda (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Sete da noite, no carro, em frente de casa. E eu não consigo abrir a porta.

### 2. O que a mãe sente
Cuidei de todo mundo hoje. De mim, esqueci. E ainda me sinto culpada de parar.

### 3. Por que ajuda (SEM celular)
Quando quem cuida respira um pouco, sobra mais calma para o resto do dia. Porque ninguém dá o que não tem. Porque um minuto meu também é cuidado com ele. Cinco minutos já contam.

### 4. O app aparece
Aqui tem um cantinho só para mim, com pausas curtas, feitas para o meu dia.

### 5. O ganho dela
Hoje eu respirei antes de entrar. E ele me abraçou na porta, e eu estava inteira.

### 6. Acolhimento e chamada
Cuidar de mim também é cuidar dele. Salve para usar depois e mande para outra mãe.

## Texto corrido

Sete da noite, no carro, em frente de casa. E eu não consigo abrir a porta. Cuidei de todo mundo hoje. De mim, esqueci. E ainda me sinto culpada de parar. Quando quem cuida respira um pouco, sobra mais calma para o resto do dia. Porque ninguém dá o que não tem. Porque um minuto meu também é cuidado com ele. Cinco minutos já contam. Aqui tem um cantinho só para mim, com pausas curtas, feitas para o meu dia. Hoje eu respirei antes de entrar. E ele me abraçou na porta, e eu estava inteira. Cuidar de mim também é cuidar dele. Salve para usar depois e mande para outra mãe.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `carro` | mãe `cansada` parada no banco do motorista, olhando para a casa pela janela, criança `calma` não aparece (cena só dela, luz de fim de tarde) | sem celular | Fala do passo 1.
2. Cenário `carro` | zoom suave no rosto da mãe, `cansada`, olhos fechados um instante | sem celular | Fala do passo 2.
3. Cenário `cozinha` | mãe `calma` pose `aponta` para um relógio de areia pequeno sobre a mesa ao lado de uma xícara, criança `calma` desenhando ao fundo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `cozinha` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `para-voce` | Fala do passo 4.
5. Cenário `sala` | mãe `aliviada` abaixada, abraçada pela criança `feliz` na porta | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Apoio e pausas para quem cuida fazem parte do cuidado com a família; o estresse de quem cuida pesa no dia a dia. Não prometer mudança de comportamento nem de saúde. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Cuidei de todo mundo e de mim eu esqueci.
No Pluraly, tem um cantinho com pausas curtas para quem cuida.
Salve para usar depois e mande para outra mãe.
#autismo #maternidadeatipica #cuidardequemcuida #autocuidado

## Tela do app (JSON)

```json
{"print": "telas/para-voce.png"}
```

## Animação (JSON)

```json
{"1": [["noite", "lua", "amarelo"], ["porta", "casa", "laranja"]], "2": [["mundo", "pessoas"], ["esqueci", "coracao", "cinza"]], "3": [["respira", "coracao", "rosa", "respirar"], ["minuto", "relogio", "laranja", "um minuto meu"], ["contam", "certo", "verde", "já conta"]], "5": [["porta", "casa", "laranja"], ["inteira", "coracao", "rosa"]], "semCrianca": [1, 2], "clima": {"1": "cansaco"}}
```

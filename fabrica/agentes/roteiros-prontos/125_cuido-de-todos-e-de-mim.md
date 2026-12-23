# Cuido de todos e de mim

- **Dupla:** b (`LOOKS.mae.b` + `LOOKS.crianca.b`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E QUEM CUIDA
- **Função do app:** Profissional para a mãe (tela `profissionais-mae-menina`)
- **Céu/horário:** noite, 21:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 110
- **Pronome da criança:** ela
- **Fechamento:** 4 Salva e manda (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Dez da noite. A roupa dela separada, a mochila pronta, a agenda de todo mundo em dia. A minha? Não existe.

### 2. O que a mãe sente
Cuido de todos e ninguém pergunta como eu estou. E eu também esqueci de perguntar.

### 3. Por que ajuda (SEM celular)
Quem cuida também precisa de cuidado. Porque conversar com quem entende alivia o peso. Porque não é frescura, é parte de aguentar o caminho. Porque uma mãe com apoio tem mais calma para dar.

### 4. O app aparece
Aqui tem profissionais para mim, e dá para ver quem atende mães e cuidadores.

### 5. O ganho dela
Hoje eu marquei um horário só meu. E nem senti culpa.

### 6. Acolhimento e chamada
Procurar ajuda não é pedir favor. Salve para usar depois e mande para outra mãe.

## Texto corrido

Dez da noite. A roupa dela separada, a mochila pronta, a agenda de todo mundo em dia. A minha? Não existe. Cuido de todos e ninguém pergunta como eu estou. E eu também esqueci de perguntar. Quem cuida também precisa de cuidado. Porque conversar com quem entende alivia o peso. Porque não é frescura, é parte de aguentar o caminho. Porque uma mãe com apoio tem mais calma para dar. Aqui tem profissionais para mim, e dá para ver quem atende mães e cuidadores. Hoje eu marquei um horário só meu. E nem senti culpa. Procurar ajuda não é pedir favor. Salve para usar depois e mande para outra mãe.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `quarto` | mãe `cansada` sentada na beira da cama separando a roupa e a mochila da criança, agenda aberta; etiqueta desde o 1º frame | sem celular em destaque | Fala do passo 1.
2. Cenário `quarto` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `quarto` | mãe `calma` pose `aponta` para a própria página em branco da agenda, ao lado das páginas cheias, criança `calma` dormindo ao fundo; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `quarto` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930) | tela `profissionais-mae-menina` | Fala do passo 4.
5. Cenário `sala` | mãe `aliviada` tomando um chá, criança `feliz` brincando ao fundo | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

O cuidado e o apoio psicológico a quem cuida fazem parte do cuidado com a família. Não prometer vaga, resultado nem dizer que profissionais são verificados. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Cuido de todos e ninguém pergunta como eu estou.
No Pluraly, dá para ver profissionais que atendem mães e cuidadores.
Salve para usar depois e mande para outra mãe.
#autismo #maternidadeatipica #saudemental #cuidardequemcuida

## Tela do app (JSON)

```json
{"print": "telas/profissionais-mae-menina.png"}
```

## Animação (JSON)

```json
{"1": [["roupa", "camiseta", "rosa"], ["mochila", "lapis", "amarelo"], ["agenda", "papel", "azul"]], "2": [["todos", "pessoas"], ["perguntar", "balaozinho", "lilas"]], "3": [["conversar", "balaozinho", "lilas", "conversar"], ["frescura", "coracao", "rosa", "não é frescura"], ["calma", "certo", "verde", "mais calma"]], "5": [["horário", "relogio", "laranja"], ["culpa", "coracao", "rosa"]], "semCrianca": [1, 2], "clima": {"1": "cansaco"}}
```

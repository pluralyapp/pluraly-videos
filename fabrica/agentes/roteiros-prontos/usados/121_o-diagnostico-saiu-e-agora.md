# O diagnóstico saiu e agora

- **Dupla:** b (`LOOKS.mae.b` + `LOOKS.crianca.b`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E O DIAGNÓSTICO
- **Função do app:** Profissionais e clínicas perto, para a criança (tela `perto-menina`)
- **Céu/horário:** noite, 21:00
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 107
- **Pronome da criança:** ela
- **Fechamento:** 1 Lista de espera (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Saiu o diagnóstico dela. Eu li o papel várias vezes e fechei a pasta sem saber o próximo passo.

### 2. O que a mãe sente
Todo mundo diz procura ajuda. Mas onde? E quem entende de autismo de verdade?

### 3. Por que ajuda (SEM celular)
Começar por quem conhece autismo muda o caminho. Porque ela é entendida desde a primeira consulta. Porque eu não repito a história inteira em cada porta. Porque a gente perde menos tempo procurando.

### 4. O app aparece
Aqui eu vejo profissionais e clínicas perto de casa, e dá para ver quem conhece autismo.

### 5. O ganho dela
Hoje eu tinha uma lista e um próximo passo. O peito desapertou.

### 6. Acolhimento e chamada
Um passo de cada vez. Entre na lista de espera, link na bio.

## Texto corrido

Saiu o diagnóstico dela. Eu li o papel várias vezes e fechei a pasta sem saber o próximo passo. Todo mundo diz procura ajuda. Mas onde? E quem entende de autismo de verdade? Começar por quem conhece autismo muda o caminho. Porque ela é entendida desde a primeira consulta. Porque eu não repito a história inteira em cada porta. Porque a gente perde menos tempo procurando. Aqui eu vejo profissionais e clínicas perto de casa, e dá para ver quem conhece autismo. Hoje eu tinha uma lista e um próximo passo. O peito desapertou. Um passo de cada vez. Entre na lista de espera, link na bio.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `sala` | mãe `aflita` sentada à mesa com uma pasta de papéis aberta, criança `calma` brincando no tapete ao fundo; luz de abajur | sem celular em destaque | Fala do passo 1.
2. Cenário `sala` | zoom suave no rosto da mãe, `cansada`, olhando para o papel | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `calma` pose `aponta` para um caderno com uma lista de perguntas e nomes riscados, criança `calma` ao lado; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `calma` | tela `perto-menina` | Fala do passo 4.
5. Cenário `sala` | mãe `aliviada` fechando a pasta e sorrindo, criança `feliz` no colo | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Intervenção e apoio profissional adequados, procurados cedo, fazem parte das boas práticas para crianças autistas (NCAEP 2020). Não prometer vaga, resultado nem dizer que profissionais são verificados. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Saiu o diagnóstico e eu não sabia por onde começar.
No Pluraly, dá para ver profissionais e clínicas perto, e quem conhece autismo.
Entre na lista de espera, link na bio.
#autismo #maternidadeatipica #diagnostico #primeirospassos

## Tela do app (JSON)

```json
{"print": "telas/perto-menina.png"}
```

## Animação (JSON)

```json
{"1": [["diagnóstico", "papel", "azul"]], "2": [["onde", "mapa", "rosa"]], "3": [["entendida", "coracao", "rosa", "é entendida"], ["história", "papel", "azul", "sem repetir"], ["tempo", "relogio", "laranja", "menos tempo"]], "5": [["lista", "papel", "verde"], ["passo", "certo", "verde"]], "clima": {"1": "cansaco"}}
```

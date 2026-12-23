# Ele acertou e eu não vi

- **Dupla:** a (`LOOKS.mae.a` + `LOOKS.crianca.a`)
- **Cordão:** não
- **Etiqueta do topo:** AUTISMO E O ESFORÇO
- **Função do app:** Estrelas e recompensas (tela `estrelas`)
- **Céu/horário:** dia, manhã
- **Voz:** pt-BR-FranciscaNeural, estilo calm
- **Palavras:** 111
- **Pronome da criança:** ele
- **Fechamento:** 4 Salva e manda (já escrito no passo 6; a fábrica acrescenta "Essa e muitas outras funções, só no Pluraly." antes da chamada)

## Narração por passo (seção 4 da bíblia)

### 1. A dor
Ele andou o mercado inteiro ao meu lado, sem correr, sem gritar. E eu só falei do doce que ele pediu.

### 2. O que a mãe sente
O dia todo eu corrijo. E o que ele acerta passa em branco.

### 3. Por que ajuda (SEM celular)
Reparar no esforço faz diferença. Quando ele vê que acertou, quer repetir. Porque o reconhecimento na hora ensina mais que a bronca, e mostra o que a gente espera.

### 4. O app aparece
Aqui cada conquista vira uma estrela. Ele junta, e troca por algo que a gente combinou.

### 5. O ganho dela
Hoje ele me mostrou as estrelas e sorriu. Eu vi o esforço dele, e ele viu que eu vi.

### 6. Acolhimento e chamada
Acertar também merece comemoração. Salve para usar depois e mande para outra mãe.

## Texto corrido

Ele andou o mercado inteiro ao meu lado, sem correr, sem gritar. E eu só falei do doce que ele pediu. O dia todo eu corrijo. E o que ele acerta passa em branco. Reparar no esforço faz diferença. Quando ele vê que acertou, quer repetir. Porque o reconhecimento na hora ensina mais que a bronca, e mostra o que a gente espera. Aqui cada conquista vira uma estrela. Ele junta, e troca por algo que a gente combinou. Hoje ele me mostrou as estrelas e sorriu. Eu vi o esforço dele, e ele viu que eu vi. Acertar também merece comemoração. Salve para usar depois e mande para outra mãe.

## Cenas (6 cenas; a Arte calcula as durações pelo tempos.json)

1. Cenário `mercado` | criança `calma` empurrando devagar um carrinho pequeno, mãe `cansada` olhando o celular da lista | etiqueta desde o 1º frame | sem celular em destaque | Fala do passo 1.
2. Cenário `mercado` | zoom suave no rosto da mãe, `cansada` | sem celular | Fala do passo 2.
3. Cenário `sala` | mãe `feliz` pose `aponta` para uma cartolina com estrelas de papel coladas, criança `feliz` olhando; câmera abre devagar | SEM celular | Fala do passo 3.
4. Cenário `sala` | mãe `calma` pose `celular` mostrando a tela do app (borda direita até x=930), criança `feliz` | tela `estrelas` | Fala do passo 4.
5. Cenário `quarto` | criança `feliz` mostrando as estrelas, mãe `aliviada` abaixada na altura dele | sem celular | Fala do passo 5.
6. Cartão final (`cartao`, `celularLayout: centro`, mesma tela da cena 4, Lumi ao lado, nome grande, chamada embaixo) | céu do mesmo horário | parado 2,5 s depois da última palavra | Fala do passo 6.

## fatos.json (base científica)

Reforço positivo (reconhecer o comportamento esperado logo depois que acontece) é prática baseada em evidência para crianças autistas (NCAEP 2020). Não prometer mudança de comportamento. Nenhum número é narrado. Fonte principal: `base-cientifica/base-cientifica.md`.

## legenda.txt

Ele acertou o dia todo e eu só corrigi.
No Pluraly, cada conquista vira uma estrela que ele junta e troca.
Salve para usar depois e mande para outra mãe.
#autismo #maternidadeatipica #reforcopositivo #estrelas

## Tela do app (JSON)

```json
{"print": "telas/estrelas.png"}
```

## Animação (JSON)

```json
{"1": [["mercado", "certo", "verde"], ["doce", "coracao", "rosa"]], "3": [["esforço", "olho", "verde", "reparar"], ["acertou", "estrela", "amarelo", "ele vê"], ["repetir", "certo", "verde", "quer repetir"]], "5": [["estrelas", "estrela", "amarelo"]], "clima": {"1": "calmo"}}
```

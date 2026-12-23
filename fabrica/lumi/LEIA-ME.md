# Lumi explica (formato aprovado pelo Yuri em 22/12/2026)

- **A Lumi AJUDA a criança; ela nunca é a criança.** Quem vive a cena é a criança (`kid`); a Lumi voa ao lado, explica, consola e mostra a dica.
- Criança do episódio: campo `"crianca"` = `cachos`, `curto`, `marias` ou `coque`. Alternar a cada episódio; ele/ela na narração bate com o desenho.
- Voz: pt-BR-FranciscaNeural (aprovada). Vídeo 1080x1920, 60 qps, sem recomprimir.
- Capa com contradição; cena; "isso tem nome"; duas dicas; humor leve; "manda pra quem..." e "segue a Lumi". Não vende o app.
- "Muita criança autista", nunca "todo autista" nem "seu filho autista". Sem promessa, diagnóstico ou cura. Fonte no campo `base`.
- Cabeça da criança e Lumi não cobrem texto, cartão nem o rosto um do outro.

Passos: `episodios/NNN_tema.json` → `pedido.txt` com `voz NNN_tema.json` (tempos da voz) → `python3 ver.py episodios/X.json trabalho/X saida.png` para conferir → `pedido.txt` com `video NNN_tema.json` → sai em `prontos/`.
Mudou o texto? Apague `trabalho/NNN_tema` antes, senão a voz antiga é reutilizada.

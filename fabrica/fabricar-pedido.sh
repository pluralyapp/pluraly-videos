#!/usr/bin/env bash
# Lê fabrica/pedido.txt (uma linha por vídeo: "<fofo|caderno> <arquivo-do-roteiro.md ou auto>") e fabrica cada um.
set -uo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
MOTOR="$RAIZ/fabrica/agentes/motor"
AG="$RAIZ/fabrica/agentes"
export NUVEM=1 VOZ_PROVEDOR=edge CHROME_PATH=/usr/bin/google-chrome REMOTION_GL=angle REMOTION_CONC=${REMOTION_CONC:-3}
mkdir -p "$RAIZ/videos"; : > "$RAIZ/fabrica/ultimo-log.txt"
ok=0
while read -r estilo roteiro; do
  [[ -z "${estilo:-}" || "$estilo" == \#* ]] && continue
  args=(--forcar)
  [[ "$estilo" == "historia" || "$estilo" == "fofo" ]] && args+=(--fofo) || args+=(--caderno)
  [[ -n "${roteiro:-}" && "$roteiro" != "auto" ]] && args+=(--roteiro "$roteiro")
  alvo="${roteiro:-}"
  [[ -z "$alvo" || "$alvo" == "auto" ]] && alvo="$(ls "$AG/roteiros-prontos" | grep -E '^[0-9]+_.+\.md$' | sort -n | head -1)"
  echo "=== $estilo $alvo ==="
  ( cd "$MOTOR" && node scripts/fabricar.mjs "${args[@]}" ) </dev/null 2>&1 | tee -a "$RAIZ/fabrica/ultimo-log.txt" | tail -n 40; [[ ${PIPESTATUS[0]} -eq 0 ]] || { echo "FALHOU: $estilo $alvo"; continue; }
  pasta="$(ls -dt "$AG"/videos/*/ 2>/dev/null | head -1)"
  if [[ -f "$pasta/final.mp4" ]]; then
    base="$(basename "${alvo%.md}")"
    cp "$pasta/final.mp4" "$RAIZ/videos/${base}.mp4"
    cp "$pasta/legenda.txt" "$RAIZ/videos/${base}.txt" 2>/dev/null || true
    cp "$pasta/revisao.jpg" "$RAIZ/videos/${base}_revisao.jpg" 2>/dev/null || true
    ok=$((ok+1))
  fi
  rm -rf "$AG"/videos
done < "$RAIZ/fabrica/pedido.txt"
echo "prontos: $ok" | tee -a "$RAIZ/fabrica/ultimo-log.txt"
[[ $ok -gt 0 ]] || exit 1

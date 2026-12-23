#!/bin/bash
# pedido.txt: uma linha por episódio, "voz <arquivo.json>" ou "video <arquivo.json>"
set -e
cd "$(dirname "$0")"
while read -r oque ep; do
  [ -z "$ep" ] && continue; [ "$oque" = "#" ] && continue
  id="${ep%.json}"; T="trabalho/$id"; mkdir -p "$T"
  [ -f "$T/voz.wav" ] || python3 voz.py "episodios/$ep" "$T" </dev/null
  [ "$oque" = "voz" ] && { rm -f "$T"/*.mp3; continue; }
  python3 som.py "episodios/$ep" "$T" </dev/null
  python3 render.py "episodios/$ep" "$T" </dev/null
done < pedido.txt

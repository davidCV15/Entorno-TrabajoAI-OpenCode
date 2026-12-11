#!/usr/bin/env bash
# Avisa cuando los archivos de instrucciones de OpenCode crecen más de lo recomendado.
# Recomendación oficial: menos de 200 líneas por archivo; el aviso de OpenCode salta a 150k caracteres.
set -u
cd "$(dirname "$0")/.."
MAX_CHARS=${MAX_CHARS:-20000}
MAX_LINEAS=${MAX_LINEAS:-200}
estado=0
revisar() {
  local f=$1 chars lineas
  [ -f "$f" ] || return 0
  chars=$(wc -c < "$f"); lineas=$(wc -l < "$f")
  if [ "$chars" -gt "$MAX_CHARS" ] || [ "$lineas" -gt "$MAX_LINEAS" ]; then
    echo "AVISO: $f tiene $chars caracteres / $lineas líneas (tope $MAX_CHARS / $MAX_LINEAS). Mover narrativa a docs/historia/ y reglas a docs/reglas/<area>/AGENTS.md."
    estado=1
  fi
}
revisar AGENTS.md
while IFS= read -r f; do revisar "$f"; done < <(find . -name AGENTS.md -not -path "./node_modules/*")
[ "$estado" -eq 0 ] && echo "AGENTS.md y reglas dentro de los topes ($(wc -c < AGENTS.md) caracteres en AGENTS.md)."
exit 0

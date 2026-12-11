#!/usr/bin/env bash
# Deja listo un worktree nuevo (Orca o `git worktree add`) para programar.
#
# Por qué existe: los .env no están en git y node_modules no se comparte entre
# worktrees, así que un worktree recién creado no compila ni corre pruebas.
# Copia los .env del repo principal (el primero de `git worktree list`) e instala
# dependencias. No toca contenedores ni servicios: hay una sola copia de la app
# corriendo y la usa un agente a la vez (ver docs/reglas/varios-agentes.md).
#
# Adaptar: la lista ARCHIVOS_ENV y los comandos de instalación del final.
# Uso (Orca lo corre solo por orca.yaml; a mano, desde la raíz del worktree):
#   ./scripts/preparar-worktree.sh
set -euo pipefail
cd "$(dirname "$0")/.."

ARCHIVOS_ENV=(.env backend/.env frontend/.env)

PRINCIPAL=$(git worktree list --porcelain | awk 'NR==1 {print $2}')
if [ "$PRINCIPAL" = "$(pwd)" ]; then
  echo "Este es el repo principal, no un worktree: nada que preparar."
  exit 0
fi

for f in "${ARCHIVOS_ENV[@]}"; do
  if [ -f "$PRINCIPAL/$f" ] && [ ! -f "$f" ]; then
    mkdir -p "$(dirname "$f")"
    cp "$PRINCIPAL/$f" "$f" && echo "copiado  $f"
  elif [ ! -f "$PRINCIPAL/$f" ]; then
    echo "AVISO: no existe $PRINCIPAL/$f (créalo desde su .env.example en el repo principal)."
  fi
done

# Instalación de dependencias: cambia esto por lo que use tu repo.
for d in backend frontend .; do
  if [ -f "$d/package-lock.json" ]; then
    (cd "$d" && npm ci --no-audit --no-fund)
  fi
done
if [ -f backend/prisma/schema.prisma ]; then
  (cd backend && npx prisma generate)
fi

echo "Listo. Typecheck y pruebas corren aquí; el navegador, solo desde un worktree a la vez."

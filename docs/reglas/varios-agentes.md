---
paths:
  - "orca.yaml"
  - "scripts/preparar-worktree.sh"
  - ".opencode/hooks/**"
  - ".opencode/settings.json"
  - "docs/orca/**"
---
# Reglas para trabajar con varios agentes en paralelo (Orca, worktrees)

- **Cada agente en su worktree**, con rama sacada de `desarrollo` y PR de vuelta a `desarrollo`; nunca a `integracion` ni a `produccion` (las mueve el líder del proyecto). Un worktree nuevo se prepara con `scripts/preparar-worktree.sh` (Orca lo corre por `orca.yaml`).
- **Una sola app corriendo**: solo UN agente a la vez verifica en el navegador; los demás se limitan a typecheck y pruebas. Quien vaya a verificar en el navegador lo dice antes y avisa al terminar.
- **La base local es compartida**: un agente puede crear lo que necesite con los datos de prueba, pero solo quien tiene el turno del navegador vuelve a sembrar o borra datos, y avisando.
- **Nadie espera para siempre**: pruebas y typecheck en PRIMER PLANO con tiempo máximo (`timeout 600 ...`), nunca esperando el aviso de un proceso en segundo plano. El coordinador pone tope a cada espera: si un agente pasa unos 10 minutos sin entregar o solo manda latidos, lee su salida (`orca orchestration worker-read`, `orca terminal read --screen`) y sus procesos (`pgrep -f vitest`), y lo destraba (`orca orchestration send`) o lo relanza en su worktree. Tras reiniciar Orca o el equipo, revisa `orca orchestration worker-list` y relanza lo que quedó `abandoned`.
- **Un revisor crítico por solicitud**: ningún cambio se une sin que otro agente, con la plantilla `docs/orca/revision.md`, lo haya leído y probado. El revisor no corrige: reporta; corrige el autor.
- **Los bloqueos son del harness, no de la memoria del agente** (`.opencode/hooks/bloqueos.py`, PreToolUse de Bash): push a ramas protegidas o desde ellas, merge de PR, comandos contra la base de producción sin solo lectura, commits con `Co-Authored-By` de asistentes o bots, y commits con claves o archivos `.env`. Valen para todos, en cualquier máquina; necesitan `python3` en el PATH. Un bloqueo nuevo lleva su prueba en `test_bloqueos.py`, que muestra que bloquea y que lo de todos los días pasa.

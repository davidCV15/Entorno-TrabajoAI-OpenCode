---
description: Cierra un cambio: nota de historia, regla del área y prueba que falla con el código anterior, todo en el mismo commit.
agent: build
---

Ejecuta `/cerrar-cambio` sobre $ARGUMENTS.

Todo en el MISMO commit que cierra el trabajo:

1. Nota de historia `docs/historia/F-0xx.md` y su fila en `docs/historia/README.md`.
2. Regla en `docs/reglas/<area>.md` si dejó un "siempre" o un "nunca".
3. Prueba que FALLA con el código anterior (di cuál).
4. Pendientes a `docs/PENDIENTES.md`.
5. `bash scripts/revisar-contexto.sh`: si avisa, reorganiza antes de cerrar.

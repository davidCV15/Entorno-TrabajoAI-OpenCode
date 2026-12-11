---
name: cerrar-cambio
description: Lo que lleva el mismo commit que cierra una feature, un fix o un incidente: nota de historia, regla del área y prueba que falla con el código anterior.
---
# Cerrar un cambio

Todo en el MISMO commit que cierra el trabajo; después nadie vuelve a hacerlo.

1. **Nota de historia** `docs/historia/F-0xx.md` (número consecutivo; `F-0xxb` si amplía una) y su fila en `docs/historia/README.md`: qué pasó, medición, decisiones y por qué. Aquí va la narrativa, nunca en `AGENTS.md`.
2. **Regla**, si el cambio dejó un "siempre" o un "nunca": una frase en `docs/reglas/<area>.md`, citando la nota. Si el área no existe, crea el archivo con sus `paths:`. Si aplica a todo el proyecto, como máximo una línea en las convenciones de `AGENTS.md`.
3. **Prueba que FALLA con el código anterior**: di cuál es y cómo lo comprobaste.
4. **Pendientes** que quedaron, a `docs/PENDIENTES.md` (créalo si no existe).
5. **Si cambia una decisión cerrada**, actualiza la línea en `AGENTS.md` y la regla afectada; no acumules versiones contradictorias.
6. `bash scripts/revisar-contexto.sh`: si avisa, reorganiza antes de cerrar.

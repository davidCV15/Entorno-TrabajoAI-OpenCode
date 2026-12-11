# Plantilla: spec de una tarea para un agente en Orca

Cópiala a un archivo (por ejemplo `/tmp/tarea-firma.md`), rellénala y pásala con
`--spec-file`. Un spec se escribe para alguien que no vio la conversación: el agente
arranca en un worktree limpio y solo tiene esto, `AGENTS.md` y las reglas del área.

---

**Tarea**: <una frase con el resultado para quien usa la app, no la lista de archivos>

**Contexto**: <de dónde viene: solicitud, incidente, nota de historia; qué se midió>

**Qué cambiar**:
- <punto 1>
- <punto 2>

**Qué NO tocar**: <lo que ya funciona en producción y queda igual; decisiones cerradas>

**Puedes editar**: <carpetas o archivos>; nada fuera de eso sin preguntar.

**Cómo se prueba** (en primer plano, con tope):
- typecheck y pruebas del área: `timeout 600 npx vitest run <carpeta>`
- la prueba nueva FALLA con el código anterior (di cuál)
- navegador: <solo si tienes el turno; si no, dilo>

**Entrega**: commit(s) en tu rama, `git push origin <rama>` y `gh pr create --base desarrollo`.
Al terminar, cierra con `/cerrar-cambio` (nota de historia, regla, prueba) y reporta
con `worker_done`: qué cambió, evidencia (comandos y salida), qué quedó abierto.

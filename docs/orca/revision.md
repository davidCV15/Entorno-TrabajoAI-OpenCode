# Plantilla: spec del revisor crítico

Se lanza en el MISMO worktree del autor cuando este termina (`--worktree <selector>`),
o en uno nuevo sacado de la rama del autor. El revisor sigue `/revisar`.

---

**Tarea**: revisión crítica de la rama `<rama>` (PR #<n>) antes de unirla a `desarrollo`.

**Qué hizo el autor, según él**: <pega el reporte del worker_done del autor>

**Tu trabajo**: `/revisar`. No corrijas nada: reporta. Comprueba que la prueba nueva
falla con el código anterior. Corre typecheck y pruebas tú mismo, en primer plano y
con tope. <Tienes / no tienes> el turno del navegador.

**Entrega**: reporta con `worker_done` usando la forma de `/revisar` (bloquea la unión,
conviene arreglar, verificado, veredicto).

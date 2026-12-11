---
description: Verifica un cambio antes de decir "verificado": typecheck honesto, pruebas, navegador y base de datos.
agent: build
model: anthropic/claude-sonnet-5-5#high
---

Ejecuta `/verificar` sobre $ARGUMENTS.

1. Typecheck honesto y pruebas, en primer plano y con tope:
   ```bash
   timeout 600 npx tsc --noEmit
   timeout 600 npx vitest run
   ```
2. Prueba en el navegador si tienes el turno (Chrome DevTools / MCP): clics, consola con 0 errores, pantalla del otro lado.
3. Comprueba en la base que lo que dice la pantalla es lo que quedó guardado.
4. Reporta qué corriste y qué viste. No marques como verificado si no corras 1 a 3.

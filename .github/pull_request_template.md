<!-- PR hacia desarrollo (nunca hacia integracion ni produccion). Lo revisa y lo une el líder del proyecto. -->

## Qué cambia

<!-- Para quien usa la app, no solo qué archivos tocaste. -->

## Cómo se probó

- [ ] Typecheck sin caché y pruebas, en primer plano
- [ ] La prueba nueva FALLA con el código anterior (di cuál):
- [ ] En el navegador, como lo haría la persona que lo usa. Pasos:
- [ ] Revisión crítica de otro agente (`/revisar`): veredicto y qué se corrigió

## Historia

- [ ] Nota `docs/historia/F-xxx.md` y su fila en `docs/historia/README.md`
- [ ] Si dejó una regla: una frase en el `docs/reglas/` del área, citando la nota

## Reglas críticas que aplican

- [ ] Nada falla en silencio; nada se borra sin vuelta atrás
- [ ] Lo que ya funciona en producción no se rediseña
- [ ] Sin claves ni archivos `.env`; commits sin `Co-Authored-By` de asistentes

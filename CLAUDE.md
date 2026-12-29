# Prueba de nivelación de matemáticas 7.º

Prueba de matemáticas de 20 preguntas para la nivelación de séptimo. Andrés no es programador: explícale los
cambios en español y sin jerga.

- Antes de cambiar algo, lee `.specify/memory/constitution.md` y `specs/001-prueba-nivelacion/plan.md`. Los
  comportamientos nuevos pasan por Spec Kit (`/speckit-specify` y las que siguen), en su propia carpeta de
  `specs/`.
- `npm test` rehace la cuenta de cada pregunta y simula a un estudiante presentándola. Debe pasar antes de
  subir a `main`, porque subir a `main` publica.
- Cada requisito `FR-xxx` de la especificación tiene al menos una prueba que lo nombra.
- Si cambias una pregunta, cambia también su función en `CUENTA`, dentro de
  `pruebas/especificacion.test.js`.
- La prueba es un solo archivo: no la separes en varios ni le agregues bibliotecas.
- Para otra prueba parecida, con otros temas o números, usa la skill `evaluacion-nivelacion-mate-7`.

| Dónde | Qué hay |
| --- | --- |
| `index.html`, en `CONFIG` | Lo que cambia el docente |
| `index.html`, en `PREGUNTAS` | Las preguntas, sus opciones y su procedimiento |
| `pruebas/especificacion.test.js` | Una prueba por requisito |

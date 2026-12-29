# Prueba de nivelación de matemáticas 7.º Constitution

## Core Principles

### I. Una sola respuesta, y es la correcta (NO NEGOCIABLE)

- Cada pregunta DEBE tener una única opción correcta, y una prueba automática DEBE rehacer la cuenta con los
  números del enunciado.
- Cada opción equivocada sale de un error que un estudiante comete de verdad, y la explicación dice cuál.

Razón: de esta nota depende que un niño apruebe la nivelación.

### II. Justa con el estudiante

- Recargar la página, quedarse sin luz o acabar el tiempo NUNCA borra lo que ya respondió.
- Las reglas se dicen antes de empezar: cuántas preguntas, cuánto tiempo y con qué nota se aprueba.
- Después de entregar, cada estudiante ve el procedimiento de todas las preguntas.

### III. Un solo archivo que abre en cualquier colegio

- La prueba es `index.html` y nada más: sin instalar, sin conexión y sin pedir nada a otros sitios.
- El nombre, el curso y las respuestas se quedan en el equipo donde se presenta.

### IV. El docente manda

- Todo lo que un docente cambiaría está en `CONFIG`, al comienzo del código.
- Lo que se cambia ahí DEBE verse también en las instrucciones.

## Restricciones técnicas

- HTML, CSS y JavaScript en un solo archivo, sin bibliotecas.
- El español es el de un salón de Colombia: pesos, kilos y ejemplos cercanos.
- La nota va de 1.0 a 5.0, con punto, como en las planillas del colegio.

## Flujo de desarrollo

- Un comportamiento nuevo pasa por `/speckit-specify`, `/speckit-plan`, `/speckit-tasks` y
  `/speckit-implement`, en ese orden, en una carpeta nueva de `specs/`.
- Corregir un error no necesita otra especificación: se corrige lo que esté mal, el código o el requisito, y
  se agrega la prueba que lo habría detectado.
- Cada requisito `FR-xxx` DEBE tener al menos una prueba que lo nombre.
- `npm test` DEBE pasar antes de subir a `main`, porque subir a `main` publica la página.
- Los títulos de las plantillas de Spec Kit se dejan en inglés para que sus comandos los reconozcan.

## Governance

- Esta constitución manda sobre cualquier otro documento del repositorio.
- Las enmiendas las aprueba Andrés y se registran subiendo la versión: MAYOR si se quita o redefine un
  principio, MENOR si se agrega uno, PARCHE si solo se aclara el texto.
- Todo plan incluye la sección "Constitution Check" y explica cualquier excepción.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29

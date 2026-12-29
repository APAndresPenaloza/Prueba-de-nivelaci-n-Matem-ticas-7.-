# Prueba de nivelación – Matemáticas 7.º

Prueba interactiva de selección múltiple con única respuesta (20 preguntas) para la nivelación de matemáticas de grado séptimo.

## Temas (4 preguntas por tema)

1. Operaciones con fracciones
2. Propiedades de la potencia en fracciones
3. Teorema de Pitágoras
4. Ecuaciones con fracciones
5. Regla de tres simple y compuesta

## Características

- Registro de nombre y curso del estudiante.
- Cronómetro de 2 horas; la prueba se entrega sola al acabarse el tiempo.
- Las opciones A–D se reordenan en cada intento para dificultar la copia.
- Si se recarga la página, se conservan las respuestas.
- Resultados con nota en escala 1.0–5.0 (aprueba con 3.0), desempeño por tema y revisión con el procedimiento de cada pregunta.
- Descarga de resultados en .csv e impresión / guardado en PDF.

## Uso

Abre `index.html` en cualquier navegador (no requiere internet) o, con GitHub Pages activado, usa el enlace del sitio.

## Configuración

Al inicio del código JavaScript de `index.html` está el objeto `CONFIG`, donde se puede cambiar el nombre de la institución, el tiempo, la nota de aprobación y si se barajan las opciones o las preguntas. Las instrucciones que lee el estudiante cambian solas.

## Cómo se desarrolla

Con [Spec Kit](https://github.com/github/spec-kit): primero se escribe qué debe hacer, después cómo, y solo entonces se cambia el código.

| Dónde | Qué hay |
|---|---|
| [`.specify/memory/constitution.md`](.specify/memory/constitution.md) | Las reglas que todo cambio respeta |
| [`specs/001-prueba-nivelacion/`](specs/001-prueba-nivelacion/spec.md) | Qué hace la prueba (`spec.md`), cómo está hecha (`plan.md`) y qué se comprobó (`tasks.md`) |
| `pruebas/` | Al menos una prueba por cada requisito `FR-xxx` |

`npm test` corre todas las pruebas. Deben pasar antes de subir un cambio a `main`.

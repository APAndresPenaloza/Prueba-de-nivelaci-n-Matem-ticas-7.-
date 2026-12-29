# Implementation Plan: Prueba de nivelación de matemáticas 7.º

**Branch**: `001-prueba-nivelacion` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Una página que guarda el intento en el navegador. Las preguntas son una lista con su opción correcta; la
prueba automática rehace cada cuenta con los números del enunciado. Al adoptar la especificación se corrigió
una diferencia: las instrucciones decían siempre "2 horas" y "3.0" aunque el docente cambiara la
configuración.

## Technical Context

**Language/Version**: JavaScript, HTML y CSS sin compilar. Node.js 22 o superior, solo para las pruebas

**Primary Dependencies**: ninguna

**Storage**: el almacenamiento del navegador, con la clave `nivelacion_mate7_v1`

**Testing**: `node --test`, con la página corriendo en un navegador de mentira escrito en la misma prueba

**Target Platform**: cualquier navegador actual, en computador o celular

**Project Type**: página web de un solo archivo

**Performance Goals**: abre al instante; pesa menos de 30 kB

**Constraints**: sin conexión y sin servidor (FR-011)

**Scale/Scope**: 20 preguntas, un estudiante por intento

## Constitution Check

| Principio | Cómo se cumple |
| --- | --- |
| I. Una sola respuesta | FR-002 rehace las 18 cuentas numéricas y revisa aparte las dos preguntas de razonamiento |
| II. Justa con el estudiante | FR-006, FR-007 y FR-009 simulan el reloj, la recarga y la entrega |
| III. Un solo archivo | FR-011 busca cualquier recurso o envío externo |
| IV. El docente manda | FR-012 cambia la configuración y lee las instrucciones |

Revisado antes de investigar y después de diseñar: cumple, sin excepciones.

## Project Structure

### Documentation (this feature)

```text
specs/001-prueba-nivelacion/
├── spec.md
├── plan.md             # Este archivo
├── research.md         # Decisiones que se conservan y por qué
├── data-model.md       # Los datos y sus reglas
├── quickstart.md        # Cómo comprobarlo
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html               # La prueba completa: preguntas, reglas y diseño
package.json             # npm test
pruebas/                 # Una prueba por requisito
```

**Structure Decision**: todo en `index.html`. Un docente puede enviarlo por correo o guardarlo en una
memoria, y separarlo en varios archivos rompería eso.

## Complexity Tracking

Sin excepciones a la constitución.

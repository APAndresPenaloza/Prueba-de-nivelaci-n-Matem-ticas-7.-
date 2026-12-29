# Tasks: Prueba de nivelación de matemáticas 7.º

**Input**: Design documents from `/specs/001-prueba-nivelacion/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: la constitución pide una prueba por requisito.

La prueba ya estaba publicada. Estas tareas comprueban cada requisito contra lo que hay, agregan las pruebas
que faltaban y corrigen lo que no cumplía.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas abiertas)
- **[Story]**: historia de spec.md a la que pertenece

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Instalar Spec Kit 1.5.1 en `.specify/` y `.claude/skills/`
- [x] T002 Escribir las reglas del proyecto en `.specify/memory/constitution.md`
- [x] T003 [P] Dar una sola orden para las pruebas, `npm test`, en `package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Abrir la página en un navegador de mentira y exigir una prueba por requisito en
  `pruebas/especificacion.test.js`

---

## Phase 3: User Story 1 - Presentar la prueba (Priority: P1)

**Independent Test**: presentarla completa, recargando a mitad de camino.

- [x] T005 [US1] Rehacer la cuenta de cada pregunta con los números de su enunciado en
  `pruebas/especificacion.test.js` (FR-001, FR-002, FR-003)
- [x] T006 [US1] Simular el inicio, el reloj y la recarga en `pruebas/especificacion.test.js` (FR-004,
  FR-006, FR-007)
- [x] T007 [P] [US1] Comprobar que no pide ni envía nada en `pruebas/especificacion.test.js` (FR-011)

---

## Phase 4: User Story 2 - Entender en qué fallé (Priority: P1)

**Independent Test**: entregar con un tema en blanco y ver que lo señala.

- [x] T008 [US2] Probar la nota, los temas y la revisión en `pruebas/especificacion.test.js` (FR-008,
  FR-009)

---

## Phase 5: User Story 3 - Aplicarla en mi curso (Priority: P2)

**Independent Test**: cambiar el tiempo y ver que lo dicen las instrucciones.

- [x] T009 [US3] Probar el orden de las opciones y la descarga en `pruebas/especificacion.test.js` (FR-005,
  FR-010)
- [x] T010 [US3] Hacer que las instrucciones de `index.html` salgan de `CONFIG`: decían siempre "2 horas" y
  "3.0" (FR-012)

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T011 [P] Explicar en `README.md` y `CLAUDE.md` cómo se trabaja con Spec Kit

---

## Dependencies & Execution Order

- Las fases 1 y 2 van antes que las historias.
- Las historias no dependen entre sí.

## Implementation Strategy

Primero las historias P1. Un comportamiento nuevo no se agrega aquí: va en su propia carpeta de `specs/`.

# Feature Specification: Prueba de nivelación de matemáticas 7.º

**Feature Branch**: `001-prueba-nivelacion`

**Created**: 2026-12-29

**Status**: Publicado

**Input**: User description: "actualiza todos los repositorios que hemos creado usando spec kit github […]
para que suba todo nuevamente sin que sea vide code". La prueba ya estaba publicada. Esta especificación
recoge lo que hace hoy, tomado de su código y su README, y es el punto de partida de cualquier cambio.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Presentar la prueba (Priority: P1)

Escribo mi nombre y mi curso, leo las reglas y respondo las 20 preguntas en el orden que quiera. Puedo
cambiar una respuesta antes de entregar.

**Why this priority**: es para lo que existe la página.

**Independent Test**: presentarla completa, recargando la página a mitad de camino.

**Acceptance Scenarios**:

1. **Given** la pantalla de inicio, **When** falta el nombre o el curso, **Then** no empieza y me dice qué
   falta.
2. **Given** que ya respondí varias, **When** se recarga la página, **Then** sigo donde iba, con mis
   respuestas y el tiempo que quedaba.
3. **Given** que se acaba el tiempo, **When** llega a cero, **Then** se entrega sola con lo que alcancé.
4. **Given** que me faltan preguntas, **When** toco entregar, **Then** me dice cuántas y puedo volver.

---

### User Story 2 - Entender en qué fallé (Priority: P1)

Al entregar veo la nota, cómo me fue en cada tema, qué debo reforzar y el procedimiento de cada pregunta.

**Why this priority**: es una nivelación: sirve si el estudiante aprende del error.

**Independent Test**: entregar con un tema completo en blanco y ver que lo señala.

**Acceptance Scenarios**:

1. **Given** 10 respuestas correctas de 20, **When** entrego, **Then** la nota es 3.0 y dice que aprobé.
2. **Given** un tema con menos de la mitad correcta, **When** veo el resultado, **Then** aparece entre los
   que debo reforzar.
3. **Given** la revisión, **When** miro una pregunta que fallé, **Then** veo mi respuesta, la correcta y
   cómo se llega a ella.

---

### User Story 3 - Aplicarla en mi curso (Priority: P2)

Como docente, pongo el nombre del colegio, ajusto el tiempo y la nota mínima, y recojo los resultados de
cada estudiante.

**Why this priority**: cada colegio tiene su nota mínima y su horario.

**Independent Test**: cambiar el tiempo a 45 minutos y ver que lo dicen las instrucciones y el reloj.

**Acceptance Scenarios**:

1. **Given** que cambio el tiempo o la nota mínima, **When** abro la prueba, **Then** las instrucciones, el
   reloj y el resultado usan lo que puse.
2. **Given** una prueba entregada, **When** descargo los resultados, **Then** Excel los abre en columnas y
   con las tildes bien.
3. **Given** dos estudiantes juntos, **When** presentan la prueba, **Then** ven las opciones en distinto
   orden.

### Edge Cases

- El tiempo se acaba con la página cerrada: al volver a abrirla, la prueba se entrega con lo guardado
  (FR-007).
- El navegador no deja guardar: la prueba se puede presentar, pero no se recupera si se recarga.
- Se entrega en blanco: la nota es 1.0 y no queda ninguna pregunta sin explicación (FR-008, FR-009).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La prueba DEBE tener 20 preguntas, cuatro por cada uno de los cinco temas, con cuatro opciones
  distintas y una sola correcta.
- **FR-002**: La opción marcada como correcta DEBE ser la que da la cuenta con los números del enunciado, y
  ninguna otra DEBE valer lo mismo.
- **FR-003**: Cada pregunta DEBE explicar su procedimiento.
- **FR-004**: La prueba NO DEBE empezar sin nombre y curso.
- **FR-005**: En cada intento, las opciones DEBEN cambiar de orden sin cambiar cuál es la correcta.
- **FR-006**: La prueba DEBE durar dos horas y entregarse sola al acabarse el tiempo.
- **FR-007**: Al recargar la página DEBEN seguir las respuestas y el tiempo que quedaba.
- **FR-008**: La nota DEBE ir de 1.0 a 5.0 en proporción a los aciertos y aprobar con 3.0; una pregunta sin
  responder cuenta como incorrecta.
- **FR-009**: Al entregar, la prueba DEBE mostrar la nota, el resultado por tema, los temas por reforzar y
  la revisión de cada pregunta.
- **FR-010**: Los resultados DEBEN poder descargarse para Excel e imprimirse.
- **FR-011**: La prueba DEBE abrir sin conexión y NO DEBE enviar datos.
- **FR-012**: Lo que el docente cambie en la configuración DEBE valer para la prueba y para lo que dicen las
  instrucciones.

### Key Entities

- **Pregunta**: enunciado, tema, cuatro opciones, cuál es la correcta y su procedimiento.
- **Intento**: el nombre y el curso, el orden de las opciones, las respuestas, la hora de inicio y la de
  cierre.
- **Configuración**: institución, minutos, nota para aprobar y si se cambia el orden.
- **Resultado**: aciertos, nota, si aprobó y aciertos por tema.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las respuestas marcadas coincide con la cuenta hecha aparte.
- **SC-002**: Con 10 aciertos la nota es 3.0 y se aprueba; con 9 no.
- **SC-003**: Recargar la página no pierde ninguna respuesta.
- **SC-004**: Cambiar el tiempo o la nota mínima en un solo lugar cambia todo lo que el estudiante lee.

## Assumptions

- Se presenta en el salón, con el docente presente: la página no impide copiar ni usar calculadora.
- Cada estudiante usa su propio equipo o navegador. En uno compartido hay que tocar "Nueva prueba" antes del
  siguiente.
- Los resultados se recogen descargando el archivo de cada estudiante; no hay un servidor que los reúna.
- Los temas son los de la nivelación de séptimo: fracciones, potencias, Pitágoras, ecuaciones y regla de
  tres.

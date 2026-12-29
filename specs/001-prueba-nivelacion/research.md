# Research: Prueba de nivelación de matemáticas 7.º

Decisiones que ya estaban tomadas en el código y se conservan. Revisadas el 29 de diciembre de 2026.

## 1. Cómo comprobar la clave de respuestas

**Decision**: la prueba saca los números del enunciado, hace la cuenta y la compara con cada opción.

**Rationale**: si alguien cambia un número del enunciado y olvida la respuesta, la prueba falla. Comparar
contra una lista fija no lo notaría.

**Alternatives considered**: revisar la clave a mano. Funciona una vez, pero no en el siguiente cambio.

## 2. Dónde quedan los resultados

**Decision**: en el equipo de cada estudiante, con descarga para Excel.

**Rationale**: no pide cuentas ni guarda datos de niños en un servidor.

**Alternatives considered**: un formulario en línea. Reuniría las notas solo, a cambio de conexión, cuentas
y tratamiento de datos de menores.

## 3. Contra la copia

**Decision**: cambiar el orden de las opciones en cada intento.

**Rationale**: dos vecinos no pueden comparar letras. El orden de las preguntas se puede cambiar también,
pero viene apagado para que el docente las explique en orden.

**Alternatives considered**: números distintos para cada estudiante. Haría falta un generador para cada
pregunta y las explicaciones dejarían de servir para todo el grupo.

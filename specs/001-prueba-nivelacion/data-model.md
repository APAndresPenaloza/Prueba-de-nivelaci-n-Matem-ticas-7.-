# Data Model: Prueba de nivelación de matemáticas 7.º

## Pregunta

| Campo | Qué es |
| --- | --- |
| `t` | El tema, de 0 a 4 |
| `s` | El enunciado |
| `o` | Las cuatro opciones |
| `c` | La posición de la correcta en `o`, antes de cambiar el orden |
| `e` | El procedimiento, que también dice de qué error sale cada opción |

## Intento

| Campo | Qué es |
| --- | --- |
| `nombre`, `curso` | Los que escribió el estudiante |
| `orden`, `perms` | El orden de las preguntas y el de las opciones de cada una |
| `resp` | La opción escogida en cada pregunta, por su posición original; vacío si no respondió |
| `inicio`, `fin`, `entrega` | Las horas. `fin` se fija al empezar: recargar no da más tiempo |
| `entregado` | Si ya no se puede cambiar |

## Nota

`1 + 4 × aciertos ÷ preguntas`, con un decimal.

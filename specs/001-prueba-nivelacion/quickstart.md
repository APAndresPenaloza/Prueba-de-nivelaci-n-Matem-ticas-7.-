# Quickstart: comprobar que cumple

## A. Todas las pruebas

`npm test` rehace las cuentas, simula a un estudiante que responde, recarga, deja acabar el tiempo y
entrega, y revisa los documentos. Toma un segundo y debe terminar en `fail 0`.

## B. A mano, en la página publicada

| # | Hacer | Debe pasar | Requisito |
| --- | --- | --- | --- |
| 1 | Abrir la página y tocar "Comenzar" sin nombre | No empieza y pide el nombre y el curso | FR-004 |
| 2 | Responder cinco preguntas y recargar | Siguen respondidas y el reloj no vuelve a empezar | FR-007 |
| 3 | Entregar | Nota, temas y revisión con procedimiento | FR-009 |
| 4 | Descargar los resultados y abrirlos en Excel | Salen en columnas y con las tildes bien | FR-010 |
| 5 | Poner `minutos: 45` en `CONFIG` y abrir la página | Las instrucciones y el reloj dicen 45 minutos | FR-012 |

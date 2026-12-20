# 01. Persona y hallazgos del Progreso 1

Fuente: presentación del Progreso 1 "Desarrollo de un prototipo de interfaz de usuario con análisis de usuario y competencia" (SubmitSafe, 2026).

## Persona

| Campo | Contenido |
|---|---|
| Nombre y edad | Pedro Torres, 19 años |
| Ocupación y contexto | Estudiante universitario. Usa plataformas educativas con frecuencia para entregar sus actividades y maneja distintas versiones de sus tareas. |
| Objetivo con la interfaz | Entregar rápidamente, comprobar que escogió el archivo correcto y saber cuándo terminó la entrega. |
| Frustraciones | Mensajes poco claros, confusión entre cargar y entregar, y tener que verificar varias veces el estado. |
| Dispositivo y habilidades | Usa plataformas educativas con frecuencia (Brightspace, Classroom), así que está cómodo con la tecnología. La app debe funcionar en el computador del laboratorio y en el celular (requisito del caso del curso). |
| De dónde sale | Encuesta y entrevistas del P1 a estudiantes de colegio y universidad de unos 16 a 23 años (n = 6): 4 de 6 tuvieron dificultades con el estado de la entrega, el archivo o el formato; 5 de 6 consideran importante una confirmación más clara; 4 de 6 consideran útil revisar el documento antes de entregarlo. |

**Necesidades:** vista previa del documento, estados claros y confirmación final.

## Escenario

Pedro termina su informe final de Interacción Humano-Computador una noche antes de la fecha límite. Abre la actividad en el computador, revisa que pide un PDF de máximo 20 MB y elige el archivo desde su carpeta, donde tiene varias versiones con nombres parecidos. Al ver las marcas verdes de validación piensa que ya terminó y casi cierra la página; el aviso de que la tarea aún no se entregó lo detiene. Revisa la vista previa, confirma que es la versión final, presiona "Entregar" y confirma. Al día siguiente, desde el celular, abre la actividad y ve que está "Entregada", con el archivo, la fecha y el identificador de su comprobante.

## Hallazgos de la evaluación heurística (Nielsen)

Problemas que encontramos en la interfaz original y en las plataformas de la competencia (P1), con la heurística que incumplen. En el P1 no asignamos gravedad con la escala 0 a 4; la columna dice la prioridad que les dimos en el backlog del Taller ágil.

| # | Heurística | Problema observado (pantalla y elemento) | Gravedad (0 a 4) |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | Brightspace: después de adjuntar el archivo no queda claro si la tarea ya se envió; la diferencia entre seleccionar y entregar no es visible. | No asignada en el P1 (prioridad "Debe" en el backlog: H01, H03, H08) |
| 2 | Prevención de errores | Se puede subir una versión o un formato incorrecto sin revisarlo antes de enviar (Classroom: falta reforzar la revisión antes de confirmar). | No asignada en el P1 (prioridad "Debe": H05; "Debería": H04) |
| 3 | Reconocimiento antes que recuerdo | El estudiante tiene que recordar los requisitos (formato, tamaño) mientras elige el archivo, y volver atrás para compararlos. | No asignada en el P1 (prioridad "Debería": H07) |
| 4 | Control y libertad del usuario | No hay una forma clara de cambiar el archivo antes del envío definitivo. | No asignada en el P1 (resuelto en la pantalla 02 con "Cambiar archivo" y "Eliminar") |
| 5 | Visibilidad del estado del sistema | Canvas y Brightspace: la confirmación existe, pero no ofrece un comprobante verificable (archivo, fecha, hora). | No asignada en el P1 (prioridad "Debería": H09) |

## Análisis de competencia (P1)

| Plataforma | Característica | Oportunidad |
|---|---|---|
| Brightspace | Permite adjuntar, enviar y consultar entregas | Hacer más visible la diferencia entre seleccionar y entregar |
| Classroom | Permite adjuntar, entregar y retirar envíos | Reforzar la revisión antes de confirmar |
| Canvas | Tiene diferentes métodos de entrega y confirmación | Integrar revisión y confirmación en un recorrido más visual |

## Patrones de Tidwell que usaron o propusieron

- **Vista previa / "entrega espejo"** (pantalla 03): el estudiante ve exactamente lo que se enviará antes de confirmar, para no escoger una versión incorrecta.
- **Prevención de errores con validación contextual** (pantallas 02 y 02.1): las marcas de formato y tamaño aparecen junto al archivo elegido, y un archivo no permitido muestra el motivo y cómo corregirlo.
- **Confirmación antes de una acción definitiva** (pantalla 03.1): un cuadro "¿Entregar esta tarea?" con el archivo que se enviará.
- **Gratificación instantánea y comprobante** (pantallas 04 y 05): "¡Tarea entregada!" en la misma secuencia, con fecha, hora e ID.
- **Estado persistente** (pantalla 06): al volver a la actividad se ve "Entregada" en lugar del formulario vacío.

Decisiones de diseño del P1 y su principio HCI:

| Necesidad | Decisión de diseño | Principio |
|---|---|---|
| Dudas sobre si ya se entregó | Estados "Todavía no entregado" y "Tarea entregada" | Visibilidad del estado |
| Riesgo de escoger una versión incorrecta | Entrega espejo | Prevención de errores |
| Problemas con formato | Revisión contextual | Reconocimiento antes que recuerdo |
| Necesidad de corregir antes del envío | Cambiar archivo | Control y libertad |
| Necesidad de seguridad antes de enviar | Confirmación final | Prevención de errores |
| Necesidad de verificar después | Comprobante con fecha, hora y archivo | Visibilidad del estado, consistencia |

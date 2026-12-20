# 04. Backlog (Taller ágil, semana 11)

Backlog del Taller ágil de SubmitSafe (NRC 5447, Equipo 07: Davis Cuenca, Joaquín Castillo, Axel Paredes y Camila Murillo, 6 de diciembre de 2026). La revisión INVEST fue una autorrevisión del equipo (no se hizo la ficha con el equipo vecino): separamos la vista previa de sus controles (H05 y H06) y el comprobante de su descarga (H09 y H12) para que cada historia se pueda probar por separado con datos de ejemplo.

- **Product Owner:** Davis Cuenca (sprint 1). Los roles rotan cada sprint.
- **Scrum Master:** Joaquín Castillo (sprint 1).

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| H01 | Como estudiante con una tarea pendiente, quiero ver su estado y sus requisitos para saber qué debo entregar antes de elegir el archivo. | Dado que tengo una tarea pendiente, cuando abro la URL pública en una PC del laboratorio y en un celular, entonces veo "Pendiente de entrega" y los requisitos: PDF, máximo 20 MB, 1 archivo. | Requisito del caso 1 (URL pública, laboratorio y celular). Entrevista E4, min. 0:50 (n = 1): revisó los requisitos antes de elegir. Prueba P2, tarea 1: 40 de 48. | Debe | S | 1 | Hecha |
| H02 | Como estudiante que va a entregar su informe, quiero seleccionar un PDF de mi equipo para adjuntarlo a la tarea. | Dado que estoy en la actividad pendiente, cuando selecciono un PDF de hasta 20 MB, entonces veo su nombre y tamaño, y el estado sigue en "Pendiente de entrega". | Flujo principal probado. Prueba P2, tarea 1: 40 de 48 sin desvíos; facilidad 4,29 de 5 (n = 48). | Debe | M | 1 | Hecha |
| H03 | Como estudiante que ya eligió su archivo, quiero ver junto a las marcas verdes un aviso de entrega pendiente para no creer que mi tarea ya se envió. | Dado que seleccioné un PDF válido y aparecen las marcas verdes, cuando miro la tarjeta "Revisión del archivo" sin desplazarme, entonces leo junto a ellas "Entrega pendiente: tu tarea aún no ha sido enviada". | Entrevista E2, min. 2:18 (n = 1): "al lado de las marcas verdes le pondría un mensaje que diga que la entrega sigue pendiente porque ahí fue donde yo dudé". E3, min. 2:19 (n = 1): a menudo deja el archivo seleccionado creyendo que ya entregó. | Debe | S | 2 | En curso |
| H04 | Como estudiante que se equivoca de archivo, quiero recibir un mensaje claro al elegir uno no permitido para corregirlo antes de entregar. | Dado que la actividad solo acepta PDF de hasta 20 MB, cuando elijo un .docx o un archivo más pesado, entonces veo "Este archivo no se puede entregar" con el motivo y el botón "Seleccionar otro archivo", y no puedo continuar. | Prueba P2, tarea 2 (requisitos y formato): 6 de 48 no verificaron correctamente las condiciones. | Debería | S | 3 (adelantada al 1) | Hecha |
| H05 | Como estudiante que revisa antes de entregar, quiero ver una vista previa de mi PDF para comprobar que es el archivo correcto. | Dado que seleccioné un PDF válido, cuando presiono "Continuar a revisión", entonces veo la primera página de mi archivo y su nombre. | Entrevistas E1 (min. 5:48), E2 (min. 2:18) y E4 (min. 3:04) (3 de 4): la vista previa les sirve para revisar el archivo antes de enviarlo. Prueba P2, tarea 2: 42 de 48. | Debe | M | 2 | Pendiente |
| H06 | Como estudiante que revisa un informe de varias páginas, quiero cambiar de página y ampliar la vista previa para detectar errores antes de entregar. | Dado que la vista previa muestra un PDF de 8 páginas, cuando presiono ">" y luego "+", entonces el contador muestra "Página 2 de 8" y el zoom supera el 100 %. | Entrevista E1, min. 1:58 a 2:22 (n = 1): los botones de zoom no funcionaban y solo pudo ver la primera de las 8 páginas. | Podría | S | 4 | Pendiente |
| H07 | Como estudiante que verifica su entrega, quiero ver los requisitos al lado de los datos de mi archivo para compararlos sin retroceder. | Dado que estoy en la vista previa, cuando miro el panel "Requisitos de la actividad", entonces veo formato, tamaño y número de archivos, cada uno junto al valor detectado en mi archivo. | Hallazgo cualitativo P2: punto de fricción "contrastar requisitos" (4 puntos señalados por 9 de 24 respuestas). E4, min. 3:04 (n = 1): quiere verlos al revisar, sin regresar. | Debería | S | 3 | Pendiente |
| H08 | Como estudiante listo para entregar, quiero confirmar el envío en un cuadro de confirmación para entregar a propósito y que mi tarea quede registrada. | Dado que estoy en la vista previa, cuando presiono "Entregar" y luego "Sí, entregar", entonces se guardan archivo, fecha y hora y aparece "Tarea entregada"; si presiono "Cancelar", sigue pendiente. | Requisito del caso 2 (de principio a fin, con datos guardados). Prueba P2, tarea 3: 44 de 48. | Debe | M | 2 | Pendiente |
| H09 | Como estudiante que acaba de entregar, quiero ver un comprobante de mi entrega para tener una prueba de que quedó hecha. | Dado que mi entrega fue confirmada, cuando presiono "Ver comprobante", entonces veo nombre del archivo, fecha, hora e identificador de la entrega. | Entrevistas E1 (min. 5:19), E2 (min. 1:58), E3 (min. 3:03) y E4 (min. 2:42) (4 de 4): quieren una prueba (comprobante, nombre del archivo, hora o ID) de que se entregó. | Debería | S | 3 | Pendiente |
| H10 | Como estudiante que ya entregó, quiero volver a mis actividades y ver la tarea como entregada para no dudar ni intentar enviarla otra vez. | Dado que mi tarea está entregada, cuando presiono "Volver a actividades" o recargo la página, entonces veo "Entregada" con el archivo y la fecha, sin el área para subir archivos. | Hallazgo cualitativo P2: al volver aparecía como "Pendiente" (4 puntos señalados por 9 de 24 respuestas). | Debería | S | 3 | Pendiente |
| H11 | Como estudiante que entrega desde su celular, quiero ver completos los botones del cuadro de confirmación para confirmar o cancelar sin equivocarme. | Dada una pantalla de 360 px de ancho, cuando se abre el cuadro de confirmación, entonces "Cancelar" y "Sí, entregar" se ven completos, del mismo ancho y sin desplazamiento horizontal. | Hallazgo cualitativo P2: botón recortado en pantallas estrechas (4 puntos señalados por 9 de 24). Requisito del caso 1. | Debería | S | 3 | Pendiente |
| H12 | Como estudiante que guarda respaldos, quiero descargar el comprobante en PDF para conservarlo fuera de la plataforma. | Dado que estoy en el comprobante, cuando presiono "Descargar comprobante (PDF)", entonces se descarga un PDF con los mismos datos que muestra la pantalla. | Entrevista E1, min. 3:24 a 3:48 (n = 1): el botón "Descargar comprobante" no funcionaba y pidió corregirlo. | No esta vez | M | — | No esta vez |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

Talla: S = menos de un día de trabajo del equipo; M = 2 o 3 días. P2 = evaluación de usabilidad del prototipo (Progreso 2). Cada historia puede construirse y probarse con datos de ejemplo, sin esperar a otra.

### Por qué las historias "Debe"

| Id | Por qué sin ella no se completa la tarea principal |
|---|---|
| H01 | Es la entrada al flujo: sin ver la actividad y sus requisitos, el estudiante no puede empezar la entrega. |
| H02 | Sin adjuntar un archivo no existe nada que entregar. |
| H03 | Si cree que ya envió la tarea al ver las marcas verdes, puede salir sin entregarla. |
| H05 | La tarea principal es entregar el archivo correcto: sin vista previa no puede comprobar su contenido antes de enviarlo. |
| H08 | Es la acción que realiza y guarda la entrega. |

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 (plan: 7 a 13 dic; cerrado el 20 dic) | Publicar en una URL pública el flujo navegable donde se ve la actividad y se selecciona un PDF. | H01, H02 (y H04, adelantada) |
| 2 | 13 (plan: 14 a 20 dic) | Completar la entrega de principio a fin, con datos guardados y sin falsas señales de envío. | H03, H05, H08 |
| 3 | 14 (4 a 10 ene) | Prevenir errores y cerrar el ciclo de entrega con las mejoras del P2. | H07, H09, H10, H11 |
| 4 | 15 (11 a 17 ene) | Probar la aplicación con usuarios, corregir lo encontrado y añadir los controles de la vista previa. | H06 |

Roles por sprint (Product Owner / Scrum Master): sprint 1, Davis / Joaquín; sprint 2, Axel / Camila; sprint 3, Joaquín / Davis; sprint 4, Camila / Axel. Los cuatro integrantes también construyen.

Responsables del sprint 1: H01 (ver estado y requisitos, incluye publicar la URL), Axel Paredes y Camila Murillo; H02 (seleccionar el PDF), Davis Cuenca y Joaquín Castillo.

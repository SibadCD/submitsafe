# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** publicar en una URL pública el flujo navegable donde se ve la actividad y se selecciona un PDF.
- **Historias:** H01 y H02. Además se adelantó H04 (ver abajo).
- **Roles:** Product Owner, Davis Cuenca; Scrum Master, Joaquín Castillo.
- **Fechas:** planificado del 7 al 13 de diciembre de 2026; cerrado y publicado el 20 de diciembre de 2026.
- **URL publicada:** https://sibadcd.github.io/submitsafe/

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H01 | Pantalla 01 "Actividad pendiente" igual al Figma: tarjeta de la actividad con "Pendiente de entrega", fecha y profesor; tarjeta "Requisitos de entrega" (PDF, 20 MB, 1 archivo); menú lateral y barra superior. En el celular se apila en una columna y el menú se abre con un botón. Publicada en GitHub Pages. | Davis Cuenca (PO), en computador y celular | `H01: ver estado y requisitos de la actividad (pantalla 01, escritorio y celular)` |
| H02 | Selección del PDF con el botón "Seleccionar archivo (PDF válido)" o arrastrándolo a la zona de carga. Se revisa que sea un PDF real (empieza con `%PDF`) de hasta 20 MB. Pantalla 02 "Archivo seleccionado" con el nombre, el tamaño y, si se pueden contar, las páginas del archivo; el estado sigue en "Pendiente de entrega". "Cambiar archivo" y "Eliminar" funcionan. El archivo elegido se guarda en `localStorage`: al recargar se sigue viendo. | Axel Paredes y Camila Murillo (PO), en computador y celular | `H02 y H04: seleccionar el PDF, guardarlo al recargar y estado de error` |
| H04 (adelantada) | Pantalla 02.1 "Estado de error": un archivo que no es PDF, o que pesa más de 20 MB, muestra "Este archivo no se puede entregar" con el motivo, "¿Qué puedes hacer?" y "Seleccionar otro archivo", y no deja continuar. El enlace "Probar con archivo inválido (.docx)" del Figma lleva a esta pantalla. Se adelantó porque el enlace está en la pantalla 01 del Figma y porque un selector de archivos real necesita un camino para los archivos no permitidos. | Joaquín Castillo (PO), en computador y celular | `H02 y H04: seleccionar el PDF, guardarlo al recargar y estado de error` |

**Cómo probarlo:** abrir la URL → "Seleccionar archivo (PDF válido)" → elegir un PDF → se ve la pantalla 02 con el nombre y el tamaño → recargar la página (sigue el archivo) → "Eliminar" (vuelve a 01) → "Probar con archivo inválido (.docx)" (pantalla 02.1) → "Seleccionar otro archivo". En el celular, lo mismo, más el botón de menú (☰).

**Revisión técnica antes de publicar:** se probó con Chrome a 1440 × 900, 390 × 844 y 360 × 740: sin desplazamiento horizontal y sin errores en la consola. Se probaron un PDF de 8 páginas, un .docx, un "PDF" de 21 MB y un .docx renombrado a .pdf: los tres últimos llevan al estado de error con su motivo.

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** No se realizó en este sprint: la aplicación se terminó de publicar fuera de clase.
- **Dónde se trabó:** sin datos todavía.
- **Sugerencia:** se hará la prueba con el equipo vecino en la clase del lunes 4 de enero, desde la URL en un celular, y sus resultados se anotarán en el sprint 2.

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| En el celular, el menú lateral se oculta tras un botón "Menú" (☰), el logo pasa a la barra superior, el contenido va en una columna y, por debajo de 420 px, solo se ve el avatar (sin "Camila"). El Figma solo tiene versión de escritorio. | La dejamos | Entrevista E1, min. 6:46 (n = 1): para el celular, el menú "lo haría una barra desplegable [...] que se mostrara un botón que permitiera ocultarla o hacer que se muestre". Requisito del caso 1 y criterio de H01: la URL debe abrirse en un celular. El informe del P2 deja como pendiente "una versión completamente responsiva para teléfonos con una barra lateral desplegable". A 360 px el nombre provocaba desplazamiento horizontal (H11 pide pantallas de 360 px sin desplazamiento). |
| Entre 900 y 1100 px de ancho (computadores con pantalla mediana o ventana reducida) las tarjetas van en una sola columna; las dos columnas del Figma aparecen desde 1100 px. | La dejamos | Al revisar la URL publicada en una ventana de unos 1000 px, la columna derecha quedaba de unos 120 px y el botón "Seleccionar archivo (PDF válido)" se partía en cuatro líneas (requisito del caso 1: debe abrirse bien en el computador del laboratorio). A 1440 px se ve igual que el Figma. |
| El archivo de la pantalla 02 muestra el nombre, el tamaño y las páginas del PDF que elige el usuario, no "SubmitSafe_Informe_Final.pdf · 4.2 MB · 8 páginas". Si el PDF guarda sus páginas comprimidas, no se muestra el número de páginas. | La dejamos | Criterio de H02: "veo su nombre y tamaño". El número de páginas no está en el criterio; contarlo siempre necesitaría una librería de PDF (se evaluará con H05). |
| Textos secundarios del Figma de 13 a 15 px subidos a 16 px (migas, datos de la actividad, requisitos, etiqueta de estado). Por eso "El archivo aún NO ESTÁ ENTREGADO" puede pasar a la línea de abajo. | La dejamos | Accesibilidad mínima del proyecto (`AGENTS.md`: letra de 16 px o más) y punto 4 de "funcionando" (W3C COGA). |
| Dos colores oscurecidos: el gris de las migas y metadatos (#6b7896 → #5a6684) y el texto de la etiqueta "Pendiente de entrega" (#b45309 → #92400e). | La dejamos | Contraste medido con la fórmula WCAG: #6b7896 sobre el fondo #f3f6fc da 4,08:1 y #b45309 sobre #fff0dc da 4,48:1, ambos bajo el mínimo AA de 4,5:1. Los nuevos dan 5,29:1 y 6,33:1. |
| "Continuar a revisión →" se ve desactivado y debajo dice "La revisión y el envío llegan en el sprint 2." | La corregimos en el sprint 2 | La pantalla 03 es la historia H05 (sprint 2). Un botón que no responde sin explicación confunde (lectura fácil, W3C COGA); al construir H05 se activa y se quita la nota. |
| Si el archivo pesa más de 20 MB, el error dice "Este archivo pesa más de 20 MB, el tamaño máximo de esta actividad." y sugiere "Reducir el tamaño de tu PDF". El Figma solo tiene el caso del formato. | La dejamos | Criterio de H04: el mensaje debe dar el motivo también para "un archivo más pesado". Encuesta P2, tarea 2: 6 de 48 no verificaron bien las condiciones. |
| Inicio, Mis entregas, Calendario, Perfil, Cerrar sesión y la campana no llevan a ninguna pantalla. | La dejamos | Igual que en el prototipo: el P2 deja Calendario y Perfil para versiones futuras y no hay inicio de sesión (fuera de alcance, `docs/00-proyecto.md`). |
| Íconos tomados del set Lucide (mismo trazo y forma que los del Figma), dibujados en el HTML. | La dejamos | Los íconos exportados del Figma no se pudieron descargar en el entorno de trabajo; Lucide es el set de trazo que se ve en el Figma y permite cambiar el color con CSS. |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): alta en escritorio (pantallas 01, 02 y 02.1 con los mismos textos, colores, tipografía Inter y distribución del Figma); media-alta en el celular, que el Figma no diseñó.
- **Qué hace** (baja, media o alta): media. El flujo del sprint 1 funciona con archivos reales y se guarda al recargar; la revisión, la confirmación y el comprobante (pantallas 03 a 06) llegan en los sprints 2 y 3.

### Al cerrar: qué sigue y qué nos frena

- **Pasan al sprint 2:** H03, H05 y H08, como estaba planificado.
  - H03 queda "En curso": la pantalla 02 ya muestra el aviso ámbar del Figma ("Archivo validado, pero la tarea AÚN NO HA SIDO ENTREGADA..."), pero el criterio de H03 pide el texto "Entrega pendiente: tu tarea aún no ha sido enviada" y verlo sin desplazarse. Sin dato: el equipo decide cuál de los dos textos queda y se comprueba en el celular.
  - H05 necesita guardar el archivo (no solo sus datos) para mostrar su primera página también después de recargar; `localStorage` no alcanza para PDF de hasta 20 MB, así que se evaluará IndexedDB.
- **Objetivo propuesto para el sprint 2:** completar la entrega de principio a fin, con datos guardados y sin falsas señales de envío (H03, H05, H08).
- **Qué nos frena:** el sprint 1 se cerró una semana después de lo planificado, así que el sprint 2 se corre a la semana del 4 de enero junto con la prueba con el equipo vecino; el plan de fechas se ajusta en clase.

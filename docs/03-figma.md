# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista): [SUBMITSAFE_PrototipoInterfaz (Copy)](https://www.figma.com/design/WqTQFn2DsY0AxtsWr6jCEY/SUBMITSAFE_PrototipoInterfaz--Copy-?node-id=3-4585&p=f), página "PROTOTIPO: flujo completo (01 a 06)". [Prototipo navegable](https://www.figma.com/proto/WqTQFn2DsY0AxtsWr6jCEY/SUBMITSAFE_PrototipoInterfaz--Copy-?node-id=2023-95&p=f&t=uUb1Vgw6rRASVfBD-1&scaling=min-zoom&content-scaling=fixed&page-id=2023%3A2&starting-point-node-id=2023%3A95).
- **Flujo principal** (en orden): 01 Actividad pendiente → 02 Archivo seleccionado → 03 Entrega espejo → 03.1 Confirmación → 04 Tarea entregada → 05 Comprobante → 06 Actividad completada. Camino de error: 01 → 02.1 Estado de error → 01/02.

Todas las pantallas son de escritorio (1440 × 900) y comparten el mismo marco:

- **Menú lateral:** "SubmitSafe", "Inicio", "Actividades" (activa), "Mis entregas", "Calendario", "Perfil" y, abajo, "Cerrar sesión".
- **Barra superior:** ícono de notificaciones, avatar "C" y "Camila".

Datos de ejemplo de la actividad (iguales en todas las pantallas): "Proyecto de Interacción Humano-Computador", "Entrega: 20 de octubre de 2026, 23:59", "Profesor: Ana García".

## Pantallas

### Pantalla 01: Actividad pendiente (sprint 1: H01 y H02)

![01 Actividad pendiente](figma/01-actividad-pendiente.png)

- **Para qué sirve:** ver la actividad, su estado y sus requisitos antes de elegir el archivo, y elegir el PDF.
- **Textos exactos:** "‹ Actividades"; título "Proyecto de Interacción Humano-Computador"; etiqueta "● Pendiente de entrega"; "Entrega: 20 de octubre de 2026, 23:59"; "Profesor: Ana García"; tarjeta "Requisitos de entrega" con "Formato: PDF", "Tamaño máximo: 20 MB", "Máximo: 1 archivo"; zona de carga "Arrastra tu archivo aquí" / "o"; botón "Seleccionar archivo (PDF válido)"; enlace "Probar con archivo inválido (.docx)"; aviso "Todavía no has entregado esta actividad."
- **Qué pasa al tocar cada botón:** "Seleccionar archivo (PDF válido)" lleva a la pantalla 02. "Probar con archivo inválido (.docx)" lleva a la pantalla 02.1.

### Pantalla 02: Archivo seleccionado (sprint 1: H02; el aviso ámbar es de H03)

![02 Archivo seleccionado](figma/02-archivo-seleccionado.png)

- **Para qué sirve:** ver el archivo elegido y su validación, con el estado todavía en "Pendiente de entrega".
- **Textos exactos:** etiqueta "● Pendiente de entrega" y, a su lado, "El archivo aún NO ESTÁ ENTREGADO"; tarjeta "Archivo seleccionado" con "SubmitSafe_Informe_Final.pdf" y "PDF · 4.2 MB · 8 páginas"; botones "Cambiar archivo" y "Eliminar"; tarjeta "Revisión del archivo" con "Formato PDF", "Tamaño permitido (máx. 20 MB)", "Archivo listo para revisar"; aviso "Archivo validado, pero la tarea **AÚN NO HA SIDO ENTREGADA.** Presiona 'Continuar a revisión' para confirmar el envío."; botón "Continuar a revisión →".
- **Qué pasa al tocar cada botón:** "Cambiar archivo" abre de nuevo el selector. "Eliminar" quita el archivo y vuelve a la pantalla 01. "Continuar a revisión →" lleva a la pantalla 03.

### Pantalla 02.1: Estado de error (archivo no permitido)

![02.1 Estado de error](figma/02-1-estado-de-error.png)

- **Para qué sirve:** explicar por qué el archivo no se puede entregar y cómo corregirlo.
- **Textos exactos:** "Este archivo no se puede entregar"; "Esta actividad acepta únicamente archivos PDF."; archivo "Informe_Final.docx", "DOCX · 3.1 MB"; tarjeta "¿Qué puedes hacer?" con "✦ Convertir tu archivo a PDF" y "✦ Seleccionar otro archivo"; botón "Seleccionar otro archivo". A la izquierda siguen la actividad y los requisitos.
- **Qué pasa al tocar cada botón:** "Seleccionar otro archivo" vuelve a la carga del archivo (pantalla 02 en el prototipo).

### Pantalla 03: Entrega espejo (sprint 2: H05; sprint 3: H07; sprint 4: H06)

![03 Entrega espejo](figma/03-entrega-espejo.png)

- **Para qué sirve:** revisar exactamente lo que se enviará.
- **Textos exactos:** "Revisa tu entrega"; "Esto es exactamente lo que se enviará."; visor con "Página 1 de 8" y "100%"; tarjeta "Tu entrega" con el archivo, "Actividad: Proyecto de Interacción Humano-Computador" y "Estado: Todavía no entregado"; tarjeta "Requisitos de la actividad" con "Formato: PDF / Tu archivo: PDF", "Tamaño máximo: 20 MB / Tu archivo: 4.2 MB", "Máximo: 1 archivo / Tu entrega: 1 archivo"; botones "← Cambiar archivo" y "Entregar tarea →".
- **Qué pasa al tocar cada botón:** "← Cambiar archivo" vuelve a la pantalla 02. "Entregar tarea →" abre la pantalla 03.1.

### Pantalla 03.1: Confirmación (sprint 2: H08; sprint 3: H11)

![03.1 Confirmación](figma/03-1-confirmacion.png)

- **Textos exactos:** "¿Entregar esta tarea?"; "Enviarás:" con el archivo; "Una vez entregada, el sistema registrará esta versión."; botones "Cancelar" y "Sí, entregar".
- **Qué pasa al tocar cada botón:** "Cancelar" cierra el cuadro y la tarea sigue pendiente. "Sí, entregar" registra la entrega y lleva a la pantalla 04.

### Pantalla 04: Tarea entregada (sprint 2: H08)

![04 Tarea entregada](figma/04-tarea-entregada.png)

- **Textos exactos:** "¡Tarea entregada!"; "Tu entrega fue registrada correctamente."; tarjeta "Detalles de la entrega" con el archivo, "Fecha: 20 de octubre de 2026", "Hora: 17:42", "Estado: Entregada", "ID: SS-2026-1842"; botones "Ver comprobante" y "Volver a actividades".
- **Qué pasa al tocar cada botón:** "Ver comprobante" lleva a la pantalla 05. "Volver a actividades" lleva a la pantalla 06.

### Pantalla 05: Comprobante (sprint 3: H09; H12 queda fuera)

![05 Comprobante](figma/05-comprobante.png)

- **Textos exactos:** "Comprobante de entrega"; "Entrega registrada"; "Actividad", "Archivo" ("SubmitSafe_Informe_Final.pdf · PDF · 4.2 MB · 8 páginas"), "Fecha", "Hora", "Estado: Entregada", "ID de entrega: SS-2026-1842"; botones "Descargar comprobante (PDF)", "Ver archivo" y "Volver a actividades".

### Pantalla 06: Actividad completada (sprint 3: H10)

![06 Actividad completada](figma/06-actividad-completada.png)

- **Textos exactos:** etiqueta "✓ Entregada"; archivo "SubmitSafe_Informe_Final.pdf"; "• Entregado el 20 de octubre de 2026, 17:42"; botón "Ver comprobante"; aviso "Actividad entregada correctamente. ID: SS-2026-1842".

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Cierre del flujo después de entregar: "Volver a actividades" en 04 y 05, y nueva vista 06 con la etiqueta "Entregada", resumen e ID | 9 de 24 respuestas abiertas (37,5 %) señalaron fricciones de flujo; la respuesta #47 dijo que "Volver" regresaba a la vista previa pendiente | 04, 05 y 06 |
| Aviso ámbar dentro de "Revisión del archivo", bajo las tres marcas verdes: la tarea aún no ha sido entregada | Pruebas de usabilidad: los usuarios confundían las marcas verdes con la entrega registrada; E2 (min. 2:18) y E3 (min. 2:19), n = 4 | 02 |
| Botón "Probar con archivo inválido (.docx)" y estado de error con "Seleccionar otro archivo" | Encuesta, tarea 1: 8 de 48 (16,7 %) dudaron al iniciar la carga; tarea 2: 6 de 48 no verificaron las condiciones | 01 y 02.1 |
| Controles de página y zoom en el visor, y tarjeta "Requisitos de la actividad" junto a "Tu entrega" | Entrevistas: E1 solo pudo ver la primera de 8 páginas (min. 1:58); E4 quiere ver los requisitos sin regresar (min. 3:04) | 03 |
| Botones "Cancelar" y "Sí, entregar" simétricos, sin desbordarse | Respuestas abiertas 20 y 23: el cuadro se recortaba en pantallas estrechas | 03.1 |

# 00. El proyecto

## Nombre de la aplicación

SubmitSafe

## El problema

Un estudiante que entrega una tarea en la plataforma de la universidad puede confundir **archivo cargado** con **tarea entregada**, subir un archivo incorrecto o quedarse sin saber si el trabajo se envió. En el Progreso 1, 4 de 6 estudiantes consultados tuvieron dificultades con el estado de la entrega, el archivo o el formato, y 5 de 6 pidieron una confirmación más clara. La "puerta de Norman" es esa: subir un archivo no significa haber terminado la entrega, pero la interfaz no lo deja claro.

## La interfaz original

- **Qué es:** el buzón de entregas de Brightspace (D2L) que usa la UDLA para las actividades de los cursos. Guía oficial: [Submit and manage assignments](https://community.d2l.com/brightspace/kb/articles/18122-submit-and-manage-assignments). En el análisis de competencia también revisamos Google Classroom y Canvas.
- **Tarea principal que evaluamos:** entregar un informe en PDF a una actividad pendiente: elegir el archivo, comprobar que es el correcto y confirmar el envío.
- **Captura:** no la incluimos porque Brightspace de la UDLA exige iniciar sesión con la cuenta institucional. El punto de partida de nuestro rediseño se ve en el Progreso 1 (análisis de competencia en `docs/01-persona.md`) y en las capturas de nuestro Figma en `docs/figma/`.

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

## Fuera de alcance

- Inicio de sesión real, cuentas de usuario y "Cerrar sesión" (el usuario de ejemplo es "Camila", como en el Figma).
- Servidor o base de datos: todo se guarda en el navegador con `localStorage`.
- Las secciones Inicio, Mis entregas, Calendario y Perfil del menú lateral: aparecen como en el Figma, pero no tienen pantalla (el informe del P2 las deja para versiones futuras).
- Notificaciones (el ícono de la campana es solo visual).
- Modo oscuro y configuración docente de otras extensiones (.zip, .py, .ipynb, .java, .c): el P2 las deja como pendientes para futuras versiones.
- Una lista de varias actividades: la app trabaja con una sola actividad de ejemplo, la del Figma ("Proyecto de Interacción Humano-Computador").

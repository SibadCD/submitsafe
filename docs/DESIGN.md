---
version: alpha
name: SubmitSafe
description: Clara, tranquila y sin ambigüedades sobre el estado de la entrega, para estudiantes que entregan con prisa y necesitan saber qué archivo eligieron y si ya entregaron.
colors:
  primary: "#1d4ed8"
  on-primary: "#ffffff"
  primary-soft: "#e6eeff"
  brand-ink: "#0b1f6b"
  avatar: "#4f6df5"
  background: "#f3f6fc"
  surface: "#ffffff"
  line: "#e3e9f4"
  on-surface: "#0f1b3d"
  text: "#27355c"
  text-muted: "#5c6a89"
  text-subtle: "#5a6684"
  nav: "#4a5878"
  drop-bg: "#f0f5ff"
  drop-border: "#9db6f2"
  drop-icon-bg: "#dfe9ff"
  info-bg: "#eaf1ff"
  outline-primary: "#c9d7f7"
  pending-bg: "#fff0dc"
  pending-border: "#f5c58a"
  pending-text: "#92400e"
  alert-text: "#e90927"
  success: "#16a34a"
  error: "#d93025"
  error-text: "#c0262d"
  error-text-soft: "#a4373c"
  error-bg: "#fdecec"
  error-bg-soft: "#fdf3f3"
  error-border: "#f5c2c4"
  error-border-soft: "#f5d5d6"
  error-outline: "#f2c4c6"
  pdf-bg: "#fde8e8"
  doc-bg: "#e3edff"
  doc-text: "#2563eb"
  focus: "#0b1f6b"
  overlay: "rgba(15, 27, 61, 0.4)"
typography:
  display:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: 800
    lineHeight: 1.27
  error-title:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.2
  brand:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  "12": 12px
  md: 16px
  lg: 20px
  xl: 28px
  2xl: 48px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 50px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    borderColor: "{colors.outline-primary}"
    rounded: "{rounded.md}"
    height: 44px
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error-text}"
    borderColor: "{colors.error-outline}"
    rounded: "{rounded.md}"
    height: 44px
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    padding: 28px
  status-pending:
    backgroundColor: "{colors.pending-bg}"
    textColor: "{colors.pending-text}"
    rounded: "{rounded.pill}"
    height: 30px
  sidebar:
    width: 240px
  topbar:
    height: 72px
---

# DESIGN.md

Sistema visual de SubmitSafe, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). El agente lo lee antes de escribir CSS. Los valores del encabezado son los normativos y coinciden con `css/tokens.css`. Salen del Figma (página "PROTOTIPO: flujo completo (01 a 06)").

## Overview

Una interfaz de plataforma educativa, limpia y calmada, para Pedro (19 años, estudiante universitario) y estudiantes como él, que entregan con prisa y temen confundir "archivo cargado" con "tarea entregada". Todo gira alrededor de que el **estado de la entrega** se vea siempre: ámbar mientras está pendiente, verde solo cuando de verdad se entregó y rojo cuando el archivo no cumple los requisitos.

## Colors

- **primary (#1d4ed8):** solo para el botón principal de cada pantalla, la sección activa del menú, los enlaces y los íconos de acción.
- **brand-ink (#0b1f6b):** títulos de la actividad y el nombre "SubmitSafe".
- **background (#f3f6fc) y surface (#ffffff):** fondo de la página y tarjetas, con borde `line`.
- **Ámbar (pending-*):** estado "Pendiente de entrega" y el aviso de que la tarea aún no se entregó. Nunca se usa verde para algo que todavía no está entregado.
- **success (#16a34a):** marcas de validación del archivo y, en sprints siguientes, "Entregada".
- **Rojo (error-*, alert-text):** archivo no permitido, "Eliminar" y "El archivo aún NO ESTÁ ENTREGADO".
- **Contraste:** todo texto cumple AA (4,5:1). Dos colores del Figma se oscurecieron para cumplirlo: `text-subtle` (#6b7896 → #5a6684, 5,29:1 sobre el fondo) y `pending-text` (#b45309 → #92400e, 6,33:1 sobre el ámbar). Ver `docs/05-sprints.md`.

## Typography

Inter (Google Fonts, se carga desde `index.html`; si no carga, Arial), como en el Figma.

- Título de la actividad: 30 px, ExtraBold (24 px en el celular).
- Título de error: 22 px, ExtraBold.
- Nombre de la app: 20 px, ExtraBold.
- Títulos de tarjeta y botones: 16 px, Bold.
- Cuerpo: 16 px, Regular. El Figma usa 13 a 15 px en textos secundarios; se subieron a 16 px por la regla de accesibilidad del proyecto.
- Única excepción: las insignias decorativas "PDF"/"DOC" (12 px, ExtraBold, ocultas para lectores de pantalla).

## Layout

Celular primero (390 px de ancho), una columna.

**Vista:** `todas`.

El Figma es de escritorio (1440 × 900). La app se adapta así:

- **Escritorio (900 px o más):** como el Figma. Menú lateral fijo de 240 px, barra superior de 72 px con notificaciones y usuario, contenido de hasta 1088 px.
- **Dos columnas (1100 px o más):** a la izquierda la actividad y los requisitos y a la derecha la carga, el archivo o el error, repartidas en la proporción del Figma (520 : 540). Entre 900 y 1100 px las tarjetas van en una columna, porque con el menú lateral la columna derecha quedaba muy angosta.
- **Celular (menos de 900 px):** el menú lateral se oculta y se abre con el botón ☰ de la barra superior, que también muestra el logo. Las columnas se apilan en este orden: actividad, requisitos y luego la carga o el archivo, para que el estado y los requisitos se lean antes de elegir el archivo. Por debajo de 420 px se oculta el nombre del usuario (queda el avatar) y los botones de acción ocupan todo el ancho.

## Components

- **Botón principal:** fondo `primary`, texto blanco, 50 px de alto, radio 12 px. Desactivado: 55 % de opacidad, con una nota que explique por qué.
- **Botón secundario ("Cambiar archivo"):** blanco, texto `primary`, borde `outline-primary`, 44 px.
- **Botón de peligro ("Eliminar"):** blanco, texto `error-text`, borde `error-outline`, 44 px.
- **Enlace de prueba ("Probar con archivo inválido (.docx)"):** texto subrayado `text-muted`, objetivo táctil de 44 px.
- **Tarjeta:** blanca, borde `line`, radio 16 px, relleno 28 px (20 px en el celular).
- **Etiqueta de estado:** píldora de 30 px; pendiente = fondo ámbar con punto y texto `pending-text`.
- **Zona de carga:** fondo `drop-bg`, borde discontinuo de 2 px `drop-border`, radio 16 px; al arrastrar un archivo el borde pasa a continuo `primary`.
- **Archivo:** fila con insignia de formato (PDF rojo, DOC azul), nombre en negrita y metadatos "PDF · 4.2 MB · 8 páginas". Con error: borde `error-border` y círculo rojo con ×.
- **Avisos:** informativo (fondo `info-bg`, texto `primary`), pendiente (fondo y borde ámbar, texto `pending-text`) y error (fondo `error-bg`, círculo rojo con ×, título 22 px).
- **Menú lateral:** secciones de 44 px; la activa con fondo `primary-soft` y texto `primary` en negrita.

## Do's and Don'ts

- Sí: un solo botón principal por pantalla.
- Sí: objetivos táctiles de 44 px o más y letra de 16 px o más.
- No: comunicar algo solo con color (agregar texto o ícono).
- Sí: mostrar el estado "Pendiente de entrega" en todas las pantallas hasta que la entrega se confirme.
- No: usar verde para algo que todavía no está entregado.
- Sí: los mensajes de error dicen el motivo y cómo corregirlo ("¿Qué puedes hacer?").
- No: cambiar los textos del Figma sin anotar la diferencia y su dato en `docs/05-sprints.md`.

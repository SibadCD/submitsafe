# 07. Tecnología

## Qué usamos y por qué

- **Tecnología:** la plantilla del curso, tal como viene: HTML, CSS y JavaScript sin librerías, sin npm y sin paso de build. La única carga externa es la tipografía Inter de Google Fonts (la del Figma); si no carga, se usa Arial.
- **IA:** Claude (Anthropic), con su conector de Figma para leer las pantallas, los textos y los colores del prototipo (ver `docs/06-ia.md`).
- **Dónde se publica:** GitHub Pages, desde la rama `main`: https://sibadcd.github.io/submitsafe/
- **Por qué:** es el camino recomendado y no hay que instalar nada: se abre con doble clic y se publica con cada commit.
  - **Ventaja:** cada pantalla del Figma es una `<section>` en un solo `index.html`, así que es fácil comparar la app con las capturas de `docs/figma/`.
  - **Limitación:** sin servidor, los datos solo viven en el navegador de cada persona (`localStorage`). Además, `localStorage` admite unos 5 MB, así que no sirve para guardar un PDF de hasta 20 MB: en el sprint 1 se guardan solo los datos del archivo. Para la vista previa (H05) se evaluará IndexedDB.

## Cómo se ejecuta

1. Descargar o clonar el repositorio (`git clone https://github.com/SibadCD/submitsafe.git`).
2. Abrir `index.html` con doble clic en el navegador. También funciona con la extensión Live Server de VS Code (clic derecho en `index.html` → *Open with Live Server*).
3. Para probar el flujo: "Seleccionar archivo (PDF válido)" y elegir cualquier PDF de hasta 20 MB.
4. Para empezar de cero: botón "Eliminar" en la pantalla 02, o borrar en las herramientas del navegador (Application → Local Storage) las claves que empiezan con `submitsafe:`.

## Cómo se publica

- Está en **GitHub Pages**: Settings → Pages → *Deploy from a branch* → `main` → `/ (root)`.
- Para publicar un cambio basta con hacer commit y push a `main` (un commit por historia, con su id: `H05: ...`). En 1 o 2 minutos se actualiza la URL.
- Si aparece un 404, esperar otro minuto y revisar que `index.html` siga en la raíz del repositorio.

## Qué tendría que saber otra persona para seguir

- **Pantallas:** en `index.html`, una `<section data-pantalla="...">` por pantalla del Figma: `actividad` (01), `archivo` (02) y `error` (02.1). Se navega con `#/nombre` en la URL.
- **Navegación:** `js/app.js` muestra la pantalla de la URL. Antes de mostrarla le pregunta a `guardiaDePantalla` (definida en `js/entrega.js`) si se puede entrar: sin archivo elegido no se abre `archivo`; con archivo elegido, `actividad` redirige a `archivo` (máximo 1 archivo), por eso al recargar se ve el archivo elegido.
- **Lógica de la entrega:** `js/entrega.js` revisa el archivo (extensión o tipo PDF, que empiece con `%PDF` y que pese 20 MB o menos), cuenta las páginas cuando el PDF no las guarda comprimidas, guarda los datos y pinta las pantallas 02 y 02.1.
- **Datos:** `js/datos.js` envuelve `localStorage` con el prefijo `submitsafe:`. Claves: `seleccion` (`{ nombre, tamano, paginas, elegidoEl }`) y `rechazado` (`{ nombre, tamano, motivo: 'formato' | 'tamano' }`). El archivo en sí no se guarda todavía.
- **Estilos:** todos los colores, tamaños y espacios son variables de `css/tokens.css` (salen de `docs/DESIGN.md`). `css/estilos.css` es celular primero; desde 900 px usa el diseño de escritorio del Figma (menú lateral de 240 px y barra superior de 72 px) y desde 1100 px pone las tarjetas en dos columnas.
- **Íconos:** set Lucide (licencia ISC), copiado como `<symbol>` al inicio de `index.html` y usado con `<svg><use href="#i-nombre"/></svg>`. Va dentro del HTML y no en un archivo aparte porque, abierto con doble clic (`file://`), el navegador bloquea los SVG externos.
- **Ícono de la app y manifiesto:** `img/icono-192.png` e `img/icono-512.png` (el emblema azul de SubmitSafe) y `manifest.json`, para agregarla a la pantalla de inicio del celular.
- **Datos de ejemplo:** la actividad, el profesor ("Ana García") y el usuario ("Camila") son los del Figma.

Nunca pongan claves, tokens ni contraseñas en este archivo ni en el repositorio.

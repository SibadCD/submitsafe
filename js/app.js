/* Navegación entre pantallas.
   Cada pantalla del Figma es una <section data-pantalla="nombre"> en index.html.
   Para ir a una pantalla: un enlace <a href="#/nombre"> o, desde código, irA('nombre').
   La primera <section> es la pantalla de inicio.
   Antes de mostrar una pantalla se consulta "guardiaDePantalla" (la define js/entrega.js): así, por
   ejemplo, si ya hay un archivo elegido, al recargar se abre "archivo" y no la pantalla vacía. */

function pantallas() {
  return Array.from(document.querySelectorAll('section[data-pantalla]'));
}

// Lee el nombre de la pantalla desde la URL (#/nombre).
function pantallaDeLaUrl() {
  const nombre = location.hash.replace(/^#\/?/, '');
  const existe = pantallas().some(function (s) { return s.dataset.pantalla === nombre; });
  return existe ? nombre : pantallas()[0].dataset.pantalla;
}

// Muestra una pantalla y oculta las demás. Lleva el foco al título para lectores de pantalla.
function mostrar(nombre) {
  if (typeof window.guardiaDePantalla === 'function') {
    const destino = window.guardiaDePantalla(nombre);
    if (destino !== nombre) {
      // replaceState: no deja en el historial una pantalla a la que no se podía entrar.
      history.replaceState(null, '', '#/' + destino);
      nombre = destino;
    }
  }
  pantallas().forEach(function (s) {
    s.classList.toggle('activa', s.dataset.pantalla === nombre);
  });
  if (typeof window.alMostrarPantalla === 'function') window.alMostrarPantalla(nombre);

  const seccion = document.querySelector('section[data-pantalla="' + nombre + '"]');
  const titulo = seccion.querySelector('[tabindex="-1"]') || seccion.querySelector('h2');
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

function irA(nombre) {
  if (pantallaDeLaUrl() === nombre && location.hash === '#/' + nombre) {
    mostrar(nombre); // misma pantalla: se vuelve a pintar con los datos nuevos
  } else {
    location.hash = '#/' + nombre;
  }
}

window.addEventListener('hashchange', function () { mostrar(pantallaDeLaUrl()); });
document.addEventListener('DOMContentLoaded', function () { mostrar(pantallaDeLaUrl()); });

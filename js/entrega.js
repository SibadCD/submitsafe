/* Lógica de la entrega (sprint 1).
   H01: la actividad muestra su estado ("Pendiente de entrega") y sus requisitos (están en index.html).
   H02: el estudiante elige un PDF de hasta 20 MB y ve su nombre y tamaño; el estado no cambia.
   El archivo elegido se guarda (solo sus datos: nombre, tamaño y páginas) para que siga ahí al recargar.
   Un archivo que no cumple los requisitos lleva a la pantalla 02.1 del Figma (Estado de error). */

(function () {
  // Requisitos de la actividad (los mismos que muestra la tarjeta "Requisitos de entrega").
  const TAMANO_MAXIMO = 20 * 1024 * 1024; // 20 MB

  // Datos guardados en localStorage (ver js/datos.js).
  const CLAVE_SELECCION = 'seleccion';   // { nombre, tamano, paginas, elegidoEl }
  const CLAVE_RECHAZADO = 'rechazado';   // { nombre, tamano, motivo: 'formato' | 'tamano' }

  const selector = document.getElementById('selector-archivo');

  // ---------- Formatos que se muestran (como en el Figma: "PDF · 4.2 MB · 8 páginas") ----------

  function textoTamano(bytes) {
    const megas = bytes / (1024 * 1024);
    if (megas >= 0.1) return megas.toFixed(1) + ' MB';
    return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }

  function extension(nombre) {
    const partes = nombre.split('.');
    return partes.length > 1 ? partes.pop().toUpperCase() : '';
  }

  function textoMeta(archivo) {
    let texto = 'PDF · ' + textoTamano(archivo.tamano);
    if (archivo.paginas) texto += ' · ' + archivo.paginas + (archivo.paginas === 1 ? ' página' : ' páginas');
    return texto;
  }

  // ---------- Revisar el archivo elegido ----------

  // Cuenta las páginas buscando los objetos "/Type /Page" del PDF. Si el PDF las guarda comprimidas,
  // no se pueden contar sin una librería: entonces devuelve null y no se muestra el número de páginas.
  function contarPaginas(texto) {
    const encontradas = texto.match(/\/Type\s*\/Page(?![a-zA-Z])/g);
    return encontradas ? encontradas.length : null;
  }

  function leerComoTexto(archivo) {
    return new Promise(function (resolver) {
      const lector = new FileReader();
      lector.onload = function () {
        resolver(new TextDecoder('iso-8859-1').decode(new Uint8Array(lector.result)));
      };
      lector.onerror = function () { resolver(''); };
      lector.readAsArrayBuffer(archivo);
    });
  }

  // Decide si el archivo se puede entregar. Un PDF real empieza con "%PDF": así un .docx renombrado
  // a .pdf también se rechaza.
  async function revisarArchivo(archivo) {
    const parecePdfPorNombre = /\.pdf$/i.test(archivo.name) || archivo.type === 'application/pdf';
    if (!parecePdfPorNombre) return { valido: false, motivo: 'formato' };
    if (archivo.size > TAMANO_MAXIMO) return { valido: false, motivo: 'tamano' };

    const texto = await leerComoTexto(archivo);
    if (texto.slice(0, 1024).indexOf('%PDF') === -1) return { valido: false, motivo: 'formato' };
    return { valido: true, paginas: contarPaginas(texto) };
  }

  async function recibirArchivo(archivo) {
    if (!archivo) return;
    const resultado = await revisarArchivo(archivo);
    if (resultado.valido) {
      // Solo se guardan los datos del archivo; el archivo en sí se guardará al construir la entrega (sprint 2).
      Datos.guardar(CLAVE_SELECCION, {
        nombre: archivo.name,
        tamano: archivo.size,
        paginas: resultado.paginas,
        elegidoEl: new Date().toISOString()
      });
      Datos.borrar(CLAVE_RECHAZADO);
      irA('archivo');
    } else {
      Datos.guardar(CLAVE_RECHAZADO, { nombre: archivo.name, tamano: archivo.size, motivo: resultado.motivo });
      irA('error');
    }
  }

  function abrirSelector() {
    selector.value = ''; // permite volver a elegir el mismo archivo
    selector.click();
  }

  // ---------- Qué pantalla corresponde (la usa js/app.js antes de mostrar) ----------

  window.guardiaDePantalla = function (nombre) {
    const seleccion = Datos.leer(CLAVE_SELECCION, null);
    const rechazado = Datos.leer(CLAVE_RECHAZADO, null);
    if (nombre === 'error' && !rechazado) return seleccion ? 'archivo' : 'actividad';
    if (nombre === 'archivo' && !seleccion) return 'actividad';
    // Máximo 1 archivo: si ya hay uno elegido, la actividad se abre mostrándolo (también al recargar).
    if (nombre === 'actividad' && seleccion) return 'archivo';
    return nombre;
  };

  // ---------- Pintar los datos de cada pantalla ----------

  window.alMostrarPantalla = function (nombre) {
    cerrarMenu();
    if (nombre === 'archivo') {
      const seleccion = Datos.leer(CLAVE_SELECCION, null);
      if (!seleccion) return;
      document.getElementById('archivo-nombre').textContent = seleccion.nombre;
      document.getElementById('archivo-meta').textContent = textoMeta(seleccion);
    }
    if (nombre === 'error') {
      const rechazado = Datos.leer(CLAVE_RECHAZADO, null);
      if (!rechazado) return;
      const ext = extension(rechazado.nombre);
      const insignia = document.getElementById('error-insignia');
      insignia.textContent = (ext || 'ARCH').slice(0, 3);
      insignia.className = 'insignia ' + (ext === 'PDF' ? 'pdf' : 'doc');
      document.getElementById('error-nombre').textContent = rechazado.nombre;
      document.getElementById('error-meta').textContent = (ext ? ext + ' · ' : '') + textoTamano(rechazado.tamano);
      // El mensaje dice el motivo y cómo corregirlo (el Figma solo tiene el caso de formato).
      const porTamano = rechazado.motivo === 'tamano';
      document.getElementById('error-motivo').textContent = porTamano
        ? 'Este archivo pesa más de 20 MB, el tamaño máximo de esta actividad.'
        : 'Esta actividad acepta únicamente archivos PDF.';
      document.getElementById('error-solucion').textContent = porTamano
        ? '✦\u00a0 Reducir el tamaño de tu PDF'
        : '✦\u00a0 Convertir tu archivo a PDF';
    }
  };

  // ---------- Botones ----------

  document.getElementById('boton-seleccionar').addEventListener('click', abrirSelector);
  document.getElementById('boton-cambiar').addEventListener('click', abrirSelector);
  selector.addEventListener('change', function () { recibirArchivo(selector.files[0]); });

  // "Probar con archivo inválido (.docx)": el mismo atajo del prototipo de Figma para mostrar el error.
  document.getElementById('boton-prueba-invalido').addEventListener('click', function () {
    Datos.guardar(CLAVE_RECHAZADO, { nombre: 'Informe_Final.docx', tamano: 3.1 * 1024 * 1024, motivo: 'formato' });
    irA('error');
  });

  document.getElementById('boton-eliminar').addEventListener('click', function () {
    Datos.borrar(CLAVE_SELECCION);
    irA('actividad');
  });

  document.getElementById('boton-otro').addEventListener('click', function () {
    Datos.borrar(CLAVE_RECHAZADO);
    irA(Datos.leer(CLAVE_SELECCION, null) ? 'archivo' : 'actividad');
    abrirSelector();
  });

  // "Continuar a revisión" es la historia H05 (sprint 2): por ahora no avanza.
  document.getElementById('boton-continuar').addEventListener('click', function (evento) {
    evento.preventDefault();
  });

  // ---------- Arrastrar y soltar en la zona de carga ----------

  const zona = document.getElementById('zona-carga');
  ['dragenter', 'dragover'].forEach(function (tipo) {
    zona.addEventListener(tipo, function (evento) {
      evento.preventDefault();
      zona.classList.add('arrastrando');
    });
  });
  ['dragleave', 'drop'].forEach(function (tipo) {
    zona.addEventListener(tipo, function () { zona.classList.remove('arrastrando'); });
  });
  zona.addEventListener('drop', function (evento) {
    evento.preventDefault();
    // Máximo 1 archivo: si sueltan varios, se toma el primero.
    recibirArchivo(evento.dataTransfer.files[0]);
  });
  // Si el archivo cae fuera de la zona, el navegador no debe abrirlo y salir de la app.
  window.addEventListener('dragover', function (evento) { evento.preventDefault(); });
  window.addEventListener('drop', function (evento) { evento.preventDefault(); });

  // ---------- Menú lateral en el celular ----------

  const botonMenu = document.getElementById('boton-menu');
  function cerrarMenu() {
    document.body.classList.remove('menu-abierto');
    botonMenu.setAttribute('aria-expanded', 'false');
  }
  botonMenu.addEventListener('click', function () {
    const abierto = document.body.classList.toggle('menu-abierto');
    botonMenu.setAttribute('aria-expanded', String(abierto));
  });
  document.getElementById('fondo-menu').addEventListener('click', cerrarMenu);
  document.addEventListener('keydown', function (evento) { if (evento.key === 'Escape') cerrarMenu(); });
})();

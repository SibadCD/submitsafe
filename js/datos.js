/* Guardar y leer datos en el navegador (localStorage), sin servidor.
   Uso:
     Datos.guardar('seleccion', objeto);
     const seleccion = Datos.leer('seleccion', null);   // null si todavía no hay nada
     Datos.borrar('seleccion');
   PREFIJO separa los datos de esta app de los de otras apps abiertas en el mismo navegador. */
const Datos = (function () {
  const PREFIJO = 'submitsafe:';

  function leer(clave, porDefecto) {
    try {
      const texto = localStorage.getItem(PREFIJO + clave);
      return texto === null ? porDefecto : JSON.parse(texto);
    } catch (error) {
      // Si el dato guardado está dañado o el navegador bloquea localStorage, se usa el valor por defecto.
      return porDefecto;
    }
  }

  function guardar(clave, valor) {
    try {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
    } catch (error) {
      // Modo privado o almacenamiento lleno: la app sigue funcionando, solo que sin recordar al recargar.
    }
  }

  function borrar(clave) {
    try {
      localStorage.removeItem(PREFIJO + clave);
    } catch (error) { /* nada que borrar */ }
  }

  return { leer, guardar, borrar };
})();

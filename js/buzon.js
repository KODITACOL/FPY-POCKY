/* Buzón de deseos guardado en localStorage (queda en ESTE navegador). */
(() => {
  const CLAVE = 'deseos-pocky';
  const form = document.getElementById('form-deseo');
  const autor = document.getElementById('autor');
  const mensaje = document.getElementById('mensaje');
  const lista = document.getElementById('lista-deseos');
  const vacio = document.getElementById('vacio');
  const aviso = document.getElementById('aviso');

  // Lee lo guardado; si está dañado o bloqueado, empieza vacío
  function leer() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE));
      return Array.isArray(datos) ? datos : [];
    } catch { return []; }
  }
  let deseos = leer();

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(deseos));
      aviso.textContent = '';
    } catch {
      aviso.textContent = 'Este navegador no deja guardar: el mensaje se perderá al recargar.';
    }
  }

  // Pinta la lista. Se usa textContent para que nadie pueda inyectar HTML.
  function pintar() {
    lista.replaceChildren(...deseos.map(d => {
      const li = document.createElement('li');
      const nombre = document.createElement('small');
      nombre.textContent = `${d.autor} · ${d.fecha}`;
      const borrar = document.createElement('button');
      borrar.type = 'button';
      borrar.className = 'borrar';
      borrar.textContent = '✕';
      borrar.setAttribute('aria-label', 'Borrar mensaje de ' + d.autor);
      borrar.addEventListener('click', () => {
        if (!confirm('¿Borrar este mensaje?')) return;
        deseos = deseos.filter(x => x !== d);
        guardar();
        pintar();
      });
      li.append(nombre, document.createTextNode(d.texto), borrar);
      return li;
    }));
    vacio.hidden = deseos.length > 0;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const texto = mensaje.value.trim();
    if (!texto) return;
    deseos.unshift({ autor: autor.value.trim() || 'Anónimo', texto, fecha: new Date().toLocaleDateString('es-CO') });
    guardar();
    pintar();
    form.reset();
    lanzarConfeti(innerWidth / 2, innerHeight * .7, 60);
  });

  pintar();
})();

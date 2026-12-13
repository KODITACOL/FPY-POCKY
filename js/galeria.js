/* Vista ampliada: clic, flechas del teclado y deslizar con el dedo. */
(() => {
  const fotos = [...document.querySelectorAll('.foto')];
  const visor = document.getElementById('visor');
  const img = document.getElementById('visor-img');
  const pie = document.getElementById('visor-pie');
  let actual = 0, inicioX = null;

  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;   // da la vuelta al llegar al final
    const miniatura = fotos[actual].querySelector('img');
    img.src = miniatura.src;
    img.alt = miniatura.alt;
    pie.textContent = fotos[actual].dataset.pie;
  }

  fotos.forEach((foto, i) => foto.addEventListener('click', () => {
    mostrar(i);
    visor.showModal();   // Escape lo cierra automáticamente
  }));

  visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
  visor.querySelector('.ant').addEventListener('click', () => mostrar(actual - 1));
  visor.querySelector('.sig').addEventListener('click', () => mostrar(actual + 1));
  visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
  visor.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  visor.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
  });
})();

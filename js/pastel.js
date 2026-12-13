/* Pastel: un toque apaga las velas una por una y lanza confeti. */
(() => {
  const torta = document.getElementById('torta');
  const velas = [...document.querySelectorAll('.vela')];
  const estado = document.getElementById('estado-velas');
  const encender = document.getElementById('btn-encender');
  let apagadas = false;

  torta.addEventListener('click', () => {
    if (apagadas) return;
    apagadas = true;
    velas.forEach((v, i) => setTimeout(() => v.classList.add('apagada'), i * 140));

    setTimeout(() => {
      const r = torta.getBoundingClientRect();
      lanzarConfeti(r.left + r.width / 2, r.top + 60, 220);
      estado.textContent = '¡Deseo enviado! ✨ Feliz cumple, Pocky';
      encender.hidden = false;
    }, velas.length * 140 + 200);
  });

  encender.addEventListener('click', () => {
    apagadas = false;
    velas.forEach(v => v.classList.remove('apagada'));
    estado.textContent = 'Pide un deseo y toca el pastel';
    encender.hidden = true;
  });
})();

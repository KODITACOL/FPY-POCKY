/* Partículas de fondo y confeti, dibujados en <canvas> (sin librerías). */
(() => {
  const COLORES = ['#ff5fa2', '#ffd23f', '#3ee6c4', '#a98bff', '#ffffff'];
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fondo = document.getElementById('particulas');
  const capa = document.getElementById('confeti');
  const ctxF = fondo.getContext('2d');
  const ctxC = capa.getContext('2d');
  const azar = (min, max) => min + Math.random() * (max - min);
  let ancho, alto, piezas = [], animando = false;

  // Ajusta los lienzos al tamaño de la pantalla
  function redimensionar() {
    ancho = fondo.width = capa.width = innerWidth;
    alto = fondo.height = capa.height = innerHeight;
    if (sinMovimiento) dibujarFondo(false);
  }

  // Estrellitas y corazones que suben lentamente
  const flotantes = Array.from({ length: 45 }, () => ({
    x: Math.random(), y: Math.random(), tam: azar(8, 18), vel: azar(.0003, .001),
    figura: ['✦', '♥', '★', '•'][Math.floor(azar(0, 4))],
    color: COLORES[Math.floor(azar(0, COLORES.length))]
  }));

  function dibujarFondo(mover = true) {
    ctxF.clearRect(0, 0, ancho, alto);
    ctxF.globalAlpha = .45;
    for (const p of flotantes) {
      if (mover) p.y = p.y < -.05 ? 1.05 : p.y - p.vel;
      ctxF.fillStyle = p.color;
      ctxF.font = p.tam + 'px sans-serif';
      ctxF.fillText(p.figura, p.x * ancho, p.y * alto);
    }
    if (mover) requestAnimationFrame(() => dibujarFondo());
  }

  function animarConfeti() {
    ctxC.clearRect(0, 0, ancho, alto);
    piezas = piezas.filter(p => p.y < alto + 20);
    for (const p of piezas) {
      p.vy += .18; p.vx *= .98; p.vy *= .98;   // gravedad y fricción
      p.x += p.vx; p.y += p.vy; p.giro += p.vg;
      ctxC.save();
      ctxC.translate(p.x, p.y);
      ctxC.rotate(p.giro);
      ctxC.fillStyle = p.color;
      ctxC.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam / 2);
      ctxC.restore();
    }
    animando = piezas.length > 0;
    if (animando) requestAnimationFrame(animarConfeti);
  }

  // Función global: explosión de confeti desde el punto (x, y)
  window.lanzarConfeti = (x = innerWidth / 2, y = innerHeight / 2, cantidad = 150) => {
    if (sinMovimiento) return;
    for (let i = 0; i < cantidad; i++) {
      piezas.push({ x, y, vx: azar(-11, 11), vy: azar(-16, 3), tam: azar(7, 13), giro: azar(0, 6), vg: azar(-.3, .3), color: COLORES[i % COLORES.length] });
    }
    if (!animando) { animando = true; animarConfeti(); }
  };

  addEventListener('resize', redimensionar);
  redimensionar();
  if (!sinMovimiento) dibujarFondo();

  // Confeti al cargar y con el botón "start"
  addEventListener('load', () => lanzarConfeti(innerWidth / 2, innerHeight / 3));
  document.getElementById('btn-fiesta').addEventListener('click', e => {
    const r = e.currentTarget.getBoundingClientRect();
    lanzarConfeti(r.left + r.width / 2, r.top);
  });
})();

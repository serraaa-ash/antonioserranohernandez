// Cabecera: menú de móvil y barra que se esconde al bajar
const html = document.documentElement, nav = document.getElementById('nav'), boton = nav.querySelector('.nav-boton');
const resto = document.querySelectorAll('main,.pie');
function menu(on) {
  nav.classList.toggle('abierto', on); boton.setAttribute('aria-expanded', on); boton.firstElementChild.textContent = on ? 'Cerrar' : 'Menú';
  html.style.overflow = on ? 'hidden' : ''; resto.forEach(e => { e.inert = on; }); window.__lenis?.[on ? 'stop' : 'start']();
}
boton.addEventListener('click', () => menu(!nav.classList.contains('abierto')));
nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('abierto')) { menu(false); boton.focus(); } });
matchMedia('(min-width:900px)').addEventListener('change', () => menu(false));

let antes = scrollY;
function barra() {
  const y = scrollY, d = y - antes; if (Math.abs(d) < 6 && y > 60) return; antes = y;
  nav.classList.toggle('fondo', y > 60 && d < 0); nav.classList.toggle('fuera', y > 60 && d > 0);
}
addEventListener('scroll', barra, { passive: true });

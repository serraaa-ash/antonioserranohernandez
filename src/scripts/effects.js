/* Efectos inspirados en Skiper UI, hechos a mano: revelado de imágenes y estela de imágenes con el cursor */
const gsap = window.gsap, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;

/* 1. Revelado de las imágenes de los proyectos al llegar a la sección */
if (gsap && !RM) {
  const imgs = [...document.querySelectorAll('#proyectos .pv img')];
  if (imgs.length) {
    gsap.set(imgs, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.3 });
    window.ScrollTrigger.create({
      trigger: '#proyectos', start: 'top 70%', once: true,
      onEnter: () => gsap.to(imgs, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.3, ease: 'power3.out', stagger: .12 })
    });
  }
}

/* 2. Estela de imágenes que sigue al ratón en la sección de contacto */
const ct = document.getElementById('contacto');
if (ct && gsap && FINE && !RM) {
  const srcs = ['img/voz.webp', 'img/web.webp', 'img/drive.webp', 'img/video.webp'];
  const layer = document.createElement('div');
  layer.className = 'trail'; layer.setAttribute('aria-hidden', 'true');
  ct.prepend(layer);
  let lx = 0, ly = 0, k = 0;
  ct.addEventListener('pointermove', e => {
    const r = ct.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (Math.hypot(x - lx, y - ly) < 90) return;
    lx = x; ly = y;
    const im = new Image(); im.src = srcs[k++ % srcs.length]; im.alt = '';
    im.style.left = x + 'px'; im.style.top = y + 'px';
    layer.append(im);
    gsap.timeline({ onComplete: () => im.remove() })
      .fromTo(im, { scale: .4, opacity: 0, rotation: gsap.utils.random(-12, 12) }, { scale: 1, opacity: 1, duration: .35, ease: 'power3.out' })
      .to(im, { y: 60, opacity: 0, scale: .8, duration: .7, ease: 'power2.in' }, '+=.35');
  });
}

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { iniciaDemo } from './demo.js';

const html = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const MUEVE = html.classList.contains('mueve'), FINO = matchMedia('(pointer:fine)').matches;
const mezcla = (a, b, k) => a + (b - a) * k, limita = (v, a, b) => Math.min(b, Math.max(a, v));

iniciaDemo(MUEVE);

/* ---------- copiar el correo ---------- */
$('#copiar').addEventListener('click', async e => {
  const c = e.currentTarget.dataset.correo;
  try { await navigator.clipboard.writeText(c); $('#copiado').textContent = 'Copiada'; } catch { $('#copiado').textContent = `Cópiala a mano: ${c}`; }
});

/* ---------- proyectos: el panel que miras se abre ---------- */
{
  const caja = $('#paneles'), P = $$('.panel'), ancho = matchMedia('(min-width:900px)'); let act = 0, reloj = 0;
  const abre = i => {
    act = i; P.forEach((p, k) => p.classList.toggle('on', k === i));
    caja.style.gridTemplateColumns = ancho.matches ? P.map((_, k) => (k === i ? 'var(--gr)' : 'var(--pe)')).join(' ') : '';
  };
  ancho.addEventListener('change', () => abre(act));
  P.forEach((p, i) => {
    const v = p.querySelector('.ventana');
    v.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || !ancho.matches) return; clearTimeout(reloj); reloj = setTimeout(() => abre(i), 90); });
    v.addEventListener('pointerleave', () => clearTimeout(reloj));
    v.addEventListener('focus', () => { if (ancho.matches && v.matches(':focus-visible')) abre(i); });
    v.addEventListener('click', e => { if (i !== act) { e.preventDefault(); clearTimeout(reloj); abre(i); if (!ancho.matches) setTimeout(() => { const r = p.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight) { const y = scrollY + r.top - 78; lenis ? lenis.scrollTo(y, { duration: 0.8 }) : scrollTo(0, y); } }, 640); } });
  });
}

/* ---------- scroll suave y enlaces internos ---------- */
let lenis = null;
if (MUEVE) {
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  lenis = window.__lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="#"]'); if (!a || e.ctrlKey || e.metaKey) return;
  const url = new URL(a.href); if (url.origin !== location.origin || url.pathname !== location.pathname) return;
  const destino = document.getElementById(url.hash.slice(1)); if (!destino || a.classList.contains('saltar')) return;
  e.preventDefault(); history.pushState(null, '', url.hash);
  if (lenis) lenis.scrollTo(destino, { duration: 1.3 }); else destino.scrollIntoView();
});

/* ---------- el nombre: las letras se ensanchan donde está el ratón y la línea sigue midiendo lo mismo ---------- */
const nombre = (() => {
  const hero = $('.hero'), foto = $('#yo'), grande = matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)');
  if (!MUEVE) return { entra() {} };
  const C = 0.686, ANCHOS = [62, 74, 87, 100, 112, 125], lineas = ['.n1', '.n2'].map(s => {
    const el = $(s), t = el.textContent; return { el, t, letras: [], w: [], g: [] };
  });
  let tabla = null, vivo = false, sucio = true, s = 0, intro = 1, px = 0, py = 0, fuerza = 0, meta = 0, W = 1, H = 1, m = 0, corto = false, medido = false;
  const adv = (c, w) => { const f = tabla[c]; let k = 0; while (k < ANCHOS.length - 2 && w > ANCHOS[k + 1]) k++; return mezcla(f[k], f[k + 1], (w - ANCHOS[k]) / (ANCHOS[k + 1] - ANCHOS[k])); };
  const total = (t, w) => [...t].reduce((a, c) => a + adv(c, w), 0);
  function prepara() {
    $('#nombre').setAttribute('aria-label', 'Antonio Serrano');
    const p = document.createElement('span'); p.className = 'n'; p.style.cssText = 'visibility:hidden;font-size:200px;top:0';
    const uni = [...new Set(lineas.flatMap(l => [...l.t]))]; p.innerHTML = uni.map(c => `<span class="l">${c}</span>`).join(''); $('#nombre').append(p);
    tabla = Object.fromEntries(uni.map(c => [c, []]));
    ANCHOS.forEach(w => { p.style.fontStretch = w + '%'; [...p.children].forEach((e, i) => tabla[uni[i]].push(e.getBoundingClientRect().width / 200)); }); p.remove();
    lineas.forEach(l => { l.el.setAttribute('aria-hidden', 'true'); l.el.innerHTML = [...l.t].map(c => `<span class="l">${c}</span>`).join(''); l.letras = [...l.el.children]; l.w = l.letras.map(() => 100); });
  }
  function mide() { W = hero.clientWidth; H = hero.clientHeight; m = parseFloat(getComputedStyle(lineas[0].el).left); const k = parseFloat(getComputedStyle(hero).getPropertyValue('--k')) || 1; W = (W - 2 * m) * k; corto = k < 1; medido = true; sucio = true; }
  function reparte(l, alto, cerca) {
    const f = alto / C, T = W / f; let x = 0;
    const cx = l.w.map((w, i) => { const a = adv(l.t[i], w) * f; const c = x + a / 2; x += a; return c; });
    const g = cx.map(c => Math.exp(-(((c - px) / (W * 0.15)) ** 2)) * 46 * fuerza * cerca);
    let a = -20, b = 190; for (let k = 0; k < 16; k++) { const w0 = (a + b) / 2; g.reduce((q, v, i) => q + adv(l.t[i], limita(w0 + v, 62, 125)), 0) > T ? b = w0 : a = w0; }
    l.w = g.map(v => limita((a + b) / 2 + v, 62, 125)); l.letras.forEach((e, i) => { e.style.fontStretch = l.w[i].toFixed(1) + '%'; });
    l.el.style.fontSize = f.toFixed(2) + 'px';
  }
  function pinta() {
    const [A, B] = lineas, techo = corto ? 84 : 92, pie = corto ? 26 : m, hueco = corto ? Math.max(20, H * 0.05) : limita(H * 0.2, 128, 230), max = l => C * W / total(l.t, 68), min = l => C * W / total(l.t, 118);
    const alto = H - techo - pie - hueco, b0 = corto ? limita(alto * 0.48, min(B), max(B)) : min(B), a0 = limita(alto - b0, min(A), max(A)), k = 1 - (1 - s) * (1 - intro);
    const altoA = mezcla(a0, min(A) * 0.96, k), altoB = mezcla(b0, Math.min(max(B), b0 * 1.75), k);
    hero.style.setProperty('--fa', altoA / C + 'px');
    const sobre = (y0, h) => Math.exp(-(((py - y0 - h / 2) / (h * 0.9)) ** 2));
    reparte(A, altoA, 0.25 + 0.75 * sobre(techo, altoA)); reparte(B, altoB, 0.25 + 0.75 * sobre(H - pie - altoB, altoB));
    A.el.style.transform = `translate3d(0,${(s * H * 0.2).toFixed(1)}px,0)`;
    foto.style.transform = `translate3d(calc(-50% + ${((px / W - 0.5) * -14 * fuerza).toFixed(1)}px),${(s * H * 0.09).toFixed(1)}px,0)`;
  }
  function activa(on) {
    if (on && !tabla) prepara();
    if (!on && vivo) { lineas.forEach(l => { l.el.removeAttribute('style'); l.letras.forEach(e => e.removeAttribute('style')); }); foto.removeAttribute('style'); hero.style.removeProperty('--fa'); }
    vivo = on; if (on) mide();
  }
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = hero.getBoundingClientRect(); px = e.clientX - r.left - m; py = e.clientY - r.top; meta = 1; sucio = true; });
  hero.addEventListener('pointerleave', () => { meta = 0; sucio = true; });
  gsap.ticker.add(() => { if (!vivo || !medido) return; if (Math.abs(meta - fuerza) > 0.003) { fuerza += (meta - fuerza) * 0.12; sucio = true; } if (sucio) { sucio = false; pinta(); if (fuerza > 0.01) sucio = Math.abs(meta - fuerza) > 0.003; } });
  ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom top', onUpdate: t => { s = t.progress; sucio = true; } });
  new ResizeObserver(() => { if (vivo) mide(); }).observe(hero);
  document.fonts.load('800 60px Archivo').then(() => { activa(grande.matches && FINO); grande.addEventListener('change', () => activa(grande.matches && FINO)); });
  return { entra() { const o = { v: 1 }; gsap.to(o, { v: 0, duration: 1.5, ease: 'elastic.out(1,.72)', onUpdate: () => { intro = o.v; sucio = true; } }); }, reposa() { intro = 0; sucio = true; } };
})();

/* ---------- entrada: de 0 a 100, un número por fotograma, y sube la persiana ---------- */
{
  const ent = $('#entrada');
  if (html.classList.contains('con-entrada')) {
    lenis?.stop(); const num = $('#ent-num'), foto = $('#yo');
    const fin = () => {
      try { sessionStorage.setItem('entrada', '1'); } catch {}
      ent.classList.add('abierta'); nombre.entra(); lenis?.start(); setTimeout(() => { ent.remove(); html.classList.remove('con-entrada'); }, 1300);
    };
    let n = 0, t0 = 0;
    const paso = t => {
      if (!t0) t0 = t;
      if (n < 100 && (t - t0) * 0.06 >= n + 0.5) { n++; num.textContent = n; num.style.fontStretch = 62 + n * 0.63 + '%'; }
      if (n < 100) requestAnimationFrame(paso); else setTimeout(fin, 160);
    };
    const listo = Promise.all([document.fonts.load('800 60px Archivo'), foto.decode ? foto.decode().catch(() => {}) : 0]);
    Promise.race([listo, new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(() => requestAnimationFrame(paso)));
  } else { ent.remove(); nombre.reposa?.(); }
}

if (MUEVE) {
  /* ---------- la persiana ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '#servicios', start: 'top top', end: 'bottom bottom', scrub: 0.35 } })
    .to({}, { duration: 0.1 }).fromTo('#persiana', { yPercent: 0 }, { yPercent: -100.5, ease: 'none', duration: 0.78 }).to({}, { duration: 0.12 });

  /* ---------- trayectoria: la línea avanza con el scroll ---------- */
  const T = $$('#tray li');
  T.forEach((li, i) => ScrollTrigger.create({
    trigger: li, start: 'top 68%', endTrigger: T[i + 1] || li, end: T[i + 1] ? 'top 68%' : 'top 67%',
    onUpdate: s => li.style.setProperty('--p', s.progress.toFixed(3)), onEnter: () => li.classList.add('ya'), onLeaveBack: () => { li.classList.remove('ya'); li.style.setProperty('--p', 0); }, onLeave: () => li.style.setProperty('--p', 1),
  }));
}

/* ---------- portátil y móvil 3D ---------- */
if (html.classList.contains('con3d')) {
  const sec = $('#proceso'), cv = $('#lienzo3d'), pasos = $$('#pasos li'); let act = 0;
  const paso = p => { const i = p < 0.235 ? 0 : p < 0.475 ? 1 : p < 0.835 ? 2 : 3; if (i === act) return; act = i; pasos.forEach((l, k) => l.classList.toggle('on', k === i)); };
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: s => paso(s.progress) });
  const POSES = {
    ancho: [{ az: -0.62, el: 0.52, H: 2.9, W: 3.6, tx: 0, ty: 0.08 }, { az: -0.42, el: 0.34, H: 3.1, W: 3.6, tx: 0, ty: 0.78 }, { az: 0.2, el: 0.16, H: 2.95, W: 4.35, tx: 0.42, ty: 0.92 }, { az: -0.38, el: 0.44, H: 5.25, W: 5, tx: 0.5, ty: 1.56 }, { az: 0.1, el: 0.13, H: 2.95, W: 4.3, tx: 0.38, ty: 0.92 }],
    alto: [{ az: -0.6, el: 0.52, H: 2.4, W: 3.9, tx: 0, ty: 0.12 }, { az: -0.4, el: 0.34, H: 2.6, W: 3.9, tx: 0, ty: 0.78 }, { az: 0.14, el: 0.16, H: 2.6, W: 3.9, tx: 0.18, ty: 0.86 }, { az: -0.34, el: 0.44, H: 4.9, W: 4.85, tx: 0.13, ty: 1.5 }, { az: 0.08, el: 0.13, H: 2.6, W: 3.8, tx: 0.16, ty: 0.86 }],
  };
  async function monta() {
    const { crearEscena } = await import('./escena.js'); const E = await crearEscena(cv), S = E.S; let tl = null, eraVertical = null;
    const guion = () => {
      tl?.scrollTrigger.kill(); tl?.kill(); const P = E.vertical ? POSES.alto : POSES.ancho;
      Object.assign(S, { abre: 0, enc: 0, boc: 0, web: 0, baja: 0, mov: 0, e: 0, t: 0, aviso: 0 }, P[0]);
      tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: E.toca, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
      const a = (t, d, v, ease = 'none') => tl.to(S, { ...v, duration: d, ease }, t);
      a(1, 13, { abre: 1 }, 'power2.inOut'); a(7, 4, { enc: 1 }); a(10, 12, { boc: 1 }); a(1, 14, P[1], 'power2.inOut');
      a(25, 11, { web: 1 }); a(31, 11, { mov: 1 }, 'power3.out'); a(24, 14, P[2], 'power2.inOut'); a(38, 9, { baja: 0.62 }, 'power1.inOut');
      a(48, 5, { baja: 0 }); a(50, 13, { e: 1 }); a(48, 14, P[3], 'power2.inOut'); a(62, 19, { t: 1 }); a(80, 2, { aviso: 1 });
      a(84, 10, { e: 0 }); a(84, 12, P[4], 'power2.inOut'); a(92, 8, { baja: 1 }, 'power1.inOut');
    };
    const mide = () => { E.medida(cv.clientWidth, cv.clientHeight, FINO ? 2 : 1.75); if (E.vertical !== eraVertical) { eraVertical = E.vertical; guion(); ScrollTrigger.refresh(); } };
    mide(); new ResizeObserver(mide).observe(cv); E.pinta(); window.__escena = E;
    new IntersectionObserver(e => E.activa(e[0].isIntersecting && !document.hidden)).observe(sec);
    if (FINO) sec.addEventListener('pointermove', e => E.raton(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
  }
  const o = new IntersectionObserver(e => {
    if (!e[0].isIntersecting) return; o.disconnect();
    monta().catch(err => { console.warn('Sin 3D:', err); html.classList.remove('con3d'); ScrollTrigger.refresh(); });
  }, { rootMargin: '160% 0px' });
  o.observe(sec);
}
if (location.hash && MUEVE) addEventListener('load', () => { const d = document.getElementById(location.hash.slice(1)); if (d) lenis.scrollTo(d, { immediate: true, force: true }); });

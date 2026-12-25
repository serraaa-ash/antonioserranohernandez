// Demo: un pedido inventado recorre stock, factura, aviso y proveedor, y el tique va imprimiendo lo que pasa
import { SECTORES } from '../data/sitio.js';

export function iniciaDemo(mueve) {
  const $ = s => document.querySelector(s), form = $('#dform'), caja = $('#dprod'), log = $('#dlog'), linea = $('#linea'), uds = $('#duds'), lanzar = $('#dlanzar');
  let P = [], num = 0, ocupado = false, tanda = 0;
  const espera = ms => new Promise(r => setTimeout(r, mueve ? ms : 0));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const barras = () => [...caja.children].forEach((l, i) => { l.style.setProperty('--s', Math.min(100, P[i].s / 30 * 100)); l.classList.toggle('poco', P[i].s < 5); l.querySelector('b').textContent = P[i].s; });
  const carga = k => {
    P = SECTORES[k][1].map(([n, s]) => ({ n, s, s0: s }));
    caja.innerHTML = P.map((p, i) => `<label><input type="radio" name="producto" value="${i}"${i === 1 ? ' checked' : ''}><span>${esc(p.n)}</span><b>${p.s}</b></label>`).join('');
    $('#dneg').textContent = SECTORES[k][0]; barras(); limpia();
  };
  const parada = (k, c = 'on') => linea.querySelector(`[data-k=${k}]`).classList.add(c);
  const limpia = () => { log.textContent = ''; $('#dnada').hidden = false; linea.querySelectorAll('li').forEach(l => l.classList.remove('on', 'mal')); linea.style.setProperty('--v', 0); linea.style.setProperty('--r', 0); };
  const fila = (a, b, c = '') => { const li = document.createElement('li'); li.className = c; li.innerHTML = `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`; log.append(li); requestAnimationFrame(() => requestAnimationFrame(() => li.classList.add('ya'))); };
  const viaja = (v, a, b, ms = 620) => new Promise(r => {
    if (!mueve) { linea.style.setProperty(v, b); return r(); }
    const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; linea.style.setProperty(v, a + (b - a) * e); k < 1 ? requestAnimationFrame(f) : r(); };
    requestAnimationFrame(f);
  });
  const repone = async p => {
    await viaja('--r', 0, 0.62); parada('prv'); fila('Proveedor', 'Pedidas 20 unidades'); await espera(320);
    await viaja('--r', 0.62, 1, 480); p.s += 20; parada('rep'); barras(); fila('Stock', `Repuesto, hay ${p.s}`); await espera(320);
  };

  carga(form.elements.sector.value);
  form.addEventListener('change', e => { if (e.target.name === 'sector') { tanda++; ocupado = false; lanzar.disabled = false; num = 0; carga(e.target.value); } });
  form.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) uds.value = Math.min(20, Math.max(1, (parseInt(uds.value, 10) || 1) + +b.dataset.d)); });
  $('#dreset').addEventListener('click', () => { tanda++; ocupado = false; lanzar.disabled = false; num = 0; P.forEach(p => { p.s = p.s0; }); barras(); limpia(); });
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (ocupado) return; ocupado = true; lanzar.disabled = true; const yo = ++tanda, sigue = () => yo === tanda;
    const p = P[+form.elements.producto.value], q = Math.min(20, Math.max(1, parseInt(uds.value, 10) || 1)); uds.value = q;
    limpia(); $('#dnada').hidden = true; parada('ped'); fila('Pedido', `${q} × ${p.n}`); await espera(380); if (!sigue()) return;
    await viaja('--v', 0, 1 / 3); if (!sigue()) return; parada('stk'); let repuesto = false;
    if (q > p.s) { parada('stk', 'mal'); fila('Stock', `Solo quedan ${p.s}, el pedido espera`, 'ojo'); await espera(420); if (!sigue()) return; await repone(p); if (!sigue()) return; repuesto = true; }
    p.s -= q; barras(); fila('Stock', p.s === 1 ? 'Queda 1' : `Quedan ${p.s}`); await espera(320); if (!sigue()) return;
    await viaja('--v', 1 / 3, 2 / 3); if (!sigue()) return; parada('fac'); fila('Factura', `F-${String(++num).padStart(4, '0')}`); await espera(320); if (!sigue()) return;
    await viaja('--v', 2 / 3, 1); if (!sigue()) return; parada('avi'); fila('Aviso', 'Correo enviado al cliente'); await espera(420); if (!sigue()) return;
    if (p.s < 5 && !repuesto) await repone(p);
    if (sigue()) { ocupado = false; lanzar.disabled = false; }
  });
}

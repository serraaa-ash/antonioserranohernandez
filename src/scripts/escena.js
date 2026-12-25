// Portátil y móvil 3D de «Así trabajo contigo»: se abren, se separan por capas y se vuelven a montar.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Vector3, Color,
  BoxGeometry, PlaneGeometry, CylinderGeometry, CircleGeometry, TubeGeometry, ExtrudeGeometry, ShapeGeometry,
  Shape, Path, CatmullRomCurve3, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial,
  ShadowMaterial, CanvasTexture, TextureLoader, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap,
  DoubleSide, BackSide, DirectionalLight, PMREMGenerator,
} from 'three';
import urlWeb from '../assets/escena/tienda-web.webp?url';
import urlBoceto from '../assets/escena/boceto.webp?url';
import urlMovil from '../assets/escena/tienda-movil.webp?url';
import urlAviso from '../assets/escena/tienda-aviso.webp?url';

const PI = Math.PI;
const mezcla = (a, b, k) => a + (b - a) * k;
const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = k => k * k * (3 - 2 * k);
const tramo = (v, a, b) => suave(limita((v - a) / (b - a)));

/* ---------- formas ---------- */
function trazo(p, w, h, r, cx = 0, cy = 0) {
  const x = cx - w / 2, y = cy - h / 2;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.absarc(x + w - r, y + r, r, -PI / 2, 0);
  p.lineTo(x + w, y + h - r); p.absarc(x + w - r, y + h - r, r, 0, PI / 2);
  p.lineTo(x + r, y + h); p.absarc(x + r, y + h - r, r, PI / 2, PI);
  p.lineTo(x, y + r); p.absarc(x + r, y + r, r, PI, PI * 1.5);
  return p;
}
function placa(w, h, d, r, b = 0.01, huecos = [], fino = true) {
  const s = trazo(new Shape(), w - 2 * b, h - 2 * b, Math.max(0.002, r - b));
  huecos.forEach(q => s.holes.push(q));
  const g = new ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: fino ? 3 : 1, curveSegments: fino ? 10 : 2 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return g;
}
function lamina(w, h, r, huecos = []) {
  const s = trazo(new Shape(), w, h, r);
  huecos.forEach(q => s.holes.push(q));
  const g = new ShapeGeometry(s, 12), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}
const tumbada = m => { m.rotation.x = -PI / 2; return m; };
const malla = (g, m, x = 0, y = 0, z = 0) => { const o = new Mesh(g, m); o.position.set(x, y, z); return o; };
function lienzo(w, h, pinta) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}

const VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';

export async function crearEscena(canvas) {
  await Promise.all([document.fonts.load('800 60px Archivo'), document.fonts.load('600 40px Archivo')]).catch(() => {});
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.22;
  R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap;
  const escena = new Scene(), camara = new PerspectiveCamera(26, 1, 0.1, 80);

  const carga = new TextureLoader();
  const [tWeb, tBoceto, tMovil, tAviso] = await Promise.all([urlWeb, urlBoceto, urlMovil, urlAviso].map(async u => {
    const t = await carga.loadAsync(u); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
  }));

  /* ---------- luz: un estudio azul con tres paneles blancos ---------- */
  {
    const e = new Scene(), pm = new PMREMGenerator(R);
    e.add(new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: new Color('#1739a0').multiplyScalar(0.5), side: BackSide })));
    const panel = (w, h, k, p, c = '#ffffff') => {
      const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide }));
      m.position.set(...p); m.lookAt(0, 0, 0); e.add(m);
    };
    panel(10, 3, 5, [-3, 8, 2]); panel(1.8, 9, 10, [-9, 3, 4]); panel(1.8, 9, 8, [9, 4, -1]); panel(9, 1.6, 9, [0, 5, -9]); panel(7, 5, 1.2, [2, 3, 10], '#cfdcff');
    escena.environment = pm.fromScene(e, 0.03).texture; pm.dispose();
  }
  const sol = new DirectionalLight('#ffffff', 2.2);
  sol.position.set(-1.9, 8.2, 3); sol.castShadow = true; sol.shadow.mapSize.set(1536, 1536); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02; sol.shadow.radius = 5;
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 }); escena.add(sol);

  const fis = o => new MeshPhysicalMaterial(o), est = o => new MeshStandardMaterial(o);
  const M = {
    alu: fis({ color: '#101115', metalness: 0.95, roughness: 0.34, clearcoat: 0.06, clearcoatRoughness: 0.35, envMapIntensity: 1 }),
    aluDentro: est({ color: '#0d0e12', metalness: 0.7, roughness: 0.55 }),
    negro: est({ color: '#050506', roughness: 0.6 }),
    tecla: est({ color: '#08080a', roughness: 0.52, metalness: 0.05 }),
    pad: fis({ color: '#141519', metalness: 0.8, roughness: 0.28, clearcoat: 0.18 }),
    marco: fis({ color: '#020203', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
    cristal: fis({ color: '#0a1024', roughness: 0.02, transparent: true, opacity: 0.045, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 3, depthWrite: false }),
    titanio: fis({ color: '#2c2e36', metalness: 1, roughness: 0.26, envMapIntensity: 1.2 }),
    cobre: est({ color: '#c9713a', metalness: 0.95, roughness: 0.3 }),
    chip: est({ color: '#08090c', roughness: 0.4, metalness: 0.2 }),
    plata: est({ color: '#aab4cc', metalness: 0.95, roughness: 0.3 }),
    hielo: est({ color: '#86a8de', roughness: 0.5 }),
    lente: fis({ color: '#04060c', roughness: 0.02, clearcoat: 1 }),
  };

  /* ---------- pantallas ---------- */
  const uLap = { tB: { value: tBoceto }, tW: { value: tWeb }, uOn: { value: 0 }, uB: { value: 0 }, uW: { value: 0 }, uY: { value: 0 }, uF: { value: 875 / 2037 } };
  const matLap = new ShaderMaterial({ uniforms: uLap, vertexShader: VERT, fragmentShader: `
    uniform sampler2D tB,tW;uniform float uOn,uB,uW,uY,uF;varying vec2 vUv;
    void main(){float y=1.0-vUv.y;vec3 c=vec3(.93,.94,.97);
      vec3 b=texture2D(tB,vUv).rgb;c=mix(c,b,1.0-smoothstep(uB-.03,uB+.03,mix(vUv.x,y,.35)));
      vec3 w=texture2D(tW,vec2(vUv.x,1.0-(y*uF+uY*(1.0-uF)))).rgb;c=mix(c,w,1.0-step(uW,y));
      gl_FragColor=vec4(c*uOn,1.0);
      #include <colorspace_fragment>
    }` });
  const uMov = { tA: { value: tMovil }, tN: { value: tAviso }, uN: { value: 0 } };
  const matMov = new ShaderMaterial({ uniforms: uMov, vertexShader: VERT, fragmentShader: `
    uniform sampler2D tA,tN;uniform float uN;varying vec2 vUv;
    void main(){vec3 a=texture2D(tA,vUv).rgb;float d=(1.0-uN)*.12;vec3 n=texture2D(tN,vec2(vUv.x,vUv.y-d)).rgb;
      float k=step(1.0-.158+d,vUv.y)*step(vUv.y,1.0-.055+d)*step(.001,uN);gl_FragColor=vec4(mix(a,n,k),1.0);
      #include <colorspace_fragment>
    }` });

  /* ---------- portátil ---------- */
  const W = 3, D = 2.1, lap = new Group(); escena.add(lap);
  const gBandeja = new Group(), gPlaca = new Group(), gCubierta = new Group(), gTeclas = new Group(), gTapa = new Group();
  lap.add(gBandeja, gPlaca, gCubierta, gTeclas, gTapa);

  // tapa de abajo, con su hueco
  gBandeja.add(tumbada(malla(placa(W, D, 0.03, 0.14, 0.01), M.alu, 0, 0.015, 0)));
  gBandeja.add(tumbada(malla(placa(W, D, 0.03, 0.14, 0.006, [trazo(new Path(), W - 0.1, D - 0.1, 0.1)]), M.alu, 0, 0.036, 0)));
  const dentro = new Group(); gBandeja.add(dentro);
  dentro.add(tumbada(malla(lamina(W - 0.1, D - 0.1, 0.1), M.aluDentro, 0, 0.031, 0)));
  for (let i = 0; i < 7; i++) dentro.add(malla(new BoxGeometry(0.018, 0.012, 0.86), M.aluDentro, -1.2 + i * 0.4, 0.036, 0.5));
  [[-1.38, -0.93], [0, -0.93], [1.38, -0.93], [-1.38, 0.93], [0, 0.93], [1.38, 0.93]].forEach(([x, z]) => dentro.add(malla(new CylinderGeometry(0.03, 0.03, 0.02, 20), M.plata, x, 0.04, z)));

  // placa: circuito, ventiladores, procesador y cuatro módulos
  const VX = 1.03, VZ = -0.5;
  const circuito = placa(2.78, 0.9, 0.018, 0.04, 0.003, [VX, -VX].map(x => { const q = new Path(); q.absarc(x, 0, 0.375, 0, PI * 2); return q; }));
  const pinta = lienzo(1390, 450, (c, w, h) => {
    c.fillStyle = '#0b1f5c'; c.fillRect(0, 0, w, h);
    let s = 7; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
    c.lineCap = 'round';
    for (let k = 0; k < 64; k++) {
      const lado = k % 2 ? 1 : -1, y0 = h / 2 + (az() - 0.5) * 190, x0 = w / 2 + lado * 90, dy = (az() - 0.5) * 260, x1 = x0 + lado * (30 + az() * 130), x2 = x1 + lado * Math.abs(dy), x3 = x2 + lado * (40 + az() * 260);
      c.strokeStyle = k % 5 ? '#2c52b8' : '#7fa3e6'; c.lineWidth = k % 5 ? 3 : 3.6; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x2, y0 + dy); c.lineTo(x3, y0 + dy); c.stroke();
      c.fillStyle = '#b8cdf5'; c.beginPath(); c.arc(x3, y0 + dy, 5.4, 0, 7); c.fill();
    }
    for (let k = 0; k < 46; k++) { c.fillStyle = k % 3 ? '#071238' : '#c2d3f6'; const a = 8 + az() * 20; c.fillRect(az() * w, az() * h, a, a * 0.5); }
  });
  pinta.repeat.set(1 / 2.78, 1 / 0.9); pinta.offset.set(0.5, 0.5);
  gPlaca.add(tumbada(malla(circuito, est({ map: pinta, roughness: 0.5, metalness: 0.15 }), 0, 0, VZ)));
  gPlaca.add(malla(new BoxGeometry(0.42, 0.03, 0.42), M.chip, 0, 0.02, VZ), malla(new BoxGeometry(0.27, 0.02, 0.27), M.plata, 0, 0.042, VZ));
  [[-0.42, -0.72], [-0.42, -0.5], [-0.42, -0.28], [0.42, -0.72], [0.42, -0.5]].forEach(([x, z]) => gPlaca.add(malla(new BoxGeometry(0.2, 0.026, 0.15), M.chip, x, 0.02, z)));
  gPlaca.add(malla(new BoxGeometry(0.24, 0.03, 0.1), M.plata, 0.44, 0.02, -0.26));
  const aspas = [];
  [VX, -VX].forEach(x => {
    const v = new Group(); v.position.set(x, 0.012, VZ); gPlaca.add(v);
    const aro = new Shape(); aro.absarc(0, 0, 0.372, 0, PI * 2); const h = new Path(); h.absarc(0, 0, 0.335, 0, PI * 2); aro.holes.push(h);
    v.add(tumbada(malla(new ExtrudeGeometry(aro, { depth: 0.045, bevelEnabled: false, curveSegments: 40 }), M.alu, 0, -0.02, 0)));
    const g = new Group(); v.add(g); aspas.push(g);
    g.add(malla(new CylinderGeometry(0.115, 0.115, 0.05, 32), M.alu, 0, 0.005, 0));
    const n = 25, pala = new InstancedMesh(new BoxGeometry(0.2, 0.034, 0.009), M.aluDentro, n), o = new Object3D();
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2; o.position.set(Math.cos(a) * 0.215, 0.002, Math.sin(a) * 0.215); o.rotation.set(0.3, -a - 0.5, 0); o.updateMatrix(); pala.setMatrixAt(i, o.matrix); }
    g.add(pala);
  });
  const tubo = new Mesh(new TubeGeometry(new CatmullRomCurve3([[-1.03, 0, -0.93], [-0.7, 0, -0.9], [-0.35, 0, -0.62], [0, 0, -0.5], [0.35, 0, -0.62], [0.7, 0, -0.9], [1.03, 0, -0.93]].map(p => new Vector3(...p))), 44, 0.034, 8), M.cobre);
  tubo.scale.y = 0.5; tubo.position.y = 0.068; gPlaca.add(tubo);

  const NOMBRES = [['Pedidos', 'Entra solo'], ['Stock', 'Se descuenta'], ['Facturas', 'Sale hecha'], ['Avisos', 'Enviado']];
  const cel = (nom, txt, on) => lienzo(516, 640, (c, w, h) => {
    c.fillStyle = on ? '#dfe9ff' : '#07080b'; c.fillRect(0, 0, w, h);
    c.fillStyle = on ? '#000' : '#eef3ff'; c.font = '800 112px Archivo, sans-serif'; c.fillText(nom, 32, h - 52, 452);
    c.font = '600 64px Archivo, sans-serif'; if (on) c.fillText(txt, 36, h - 182, 440); else { c.fillStyle = '#2f55bd'; c.fillRect(36, h - 206, 150, 14); }
  });
  const celdas = NOMBRES.map(([n, t], i) => {
    const g = new Group(); g.position.set(-1.035 + i * 0.69, 0, 0.47); gPlaca.add(g);
    const caja = malla(placa(0.65, 0.82, 0.06, 0.03, 0.008), M.chip, 0, 0.022, 0); tumbada(caja); g.add(caja);
    const off = cel(n, t, false), on = cel(n, t, true), m = new MeshBasicMaterial({ map: off, toneMapped: false });
    g.add(tumbada(malla(lamina(0.62, 0.77, 0.02), m, 0, 0.0535, 0)));
    gPlaca.add(malla(new BoxGeometry(0.2, 0.012, 0.14), M.cobre, g.position.x, 0.014, 0.0));
    return { g, m, off, on, k: 0 };
  });

  // cubierta con el hueco del teclado
  const TZ = -0.4, TW = 2.66, TD = 1.02;
  gCubierta.add(tumbada(malla(placa(W, D, 0.034, 0.14, 0.01, [trazo(new Path(), TW, TD, 0.05, 0, -TZ)]), M.alu)));
  gCubierta.add(tumbada(malla(lamina(TW + 0.06, TD + 0.06, 0.05), M.negro, 0, -0.012, TZ)));
  gCubierta.add(tumbada(malla(placa(1.26, 0.76, 0.012, 0.05, 0.004), M.pad, 0, 0.0145, 0.6)));
  const altavoz = lienzo(64, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#000'; for (let y = 8; y < h; y += 14) for (let x = 8; x < w; x += 14) { c.beginPath(); c.arc(x, y, 3.4, 0, 7); c.fill(); } });
  [-1, 1].forEach(s => gCubierta.add(tumbada(malla(new PlaneGeometry(0.1, 0.92), new MeshBasicMaterial({ map: altavoz, transparent: true }), s * 1.415, 0.0175, TZ))));
  const bisagra = malla(new CylinderGeometry(0.032, 0.032, 2.5, 20), M.aluDentro, 0, 0.012, -D / 2 + 0.045); bisagra.rotation.z = PI / 2; gCubierta.add(bisagra);

  // teclas
  {
    const u = 0.1795, hueco = 0.024, filas = [
      [0.1, [1.5, ...Array(12).fill(1), 1]], [0.164, [...Array(13).fill(1), 1.5]], [0.164, [1.5, ...Array(13).fill(1)]],
      [0.164, [1.75, ...Array(11).fill(1), 1.75]], [0.164, [2.25, ...Array(10).fill(1), 2.25]], [0.164, [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1]]];
    const grupos = new Map(); let z = TZ - TD / 2 + 0.018;
    filas.forEach(([alto, anchos]) => {
      let x = -7.25 * u;
      anchos.forEach(a => { const cl = a + '|' + alto; if (!grupos.has(cl)) grupos.set(cl, []); grupos.get(cl).push([x + a * u / 2, z + alto / 2]); x += a * u; });
      z += alto + 0.0045;
    });
    const o = new Object3D();
    grupos.forEach((pos, cl) => {
      const [a, alto] = cl.split('|').map(Number), g = placa(a * u - hueco, alto - hueco, 0.022, 0.018, 0.005, [], false); g.rotateX(-PI / 2);
      const im = new InstancedMesh(g, M.tecla, pos.length); pos.forEach(([x, zz], i) => { o.position.set(x, 0, zz); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
      gTeclas.add(im);
    });
  }

  // tapa: carcasa, panel y cristal
  const LH = 2.04, SW = 2.8, SH = 1.75, SY = LH / 2 + 0.03;
  const capaAtras = new Group(), capaPanel = new Group(), capaCristal = new Group(); gTapa.add(capaAtras, capaPanel, capaCristal);
  capaAtras.add(malla(placa(W, LH, 0.032, 0.14, 0.01), M.alu, 0, LH / 2, -0.017));
  capaPanel.add(malla(placa(SW + 0.04, SH + 0.04, 0.012, 0.03, 0.003), M.negro, 0, SY, 0.0035), malla(lamina(SW, SH, 0.03), matLap, 0, SY, 0.0102));
  capaCristal.add(malla(lamina(W - 0.06, LH - 0.06, 0.11, [trazo(new Path(), SW, SH, 0.03, 0, SY - LH / 2)]), M.marco, 0, LH / 2, 0.0112));
  const vidrio = malla(lamina(W - 0.06, LH - 0.06, 0.11), M.cristal, 0, LH / 2, 0.014); capaCristal.add(vidrio);
  capaCristal.add(malla(new CircleGeometry(0.012, 16), M.lente, 0, LH - 0.045, 0.0118));

  /* ---------- móvil ---------- */
  const mov = new Group(); escena.add(mov);
  const PW = 0.76, PH = 1.6, PD = 0.086;
  mov.add(malla(placa(PW, PH, PD, 0.13, 0.022), M.titanio), malla(lamina(PW - 0.022, PH - 0.022, 0.12), M.marco, 0, 0, PD / 2 + 0.0006));
  mov.add(malla(lamina(PW - 0.062, PH - 0.062, 0.1), matMov, 0, 0, PD / 2 + 0.0014));
  mov.add(malla(lamina(0.2, 0.056, 0.028), new MeshBasicMaterial({ color: '#000' }), 0, PH / 2 - 0.082, PD / 2 + 0.0022));
  const espalda = malla(lamina(PW - 0.022, PH - 0.022, 0.12), M.marco, 0, 0, -PD / 2 - 0.0006); espalda.rotation.y = PI; mov.add(espalda);
  mov.add(malla(placa(0.34, 0.34, 0.03, 0.09, 0.008), M.titanio, -PW / 2 + 0.21, PH / 2 - 0.21, -PD / 2 - 0.014));
  [[-0.07, 0.07], [-0.07, -0.07], [0.075, 0]].forEach(([x, y]) => { const l = malla(new CylinderGeometry(0.05, 0.05, 0.03, 28), M.lente, -PW / 2 + 0.21 + x, PH / 2 - 0.21 + y, -PD / 2 - 0.034); l.rotation.x = PI / 2; mov.add(l); });
  [[-1, 0.32, 0.1], [-1, 0.13, 0.13], [-1, -0.04, 0.13], [1, 0.14, 0.2]].forEach(([s, y, h]) => mov.add(malla(new BoxGeometry(0.012, h, 0.03), M.titanio, s * (PW / 2 + 0.003), y, 0)));

  /* ---------- el pedido, en papel ---------- */
  const tPapel = lienzo(330, 460, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h - 22);
    for (let i = 11; i >= 0; i--) { c.lineTo((i + 0.5) * w / 12, h); c.lineTo(i * w / 12, h - 22); }
    c.fill(); c.fillStyle = '#000'; c.font = '800 58px Archivo, sans-serif'; c.fillText('Pedido', 28, 78);
    c.font = '600 36px Archivo, sans-serif';
    [['Naranja', '2 kg'], ['Fresa', '1 kg'], ['Limón', '1 kg']].forEach(([a, b], i) => { c.textAlign = 'left'; c.fillText(a, 28, 158 + i * 52); c.textAlign = 'right'; c.fillText(b, w - 28, 158 + i * 52); });
    c.fillRect(28, 300, w - 56, 6); c.textAlign = 'right'; c.font = '800 58px Archivo, sans-serif'; c.fillText('10,50 €', w - 28, 374);
  });
  const gPapel = new PlaneGeometry(0.5, 0.69, 1, 12); { const p = gPapel.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.045 * Math.sin((p.getY(i) / 0.69 + 0.5) * PI)); gPapel.computeVertexNormals(); }
  const papel = new Mesh(gPapel, new MeshBasicMaterial({ map: tPapel, side: DoubleSide, transparent: true, alphaTest: 0.5, toneMapped: false })); escena.add(papel);

  const suelo = new Mesh(new PlaneGeometry(14, 10), new ShadowMaterial({ opacity: 0.42 })); tumbada(suelo).position.y = -0.002; suelo.receiveShadow = true; escena.add(suelo);
  const transp = new Set([M.cristal, suelo.material, papel.material]);
  escena.traverse(o => { if (o.isMesh && !transp.has(o.material)) { o.castShadow = true; o.receiveShadow = true; } });
  papel.castShadow = true;

  /* ---------- estado, movido por el scroll ---------- */
  const S = { abre: 0, enc: 0, boc: 0, web: 0, baja: 0, mov: 0, e: 0, t: 0, aviso: 0, az: -0.5, el: 0.5, H: 3.2, W: 4.4, tx: 0, ty: 0.5, tz: 0 };
  const raton = { x: 0, y: 0, sx: 0, sy: 0 };
  let ancho = 1, alto = 1, vertical = false, sucio = true, activo = false, medido = false, tAsp = 0;
  const v = new Vector3(), v2 = new Vector3(), POS = { fuera: new Vector3(4.6, 0.95, 1.5), junto: new Vector3(1.86, 0.86, 1.34), lejos: new Vector3(2.02, 0.92, 1.45) };
  const LLEGA = [0.2, 0.37, 0.54, 0.71];

  function coloca() {
    const { e } = S, ab = suave(S.abre);
    gTapa.rotation.x = mezcla(PI / 2, mezcla(-0.2, -0.36, e), ab);
    const k = (a, b) => tramo(e, a, b), kt = k(0, 0.72), kc = k(0.1, 0.85), kp = k(0.25, 1);
    gBandeja.position.y = 0;
    gPlaca.position.y = 0.032 + 0.46 * kp; gPlaca.visible = dentro.visible = e > 0.004;
    gCubierta.position.set(0, 0.068 + 1.26 * kc, -0.42 * kc); gTeclas.position.set(0, 0.086 + 1.54 * kt, -0.46 * kt);
    gTapa.position.set(0, 0.092 + 1.4 * kt, -D / 2 + 0.045 - 0.62 * kt);
    capaAtras.position.z = -0.24 * k(0.3, 1); capaCristal.position.z = 0.4 * k(0.2, 1);
    vidrio.visible = ab > 0.02;
    uLap.uOn.value = S.enc; uLap.uB.value = S.boc * 1.12 - 0.06; uLap.uW.value = S.web * 1.02 - 0.005; uLap.uY.value = S.baja; uMov.uN.value = S.aviso;

    const km = suave(limita(S.mov));
    v.copy(POS.fuera).lerp(v2.copy(POS.junto).lerp(POS.lejos, kc), km); if (vertical) { v.x = mezcla(v.x, 1.32, km); v.z = mezcla(v.z, 1.7, km); }
    mov.position.copy(v); mov.rotation.set(-0.06, mezcla(-1.5, -0.3, km), 0.03 * (1 - km)); mov.visible = S.mov > 0.002;

    // recorrido del pedido: sale del móvil, pasa por los cuatro módulos y vuelve
    const t = S.t, base = gPlaca.position.y + 0.1; papel.visible = t > 0.004 && t < 0.985;
    const px = i => -1.035 + i * 0.69, mx = mov.position.x, my = mov.position.y, mz = mov.position.z + 0.12; let esc = 1, giro = 1;
    if (t < LLEGA[0]) { const q = suave(t / LLEGA[0]); v.set(mezcla(mx, px(0), q), mezcla(my, base, q) + Math.sin(q * PI) * 0.35, mezcla(mz, 0.47, q) + Math.sin(q * PI) * 0.7); esc = mezcla(0.4, 1, tramo(t, 0, 0.08)); giro = tramo(t, 0.05, LLEGA[0]); }
    else if (t < LLEGA[3] + 0.08) { let i = 0; while (i < 2 && t >= LLEGA[i + 1]) i++; const q = tramo(t, LLEGA[i] + 0.07, LLEGA[i + 1]); v.set(mezcla(px(i), px(i + 1), q), base + Math.sin(q * PI) * 0.26, 0.47 + Math.sin(q * PI) * 0.12); giro = 1 - Math.sin(q * PI) * 0.22; }
    else { const q = tramo(t, LLEGA[3] + 0.08, 0.98); v.set(mezcla(px(3), mx, q), mezcla(base, my + 0.35, q) + Math.sin(q * PI) * 0.3, mezcla(0.47, mz, q) + Math.sin(q * PI) * 0.35); esc = mezcla(1, 0.35, tramo(t, 0.88, 0.98)); giro = 1 - q; }
    papel.position.copy(v); papel.scale.setScalar(esc); papel.rotation.set(-PI / 2 * giro + 0.02, mezcla(mov.rotation.y, 0, giro), 0);
    celdas.forEach((c, i) => { const on = t >= LLEGA[i] - 0.012; if (on !== c.k) { c.k = on; c.m.map = on ? c.on : c.off; } });

    const tan = Math.tan(camara.fov * PI / 360), fw = vertical ? 1 : 0.64, fh = vertical ? 0.55 : 1;
    const r = Math.max(S.H / (2 * tan * fh), S.W / (2 * tan * fw * ancho / alto));
    const az = S.az + raton.sx * 0.09, el = S.el - raton.sy * 0.05;
    v2.set(S.tx, S.ty, S.tz); camara.position.set(Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r).add(v2); camara.lookAt(v2);
  }
  function pinta1() { coloca(); R.render(escena, camara); }
  let ant = 0, dpr = 1, seguidos = 0, suma = 0;
  function bucle(now) {
    if (!activo) return; requestAnimationFrame(bucle);
    const dt = Math.min(0.05, (now - ant) / 1000); ant = now;
    const dx = raton.x - raton.sx, dy = raton.y - raton.sy;
    if (Math.abs(dx) + Math.abs(dy) > 0.002) { const q = 1 - Math.exp(-dt * 5); raton.sx += dx * q; raton.sy += dy * q; sucio = true; }
    if (S.e > 0.35) { tAsp += dt * 5 * S.e; aspas.forEach((a, i) => { a.rotation.y = i ? tAsp : -tAsp; }); sucio = true; }
    if (!sucio) { seguidos = suma = 0; return; }
    sucio = false; pinta1();
    // si el equipo no llega a unos 50 fotogramas por segundo, baja un poco la resolución
    if (++seguidos > 3) suma += dt;
    if (seguidos === 28) { if (suma / 25 > 0.021 && dpr > 1) { dpr = Math.max(1, dpr * 0.8); R.setPixelRatio(dpr); R.setSize(ancho, alto, false); sucio = true; } seguidos = suma = 0; }
  }

  // primer pintado en pequeño y con todo a la vista: sube texturas y materiales antes de que hagan falta
  await R.compileAsync(escena, camara).catch(() => {});
  R.setSize(64, 64, false); const antes = { ...S }; Object.assign(S, { abre: 1, enc: 1, mov: 1, e: 1, t: 0.45 }); pinta1(); S.t = 0.9; pinta1(); Object.assign(S, antes);
  return {
    S, R, escena, camara, get vertical() { return vertical; },
    toca() { sucio = true; },
    pinta: pinta1,
    activa(on) { if (on === activo) return; activo = on; if (on) { ant = performance.now(); sucio = true; requestAnimationFrame(bucle); } },
    raton(x, y) { raton.x = x; raton.y = y; },
    medida(w, h, maxDpr = 2) {
      ancho = w; alto = h; vertical = w < 900 && h > w * 0.9; dpr = Math.min(devicePixelRatio, maxDpr, dpr > 1 || !medido ? 9 : dpr); medido = true; R.setPixelRatio(dpr); R.setSize(w, h, false);
      camara.aspect = w / h; if (vertical) camara.setViewOffset(w, h, 0, h * 0.025, w, h); else camara.setViewOffset(w, h, -w * 0.18, 0, w, h);
      camara.updateProjectionMatrix(); sucio = true;
    },
  };
}

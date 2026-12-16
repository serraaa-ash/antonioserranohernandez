{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!window.gsap||RM)document.getElementById('loader').remove();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const STACK=['HTML','CSS','JavaScript','Java','SQL Server','n8n','Docker','APIs REST','Webhooks','Git y GitHub','Vapi','IA generativa','ffmpeg','IntelliJ'];
$('#mtrack').innerHTML=[...STACK,...STACK].map(t=>`<span>${esc(t)}</span>`).join('');

const IC={
 web:'<rect x="5" y="9" width="38" height="30" rx="5" stroke="#86a8de" stroke-width="2"/><path d="M5 17h38" stroke="#86a8de" stroke-width="2"/><circle cx="11" cy="13" r="1.6" fill="#1739a0"/><circle cx="16" cy="13" r="1.6" fill="#1739a0"/><rect x="11" y="23" width="14" height="10" rx="2" fill="#1739a0"/><path d="M29 24h8M29 29h6" stroke="#86a8de" stroke-width="2" stroke-linecap="round"/>',
 auto:'<circle cx="12" cy="12" r="5" stroke="#86a8de" stroke-width="2"/><circle cx="36" cy="24" r="5" fill="#1739a0"/><circle cx="12" cy="36" r="5" stroke="#86a8de" stroke-width="2"/><path d="M17 13c9 1 12 5 14 9M17 35c9-1 12-5 14-9" stroke="#86a8de" stroke-width="2" fill="none"/>',
 back:'<ellipse cx="24" cy="11" rx="14" ry="5" stroke="#86a8de" stroke-width="2"/><path d="M10 11v13c0 3 6 5 14 5s14-2 14-5V11M10 24v13c0 3 6 5 14 5s14-2 14-5V24" stroke="#86a8de" stroke-width="2" fill="none"/><circle cx="33" cy="21" r="2" fill="#1739a0"/><circle cx="33" cy="34" r="2" fill="#1739a0"/>',
 ia:'<rect x="9" y="14" width="30" height="22" rx="8" stroke="#86a8de" stroke-width="2"/><circle cx="18" cy="25" r="3" fill="#1739a0"/><circle cx="30" cy="25" r="3" fill="#1739a0"/><path d="M24 14V7M20 6h8M5 22v6M43 22v6" stroke="#86a8de" stroke-width="2" stroke-linecap="round"/>'
};
const SERV=[
 {i:'web',t:'Webs a medida para pymes',d:'Webs modernas, rápidas y que se ven bien en móvil, tablet y ordenador. Tú me cuentas tu negocio y yo me encargo del resto.'},
 {i:'auto',t:'Automatización de compras',d:'Flujos con n8n que conectan pedidos, stock, avisos y facturas, para que lo que ahora haces a mano pase solo.'},
 {i:'back',t:'Backend e integraciones',d:'APIs, webhooks y bases de datos SQL. Conecto las herramientas que ya usas para que se pasen la información entre ellas.'},
 {i:'ia',t:'Asistentes con IA',d:'Asistentes de voz o de chat que atienden a tus clientes, responden dudas y apuntan peticiones aunque estés ocupado.'}
];
$('#sgrid').innerHTML=SERV.map(s=>`<article class="card fly"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('');

/* Para añadir un proyecto nuevo: un objeto más en este array */
const PROJ=[
 {v:'voz',sh:'Asistente de voz',img:'img/voz.webp',t:'Asistente de voz para reservas',s:'Propuesta para un restaurante de Sevilla',d:'Un asistente que coge las llamadas y toma reservas solo. Un webhook recibe la llamada, se entiende lo que pide el cliente, se mira si hay mesa y se apunta la reserva.',tags:['n8n','Vapi','Webhooks','IA']},
 {v:'web',sh:'Webs',img:'img/web.webp',t:'Webs para negocios locales',s:'En marcha · Sevilla',d:'Hago webs para negocios que todavía no tienen. La web es del cliente y, si quiere, yo me encargo de mantenerla.',tags:['HTML','CSS','JavaScript','Diseño responsive']},
 {v:'drive',play:'https://serraaa-ash.github.io/WorldDrive/',sh:'World Drive',img:'img/drive.webp',t:'World Drive',s:'Proyecto personal · Simulador 3D',d:'Un simulador de conducción por todo el mundo, con un mapa basado en Google Maps a escala real para conducir por calles de verdad.',tags:['3D','JavaScript','Mapas']},
 {v:'video',sh:'Vídeo con IA',img:'img/video.webp',t:'Producción de vídeo con IA',s:'Canales LeakRadar y Shape Decoded',d:'Llevo dos canales de YouTube. Preparo los guiones con ayuda de IA, la voz es sintética y el montaje lo automatizo con ffmpeg.',tags:['ffmpeg','ElevenLabs','IA','Automatización']}
];
const B='#1739a0',I='#86a8de';
const VIS={
 voz:()=>{let r='';for(let k=0;k<34;k++){const h=8+Math.abs(Math.sin(k*.55)*Math.cos(k*.21))*90;r+=`<rect x="${40+k*9.4}" y="${125-h/2}" width="4.6" height="${h}" rx="2.3" fill="${k%5?I:B}" opacity="${.35+h/150}"/>`}return r+`<circle cx="200" cy="125" r="70" fill="none" stroke="${B}" stroke-opacity=".35"/>`},
 web:()=>`<rect x="70" y="40" width="260" height="170" rx="12" fill="#0b1430" stroke="${I}" stroke-opacity=".4"/><path d="M70 66h260" stroke="${I}" stroke-opacity=".4"/><circle cx="86" cy="53" r="4" fill="${B}"/><circle cx="100" cy="53" r="4" fill="${I}" opacity=".5"/><rect x="90" y="84" width="120" height="14" rx="4" fill="${I}"/><rect x="90" y="106" width="90" height="8" rx="4" fill="${I}" opacity=".4"/><rect x="90" y="126" width="64" height="22" rx="11" fill="${B}"/><rect x="226" y="84" width="88" height="106" rx="8" fill="${B}" opacity=".35"/><rect x="250" y="120" width="70" height="110" rx="12" fill="#060914" stroke="${I}" stroke-opacity=".6"/><rect x="260" y="136" width="50" height="8" rx="4" fill="${I}"/><rect x="260" y="152" width="34" height="18" rx="9" fill="${B}"/>`,
 drive:()=>{let r=`<path d="M170 40 L230 40 L360 250 L40 250Z" fill="#0b1430"/>`;for(let k=0;k<7;k++){const y=50+k*k*4.6,w=2+k*1.6;r+=`<rect x="${200-w/2}" y="${y}" width="${w}" height="${6+k*3}" fill="${I}" opacity=".8"/>`}for(let k=0;k<8;k++)r+=`<rect x="${20+k*46}" y="${30+(k%3)*12}" width="34" height="${80-(k%3)*12}" fill="${B}" opacity="${.15+(k%4)*.08}"/>`;return r+`<path d="M170 40 L40 250M230 40 L360 250" stroke="${B}" stroke-width="2"/>`},
 guitar:()=>{let r=`<circle cx="200" cy="125" r="62" fill="#060914" stroke="${I}" stroke-opacity=".6"/><circle cx="200" cy="125" r="78" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="2 8"/>`;for(let k=0;k<6;k++)r+=`<line x1="0" y1="${100+k*10}" x2="400" y2="${100+k*10}" stroke="${k<3?I:B}" stroke-width="${.8+k*.35}" opacity=".85"/>`;return r},
 mirror:()=>`<ellipse cx="200" cy="125" rx="72" ry="96" fill="#060914" stroke="${I}" stroke-width="3"/><ellipse cx="200" cy="125" rx="58" ry="80" fill="url(#mg)"/><defs><radialGradient id="mg" cx=".4" cy=".35"><stop offset="0" stop-color="${B}" stop-opacity=".7"/><stop offset="1" stop-color="#060914"/></radialGradient></defs><path d="M160 90l26 30-12 22 30 36" stroke="#eef2ff" stroke-width="1.5" fill="none" opacity=".7"/><circle cx="185" cy="118" r="5" fill="#eef2ff"/><circle cx="215" cy="118" r="5" fill="#eef2ff"/>`,
 data:()=>{let r='';const v=[40,62,55,90,78,120,140];v.forEach((h,k)=>r+=`<rect x="${70+k*38}" y="${210-h}" width="24" height="${h}" rx="5" fill="${k==6?B:I}" opacity="${k==6?1:.3+k*.08}"/>`);return r+`<path d="M82 160 C140 150,180 120,226 110 S300 70,318 60" stroke="${B}" stroke-width="3" fill="none"/><circle cx="318" cy="60" r="6" fill="${B}"/>`},
 video:()=>{let r=`<rect x="60" y="150" width="280" height="50" rx="8" fill="#0b1430"/>`;for(let k=0;k<6;k++)r+=`<rect x="${68+k*45}" y="158" width="38" height="34" rx="4" fill="${k%2?B:I}" opacity="${k%2?.7:.35}"/>`;return r+`<rect x="140" y="40" width="120" height="86" rx="12" fill="#060914" stroke="${I}" stroke-opacity=".6"/><path d="M188 66v34l28-17z" fill="${B}"/><line x1="230" y1="144" x2="230" y2="210" stroke="#eef2ff" stroke-width="2"/>`}
};
$('#ptrack').innerHTML=PROJ.map(p=>`<div class="ps"><article class="pc"><div class="pv"><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(VIS[p.v]||VIS.web)()}</svg>${p.img?`<img src="${esc(p.img)}" alt="" loading="lazy" onerror="this.remove()">`:''}</div><div class="pb"><span class="st">${esc(p.s)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>${p.play?`<a class="pl" href="${esc(p.play)}" target="_blank" rel="noopener">Jugar a World Drive</a>`:''}${p.url?`<a class="pl" href="${esc(p.url)}" target="_blank" rel="noopener">Ver en GitHub</a>`:''}<div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></article></div>`).join('')+`<div class="ps"><div class="pnext" id="pnext"><b>¿El siguiente proyecto?</b><span>Puede ser el de tu negocio. Cuéntame qué necesitas.</span><a class="btn pri mag" href="#contacto">Hablemos</a></div></div>`;
const SLOTS=$$('.ps'),LABELS=[...PROJ.map(p=>p.sh||p.t),'Tu proyecto'];
$('#pdots').innerHTML=LABELS.map((l,i)=>`<button type="button" role="tab" data-i="${i}">${esc(l)}</button>`).join('');
let goSlot=i=>{const t=$('#ptrack');t.scrollTo({left:SLOTS[i].offsetLeft-(t.clientWidth-SLOTS[i].clientWidth)/2,behavior:'smooth'})};
const setActive=i=>{$$('#pdots button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});$('#pnext').classList.toggle('live',i===SLOTS.length-1)};
$('#pdots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)goSlot(+b.dataset.i)});
$('#ptrack').addEventListener('scroll',e=>{const t=e.target;if(t.scrollWidth<=t.clientWidth)return;const c=t.scrollLeft+t.clientWidth/2;let best=0,bd=1e9;SLOTS.forEach((s,i)=>{const d=Math.abs(s.offsetLeft+s.clientWidth/2-c);if(d<bd){bd=d;best=i}});setActive(best);$('#pfill').style.transform=`scaleX(${t.scrollLeft/(t.scrollWidth-t.clientWidth)})`},{passive:true});
setActive(0);

const TL=[
 {w:'Antes de DAM',t:'Grado Medio en Actividades Comerciales',d:'En las Salesianas de San Vicente, con prácticas en Baobab, una librería y juguetería.'},
 {w:'Curso 2025-26',t:'Erasmus+ en Irlanda',d:'Tres meses de prácticas en Mr. Price gracias a una beca Erasmus+.'},
 {w:'En curso',t:'Grado Superior en DAM',d:'Desarrollo de Aplicaciones Multiplataforma en Davante Medac Sevilla Este.'},
 {w:'En curso',t:'Máster en IA y Big Data',d:'Inteligencia artificial, datos y automatización, que es lo que luego aplico a los proyectos.'}
];
$('#tl').innerHTML=TL.map(x=>`<li class="rvc"><time>${esc(x.w)}</time><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`).join('');
$('#yr').textContent=new Date().getFullYear();

$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('antoniosh0411@gmail.com');$('#copied').textContent='Correo copiado'}catch(e){$('#copied').textContent='Cópialo a mano: antoniosh0411@gmail.com'}});
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));

const fine=matchMedia('(pointer:fine)').matches,cur=$('#cur');
if(fine&&!RM){let cx=0,cy=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cur.classList.add('on')});
 const loop=()=>{cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};loop();
 $$('a,button,.pc').forEach(el=>{el.addEventListener('pointerenter',()=>cur.classList.add('big'));el.addEventListener('pointerleave',()=>cur.classList.remove('big'))});
 $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}

/* Barra de progreso y texto rotativo */
const prog=$('#prog');addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${m>0?scrollY/m:0})`},{passive:true});
const WORDS=['Webs a medida','Automatización de compras','Backend e integraciones','Asistentes con IA'],rot=$('#rot');let wi=0;
const scramble=to=>{if(RM){rot.textContent=to;return}const from=rot.textContent,len=Math.max(from.length,to.length),CH='abcdefghijklmnñopqrstuvwxyz<>/_#';let f=0;const step=()=>{let o='';for(let i=0;i<len;i++){const r=f/2-i*.6;o+=r>=1?(to[i]||''):r>0?CH[Math.random()*CH.length|0]:(from[i]||'')}rot.textContent=o;if(f++<len*1.3+4)requestAnimationFrame(step);else rot.textContent=to};step()};
setInterval(()=>{wi=(wi+1)%WORDS.length;scramble(WORDS[wi])},2800);

/* Tarjetas: inclinación 3D y efecto líquido */
$$('.pc').forEach(c=>{const pv=c.querySelector('.pv');
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(fine&&!RM)c.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*7}deg) translateZ(0)`;const q=pv.getBoundingClientRect();pv.style.setProperty('--mx',e.clientX-q.left+'px');pv.style.setProperty('--my',e.clientY-q.top+'px')});
 c.addEventListener('pointerleave',()=>{c.style.transform=''});
 c.addEventListener('pointerenter',()=>{if(window.gsap&&!RM)gsap.fromTo('#dmap',{attr:{scale:46}},{attr:{scale:0},duration:1.3,ease:'power3.out'})})});

/* Demo de automatización */
const SECT={
 fontaneria:['Fontanería',[['Tubería PVC 40 mm','Tuberías',12],['Grifo monomando','Grifos',6],['Kit de juntas','Juntas',25]]],
 restaurante:['Restaurante',[['Barril de cerveza','Cerveza',8],['Botella de vino tinto','Vino',12],['Tarta de queso','Tartas',5]]],
 ropa:['Tienda de ropa',[['Camiseta básica','Camisetas',18],['Vaquero recto','Vaqueros',8],['Sudadera con capucha','Sudaderas',6]]],
 libreria:['Librería y juguetería',[['Cuaderno A4','Cuadernos',20],['Novela juvenil','Novelas',7],['Juego de mesa','Juegos',4]]],
 taller:['Taller mecánico',[['Aceite de motor 5 L','Aceite',10],['Pastillas de freno','Pastillas',6],['Filtro de aire','Filtros',9]]],
 estetica:['Centro de estética',[['Crema hidratante','Cremas',11],['Esmalte de uñas','Esmaltes',16],['Mascarilla facial','Mascarillas',7]]],
 solar:['Placas solares',[['Panel solar 450 W','Paneles',14],['Inversor híbrido 5 kW','Inversores',5],['Batería de litio 5 kWh','Baterías',4]]],
 electronica:['Tienda de electrónica',[['Cargador USB-C','Cargadores',15],['Auriculares inalámbricos','Auriculares',6],['Funda de móvil','Fundas',22]]]
};
let PRODS=[],nf=0,busy=false;
$('#dsec').innerHTML=Object.entries(SECT).map(([k,[n]])=>`<option value="${k}">${esc(n)}</option>`).join('');
const drawStock=()=>{$('#dstock').innerHTML=PRODS.map(p=>`<div><span>${esc(p.k)}</span><i><b class="${p.s<5?'low':''}" style="width:${Math.min(100,p.s/35*100)}%"></b></i><span>${p.s}</span></div>`).join('')};
const loadSect=k=>{PRODS=SECT[k][1].map(([n,kk,s])=>({n,k:kk,s,s0:s}));$('#dprod').innerHTML=PRODS.map((p,i)=>`<option value="${i}">${esc(p.n)}</option>`).join('');drawStock()};
loadSect('fontaneria');
const DNW={ped:[16,125],stk:[182,125],fac:[348,45],avi:[504,45],prv:[348,205],rep:[504,205]},DNN={ped:[108,10],stk:[108,100],fac:[16,200],avi:[16,300],prv:[200,200],rep:[200,300]};
const DT={ped:'Nuevo pedido',stk:'Revisar stock',fac:'Crear factura',avi:'Avisar al cliente',prv:'Pedir a proveedor',rep:'Stock repuesto'};
const DW=[['ped','stk'],['stk','fac'],['fac','avi'],['stk','prv'],['prv','rep']];
const svg=$('#dsvg'),narrowQ=matchMedia('(max-width:600px)');
const drawFlow=()=>{const N=narrowQ.matches,DN=N?DNN:DNW;svg.setAttribute('viewBox',N?'0 0 340 360':'0 0 640 300');
 const wp=(a,b)=>{const[x1,y1]=DN[a],[x2,y2]=DN[b];if(N){const sx=x1+62,sy=y1+50,ex=x2+62,ey=y2,my=(sy+ey)/2;return `M${sx} ${sy}C${sx} ${my},${ex} ${my},${ex} ${ey}`}const sx=x1+124,sy=y1+25,ey=y2+25,mx=(sx+x2)/2;return `M${sx} ${sy}C${mx} ${sy},${mx} ${ey},${x2} ${ey}`};
 svg.innerHTML=DW.map(([a,b])=>`<path class="wire" id="w-${a}-${b}" d="${wp(a,b)}"/>`).join('')+Object.entries(DN).map(([k,[x,y]])=>`<g class="node" id="n-${k}"><rect x="${x}" y="${y}" width="124" height="50" rx="12"/><text x="${x+62}" y="${y+30}" text-anchor="middle">${DT[k]}</text></g>`).join('')+'<circle class="pulse" id="pul" r="6" cx="-20" cy="-20"/>'};
drawFlow();narrowQ.addEventListener('change',()=>{if(!busy)drawFlow()});
const dlog=$('#dlog'),sleep=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
const light=(k,c='on')=>$('#n-'+k).classList.add(c);
const log=(t,c='')=>{const d=new Date(),tm=[d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':');const el=document.createElement('p');el.innerHTML=`<time>${tm}</time>`;const s=document.createElement('span');s.textContent=t;if(c)s.className=c;el.append(s);dlog.append(el);dlog.scrollTop=dlog.scrollHeight};
const travel=(a,b)=>new Promise(res=>{const path=$(`#w-${a}-${b}`),L=path.getTotalLength(),T=RM?1:700,t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/T),e=k<.5?2*k*k:1-(-2*k+2)**2/2,pt=path.getPointAtLength(L*e);const pul=$('#pul');pul.setAttribute('cx',pt.x);pul.setAttribute('cy',pt.y);if(k<1)requestAnimationFrame(f);else{pul.setAttribute('cx',-20);res()}};requestAnimationFrame(f)});
const restock=async pr=>{await travel('stk','prv');light('prv');log(`Pedido automático al proveedor: 20 uds de ${pr.n}`);await sleep(250);await travel('prv','rep');pr.s+=20;light('rep');log('Stock repuesto: +20 unidades','ok');drawStock()};
log('Sistema listo. Elige un sector y un producto y lanza un pedido.');
$('#dsec').addEventListener('change',e=>{if(busy){e.target.value=e.target.dataset.v||'fontaneria';return}e.target.dataset.v=e.target.value;loadSect(e.target.value);nf=0;dlog.textContent='';$$('#dsvg .node').forEach(n=>n.classList.remove('on','warn'));log(`Sector: ${SECT[e.target.value][0]}. Sistema listo.`)});
$('#dform').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;busy=true;$('#drun').disabled=true;
 $$('#dsvg .node').forEach(n=>n.classList.remove('on','warn'));
 const pr=PRODS[+$('#dprod').value],q=Math.max(1,Math.min(20,parseInt($('#dqty').value,10)||1));$('#dqty').value=q;
 light('ped');log(`Pedido recibido: ${q} × ${pr.n}`);await sleep(250);await travel('ped','stk');light('stk');await sleep(200);
 if(q>pr.s){light('stk','warn');log(`No hay stock suficiente (quedan ${pr.s}). Pedido en espera`,'bad');await restock(pr)}
 else{pr.s-=q;drawStock();log(`Stock reservado. Quedan ${pr.s} unidades`,'ok');await sleep(200);await travel('stk','fac');light('fac');log(`Factura F-${String(++nf).padStart(4,'0')} generada`);await sleep(200);await travel('fac','avi');light('avi');log('Correo de confirmación enviado al cliente','ok');
  if(pr.s<5){log(`Quedan pocas unidades de ${pr.n}`,'bad');await restock(pr)}}
 busy=false;$('#drun').disabled=false});
$('#dreset').addEventListener('click',()=>{if(busy)return;PRODS.forEach(p=>p.s=p.s0);nf=0;dlog.textContent='';$$('#dsvg .node').forEach(n=>n.classList.remove('on','warn'));drawStock();log('Sistema reiniciado.')});

/* Escena 3D procedural */
const mouse={x:0,y:0};let scrollP=0;
const COARSE=matchMedia('(pointer:coarse)').matches;
addEventListener('pointermove',e=>{if(e.pointerType==='touch'||COARSE)return;mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight*2-1)});
window.__glPause=!!document.getElementById('loader');
if(window.THREE){
 const cv=$('#gl'),mob=innerWidth<760;
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:!mob,alpha:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio,mob?1.3:1.75));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.z=6.2;
 const N=mob?4200:9000,pos=new Float32Array(N*3),rnd=new Float32Array(N);
 for(let i=0;i<N;i++){const u=Math.random(),v=Math.random(),th=u*Math.PI*2,ph=Math.acos(2*v-1);pos.set([Math.sin(ph)*Math.cos(th),Math.sin(ph)*Math.sin(th),Math.cos(ph)],i*3);rnd[i]=Math.random()}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('r',new THREE.BufferAttribute(rnd,1));
 const U={t:{value:0},m:{value:new THREE.Vector2()},px:{value:R.getPixelRatio()}};
 const M=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:`uniform float t,px;uniform vec2 m;attribute float r;varying float vA;
   float n(vec3 p){return sin(p.x*2.1+t*.6)*sin(p.y*2.7+t*.5)*sin(p.z*2.3+t*.7);}
   void main(){vec3 p=position;float d=n(p*1.3)+.5*n(p*2.6+3.);float md=distance(normalize(p).xy,m*1.2);
    p*=1.65+d*.22+smoothstep(.9,0.,md)*.35;vA=.35+.65*smoothstep(-.6,.9,d);
    vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(2.2+r*3.2)*px*(5./-mv.z);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 c=mix(vec3(.09,.22,.63),vec3(.53,.66,.87),vA);gl_FragColor=vec4(c,min(1.,(1.-d*2.)*vA*1.5));}`});
 const P=new THREE.Points(G,M);S.add(P);
 const W=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.6,2)),new THREE.LineBasicMaterial({color:0x1739a0,transparent:true,opacity:.2}));S.add(W);
 const grp=new THREE.Group();grp.add(P,W);S.add(grp);
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);C.aspect=w/h;grp.position.x=w>860?1.6:0;grp.position.y=w>860?0:(w<600?1.9:1.4);C.position.z=w>860?6.2:(w<600?9:7.6);C.updateProjectionMatrix()};
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const clk=new THREE.Clock();
 R.compile(S,C);R.render(S,C);
 const tick=()=>{requestAnimationFrame(tick);if(!vis||window.__glPause)return;const t=RM?0:clk.getElapsedTime();U.t.value=t;U.m.value.lerp(new THREE.Vector2(mouse.x,mouse.y),.06);
  grp.rotation.y=t*.08+mouse.x*.25+scrollP*2.2;grp.rotation.x=mouse.y*.15+scrollP*.8;grp.scale.setScalar(1+scrollP*.5);R.render(S,C)};tick();
}

/* Movimiento */
if(window.gsap&&window.ScrollTrigger&&!RM){
 gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});const SM=innerWidth<600;
 if(window.Lenis){const lenis=new Lenis({lerp:.09});window.__lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70,duration:1.4})}}))}
 $$('#htitle .ln').forEach(l=>{l.innerHTML=[...l.textContent].map(c=>`<span class="ch">${esc(c)}</span>`).join('')});
 const tl=gsap.timeline({paused:true,defaults:{ease:'expo.out'}});
 tl.from('#htitle .ch',{yPercent:115,duration:1.3,stagger:.035}).from('.role,.hero .lead,.ctas',{y:30,opacity:0,duration:1,stagger:.1},'-=.9').from('#pic',{clipPath:'inset(100% 0 0 0 round 28px)',scale:1.08,duration:1.4,clearProps:'clipPath,transform'},'-=1.1').from('.nav',{y:-40,opacity:0,duration:1},'-=1.2');
 {const ld=$('#loader'),n={v:0};window.__lenis&&__lenis.stop();
  let t0=0;const done=()=>{window.__glPause=false;gsap.to(ld,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut',onComplete:()=>{ld.remove();window.__lenis&&__lenis.start();ScrollTrigger.refresh()}});tl.play(0)};
  const step=now=>{if(!t0)t0=now;if(n.v<100&&(now-t0)*.06>=n.v+.5){n.v++;$('#lnum').textContent=n.v;$('#lbar').style.transform=`scaleX(${n.v/100})`}const v=n.v;if(v<100)requestAnimationFrame(step);else setTimeout(done,150)};const go=()=>requestAnimationFrame(()=>requestAnimationFrame(step));Promise.race([Promise.all([document.fonts?document.fonts.ready:0,new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r,{once:true}))]),new Promise(r=>setTimeout(r,3000))]).then(go)}
 ScrollTrigger.create({trigger:'.hero',start:'top top',end:'bottom top',scrub:true,onUpdate:s=>scrollP=s.progress});
 gsap.to('#pic',{yPercent:-18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 const splitIn=(el,cls)=>{const out=[];const walk=node=>{[...node.childNodes].forEach(n=>{if(n.nodeType===3){const fr=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){fr.append(' ');return}const ws=document.createElement('span');ws.className=cls==='c'?'w':'mw';if(cls==='c'){[...w].forEach(ch=>{const s=document.createElement('span');s.className='c';s.textContent=ch;ws.append(s);out.push(s)})}else{ws.textContent=w;out.push(ws)}fr.append(ws)});n.replaceWith(fr)}else if(n.nodeType===1&&n.tagName!=='BR')walk(n)})};walk(el);return out};
 $$('h2.rv').forEach(h=>{h.classList.remove('rv');const cs=splitIn(h,'c');gsap.from(cs,{yPercent:120,rotate:14,opacity:0,duration:1,ease:'back.out(1.8)',stagger:.024,scrollTrigger:{trigger:h,start:'top 86%'}})});
 const mws=splitIn($('#mtext'),'w');
 ScrollTrigger.batch('.fly',{start:'top 92%',onEnter:b=>gsap.from(b,{y:SM?70:160,rotation:i=>(SM?.4:1)*[-9,7,-6,8][i%4],scale:SM?.92:.8,opacity:0,duration:1.1,ease:'back.out(1.5)',stagger:.1})});
 const skew=gsap.quickTo('#mtrack','skewX',{duration:.5,ease:'power3'});ScrollTrigger.create({onUpdate:s=>skew(gsap.utils.clamp(-14,14,s.getVelocity()/-220))});
 $$('[data-bg]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:x=>{if(x.isActive)document.body.style.backgroundColor=s.dataset.bg}}));
 gsap.fromTo('.tlline',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.tlw',start:'top 75%',end:'bottom 60%',scrub:true}});
 gsap.fromTo('#contacto h2',{scale:.6},{scale:1,ease:'none',scrollTrigger:{trigger:'#contacto',start:'top bottom',end:'center center',scrub:1}});
 gsap.fromTo('#contacto .mail',{letterSpacing:'.3em',opacity:0},{letterSpacing:'0em',opacity:1,ease:'none',scrollTrigger:{trigger:'#contacto',start:'top 80%',end:'center center',scrub:1}});
 $$('.chip').forEach(c=>{const d=+c.dataset.d;const qx=gsap.quickTo(c,'x',{duration:.8}),qy=gsap.quickTo(c,'y',{duration:.8});if(!COARSE)addEventListener('pointermove',()=>{qx(mouse.x*d*22);qy(-mouse.y*d*22)})});
 gsap.from('.chip',{scale:0,opacity:0,duration:.8,ease:'back.out(2.5)',stagger:.12,delay:2.4});
 $$('.rv').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 ScrollTrigger.batch('.rvc',{start:'top 90%',onEnter:b=>gsap.from(b,{y:60,opacity:0,duration:1,ease:'back.out(1.4)',stagger:.08})});
 /* Escena de proceso */
 const NY=[0.08,0.31,0.54,0.77].map(y=>(y+.05)*700);
 $('#lk').innerHTML=NY.map((y,i)=>{const sx=688,sy=340+i*60;const d=`M${sx} ${sy} C${sx+50} ${sy},${790-50} ${y},790 ${y}`;return `<path d="${d}"/><path class="flow" d="${d}"/>`}).join('');
 const steps=$$('.step'),bars=$$('.sbar b');
 const B=window.__B={enter:0,wire:0,blocks:0,img:0,cards:0,phone:0,live:0};
 const procTL=(cfg,scrub)=>{
  const t=gsap.timeline(cfg);gsap.set(steps.slice(1),{opacity:0,y:30});
  const showStep=(i,at)=>{if(!scrub)return;t.to(steps[i-1],{opacity:0,y:-30,duration:.4},at).to(steps[i],{opacity:1,y:0,duration:.4},'<.15')};
  if(!scrub)gsap.set(steps,{opacity:1,y:0});
  t.addLabel('s1').fromTo(B,{enter:0},{enter:1,duration:2.4,ease:'power2.out'},'s1').fromTo(B,{wire:0},{wire:1,duration:1.4},'s1+=.4')
   .to(bars[0],{scaleX:1,duration:2.2,ease:'none'},'s1')
   .addLabel('s2');showStep(1,'s2');
  t.fromTo(B,{blocks:0},{blocks:1,duration:1},'s2').fromTo(B,{img:0},{img:1,duration:.7},'s2+=.5').fromTo(B,{cards:0},{cards:1,duration:.6},'s2+=.8')
   .fromTo(B,{phone:0},{phone:1,duration:1,ease:'power3.out'},'s2+=1.1')
   .to(bars[1],{scaleX:1,duration:2.2,ease:'none'},'s2')
   .addLabel('s3');showStep(2,'s3');
  t.from('.nd',{x:60,opacity:0,scale:.7,duration:.6,stagger:.18,ease:'back.out(2)'},'s3').from('#lk path:not(.flow)',{strokeDasharray:'400 400',strokeDashoffset:400,duration:.8,stagger:.15},'s3+=.3').to('#lk .flow',{opacity:1,duration:.4},'s3+=1.2')
   .to('.nd',{borderColor:'#86a8de',duration:.4,stagger:.1},'s3+=1.3')
   .to(bars[2],{scaleX:1,duration:2,ease:'none'},'s3')
   .addLabel('s4');showStep(3,'s4');
  t.call(()=>$('#live').classList.add('on'),null,'s4+=.2').call(()=>$('#live').classList.remove('on'),null,'s4+=.15')
   .from('.toast',{x:-80,opacity:0,scale:.9,duration:.6,stagger:.35,ease:'back.out(1.8)'},'s4+=.2').fromTo(B,{live:0},{live:1,duration:.3},'s4+=.2')
   .to(bars[3],{scaleX:1,duration:1.6,ease:'none'},'s4').to({},{duration:.6});
  return t};
 {const st=$('.stage');const rx=gsap.quickTo('#tilt','rotationY',{duration:.9,ease:'power3'}),ry=gsap.quickTo('#tilt','rotationX',{duration:.9,ease:'power3'});
  if(fine)st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();rx(((e.clientX-r.left)/r.width-.5)*14);ry(-((e.clientY-r.top)/r.height-.5)*10)});st.addEventListener('pointerleave',()=>{rx(0);ry(0)})}
 const mm=gsap.matchMedia();
 mm.add('(min-width:900px)',()=>{
  gsap.to(mws,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.mani',start:'top top',end:'+=1400',pin:true,scrub:1}});
  procTL({scrollTrigger:{trigger:'#proceso',start:'top top',end:'+=3400',pin:true,scrub:1,anticipatePin:1}},true);
 });
 mm.add('(max-width:899px)',()=>{
  gsap.to(mws,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#mtext',start:'top 80%',end:'bottom 40%',scrub:1}});
  procTL({scrollTrigger:{trigger:'.stage',start:'top 75%'}},false).timeScale(2.4);
 });
 mm.add('(min-width:900px)',()=>{
  const tr=$('#ptrack'),vw=()=>document.documentElement.clientWidth,dist=()=>Math.max(0,tr.scrollWidth-vw());
  const pos=()=>SLOTS.map((s,i)=>i/(SLOTS.length-1));
  const move=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{id:'proj',trigger:'#proyectos',start:'top top',end:()=>'+='+dist()*1.15,pin:true,scrub:1,invalidateOnRefresh:true,anticipatePin:1,
   snap:{snapTo:v=>{const p=pos();return p.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a,p[0])},duration:{min:.25,max:.7},delay:.08,ease:'power2.inOut'},
   onUpdate:s=>{$('#pfill').style.transform=`scaleX(${s.progress})`;const p=pos();let best=0;p.forEach((x,i)=>{if(Math.abs(x-s.progress)<Math.abs(p[best]-s.progress))best=i});setActive(best)}}});
  gsap.to('#pbig',{xPercent:-35,ease:'none',scrollTrigger:{trigger:'#proyectos',start:'top bottom',end:()=>'+='+(innerHeight+dist()*1.15),scrub:1.5}});
  SLOTS.forEach((s,i)=>{
   gsap.fromTo(s,{rotationY:-28,scale:.86,opacity:.35,z:-120,transformPerspective:1100,transformOrigin:'0% 50%'},{rotationY:0,scale:1,opacity:1,z:0,ease:'none',immediateRender:i>0,scrollTrigger:{trigger:s,containerAnimation:move,start:'left 102%',end:i===SLOTS.length-1?'right 97%':'left 62%',scrub:true}});
   const im=s.querySelector('.pv img,.pv svg');if(im)gsap.fromTo(im,{xPercent:-6},{xPercent:6,ease:'none',scrollTrigger:{trigger:s,containerAnimation:move,start:'left right',end:'right left',scrub:true}})});
  goSlot=i=>{const st=ScrollTrigger.getById('proj');if(!st)return;const y=st.start+(st.end-st.start)*pos()[i];window.__lenis?__lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:'smooth'})};
  return()=>{goSlot=i=>{const t=$('#ptrack');t.scrollTo({left:SLOTS[i].offsetLeft-(t.clientWidth-SLOTS[i].clientWidth)/2,behavior:'smooth'})}}});
 
 addEventListener('load',()=>ScrollTrigger.refresh());
}
}

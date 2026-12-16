(()=>{
if(!window.THREE||!window.gsap||!window.ScrollTrigger)return;
const sec=document.getElementById('devices'),cv=document.getElementById('dvgl');if(!sec||!cv)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
const isMob=()=>innerWidth<900;
const C={bg:'#04050a',bg2:'#0a0d18',blue:'#2b6cff',ice:'#9cc3ff',ink:'#eef2ff',mut:'#9aa3bd',line:'rgba(156,195,255,.16)'};
const IMG={};[['foto','foto.jpg'],['voz','img/voz.webp'],['web','img/web.webp'],['drive','img/drive.webp'],['video','img/video.webp']].forEach(([k,s])=>{const i=new Image();i.src=s;IMG[k]=i});
const ok=i=>i&&i.complete&&i.naturalWidth>0;

/* ---------- DeviceScreen: pinta el contenido de la web en un canvas ---------- */
const rr=(x,c,y,w,h,r)=>{x.beginPath();x.moveTo(c+r,y);x.arcTo(c+w,y,c+w,y+h,r);x.arcTo(c+w,y+h,c,y+h,r);x.arcTo(c,y+h,c,y,r);x.arcTo(c,y,c+w,y,r);x.closePath()};
const font=(x,w,s,f)=>x.font=`${w} ${s}px ${f==='s'?'Sora':'Manrope'},system-ui,sans-serif`;
const cover=(x,img,dx,dy,dw,dh,r)=>{x.save();rr(x,dx,dy,dw,dh,r);x.clip();if(ok(img)){const s=Math.max(dw/img.naturalWidth,dh/img.naturalHeight),w=img.naturalWidth*s,h=img.naturalHeight*s;x.drawImage(img,dx+(dw-w)/2,dy+(dh-h)/2,w,h)}else{x.fillStyle='#11214d';x.fillRect(dx,dy,dw,dh)}x.restore()};
const wrap=(x,t,px,py,mw,lh)=>{let line='',yy=py;t.split(' ').forEach(w=>{const tt=line?line+' '+w:w;if(x.measureText(tt).width>mw&&line){x.fillText(line,px,yy);line=w;yy+=lh}else line=tt});x.fillText(line,px,yy);return yy};
const btn=(x,px,py,w,h,label,pri,glow)=>{x.save();if(pri){x.shadowColor=C.blue;x.shadowBlur=glow||0;x.fillStyle=C.blue}else{x.strokeStyle=C.line;x.lineWidth=1.5}rr(x,px,py,w,h,h/2);pri?x.fill():x.stroke();x.restore();x.fillStyle=pri?'#fff':C.ink;x.textAlign='center';x.textBaseline='middle';x.fillText(label,px+w/2,py+h/2+1);x.textAlign='left';x.textBaseline='alphabetic'};
const bars=(x,px,py,ws,gap,h)=>{x.fillStyle='#2a3352';ws.forEach((w,i)=>{rr(x,px,py+i*gap,w,h,h/2);x.fill()})};

class DeviceScreen{
 constructor(w,h,mob,res){this.w=w;this.h=h;this.mob=mob;this.c=document.createElement('canvas');this.c.width=w*res;this.c.height=h*res;this.res=res;this.x=this.c.getContext('2d');
  this.tex=new THREE.CanvasTexture(this.c);this.tex.encoding=THREE.sRGBEncoding;this.tex.anisotropy=4;this.cur=0;this.prev=-1;this.t0=0;this.last=0}
 set(i){if(i===this.cur)return;this.prev=this.cur;this.cur=i;this.t0=performance.now()}
 draw(now){const x=this.x,t=now/1000;x.setTransform(this.res,0,0,this.res,0,0);
  let p=1;if(this.prev>=0){p=Math.min(1,(now-this.t0)/700);if(p>=1)this.prev=-1}
  const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  if(this.prev>=0){x.save();x.translate(0,-e*this.h*.35);x.globalAlpha=Math.pow(1-e,2.2);this.sec(this.prev,t);x.restore();x.save();x.translate(0,(1-e)*this.h*.5);x.globalAlpha=Math.pow(e,.8);this.sec(this.cur,t);x.restore()}
  else this.sec(this.cur,t);
  this.tex.needsUpdate=true}
 sec(i,t){const x=this.x,W=this.w,H=this.h,m=this.mob;
  x.fillStyle=C.bg;x.fillRect(0,0,W,H);
  const g=x.createRadialGradient(W*.7,H*.35,10,W*.7,H*.35,W*.8);g.addColorStop(0,'rgba(43,108,255,.22)');g.addColorStop(1,'rgba(4,5,10,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  this.nav(t);[this.s0,this.s1,this.s2,this.s3,this.s4][i].call(this,x,W,H,m,t)}
 nav(t){const x=this.x,W=this.w,m=this.mob,y=m?44:26;
  x.save();x.shadowColor=C.blue;x.shadowBlur=12;x.fillStyle=C.blue;rr(x,m?18:40,y,m?30:36,m?30:36,8);x.fill();x.restore();
  font(x,800,m?11:13,'s');x.fillStyle='#fff';x.fillText('AS',m?24:47,y+(m?19:23));
  if(m){font(x,700,12,'m');btn(x,W-104,y+1,86,28,'Contacto',true)}
  else{font(x,700,15,'s');x.fillStyle=C.ink;x.fillText('Antonio Serrano',88,y+23);font(x,500,14,'m');x.fillStyle=C.mut;['Servicios','Cómo trabajo','Demo','Proyectos'].forEach((l,k)=>x.fillText(l,W-560+k*104,y+23));font(x,700,14,'m');btn(x,W-140,y,100,36,'Contacto',true)}}
 s0(x,W,H,m,t){
  if(m){const py=92;x.save();x.shadowColor=C.blue;x.shadowBlur=30;cover(x,IMG.foto,W*.5-95,py,190,250,20);x.restore();x.strokeStyle=C.blue;x.lineWidth=2;rr(x,W*.5-95,py,190,250,20);x.stroke();
   for(let k=0;k<26;k++){const a=t*.5+k*.24,r=140+Math.sin(k*3.1+t)*16;x.fillStyle=`rgba(156,195,255,${.25+.5*((k*7)%5)/5})`;x.beginPath();x.arc(W*.5+Math.cos(a)*r*.95,py+125+Math.sin(a)*r*.75,1.6,0,7);x.fill()}
   font(x,800,50,'s');x.fillStyle=C.ink;x.fillText('Antonio',22,410);x.strokeStyle=C.ice;x.lineWidth=1.4;x.strokeText('Serrano',22,462);
   font(x,600,16,'s');x.fillStyle=C.ice;x.fillText('Webs y automatización',22,500);bars(x,22,522,[330,300,250],18,7);font(x,700,14,'m');btn(x,22,590,124,42,'Escríbeme',true,14);btn(x,156,590,130,42,'Ver proyectos');
   x.fillStyle='rgba(10,13,24,.9)';rr(x,W*.5-80,py+232,160,30,15);x.fill();x.fillStyle='#3dff9a';x.beginPath();x.arc(W*.5-62,py+247,4,0,7);x.fill();font(x,600,11,'m');x.fillStyle=C.ink;x.fillText('Disponible para proyectos',W*.5-52,py+251);return}
  for(let k=0;k<70;k++){const a=t*.35+k*.09,r=250+Math.sin(k*2.3+t*.8)*30;x.fillStyle=`rgba(156,195,255,${.2+.5*((k*5)%7)/7})`;x.beginPath();x.arc(940+Math.cos(a)*r,410+Math.sin(a)*r*.82,1.8,0,7);x.fill()}
  font(x,800,112,'s');x.fillStyle=C.ink;x.fillText('Antonio',70,330);x.strokeStyle=C.ice;x.lineWidth=2;x.strokeText('Serrano',70,440);
  font(x,600,26,'s');x.fillStyle=C.ice;x.fillText('Webs y automatización para pymes',72,500);bars(x,72,532,[480,440,360],22,9);
  font(x,700,17,'m');btn(x,72,620,160,54,'Escríbeme',true,22);btn(x,246,620,170,54,'Ver proyectos');
  x.save();x.shadowColor=C.blue;x.shadowBlur=50;cover(x,IMG.foto,790,130,300,400,26);x.restore();x.strokeStyle=C.blue;x.lineWidth=2.5;rr(x,790,130,300,400,26);x.stroke();
  x.fillStyle='rgba(10,13,24,.9)';rr(x,770,486,210,38,12);x.fill();x.fillStyle='#3dff9a';x.beginPath();x.arc(790,505,5,0,7);x.fill();font(x,600,14,'m');x.fillStyle=C.ink;x.fillText('Disponible para proyectos',804,510)}
 s1(x,W,H,m,t){const S=[['Webs a medida','para pymes'],['Automatización','de compras'],['Backend e','integraciones'],['Asistentes','con IA']],act=Math.floor(t/1.1)%4;
  font(x,700,m?28:52,'s');x.fillStyle=C.ink;x.fillText('Lo que puedo hacer',m?22:72,m?130:190);x.fillText('por tu negocio',m?22:72,m?164:250);
  S.forEach((s,k)=>{let px,py,w,h;if(m){px=22+(k%2)*178;py=200+Math.floor(k/2)*196;w=168;h=182}else{px=72+k*286;py=330;w=266;h=300}
   const on=k===act;x.save();if(on){x.shadowColor=C.blue;x.shadowBlur=30}x.fillStyle=on?'#0e1a3c':C.bg2;rr(x,px,py-(on?8:0),w,h,18);x.fill();x.restore();x.strokeStyle=on?C.blue:C.line;x.lineWidth=1.5;rr(x,px,py-(on?8:0),w,h,18);x.stroke();
   const oy=py-(on?8:0);x.fillStyle=on?C.blue:'#1a2a55';rr(x,px+20,oy+22,m?36:46,m?36:46,10);x.fill();
   font(x,700,m?15:22,'s');x.fillStyle=C.ink;x.fillText(s[0],px+20,oy+(m?92:120));x.fillText(s[1],px+20,oy+(m?112:148));bars(x,px+20,oy+(m?132:182),m?[120,100]:[210,190,150],m?14:18,m?6:8)})}
 s2(x,W,H,m,t){font(x,700,m?26:44,'s');x.fillStyle=C.ink;x.fillText('Pruébalo: un pedido',m?22:72,m?126:170);x.fillText('que se gestiona solo',m?22:72,m?158:224);
  const N=m?[[120,190,'Nuevo pedido'],[120,268,'Revisar stock'],[30,346,'Crear factura'],[30,424,'Avisar al cliente'],[210,346,'Pedir proveedor'],[210,424,'Stock repuesto']]:[[90,420,'Nuevo pedido'],[330,420,'Revisar stock'],[570,330,'Crear factura'],[810,330,'Avisar al cliente'],[570,510,'Pedir proveedor'],[810,510,'Stock repuesto']];
  const nw=m?150:200,nh=m?52:62,seq=[0,1,2,3],ph=(t*.9)%5,step=Math.floor(ph);
  const ctr=k=>[N[k][0]+nw/2,N[k][1]+nh/2],link=(a,b)=>{const[ax,ay]=ctr(a),[bx,by]=ctr(b);return[ax,ay,bx,by]};
  [[0,1],[1,2],[2,3],[1,4],[4,5]].forEach(([a,b])=>{const[ax,ay,bx,by]=link(a,b);x.strokeStyle='rgba(156,195,255,.25)';x.setLineDash([5,7]);x.lineWidth=2;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();x.setLineDash([])});
  N.forEach(([px,py,l],k)=>{const on=seq.indexOf(k)>-1&&seq.indexOf(k)<=step;x.fillStyle=on?'#10307a':'#0a1226';rr(x,px,py,nw,nh,12);x.fill();x.strokeStyle=on?C.ice:'rgba(156,195,255,.25)';x.lineWidth=1.5;rr(x,px,py,nw,nh,12);x.stroke();font(x,600,m?13:17,'m');x.fillStyle=on?'#fff':C.mut;x.textAlign='center';x.fillText(l,px+nw/2,py+nh/2+6);x.textAlign='left'});
  if(step<3){const[ax,ay,bx,by]=link(seq[step],seq[step+1]),f=ph-step;x.save();x.shadowColor=C.blue;x.shadowBlur=14;x.fillStyle=C.ice;x.beginPath();x.arc(ax+(bx-ax)*f,ay+(by-ay)*f,m?6:7,0,7);x.fill();x.restore()}
  const L=['Pedido recibido: 3 × Grifo monomando','Stock reservado. Quedan 3 unidades','Factura F-0001 generada','Correo de confirmación enviado'];
  const bx=m?22:90,by=m?500:620,bw=m?346:920,bh=m?120:140;x.fillStyle='#03040a';rr(x,bx,by,bw,bh,14);x.fill();x.strokeStyle=C.line;rr(x,bx,by,bw,bh,14);x.stroke();
  font(x,500,m?11:15,'m');L.slice(0,Math.min(4,step+1)).forEach((l,k)=>{x.fillStyle=C.blue;x.fillText('12:0'+k,bx+16,by+30+k*(m?24:27));x.fillStyle=k>0?'#3dff9a':'#b7c6ea';x.fillText(l,bx+(m?62:76),by+30+k*(m?24:27))})}
 s3(x,W,H,m,t){const P=[['voz','Asistente de voz para reservas'],['web','Webs para negocios locales'],['drive','World Drive'],['video','Producción de vídeo con IA']];
  font(x,700,m?32:56,'s');x.fillStyle=C.ink;x.fillText('Proyectos',m?22:72,m?136:190);
  if(m){const k=Math.floor(t/2.2)%4,f=(t%2.2)/2.2,sl=f>.85?(f-.85)/.15:0;[k,(k+1)%4].forEach((q,j)=>{const ox=22+(j-sl)*360;x.fillStyle=C.bg2;rr(x,ox,170,330,420,18);x.fill();x.strokeStyle=C.line;rr(x,ox,170,330,420,18);x.stroke();cover(x,IMG[P[q][0]],ox,170,330,206,18);font(x,700,20,'s');x.fillStyle=C.ink;wrap(x,P[q][1],ox+18,410,290,26);bars(x,ox+18,470,[260,230,180],18,7)});
   for(let d=0;d<4;d++){x.fillStyle=d===k?C.blue:'#2a3352';rr(x,W/2-50+d*26,620,d===k?32:18,6,3);x.fill()}return}
  const off=(t*60)%(300*4);for(let k=-1;k<6;k++){const q=((k%4)+4)%4,px=72+k*300-off%300-Math.floor(off/300)*0;const ox=72+k*300-(off%300);x.fillStyle=C.bg2;rr(x,ox,280,280,400,18);x.fill();x.strokeStyle=C.line;rr(x,ox,280,280,400,18);x.stroke();
   const idx=(q+Math.floor(off/300))%4;cover(x,IMG[P[idx][0]],ox,280,280,176,18);font(x,700,20,'s');x.fillStyle=C.ink;wrap(x,P[idx][1],ox+18,494,244,26);bars(x,ox+18,560,[230,200,150],20,8)}}
 s4(x,W,H,m,t){const pulse=18+Math.sin(t*3)*12;x.textAlign='center';
  const g=x.createRadialGradient(W/2,H*.48,10,W/2,H*.48,W*(m?.9:.45));g.addColorStop(0,'rgba(43,108,255,.35)');g.addColorStop(1,'rgba(4,5,10,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  font(x,800,m?58:120,'s');x.fillStyle=C.ink;x.fillText('¿Hablamos?',W/2,m?330:380);
  font(x,500,m?15:20,'m');x.fillStyle=C.mut;x.fillText(m?'Escríbeme y te respondo pronto.':'Si tienes un negocio y quieres una web nueva, escríbeme.',W/2,m?370:440);
  font(x,700,m?18:36,'s');const gr=x.createLinearGradient(W/2-200,0,W/2+200,0);gr.addColorStop(0,C.ink);gr.addColorStop(.5,C.ice);gr.addColorStop(1,C.blue);x.fillStyle=gr;x.fillText('antoniosh0411@gmail.com',W/2,m?420:510);
  x.textAlign='left';font(x,700,m?14:18,'m');btn(x,W/2-(m?90:120),m?452:560,m?180:240,m?46:58,'Enviar un correo',true,pulse)}
}

/* ---------- Materiales compartidos ---------- */
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene(),CAM=new THREE.PerspectiveCamera(30,1,.1,100);CAM.position.set(0,.55,9);CAM.lookAt(0,0,0);
{const es=new THREE.Scene(),pm=new THREE.PMREMGenerator(R);es.add(new THREE.Mesh(new THREE.BoxGeometry(20,20,20),new THREE.MeshBasicMaterial({color:0x0b0d14,side:THREE.BackSide})));
 const panel=(w,h,c,i,p,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m)};
 panel(9,3,0xffffff,4,[-5,6,4]);panel(4,8,0xffffff,2.2,[7,2,-2]);panel(6,2,0x2b6cff,3,[-6,-1,-6]);panel(10,1.2,0xffffff,1.6,[0,7,-6]);
 S.environment=pm.fromScene(es,.04).texture;pm.dispose()}
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-4,6,5);S.add(key);
const rim=new THREE.DirectionalLight(0x5c8dff,1.2);rim.position.set(5,2,-5);S.add(rim);S.add(new THREE.AmbientLight(0x404a66,.35));
const MAT={
 alu:new THREE.MeshPhysicalMaterial({color:0x0e0f12,metalness:.9,roughness:.42,clearcoat:.2,clearcoatRoughness:.45,envMapIntensity:.55}),
 alu2:new THREE.MeshPhysicalMaterial({color:0x08090b,metalness:.6,roughness:.6,envMapIntensity:.5}),
 ti:new THREE.MeshPhysicalMaterial({color:0x1d1e22,metalness:1,roughness:.3,envMapIntensity:.8}),
 glass:new THREE.MeshPhysicalMaterial({color:0x020203,metalness:.1,roughness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:.6}),
 key:new THREE.MeshStandardMaterial({color:0x0a0a0c,metalness:.1,roughness:.75}),
 pad:new THREE.MeshPhysicalMaterial({color:0x111215,metalness:.4,roughness:.22,clearcoat:.8,envMapIntensity:.6}),
 dark:new THREE.MeshStandardMaterial({color:0x050506,roughness:.6}),
 lens:new THREE.MeshPhysicalMaterial({color:0x05070d,metalness:.2,roughness:.02,clearcoat:1})};
const shape=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const slab=(w,h,d,r,b)=>{const g=new THREE.ExtrudeGeometry(shape(w-2*b,h-2*b,Math.max(.002,r-b)),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:14});g.translate(0,0,-(d-2*b)/2);g.computeVertexNormals();return g};
const flat=(w,h,r)=>{const g=new THREE.ShapeGeometry(shape(w,h,r),16),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+w/2)/w,(p.getY(i)+h/2)/h);return g};
const shadowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const softShadow=(w,d,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:o}));m.rotation.x=-Math.PI/2;return m};

/* ---------- MacBook3D: portátil genérico negro ---------- */
class MacBook3D{constructor(screen){const G=this.group=new THREE.Group(),W=3,D=2.1,T=.075;
  const base=new THREE.Mesh(slab(W,D,T,.13,.025),MAT.alu);base.rotation.x=-Math.PI/2;G.add(base);
  const well=new THREE.Mesh(new THREE.PlaneGeometry(2.62,.98),MAT.alu2);well.rotation.x=-Math.PI/2;well.position.set(0,T/2+.001,-.36);G.add(well);
  const rows=6,cols=14,kg=new THREE.BoxGeometry(.158,.014,.15),keys=new THREE.InstancedMesh(kg,MAT.key,rows*cols),o=new THREE.Object3D();let n=0;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){o.position.set(-1.18+c*.181,T/2+.008,-.8+r*.168);o.scale.set(1,1,r===0?.55:1);o.updateMatrix();keys.setMatrixAt(n++,o.matrix)}
  G.add(keys);
  const pad=new THREE.Mesh(slab(1.25,.78,.006,.05,.002),MAT.pad);pad.rotation.x=-Math.PI/2;pad.position.set(0,T/2+.002,.6);G.add(pad);
  [-1,-1].forEach((s,i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.012,.022,.09),MAT.dark);p.position.set(-W/2-.001,0,-.55+i*.16);G.add(p)});
  const sd=new THREE.Mesh(new THREE.BoxGeometry(.012,.02,.16),MAT.dark);sd.position.set(W/2+.001,0,-.3);G.add(sd);
  const hinge=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.5,24),MAT.alu2);hinge.rotation.z=Math.PI/2;hinge.position.set(0,T/2,-D/2+.04);G.add(hinge);
  const lid=this.lid=new THREE.Group();lid.position.set(0,T/2+.01,-D/2+.04);G.add(lid);
  const LH=2.02,shell=new THREE.Mesh(slab(W,LH,.045,.13,.014),MAT.alu);shell.position.y=LH/2;shell.position.z=-.02;lid.add(shell);
  const bez=new THREE.Mesh(flat(2.94,1.96,.1),MAT.glass);bez.position.set(0,LH/2,.0035);lid.add(bez);
  this.scr=new THREE.Mesh(flat(2.78,1.74,.03),new THREE.MeshBasicMaterial({map:screen.tex,toneMapped:false}));this.scr.position.set(0,LH/2+.05,.004);lid.add(this.scr);
  const cam=new THREE.Mesh(new THREE.CircleGeometry(.012,16),MAT.lens);cam.position.set(0,LH-.045,.0045);lid.add(cam);
  const sh=softShadow(4.4,3.2,.7);sh.position.y=-T/2-.01;G.add(sh);
  lid.rotation.x=Math.PI/2}}

/* ---------- IPhone3D: móvil genérico negro ---------- */
class IPhone3D{constructor(screen){const G=this.group=new THREE.Group(),W=.74,H=1.5,D=.085;
  G.add(new THREE.Mesh(slab(W,H,D,.12,.022),MAT.ti));
  const front=new THREE.Mesh(flat(W-.02,H-.02,.11),MAT.glass);front.position.z=D/2+.0005;G.add(front);
  this.scr=new THREE.Mesh(flat(W-.06,H-.06,.09),new THREE.MeshBasicMaterial({map:screen.tex,toneMapped:false}));this.scr.position.z=D/2+.001;G.add(this.scr);
  const pill=new THREE.Mesh(flat(.2,.058,.029),new THREE.MeshBasicMaterial({color:0x000000}));pill.position.set(0,H/2-.085,D/2+.0015);G.add(pill);
  const back=new THREE.Mesh(flat(W-.02,H-.02,.11),new THREE.MeshPhysicalMaterial({color:0x16171b,metalness:.3,roughness:.45,clearcoat:.6}));back.position.z=-D/2-.0005;back.rotation.y=Math.PI;G.add(back);
  const bump=new THREE.Mesh(slab(.32,.32,.025,.08,.008),MAT.ti);bump.position.set(W/2-.2,H/2-.2,-D/2-.012);G.add(bump);
  [[-.07,.07],[-.07,-.07],[.075,0]].forEach(([dx,dy])=>{const ring=new THREE.Mesh(new THREE.CylinderGeometry(.058,.058,.03,28),MAT.ti),l=new THREE.Mesh(new THREE.CylinderGeometry(.044,.044,.032,28),MAT.lens);[ring,l].forEach(m=>{m.rotation.x=Math.PI/2;m.position.set(W/2-.2+dx,H/2-.2+dy,-D/2-.03);G.add(m)})});
  [[-1,.3,.12],[-1,.12,.12],[-1,-.04,.12],[1,.14,.2]].forEach(([s,y,h])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.012,h,.03),MAT.ti);b.position.set(s*(W/2+.004),y,0);G.add(b)});
  const sh=softShadow(1.4,.9,.45);sh.position.y=-H/2-.35;sh.rotation.x=-Math.PI/2;G.add(sh);this.sh=sh}}

/* ---------- DeviceScene: un solo renderer para los dos ---------- */
const mob0=isMob();
const lapScr=new DeviceScreen(1280,800,false,mob0?.75:1),phScr=new DeviceScreen(390,840,true,mob0?1.4:2);
const lap=new MacBook3D(lapScr),ph=new IPhone3D(phScr);
const root=new THREE.Group();S.add(root);
const L0=new THREE.Group(),L1=new THREE.Group(),P0=new THREE.Group(),P1=new THREE.Group();
root.add(L0);L0.add(L1);L1.add(lap.group);root.add(P0);P0.add(P1);P1.add(ph.group);
lap.group.position.y=-.9;

const layout=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,isMob()?1.4:1.6));R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();
 const vh=2*CAM.position.z*Math.tan(THREE.MathUtils.degToRad(CAM.fov/2)),vw=vh*CAM.aspect;
 if(isMob()){root.position.set(0,-vh*.2,0);root.scale.setScalar(Math.min(.62,vw/3.6))}else{root.position.set(vw*.16,-.05,0);root.scale.setScalar(Math.min(1.05,vw/10.5))}};
new ResizeObserver(layout).observe(cv);layout();

/* ---------- DeviceScrollController: poses por sección ---------- */
const POSE={
 d:[{L:[-.2,0,0, .12,-.38,0],P:[1.45,.05,1.4, .05,-.55,.04]},
    {L:[-.5,-.05,-.3, .18,.32,0],P:[1.5,.2,1.7, 0,-.18,-.05]},
    {L:[.1,.05,.1, .08,-.12,0],P:[1.6,-.15,1.7, .1,-.85,.06]},
    {L:[-.4,-.15,-.6, .24,.5,0],P:[1.35,.2,2, -.02,.2,0]},
    {L:[0,0,0, .1,-.22,0],P:[1.5,0,1.5, .04,-.36,.02]}],
 m:[{L:[0,1.05,-1.2, .15,-.3,0],P:[.35,-.55,1.3, .03,-.35,.03]},
    {L:[0,1.1,-1.4, .2,.3,0],P:[-.3,-.5,1.4, 0,.3,-.04]},
    {L:[0,1.05,-1.2, .1,-.1,0],P:[.3,-.6,1.4, .08,-.6,.05]},
    {L:[0,1.15,-1.5, .25,.45,0],P:[0,-.45,1.5, -.02,.12,0]},
    {L:[0,1.05,-1.2, .12,-.2,0],P:[.25,-.55,1.4, .04,-.3,.02]}]};
const setPose=(g,p)=>{g.position.set(p[0],p[1],p[2]);g.rotation.set(p[3],p[4],p[5])};
const caps=[...sec.querySelectorAll('.dv-cap')],dots=[...sec.querySelectorAll('.dv-dots i')];let chap=0;
const setChap=i=>{if(i===chap)return;chap=i;caps.forEach((c,k)=>c.classList.toggle('on',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i));lapScr.set(i);phScr.set(i)};

/* Entrada cinematográfica (una vez) */
L0.position.set(0,-3.2,-2);L0.rotation.set(.9,.6,0);P0.position.set(4.5,.4,1);P0.rotation.set(0,-1.6,.3);
let entered=false;const enter=()=>{if(entered)return;entered=true;const d=RM?0:1;
 gsap.timeline({defaults:{ease:'expo.out'}})
  .to(L0.position,{x:0,y:0,z:0,duration:2.2*d},0).to(L0.rotation,{x:0,y:0,duration:2.4*d},0)
  .to(lap.lid.rotation,{x:-.22,duration:1.6*d,ease:'power3.inOut'},.6*d)
  .to(P0.position,{x:0,y:0,z:0,duration:1.9*d},.5*d).to(P0.rotation,{x:0,y:0,z:0,duration:2.1*d},.5*d)};
ScrollTrigger.create({trigger:sec,start:'top 65%',onEnter:enter,onEnterBack:enter});

const mm=gsap.matchMedia();
mm.add({d:'(min-width:900px)',m:'(max-width:899px)'},ctx=>{const ps=ctx.conditions.d?POSE.d:POSE.m;
 setPose(L1,ps[0].L);setPose(P1,ps[0].P);
 const tl=gsap.timeline({defaults:{ease:'power2.inOut',duration:1}});
 ps.slice(1).forEach((p,i)=>{const at=i*1.4+.4;
  tl.to(L1.position,{x:p.L[0],y:p.L[1],z:p.L[2]},at).to(L1.rotation,{x:p.L[3],y:p.L[4],z:p.L[5]},at)
    .to(P1.position,{x:p.P[0],y:p.P[1],z:p.P[2],ease:'power3.inOut'},at+.08).to(P1.rotation,{x:p.P[3],y:p.P[4],z:p.P[5],ease:'power3.inOut'},at+.08)});
 tl.to({},{duration:.4});
 const st=ScrollTrigger.create({trigger:sec,start:'top top',end:()=>'+='+innerHeight*4.2,pin:true,scrub:1,animation:tl,anticipatePin:1,refreshPriority:10,
  onUpdate:s=>setChap(Math.min(4,Math.round(s.progress*4.05)))});
 ScrollTrigger.sort();ScrollTrigger.refresh();
 return()=>{st.kill();tl.kill()}});

/* Parallax con el ratón (solo ordenador) */
const tilt={x:0,y:0};if(FINE&&!RM)sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();tilt.x=((e.clientX-r.left)/r.width-.5);tilt.y=((e.clientY-r.top)/r.height-.5)});

/* Bucle: solo dibuja cuando la sección está a la vista */
let vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting},{rootMargin:'100px'}).observe(sec);
let lastTex=0;const loop=now=>{requestAnimationFrame(loop);if(!vis)return;
 if(now-lastTex>33){lastTex=now;lapScr.draw(now);phScr.draw(now)}
 root.rotation.y+=((tilt.x*.18)-root.rotation.y)*.06;root.rotation.x+=((tilt.y*.08)-root.rotation.x)*.06;
 if(!RM){P1.position.y+=Math.sin(now/900)*.0006;ph.group.rotation.z=Math.sin(now/1400)*.02}
 R.render(S,CAM)};
const start=()=>{lapScr.draw(performance.now());phScr.draw(performance.now());requestAnimationFrame(loop)};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);

/* ---------- Escena de proceso: los mismos dispositivos montando la web ---------- */
const pcv=document.getElementById('pgl');
if(pcv){const B=window.__B||(window.__B={enter:1,wire:1,blocks:1,img:1,cards:1,phone:1,live:1});
 class BuildScreen extends DeviceScreen{
  draw(){const x=this.x,W=this.w,H=this.h,m=this.mob,t=performance.now()/1000;x.setTransform(this.res,0,0,this.res,0,0);
   x.fillStyle='#070c1c';x.fillRect(0,0,W,H);const top=m?64:60,ch=H-top;
   if(!m){x.fillStyle='#0a1226';x.fillRect(0,0,W,60);[0,1,2].forEach(k=>{x.fillStyle=k?'#1e2a4a':C.blue;x.beginPath();x.arc(30+k*24,30,8,0,7);x.fill()});x.fillStyle='#060914';rr(x,110,16,420,28,10);x.fill();font(x,500,16,'m');x.fillStyle=C.mut;x.fillText('tunegocio.es',128,36);}
   else{x.fillStyle='#000';rr(x,W/2-50,14,100,28,14);x.fill()}
   const P=r=>[r[0]*W/100,top+r[1]*ch/100,r[2]*W/100,r[3]*ch/100];
   const Ly=m?{nav:[6,3,88,6],t1:[8,14,70,6],t2:[8,23,60,3],t3:[8,28,45,3],btn:[8,35,35,6],img:[8,45,84,24],c1:[8,74,40,16],c2:[52,74,40,16]}:{nav:[5,6,90,7],t1:[6,22,42,9],t2:[6,35,34,4],t3:[6,42,28,4],btn:[6,52,16,8],img:[54,20,40,44],c1:[5,72,28,20],c2:[36,72,28,20],c3:[67,72,28,20]};
   if(!m&&B.wire>0){x.save();x.globalAlpha=Math.min(1,B.wire)*(1-B.blocks*.85);x.strokeStyle='rgba(156,195,255,.55)';x.setLineDash([10,10]);x.lineWidth=2;Object.values(Ly).forEach(r=>{const[a,b,c,d]=P(r);x.strokeRect(a,b,c,d)});x.restore();
    if(B.blocks<.05&&Math.floor(t*2)%2){const[a,b,,d]=P(Ly.t1);x.fillStyle=C.ice;x.fillRect(a,b,3,d)}}
   const e=B.blocks,bar=(r,c,k)=>{const[a,b,w,d]=P(r);x.fillStyle=c;rr(x,a,b,w*Math.min(1,e*k),d,Math.min(10,d/2));x.fill()};
   if(e>0){bar(Ly.nav,'#0d1733',1);bar(Ly.t1,'#eef2ff',1.3);bar(Ly.t2,'#3a4668',1.1);bar(Ly.t3,'#3a4668',1);
    if(e>.5){const[a,b,w,d]=P(Ly.btn),s=Math.min(1,(e-.5)*2);x.save();x.shadowColor=C.blue;x.shadowBlur=20;x.fillStyle=C.blue;rr(x,a,b,w*s,d,d/2);x.fill();x.restore()}}
   if(B.img>0){const[a,b,w,d]=P(Ly.img);cover(x,IMG.web,a,b,w,d*B.img,12)}
   if(B.cards>0){x.save();x.globalAlpha=B.cards;['c1','c2','c3'].forEach(k=>{if(!Ly[k])return;const[a,b,w,d]=P(Ly[k]);x.fillStyle='#0d1733';rr(x,a,b+(1-B.cards)*40,w,d,10);x.fill();x.strokeStyle=C.line;x.stroke()});x.restore()}
   this.tex.needsUpdate=true}}
 const R2=new THREE.WebGLRenderer({canvas:pcv,antialias:true,alpha:true});R2.outputEncoding=THREE.sRGBEncoding;R2.toneMapping=THREE.ACESFilmicToneMapping;
 const S2=new THREE.Scene();S2.environment=S.environment;S2.add(key.clone(),rim.clone(),new THREE.AmbientLight(0x404a66,.35));
 const C2=new THREE.PerspectiveCamera(30,1,.1,100);C2.position.set(0,.5,9);C2.lookAt(0,0,0);
 const bL=new BuildScreen(1280,800,false,mob0?.7:.9),bP=new BuildScreen(390,840,true,mob0?1.2:1.6);
 const lap2=new MacBook3D(bL),ph2=new IPhone3D(bP);lap2.group.position.y=-.9;
 const r2=new THREE.Group(),LA=new THREE.Group(),PA=new THREE.Group();S2.add(r2);r2.add(LA,PA);LA.add(lap2.group);PA.add(ph2.group);
 let bl={x:-.7,y:.2,z:0},bp={x:.8,y:-.3,z:1.9};
 const lay2=()=>{const w=pcv.clientWidth,h=pcv.clientHeight;if(!w||!h)return;R2.setPixelRatio(Math.min(devicePixelRatio,isMob()?1.3:1.5));R2.setSize(w,h,false);C2.aspect=w/h;C2.updateProjectionMatrix();
  if(innerWidth<600){r2.scale.setScalar(.8);bl={x:-.2,y:.35,z:0};bp={x:1.1,y:-.1,z:1.9}}else{r2.scale.setScalar(1.15);bl={x:-.7,y:.2,z:0};bp={x:.8,y:-.3,z:1.9}}};
 new ResizeObserver(lay2).observe(pcv);lay2();
 let v2=false;new IntersectionObserver(en=>{v2=en[0].isIntersecting},{rootMargin:'80px'}).observe(pcv);
 let lt=0;const loop2=now=>{requestAnimationFrame(loop2);if(!v2)return;if(now-lt>33){lt=now;bL.draw();bP.draw()}
  const e=Math.max(0,Math.min(1,B.enter)),p=Math.max(0,Math.min(1,B.phone));
  LA.position.set(bl.x,bl.y-(1-e)*2.2,bl.z);LA.rotation.set((1-e)*.9,.28-(1-e)*.6,0);lap2.lid.rotation.x=Math.PI/2-(Math.PI/2+.22)*Math.min(1,e*1.25);
  ph2.group.visible=p>.01;PA.position.set(bp.x+(1-p)*3,bp.y,bp.z);PA.rotation.set(.04,-.32-(1-p)*1.2,.02);
  R2.render(S2,C2)};
 requestAnimationFrame(loop2)}
})();


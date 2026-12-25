const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Ruta interna con el prefijo de GitHub Pages: u('proyectos/x/') */
export const u = (ruta = '') => `${BASE}/${ruta}`;

export const NOMBRE = 'Antonio Serrano';
export const CORREO = 'antoniosh0411@gmail.com';
export const ESCRIBIR = `mailto:${CORREO}?subject=${encodeURIComponent('Quiero hablar de un proyecto')}`;
export const GITHUB = 'https://github.com/serraaa-ash';
export const PRECIO = 'Webs desde 150 €';
export const DESCRIPCION = 'Hago webs a medida para negocios de Sevilla, desde 150 €, y automatizo lo que hay detrás: pedidos, stock, facturas y avisos.';

export const MENU = [
  ['proyectos', 'Proyectos'],
  ['servicios', 'Servicios'],
  ['proceso', 'Cómo trabajo'],
  ['demo', 'Demo'],
  ['sobre-mi', 'Sobre mí'],
];

export const PASOS = [
  { t: 'Me cuentas tu negocio', d: 'Hablamos de cómo trabajas, qué vendes y qué tareas te quitan más tiempo. De ahí sale un boceto.' },
  { t: 'Diseño tu web', d: 'Una web a tu medida, pensada para que tus clientes te encuentren y te escriban, también desde el móvil.' },
  { t: 'Automatizo lo repetitivo', d: 'Conecto la web con tus pedidos, tu stock y tus facturas para que todo vaya solo.' },
  { t: 'Lo lanzamos y lo cuido', d: 'La publico, compruebo que todo funciona y sigo ahí si necesitas cambios.' },
];

export const TRASTIENDA = [
  { t: 'Automatización de compras', d: 'Flujos con n8n que conectan pedidos, stock, avisos y facturas, para que lo que ahora haces a mano pase solo.' },
  { t: 'Backend e integraciones', d: 'APIs, webhooks y bases de datos SQL. Conecto las herramientas que ya usas para que se pasen la información entre ellas.' },
  { t: 'Asistentes con IA', d: 'Asistentes de voz o de chat que atienden a tus clientes, responden dudas y apuntan peticiones aunque estés ocupado.' },
];

export const TRAYECTORIA = [
  { c: 'Antes de DAM', t: 'Grado Medio en Actividades Comerciales', d: 'En las Salesianas de San Vicente, con prácticas en Baobab, una librería y juguetería.' },
  { c: 'Curso 2025-26', t: 'Erasmus+ en Irlanda', d: 'Tres meses de prácticas en Mr. Price gracias a una beca Erasmus+.' },
  { c: 'En curso', t: 'Grado Superior en DAM', d: 'Desarrollo de Aplicaciones Multiplataforma en Davante Medac Sevilla Este.' },
  { c: 'En curso', t: 'Máster en IA y Big Data', d: 'Inteligencia artificial, datos y automatización, que es lo que luego aplico a los proyectos.' },
];

export const HERRAMIENTAS = ['HTML', 'CSS', 'JavaScript', 'Java', 'SQL Server', 'n8n', 'Docker', 'APIs REST', 'webhooks', 'Git y GitHub', 'Vapi', 'IA generativa', 'ffmpeg'];

/* Demo: sector → [producto, nombre corto para el stock, unidades] */
export const SECTORES = {
  fontaneria: ['Fontanería', [['Tubería PVC 40 mm', 12], ['Grifo monomando', 6], ['Kit de juntas', 25]]],
  restaurante: ['Restaurante', [['Barril de cerveza', 8], ['Botella de vino tinto', 12], ['Tarta de queso', 5]]],
  ropa: ['Tienda de ropa', [['Camiseta básica', 18], ['Vaquero recto', 8], ['Sudadera con capucha', 6]]],
  libreria: ['Librería y juguetería', [['Cuaderno A4', 20], ['Novela juvenil', 7], ['Juego de mesa', 4]]],
  taller: ['Taller mecánico', [['Aceite de motor 5 L', 10], ['Pastillas de freno', 6], ['Filtro de aire', 9]]],
  estetica: ['Centro de estética', [['Crema hidratante', 11], ['Esmalte de uñas', 16], ['Mascarilla facial', 7]]],
  solar: ['Placas solares', [['Panel solar 450 W', 14], ['Inversor híbrido 5 kW', 5], ['Batería de litio 5 kWh', 4]]],
  electronica: ['Electrónica', [['Cargador USB-C', 15], ['Auriculares inalámbricos', 6], ['Funda de móvil', 22]]],
};

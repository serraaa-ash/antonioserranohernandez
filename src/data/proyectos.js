import paris from '../assets/proyectos/world-drive-paris.webp';
import sevilla from '../assets/proyectos/world-drive-sevilla.webp';
import aereo from '../assets/proyectos/world-drive-paris-aereo.webp';
import giralda from '../assets/proyectos/worldclaus-giralda.webp';
import inicio from '../assets/proyectos/worldclaus-inicio.webp';
import webs from '../assets/proyectos/webs-negocios.webp';

/* Para añadir un proyecto: un objeto más aquí. Sale en la portada y tiene su propia página en /proyectos/<slug>/ */
export const PROYECTOS = [
  {
    slug: 'world-drive', nombre: 'World Drive', corto: 'World Drive', img: paris, foco: 0.77, alto: 0.8,
    alt: 'Captura de World Drive: un coche negro aparcado en París con la Torre Eiffel detrás',
    resumen: 'Un simulador de conducción por todo el mundo, con un mapa basado en Google Maps a escala real para conducir por calles de verdad.',
    jugar: ['Jugar a World Drive', 'https://serraaa-ash.github.io/WorldDrive/'],
    hecho: 'JavaScript, Three.js, las vistas 3D de Google y los mapas de OpenStreetMap',
    partes: [
      { t: 'Escribes una calle y sales a conducir', d: 'Vale cualquier calle del mundo. En ese momento el juego descarga las calles, los semáforos, los edificios y los árboles de 1,2 km a la redonda. No hay que instalar nada, se juega en el navegador.', img: sevilla, alt: 'Captura del juego en el Paseo de Cristóbal Colón de Sevilla, con el velocímetro, el minimapa y el carnet por puntos', pie: 'Sevilla, Paseo de Cristóbal Colón' },
      { t: 'Con sus normas', d: 'Empiezas con ocho puntos, como un conductor novel. Hay tráfico, semáforos, límites de velocidad y multas, y también un examen práctico con examinador.' },
      { t: 'Siete vehículos', d: 'Audi RS6, Fórmula 1, Yamaha TMAX, Honda Africa Twin, Yamaha R1, Yamaha YZ450F y Honda CR. Cada uno se conduce distinto. Funciona con teclado y con mando de PlayStation o Xbox.' },
      { t: 'GPS de todo el planeta', d: 'Marcas un destino en el mapa y aparece una línea en la calzada. Es azul si vas bien, amarilla si vas algo rápido para la próxima curva y roja si te vas a salir.', img: aereo, alt: 'Vista aérea de París dentro del juego, con el Trocadero, el Sena y la Torre Eiffel', pie: 'París desde la vista aérea' },
    ],
    creditos: 'Imágenes 3D © Google. Calles y mapa © colaboradores de OpenStreetMap. Los modelos de los vehículos son de sus autores en Sketchfab y están citados en el repositorio del juego.',
  },
  {
    slug: 'webs-para-negocios', nombre: 'Webs para negocios locales', corto: 'Webs', img: webs, foco: 0.5,
    alt: 'La web de ejemplo de una frutería en un portátil y en un móvil',
    resumen: 'Hago webs para negocios que todavía no tienen. La web es del cliente y, si quiere, yo me encargo de mantenerla.',
    precio: 'Desde 150 €',
    hecho: 'HTML, CSS y JavaScript',
    partes: [
      { t: 'Hecha para ese negocio', d: 'Me cuentas cómo trabajas y qué vendes, y con eso diseño la página. Se ve bien en móvil, tablet y ordenador.' },
      { t: 'La web es tuya', d: 'Se paga una vez y es del negocio. Si prefieres no tocarla, la mantengo yo.' },
      { t: 'Y si quieres, algo más', d: 'La puedo conectar con tus pedidos, tu stock y tus facturas para que lo repetitivo se haga solo.' },
    ],
  },
  {
    slug: 'asistente-de-voz', nombre: 'Asistente de voz para reservas', corto: 'Asistente de voz', arte: 'voz',
    resumen: 'Un asistente que coge las llamadas y toma reservas solo. Entiende lo que pide el cliente, mira si hay mesa y apunta la reserva.',
    hecho: 'n8n, Vapi, webhooks e IA',
    partes: [
      { t: 'Suena el teléfono', d: 'Un webhook recibe la llamada y contesta el asistente, así que no hace falta que nadie deje lo que está haciendo.' },
      { t: 'Entiende lo que le piden', d: 'El cliente habla con normalidad y la IA entiende para qué día, a qué hora y para cuántos quiere la mesa.' },
      { t: 'Mira si hay sitio', d: 'Consulta la disponibilidad para ese día y esa hora.' },
      { t: 'La apunta', d: 'Si hay mesa, la reserva queda guardada sin que nadie tenga que escribirla.' },
    ],
  },
  {
    slug: 'worldclaus', nombre: 'WorldClaus', corto: 'WorldClaus', img: giralda, foco: 0.47,
    alt: 'Captura de WorldClaus: el trineo de Papá Noel vuela de noche junto a la Giralda nevada',
    resumen: 'Un juego de Navidad. Vuelas con el trineo de Papá Noel, de noche y nevando, sobre las calles reales de cualquier ciudad.',
    jugar: ['Jugar a WorldClaus', 'https://serraaa-ash.github.io/WorldClaus/'],
    hecho: 'JavaScript, Three.js, las vistas 3D de Google y los mapas de OpenStreetMap',
    partes: [
      { t: 'Elige una ciudad y despega', d: 'Sales desde la calle que tú digas, con el trineo y sus nueve renos, y puedes volar a 200 km/h entre edificios con las ventanas encendidas.', img: inicio, alt: 'Pantalla de inicio de WorldClaus, con Papá Noel saludando entre abetos nevados', pie: 'La pantalla de inicio' },
      { t: 'Reparto de regalos', d: 'Cinco minutos para dejar regalos en 15 casas de distintas zonas, marcadas con una luz dorada.' },
      { t: 'Saltar del trineo', d: 'Papá Noel puede coger el saco y tirarse en pleno vuelo. Cae en picado, abre el paracaídas y aterriza donde le lleves.' },
      { t: 'Velocidad de la luz', d: 'Para cruzar el mundo se abre un portal. El trineo entra en un túnel y sale en la ciudad que hayas marcado en el mapa.' },
    ],
    creditos: 'Imágenes 3D © Google. Calles y mapa © colaboradores de OpenStreetMap. Los modelos 3D de terceros están citados en el repositorio del juego.',
  },
  {
    slug: 'video-con-ia', nombre: 'Producción de vídeo con IA', corto: 'Vídeo con IA', arte: 'video',
    resumen: 'Llevo un canal de YouTube. Preparo los guiones con ayuda de IA, la voz es sintética y el montaje lo automatizo con ffmpeg.',
    hecho: 'ffmpeg, ElevenLabs e IA',
    partes: [
      { t: 'El guion', d: 'Lo preparo con ayuda de IA.' },
      { t: 'La voz', d: 'Sale de ElevenLabs a partir del guion, así que un cambio de texto no obliga a volver a grabar.' },
      { t: 'El montaje', d: 'ffmpeg junta las imágenes, la voz y el sonido con un script, en lugar de cortar a mano en un editor.' },
    ],
  },
];

import aetherfallKey from '../assets/img/aetherfall-key.jpg';
import aetherfallCity from '../assets/img/aetherfall-city.jpg';
import aetherfallVael from '../assets/img/aetherfall-vael.jpg';
import velocityRift from '../assets/img/velocity-rift.jpg';
import hollowLantern from '../assets/img/hollow-lantern.jpg';
import tinyOrbits from '../assets/img/tiny-orbits.jpg';
import projectNull from '../assets/img/project-null.jpg';
import engineImg from '../assets/img/engine.jpg';
import studioImg from '../assets/img/studio.jpg';
import communityImg from '../assets/img/community.jpg';

export const IMG = {aetherfallKey,
  aetherfallCity,
  aetherfallVael,
  velocityRift,
  hollowLantern,
  tinyOrbits,
  projectNull,
  engine: engineImg,
  studio: studioImg,
  community: communityImg };

export const TRAILER_URL = "https://videos.pexels.com/video-files/10311490/10311490-hd_1920_1080_30fps.mp4";

/* ── Navigation ─────────────────────────────────────────────── */
export const NAV = [
  {id: "top", label: "Inicio", desc: "Aceleramos lo imposible.", image: projectNull },
  {id: "estudio", label: "Estudio", desc: "140 creadores, tres sedes, una obsesión.", image: studioImg },
  {id: "aetherfall", label: "TOTAL DARKNESS", desc: "Nuestro próximo AAA. 20 de mayo de 2027.", image: aetherfallKey },
  {id: "juegos", label: "Juegos", desc: "Cuatro mundos lanzados. Dos en camino.", image: velocityRift },
  {id: "tecnologia", label: "Tecnología", desc: "XLR Engine 4: la tecnología que no notas.", image: engineImg },
  {id: "arcade", label: "Arcade", desc: "No lo leas. Juégalo.", image: velocityRift },
  {id: "noticias", label: "Noticias", desc: "Anuncios, diarios de desarrollo y parches.", image: aetherfallCity },
  {id: "comunidad", label: "Comunidad", desc: "Únete a la Vanguardia.", image: communityImg },
  {id: "publishing", label: "Publishing", desc: "Aceleramos estudios independientes.", image: tinyOrbits },
  {id: "carreras", label: "Carreras", desc: "Haz el juego de tu vida. Sin perder la tuya.", image: studioImg },
  {id: "prensa", label: "Prensa", desc: "Kits de prensa, logotipos y datos.", image: hollowLantern },
  {id: "contacto", label: "Contacto", desc: "Respondemos en 48 horas.", image: aetherfallVael },
];

export const HEADER_NAV = [
  {id: "juegos", label: "Juegos" },
  {id: "estudio", label: "Estudio" },
  {id: "arcade", label: "Arcade" },
  {id: "noticias", label: "Noticias" },
  {id: "carreras", label: "Carreras" },
];

/* ── Studio ─────────────────────────────────────────────────── */
export const MANIFESTO = [
  {t: "Imagina un lugar donde la tecnología, el arte y la obsesión por el detalle" },
  {t: "se funden.", em: true },
  {t: "En XLERION no medimos el éxito por el tamaño de un mundo, sino por lo que" },
  {t: "sientes", em: true },
  {t: "al recorrerlo. Diseñamos cada píxel, cada sonido y cada segundo de juego para que tu" },
  {t: "pulso", em: true },
  {t: "se acelere." },
];

export const STATS = [
  {to: 12, suffix: "M+", pre: "jugadores que han", em: "explorado", post: "nuestros mundos" },
  {to: 4, suffix: "", pre: "juegos", em: "lanzados", post: "y dos en desarrollo" },
  {to: 89, suffix: "", pre: "de nota media en", em: "Metacritic", post: "entre todos nuestros juegos" },
  {to: 100, suffix: "%", pre: "enfoque", em: "independiente", post: "desde Colombia para el mundo" },
];

/* ── Games ──────────────────────────────────────────────────── */
const STORE = {steam: { label: "Steam", href: "https://store.steampowered.com" },
  ps: {label: "PlayStation Store", href: "https://store.playstation.com" },
  xbox: {label: "Xbox Store", href: "https://www.xbox.com" },
  eshop: {label: "Nintendo eShop", href: "https://www.nintendo.com" },
  apple: {label: "App Store", href: "https://www.apple.com/app-store/" },
  google: {label: "Google Play", href: "https://play.google.com" } };

export const GAMES = [
  {id: "aetherfall",
    title: "TOTAL DARKNESS",
    tagline: "Todo fin tiene un principio.",
    genre: "RPG de acción · Mundo abierto",
    year: "2027",
    status: "upcoming",
    tier: "AAA",
    platforms: ["PS5", "Xbox Series X|S", "PC"],
    image: aetherfallKey,
    rating: "PEGI 16",
    description:
      "Un continente se desmorona sobre un océano de nubes. Como Vael, la última Cartógrafa del cielo, recorrerás 64 km² de islas flotantes, ciudades colgantes y tormentas eléctricas para trazar el mapa de un mundo que se cae a pedazos, y decidir qué partes merecen salvarse.",
    features: [
      "Mundo abierto vertical de 64 km² sin pantallas de carga",
      "Vuelo, planeo y caída libre basados en físicas",
      "Cooperativo fluido para hasta 4 jugadores",
      "Siete facciones y cuatro finales",
    ],
    award: "Mejor juego de la feria — Gamescom Awards 2026",
    quote: { text: "Lo más impresionante que vimos en Gamescom. Un mundo que da vértigo de verdad.", source: "IGN — Avance" } },
  {id: "velocity-rift",
    title: "VELOCITY RIFT",
    tagline: "Más rápido que la luz. Más que tus rivales.",
    genre: "Carreras antigravedad · Multijugador",
    year: "2025",
    status: "out",
    tier: "AAA",
    platforms: ["PS5", "Xbox Series X|S", "PC", "Switch 2"],
    image: velocityRift,
    rating: "PEGI 7",
    score: 88,
    players: "5,2 M",
    description:
      "Carreras antigravedad a 1.200 km/h por circuitos que rodean planetas, atraviesan anillos de asteroides y desafían la gravedad. 40 pistas, juego cruzado completo y temporadas gratuitas cada trimestre.",
    features: [
      "40 circuitos en 9 sistemas planetarios",
      "Multijugador de 24 pilotos con juego cruzado",
      "Editor de circuitos y modo foto",
      "Temporadas gratuitas cada trimestre",
    ],
    award: "Mejor juego de carreras — The Game Awards 2025",
    quote: { text: "El mejor arcade de carreras de la década. Pura adrenalina a 120 FPS.", source: "GameSpot — 9/10" },
    stores: [STORE.steam, STORE.ps, STORE.xbox, STORE.eshop] },
  {id: "hollow-lantern",
    title: "HOLLOW LANTERN",
    tagline: "Ilumina lo que el mundo olvidó.",
    genre: "Metroidvania · Aventura",
    year: "2023",
    status: "out",
    tier: "Indie",
    platforms: ["PC", "PS5", "Switch"],
    image: hollowLantern,
    rating: "PEGI 12",
    score: 92,
    players: "3,1 M",
    description:
      "Una pequeña portadora de faroles desciende a las profundidades de un reino subterráneo dormido. Pintado a mano fotograma a fotograma, con una banda sonora de cuerda grabada en directo y un mundo interconectado lleno de secretos.",
    features: [
      "Más de 3.000 fotogramas de animación pintados a mano",
      "Mundo interconectado con 14 zonas",
      "Banda sonora original grabada en directo",
      "DLC gratuito «Raíces profundas», ya disponible",
    ],
    award: "Logro artístico — BAFTA Games Awards 2024",
    quote: { text: "Poesía jugable. Un clásico instantáneo del género.", source: "Eurogamer — Esencial" },
    stores: [STORE.steam, STORE.ps, STORE.eshop] },
  {id: "tiny-orbits",
    title: "TINY ORBITS",
    tagline: "Pequeños planetas, grandes ideas.",
    genre: "Puzles · Cozy",
    year: "2021",
    status: "out",
    tier: "Indie",
    platforms: ["PC", "Switch", "iOS", "Android"],
    image: tinyOrbits,
    rating: "PEGI 3",
    score: 86,
    players: "4,0 M",
    description:
      "Un robot diminuto, un sistema solar de bolsillo y 180 puzles de gravedad. Coloca planetas, traza órbitas y haz que todo encaje en el juego más relajante de nuestro catálogo.",
    features: [
      "180 puzles de gravedad hechos a mano",
      "Modo creativo con editor de sistemas",
      "Sin prisas, sin temporizadores, sin anuncios",
      "Disponible en 22 idiomas",
    ],
    award: "Excelencia en diseño — Independent Games Festival 2022",
    quote: { text: "Pura alegría destilada en pequeños planetas.", source: "Polygon" },
    stores: [STORE.steam, STORE.eshop, STORE.apple, STORE.google] },
  {id: "null",
    title: "PROYECTO NULL",
    tagline: "████ ██ ███████.",
    genre: "Clasificado",
    year: "TBA",
    status: "classified",
    tier: "AAA",
    platforms: [],
    image: projectNull,
    rating: "—",
    description: "",
    features: [] },
];

/* ── TOTAL DARKNESS ─────────────────────────────────────────────── */
export const FEATURES = [
  {title: "Bitácora M840927", desc: "La guerra consume mundos. Entre máquinas, ceniza y memoria, Adamu entiende que toda elección tiene un precio.", tag: "Prólogo" },
  {title: "La plaga", desc: "Una anomalía atraviesa los mundos y corrompe el equilibrio. No solo destruye: reescribe el destino de las civilizaciones.", tag: "Conflicto" },
  {title: "Dilmun / Edén", desc: "Adapa y Ninhursag viven en armonía bajo una ley sagrada. La prueba del libre albedrío abre una grieta en la creación.", tag: "Origen" },
  {title: "El amor y la decisión", desc: "Una visión envenena la mente. Una elección cambia el pacto. El amor se convierte en la fuerza que desafía a los dioses.", tag: "Elección" },
  {title: "La caída", desc: "Las hierbas sagradas rompen el equilibrio. El hambre, el dolor y la jerarquía nacen en un universo que ya no es el mismo.", tag: "Consecuencia" },
  {title: "Xlerion", desc: "De la sombra de la ambición humana emerge una presencia que aprende a gobernar en silencio: Xlerion.", tag: "Xlerion" },
  {title: "Ciclo o destino", desc: "Los recuerdos vuelven como un déjà vu. Lo vivido, lo soñado y lo perdido parecen parte de la misma historia.", tag: "Memoria" },
  {title: "Un nuevo comienzo", desc: "El fin no es silencio absoluto. Es la grieta por donde entra la siguiente historia. Todo fin tiene un principio.", tag: "Esperanza" },
];

export const AETHER_FACTS = [
  {k: "Proyecto", v: "Total Darkness" },
  {k: "Formato", v: "Universo narrativo / videojuego en desarrollo" },
  {k: "Origen", v: "Bogotá, Colombia" },
  {k: "Prólogo", v: "Cada fin tiene un comienzo" },
  {k: "Temas", v: "Memoria · libre albedrío · origen · caída" },
  {k: "Estado", v: "En desarrollo independiente" },
];

export const GALLERY = [
  {img: aetherfallCity, title: "Bitácora M840927.", caption: "El sonido de la guerra retumba en el aire. Lo que fue hogar ahora es ceniza.", alt: "Escena oscura de guerra y ruinas en Total Darkness" },
  {img: aetherfallVael, title: "Adapa y Ninhursag.", caption: "En Dilmun, el amor y la elección marcaron el destino del universo.", alt: "Escena mística de origen en Total Darkness" },
  {img: aetherfallKey, title: "El despertar de Xlerion.", caption: "De la sombra de la ambición humana emergió una presencia silenciosa.", alt: "Presencia oscura de Xlerion en Total Darkness" },
];

export const EDITIONS = [
  {id: "prologo",
    name: "Prólogo",
    price: "Cap. I-IV",
    desc: "El inicio del universo: memoria, origen, caída y el nacimiento de Xlerion.",
    includes: ["Bitácora M840927 — Adamu", "Múltiples orígenes y la plaga", "Dilmun: Adapa y Ninhursag", "El despertar de Xlerion"] },
  {id: "desarrollo",
    name: "En desarrollo",
    price: "Bogotá",
    featured: true,
    desc: "Total Darkness se está construyendo como proyecto independiente.",
    includes: ["Universo narrativo original", "Desarrollo indie desde Colombia", "Arte, historia y mundo en construcción", "Nuevas actualizaciones del proyecto"] },
  {id: "comunidad",
    name: "Comunidad",
    price: "Pronto",
    desc: "Sigue el proyecto y recibe novedades cuando haya avances.",
    includes: ["Noticias del desarrollo", "Avances de historia y arte", "Teasers y material visual", "Canal de contacto con el estudio"] },
];

/* ── Approach & tech ────────────────────────────────────────── */
export const PILLARS = [
  {lead: "Jugador primero.", soft: "Siempre.", desc: "Cada decisión se valida con jugadores reales desde el primer prototipo. Si no se siente bien en el mando, no entra en el juego.", stat: "4.000+ h de playtesting por juego" },
  {lead: "Tecnología propia.", soft: "Invisible por diseño.", desc: "XLR Engine nos permite construir mundos sin pantallas de carga. La mejor tecnología es la que el jugador nunca nota.", stat: "0 s de pantallas de carga" },
  {lead: "Hecho a mano.", soft: "No generado.", desc: "Cada animación, textura y línea de diálogo nace de un artista. Usamos herramientas para ganar tiempo, nunca para sustituir el oficio.", stat: "100 % arte creado por personas" },
  {lead: "Cero crunch.", soft: "Por principio.", desc: "Cero horas extra, por contrato, y semana de cuatro días en los cierres. Los grandes juegos los hacen equipos descansados.", stat: "Semana de 4 días en cierres" },
];

export const ENGINE_FEATURES = [
  {title: "Streaming sin cargas", desc: "Mundos de 64 km² que se cargan mientras caes a 300 km/h." },
  {title: "Iluminación global con trazado de rayos", desc: "Luz y sombras físicamente correctas, en tiempo real." },
  {title: "Físicas de movimiento", desc: "Inercia, viento y gravedad simulados para cada personaje." },
  {title: "Audio espacial adaptativo", desc: "Música y sonido que reaccionan a la altitud y al peligro." },
];

export const ENGINE_STATS = [
  {value: "0 s", label: "de pantallas de carga" },
  {value: "8,3 ms", label: "de presupuesto por fotograma" },
  {value: "4K · 60", label: "FPS en consola con trazado de rayos" },
];

export const TOOLS = ["XLR Engine", "Unreal Engine 5", "Houdini", "Wwise", "Substance 3D", "Maya", "Blender", "ZBrush", "MotionBuilder", "Perforce", "Rider", "Figma"];

export const PROCESS = [
  {title: "Concepto", hook: "Una pregunta, no una idea.", desc: "Todo empieza con una pregunta que nos obsesiona. Definimos pilares, referencias y la emoción que queremos provocar.", tags: ["Pitch", "Pilares", "Moodboard"], time: "2–3 meses" },
  {title: "Prototipo", hook: "Encontrar la diversión.", desc: "Greybox, cubos y mucha iteración. Si en 12 semanas no es divertido con cubos grises, no lo será con gráficos.", tags: ["Greybox", "Playtest", "Go / No-go"], time: "3 meses" },
  {title: "Vertical slice", hook: "Una porción perfecta.", desc: "Treinta minutos de juego a calidad final que fijan el listón para todo lo demás: arte, audio y rendimiento.", tags: ["Arte final", "Audio", "Benchmark"], time: "6–9 meses" },
  {title: "Producción", hook: "Escalar sin perder el alma.", desc: "El equipo crece, el contenido se multiplica y los playtests se vuelven semanales. Accesibilidad y QA desde el primer día.", tags: ["Contenido", "QA", "Accesibilidad"], time: "18–30 meses" },
  {title: "Lanzamiento y live", hook: "El lanzamiento es solo el comienzo.", desc: "Salimos, escuchamos y mejoramos. Parches, temporadas y contenido gratuito durante años.", tags: ["Lanzamiento", "Parches", "Comunidad"], time: "Años" },
];

/* ── Awards & press ─────────────────────────────────────────── */
export const AWARDS = [
  {year: "2026", event: "Gamescom Awards", title: "Mejor juego de la feria", game: "TOTAL DARKNESS" },
  {year: "2025", event: "The Game Awards", title: "Mejor juego de carreras", game: "Velocity Rift" },
  {year: "2024", event: "BAFTA Games Awards", title: "Logro artístico", game: "Hollow Lantern" },
  {year: "2024", event: "Game Developers Choice", title: "Mejor audio", game: "Hollow Lantern" },
  {year: "2024", event: "Premios PlayStation", title: "Gran premio al mejor juego", game: "Hollow Lantern" },
  {year: "2022", event: "Independent Games Festival", title: "Excelencia en diseño", game: "Tiny Orbits" },
];

export const QUOTES = [
  {text: "Una obra maestra del diseño de mundos.", source: "IGN", score: "10/10" },
  {text: "El mejor arcade de carreras de la década.", source: "GameSpot", score: "9/10" },
  {text: "Poesía jugable.", source: "Eurogamer", score: "Esencial" },
  {text: "Imprescindible.", source: "Edge", score: "9/10" },
  {text: "Pura alegría en pequeños planetas.", source: "Polygon", score: "Recomendado" },
  {text: "XLERION juega en otra liga.", source: "Vandal", score: "9,5" },
  {text: "Un estudio que entiende la velocidad.", source: "Kotaku", score: "Elección" },
  {text: "Arte en movimiento, fotograma a fotograma.", source: "PC Gamer", score: "94 %" },
];

export const SCORES = [
  {value: "89", label: "Media en Metacritic" },
  {value: "96 %", label: "Reseñas positivas en Steam" },
  {value: "27", label: "Premios internacionales" },
];

/* ── News ───────────────────────────────────────────────────── */
export const NEWS_CATEGORIES = ["Todo", "Anuncios", "Diario de desarrollo", "Parches", "Eventos", "Estudio"];
export const NEWS = [
  {id: "aetherfall-otono-2026",
    category: "Anuncios",
    date: "2026-11-19",
    read: "4 min",
    title: "TOTAL DARKNESS llegará el 20 de mayo de 2027: nuevo tráiler y edición coleccionista",
    excerpt: "Fecha, plataformas, ediciones y la primera mirada a Orun, la ciudad colgante.",
    image: aetherfallKey,
    body: [
      "Por fin podemos decirlo: TOTAL DARKNESS llegará el 20 de mayo de 2027 a PlayStation 5, Xbox Series X|S y PC. Lo celebramos con un nuevo tráiler que muestra por primera vez Orun, la ciudad colgante, y el sistema de vuelo de Vael en acción.",
      "También abrimos las reservas de las tres ediciones: Estándar, Deluxe y Coleccionista. Esta última incluye una figura de Vael de 32 cm esculpida por nuestro equipo de personajes y una brújula de latón funcional.",
      "Gracias a los más de 410.000 jugadores que ya se han apuntado a la beta cerrada, que arrancará en el primer trimestre de 2027. Nos vemos en el cielo.",
    ] },
  {id: "diario-07-vuelo",
    category: "Diario de desarrollo",
    date: "2026-11-05",
    read: "9 min",
    title: "Diario de desarrollo #07: así diseñamos el vuelo de Vael",
    excerpt: "Trece prototipos, tres estados de movimiento y una regla: la inercia nunca se pierde.",
    image: aetherfallVael,
    body: [
      "El vuelo de Vael empezó siendo un cubo gris que caía demasiado rápido. Trece prototipos después, es la mecánica central del juego. En este diario, nuestro director de diseño explica cómo encontramos el equilibrio entre control y vértigo.",
      "La clave fue separar tres estados (caída, planeo y picado) y dejar que la inercia se conserve entre ellos. El resultado es un sistema en el que la velocidad que ganas cayendo se puede convertir en altura, distancia o daño.",
      "Incluimos vídeos del prototipo original, las curvas de aceleración que usamos y algunos de los momentos más divertidos (y fallidos) de los playtests.",
    ] },
  {id: "velocity-rift-2-4",
    category: "Parches",
    date: "2026-09-17",
    read: "3 min",
    title: "Velocity Rift 2.4: circuito «Anillo de Saturno», modo foto y 120 FPS",
    excerpt: "El circuito más largo del juego, un modo de rendimiento nuevo y más de 80 correcciones.",
    image: velocityRift,
    body: [
      "La actualización 2.4 de Velocity Rift ya está disponible y trae «Anillo de Saturno», el circuito más largo del juego: 14 km alrededor de los anillos del gigante gaseoso, con zonas de gravedad cero.",
      "Además, añadimos modo foto, un nuevo modo de rendimiento a 120 FPS en PS5 y Xbox Series X, y más de 80 correcciones de errores reportados por la comunidad.",
      "Las notas completas del parche están en nuestro Discord. Como siempre, gracias por cada reporte.",
    ] },
  {id: "gamescom-2026",
    category: "Eventos",
    date: "2026-08-31",
    read: "3 min",
    title: "TOTAL DARKNESS, mejor juego de Gamescom 2026",
    excerpt: "Más de 40.000 personas jugaron la demo en Colonia. Y el jurado nos dio el premio gordo.",
    image: communityImg,
    body: [
      "Todavía no nos lo creemos: TOTAL DARKNESS ha ganado el premio al mejor juego de la feria en los Gamescom Awards 2026, tras cinco días de colas en el pabellón 8.",
      "Más de 40.000 personas jugaron la demo de 25 minutos, con la primera visita a Orun y un enfrentamiento en caída libre. Hemos leído cada encuesta y ya estamos aplicando vuestros comentarios.",
      "Gracias a todo el equipo y a cada persona que esperó su turno. Este premio también es vuestro.",
    ] },
  {id: "tokio-semana-4-dias",
    category: "Estudio",
    date: "2026-07-15",
    read: "5 min",
    title: "Abrimos estudio en Tokio y adoptamos la semana de cuatro días",
    excerpt: "Veinte personas nuevas y una política que ahora está firmada por contrato.",
    image: studioImg,
    body: [
      "XLERION crece: abrimos un nuevo estudio en Tokio con 20 personas que trabajarán en entornos y audio de TOTAL DARKNESS, y que liderarán nuestra relación con socios japoneses.",
      "Al mismo tiempo, convertimos en permanente la semana de cuatro días durante los periodos de cierre, tras un piloto de seis meses en el que la productividad y la satisfacción del equipo subieron a la vez.",
      "Creemos que los mejores juegos los hacen equipos descansados. Y ahora lo hemos firmado.",
    ] },
  {id: "hollow-lantern-3m",
    category: "Estudio",
    date: "2026-06-20",
    read: "2 min",
    title: "Hollow Lantern supera los 3 millones de jugadores",
    excerpt: "De proyecto de fin de semana a clásico del género. Y un DLC gratuito en camino.",
    image: hollowLantern,
    body: [
      "Hollow Lantern acaba de superar los tres millones de jugadores en todo el mundo. Para un juego que empezó como el proyecto de fin de semana de dos personas, es algo difícil de creer.",
      "Para celebrarlo, el DLC gratuito «Raíces profundas» llegará este invierno con una zona nueva, dos jefes y un final alternativo.",
      "Gracias por cada farol encendido.",
    ] },
];

/* ── Community, roadmap & events ────────────────────────────── */
export const SOCIALS = [
  {id: "youtube", name: "YouTube", handle: "@xlerion", followers: "1,2 M", href: "https://www.youtube.com" },
  {id: "x", name: "X", handle: "@xleriongames", followers: "860 K", href: "https://x.com" },
  {id: "instagram", name: "Instagram", handle: "@xlerion", followers: "540 K", href: "https://www.instagram.com" },
  {id: "tiktok", name: "TikTok", handle: "@xlerion", followers: "1,1 M", href: "https://www.tiktok.com" },
  {id: "twitch", name: "Twitch", handle: "xlerion", followers: "210 K", href: "https://www.twitch.tv" },
  {id: "reddit", name: "Reddit", handle: "r/xlerion", followers: "95 K", href: "https://www.reddit.com" },
];

export const ROADMAP = [
  {q: "T3 2026", start: "2026-07-01", end: "2026-09-30", game: "Velocity Rift", title: "Temporada 4 · «Anillo de Saturno»", desc: "Circuito nuevo, 6 naves y modo foto." },
  {q: "T4 2026", start: "2026-10-01", end: "2026-12-31", game: "Hollow Lantern", title: "DLC gratuito «Raíces profundas»", desc: "Una zona nueva, 2 jefes y un final alternativo." },
  {q: "T1 2027", start: "2027-01-01", end: "2027-03-31", game: "TOTAL DARKNESS", title: "Beta cerrada", desc: "Inscripciones abiertas desde el boletín." },
  {q: "T2 2027", start: "2027-04-01", end: "2027-06-30", game: "TOTAL DARKNESS", title: "Lanzamiento mundial · 20 de mayo", desc: "PS5, Xbox Series X|S y PC." },
];

export const EVENTS = [
  {id: "tga-2026", name: "The Game Awards 2026", city: "Los Ángeles, EE. UU.", start: "2026-12-10", end: "2026-12-10", desc: "Estreno mundial del tráiler de lanzamiento de TOTAL DARKNESS." },
  {id: "gdc-2027", name: "GDC 2027", city: "San Francisco, EE. UU.", start: "2027-03-15", end: "2027-03-19", desc: "Charla técnica: «Traversal sin pantallas de carga en XLR Engine 4»." },
  {id: "aetherfall-launch", name: "Lanzamiento de TOTAL DARKNESS", city: "Mundial · En directo", start: "2027-05-20", end: "2027-05-20", desc: "Directo de lanzamiento en Twitch y YouTube con todo el equipo." },
  {id: "gamescom-2027", name: "Gamescom 2027", city: "Colonia, Alemania", start: "2027-08-25", end: "2027-08-29", desc: "Primera expansión de TOTAL DARKNESS, jugable · Pabellón 8." },
  {id: "xlerion-cup-2027", name: "XLERION Cup · Finales", city: "Madrid, España", start: "2027-11-13", end: "2027-11-14", desc: "Finales mundiales de Velocity Rift. Entrada gratuita." },
];

/* ── Publishing ─────────────────────────────────────────────── */
export const PUB_STATS = [
  {to: 23, suffix: "", label: "juegos indie publicados" },
  {to: 17, suffix: "", label: "estudios en 11 países" },
  {to: 100, suffix: " %", label: "de tu IP, siempre tuya" },
  {to: 14, suffix: "", label: "idiomas de localización" },
];

export const PUB_TIERS = [
  {name: "Impulso",
    price: "Hasta 150 K€",
    desc: "Para prototipos prometedores que necesitan llegar a un vertical slice.",
    includes: ["Financiación del vertical slice", "Mentoría de diseño y producción", "Playtests con nuestra comunidad", "Prioridad para el programa Órbita"],
    cta: "Solicitar Impulso" },
  {name: "Órbita",
    price: "Hasta 3 M€",
    featured: true,
    desc: "Publishing completo: del vertical slice al lanzamiento, y más allá.",
    includes: ["Financiación completa del desarrollo", "Ports a PlayStation, Xbox y Switch", "QA, certificación y localización a 14 idiomas", "Marketing, PR y presencia en eventos", "Reparto 70/30 a favor del estudio tras recuperar"],
    cta: "Solicitar Órbita" },
  {name: "Co-desarrollo",
    price: "A medida",
    desc: "Trabaja codo con codo con nuestros equipos y nuestra tecnología.",
    includes: ["Acceso a XLR Engine y herramientas", "Equipos de arte, audio y tecnología", "Acuerdos de copropiedad flexibles", "Sin compromiso inicial"],
    cta: "Hablemos" },
];

export const PUB_STEPS = [
  {t: "Envía tu pitch", d: "Un build jugable de 10–20 minutos y un documento breve." },
  {t: "Respuesta en 14 días", d: "Siempre respondemos. Siempre con feedback." },
  {t: "Build y playtest", d: "Lo probamos con jugadores reales y lo hablamos contigo." },
  {t: "Acuerdo y despegue", d: "Términos claros, por escrito, sin letra pequeña." },
];

/* ── Careers ────────────────────────────────────────────────── */
export const PERKS = [
  {title: "Cero crunch", desc: "Por contrato. Y semana de 4 días en los cierres." },
  {title: "Remoto o híbrido", desc: "Desde 14 países o en cualquiera de nuestras 3 sedes." },
  {title: "Royalties compartidos", desc: "El 10 % de los beneficios de cada juego se reparte entre el equipo." },
  {title: "2.000 € en formación", desc: "Cada año, para cursos, conferencias o libros." },
  {title: "Salud integral", desc: "Seguro médico privado y apoyo psicológico." },
  {title: "Biblioteca infinita", desc: "Todos los juegos que quieras, pagados por el estudio." },
];

export const DEPARTMENTS = ["Ingeniería", "Arte", "Diseño", "Producción", "Audio", "QA", "Marketing"];
export const LOCATIONS = ["Colombia", "Remoto"];
export const JOBS = [
  {id: "senior-gameplay-engineer", title: "Senior Gameplay Engineer (C++)", dept: "Ingeniería", location: "Madrid", mode: "Híbrido", project: "TOTAL DARKNESS", level: "Senior", posted: 2 },
  {id: "rendering-engineer", title: "Rendering Engineer", dept: "Ingeniería", location: "Remoto", mode: "Remoto (UE)", project: "XLR Engine", level: "Senior", posted: 5 },
  {id: "online-services-engineer", title: "Online Services Engineer", dept: "Ingeniería", location: "Montréal", mode: "Híbrido", project: "Velocity Rift", level: "Mid", posted: 9 },
  {id: "lead-character-artist", title: "Lead Character Artist", dept: "Arte", location: "Madrid", mode: "Híbrido", project: "TOTAL DARKNESS", level: "Lead", posted: 1 },
  {id: "environment-artist", title: "Environment Artist", dept: "Arte", location: "Tokio", mode: "Presencial", project: "TOTAL DARKNESS", level: "Mid", posted: 12 },
  {id: "technical-animator", title: "Technical Animator", dept: "Arte", location: "Remoto", mode: "Remoto (UE)", project: "TOTAL DARKNESS", level: "Senior", posted: 7 },
  {id: "senior-combat-designer", title: "Senior Combat Designer", dept: "Diseño", location: "Madrid", mode: "Híbrido", project: "TOTAL DARKNESS", level: "Senior", posted: 3 },
  {id: "level-designer", title: "Level Designer", dept: "Diseño", location: "Montréal", mode: "Híbrido", project: "Proyecto NULL", level: "Mid", posted: 15 },
  {id: "narrative-designer", title: "Narrative Designer (ES/EN)", dept: "Diseño", location: "Remoto", mode: "Remoto (UE)", project: "TOTAL DARKNESS", level: "Mid", posted: 6 },
  {id: "producer-publishing", title: "Producer — Publishing", dept: "Producción", location: "Madrid", mode: "Híbrido", project: "XLERION Publishing", level: "Senior", posted: 4 },
  {id: "sound-designer", title: "Sound Designer", dept: "Audio", location: "Tokio", mode: "Híbrido", project: "TOTAL DARKNESS", level: "Mid", posted: 10 },
  {id: "qa-analyst", title: "QA Analyst", dept: "QA", location: "Madrid", mode: "Presencial", project: "Velocity Rift", level: "Junior", posted: 8 },
  {id: "community-manager", title: "Community Manager (ES/EN)", dept: "Marketing", location: "Remoto", mode: "Remoto (UE)", project: "Global", level: "Mid", posted: 2 },
  {id: "brand-marketing-manager", title: "Brand Marketing Manager", dept: "Marketing", location: "Madrid", mode: "Híbrido", project: "TOTAL DARKNESS", level: "Senior", posted: 11 },
];

export const DEPT_COPY = {Ingeniería: {
    about: "Construirás los sistemas que hacen que nuestros mundos se sientan vivos, rápidos y estables en todas las plataformas.",
    tasks: ["Diseñar e implementar sistemas en C++ moderno", "Optimizar el rendimiento en PS5, Xbox Series y PC", "Colaborar a diario con diseño, arte y audio"],
    reqs: ["Experiencia sólida en C++ y depuración de bajo nivel", "Haber lanzado al menos un juego o motor en producción", "Comunicación clara y gusto por el trabajo en equipo"] },
  Arte: {about: "Darás forma visual a mundos que la gente recuerda años después de haberlos jugado.",
    tasks: ["Crear assets de calidad AAA desde el concepto hasta el motor", "Definir estándares y pipelines junto a dirección de arte", "Dar y recibir feedback en revisiones diarias"],
    reqs: ["Portfolio con gran ojo para la forma, el color y la luz", "Dominio de Maya, Blender o ZBrush y Substance 3D", "Experiencia en producción de videojuegos"] },
  Diseño: {about: "Convertirás ideas en mecánicas que se sienten perfectas en el mando.",
    tasks: ["Prototipar, iterar y documentar mecánicas y contenido", "Analizar playtests y métricas para mejorar la experiencia", "Trabajar codo con codo con ingeniería y arte"],
    reqs: ["Experiencia diseñando sistemas o niveles en juegos lanzados", "Capacidad para prototipar en motor o con scripting", "Pasión por explicar el porqué de cada decisión"] },
  Producción: {about: "Harás que equipos brillantes trabajen al ritmo correcto, sin crunch y con objetivos claros.",
    tasks: ["Planificar hitos, presupuestos y dependencias", "Coordinar estudios externos y socios de plataforma", "Proteger el foco y el bienestar del equipo"],
    reqs: ["Experiencia como productor/a en videojuegos", "Conocimiento de metodologías ágiles", "Inglés fluido"] },
  Audio: {about: "Harás que cada caída, cada golpe y cada silencio suenen exactamente como deben.",
    tasks: ["Diseñar e implementar efectos de sonido en Wwise", "Colaborar con composición en música adaptativa", "Grabar foley y sesiones de campo"],
    reqs: ["Portfolio de diseño sonoro para juegos", "Dominio de Wwise o FMOD y de un DAW profesional", "Oído exigente y criterio narrativo"] },
  QA: {about: "Serás la primera persona en jugar cada versión y la última defensa antes de que llegue a los jugadores.",
    tasks: ["Diseñar y ejecutar planes de prueba", "Documentar bugs con precisión y reproducibilidad", "Validar parches y requisitos de certificación"],
    reqs: ["Pasión por los videojuegos y atención extrema al detalle", "Experiencia con Jira o herramientas similares", "Valorable: certificación de consolas"] },
  Marketing: {about: "Contarás al mundo lo que hacemos, con la misma calidad con la que lo hacemos.",
    tasks: ["Diseñar campañas y calendarios de lanzamiento", "Trabajar con creadores, prensa y plataformas", "Medir, aprender y optimizar cada acción"],
    reqs: ["Experiencia en marketing de videojuegos o entretenimiento", "Criterio creativo y orientación a datos", "Español e inglés profesionales"] } };

export const OFFICES = [
  {city: "Cundinamarca", role: "Base de operaciones", tz: "America/Bogota", people: null, address: "Cundinamarca, Colombia" },
  {city: "Remoto", role: "Colaboración global", tz: "UTC", people: null, address: "Equipo distribuido" },
];

/* ── Press ──────────────────────────────────────────────────── */
export const FACTS = [
  ["Base", "Cundinamarca, Colombia"],
  ["Enfoque", "DeepTech · Videojuegos · Experiencias interactivas"],
  ["Modelo", "Estudio independiente"],
  ["Juegos", "4 lanzados · 2 en desarrollo"],
  ["Jugadores", "Más de 12 millones"],
  ["Tecnología", "XLR Engine (propietario)"],
  ["Contacto de prensa", "press@xlerion.com.co"],
];

export const BRAND_COLORS = [
  {name: "Volt", hex: "#00e9fa", cls: "bg-[#00e9fa] text-[#0c0c0e]" },
  {name: "Void", hex: "#0A0A0B", cls: "bg-[#0a0a0b] text-[#f1f0ea]" },
  {name: "Paper", hex: "#F1F0EA", cls: "bg-[#f1f0ea] text-[#0c0c0e] border border-black/10" },
  {name: "Violeta", hex: "#7B5CFF", cls: "bg-[#7b5cff] text-white" },
];

/* ── FAQ ────────────────────────────────────────────────────── */
export const FAQ = [
  {group: "Juegos y plataformas",
    items: [
      { q: "¿Cuándo sale TOTAL DARKNESS?", a: "El 20 de mayo de 2027 en PlayStation 5, Xbox Series X|S y PC (Steam y Epic Games Store). La beta cerrada empezará en el primer trimestre de 2027." },
      {q: "¿Habrá versión para Nintendo Switch 2?", a: "Ahora mismo nos centramos en las plataformas anunciadas. Si eso cambia, lo contaremos primero en el boletín y en Discord." },
      {q: "¿Tienen juego cruzado y progreso compartido?", a: "Velocity Rift tiene juego cruzado completo entre todas las plataformas. TOTAL DARKNESS tendrá progreso cruzado y cooperativo entre plataformas desde el lanzamiento." },
    ] },
  {group: "Compras y ediciones",
    items: [
      { q: "¿Qué incluye la reserva de TOTAL DARKNESS?", a: "Todas las ediciones incluyen el planeador «Ala de Ceniza». La Deluxe y la Coleccionista añaden 72 horas de acceso anticipado y el pase de expansión." },
      {q: "¿Puedo mejorar de la edición Estándar a la Deluxe?", a: "Sí. Habrá un paquete de mejora en todas las tiendas digitales por la diferencia de precio." },
    ] },
  {group: "Soporte",
    items: [
      { q: "Tengo un problema técnico, ¿dónde pido ayuda?", a: "Escríbenos a support@xlerion.com.co o usa el formulario de contacto eligiendo «Soporte». Respondemos en menos de 48 horas, normalmente el mismo día." },
      {q: "¿Cómo informo de un bug o de una vulnerabilidad?", a: "Los bugs, desde el formulario de soporte. Las vulnerabilidades, a security@xlerion.com.co: tenemos un programa de recompensas de hasta 10.000 €." },
    ] },
  {group: "Carreras",
    items: [
      { q: "¿Contratáis en remoto?", a: "Sí. Contratamos en remoto en la Unión Europea, Reino Unido, Canadá y Japón, además de colaborar con talento remoto según el proyecto." },
      {q: "¿Cómo es el proceso de selección?", a: "Cuatro pasos en tres o cuatro semanas: llamada inicial, entrevista con el equipo, prueba práctica remunerada y conversación final. Siempre damos feedback." },
    ] },
  {group: "Publishing",
    items: [
      { q: "¿Qué buscáis en un pitch?", a: "Un build jugable de 10 a 20 minutos, una idea clara de qué hace especial a tu juego y un equipo con ganas de terminarlo. No necesitas un tráiler perfecto." },
      {q: "¿Me quedo con la propiedad intelectual?", a: "Siempre. Tu IP es tuya al 100 %. Nosotros solo licenciamos los derechos de publicación durante el periodo acordado." },
    ] },
];

/* ── Contact ────────────────────────────────────────────────── */
export const CONTACT_TOPICS = [
  {id: "negocios", label: "Negocios" },
  {id: "prensa", label: "Prensa" },
  {id: "publishing", label: "Publishing" },
  {id: "soporte", label: "Soporte" },
  {id: "creadores", label: "Creadores" },
  {id: "otro", label: "Otro" },
];

export const CONTACT_EMAILS = [
  {label: "Negocios", email: "business@xlerion.com.co" },
  {label: "Prensa", email: "press@xlerion.com.co" },
  {label: "Publishing", email: "pitch@xlerion.com.co" },
  {label: "Soporte", email: "support@xlerion.com.co" },
];

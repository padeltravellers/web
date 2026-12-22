// Padel Travellers — Datos por destino
// Fotos: catálogo Drive PT (Fotos web + Bali Oriol). 106 fotos disponibles.

import { trips2027 as bali2026, faqs, included, notIncluded } from "./content";

export type DayTag = "padel" | "cultura" | "naturaleza" | "playa" | "libre" | "social";

export interface ItineraryDay {
  day: number;
  weekday: string;
  title: string;
  subtitle: string;
  description: string;
  tags: DayTag[];
  photo: string;
  photos?: string[]; // optional carousel
  highlights: string[];
}

export type ExperienceGroup = "padel" | "turismo" | "actividades";

export interface Experience {
  slug: string;
  title: string;
  short: string;
  text: string;
  photos: string[];
  group: ExperienceGroup;
}

export interface Destination {
  slug: string;
  name: string;
  status: "open" | "info" | "comingsoon" | "draft"; // info = programa publicado, sin reserva online todavía
  shortPitch: string;
  cardTagline: string;   // línea corta para la tarjeta de "Nuestros destinos" (home)
  description: string;
  hero: string;
  heroAlt: string;
  duration: string;
  groupSize: string;
  basePrice: string;
  solo: string;
  deposit: string;
  trips: typeof bali2026;
  highlights: { icon: string; title: string; text: string }[];
  experiences: Experience[];
  itinerary: ItineraryDay[];
  gallery: string[]; // fotos sueltas para galería
  weather?: string;
  gettingThere?: string;
  faqs: typeof faqs;
  included: typeof included;
  notIncluded: typeof notIncluded;
}

// === BALI EXPERIENCES con grupos (Pádel / Turismo / Actividades) ===
const baliExperiences: Experience[] = [
  // ===== PÁDEL =====
  {
    slug: "club-bali",
    title: "Bali Padel Academy",
    short: "Tu club durante el viaje",
    text:
      "Club premium con 7 pistas cubiertas de clase mundial, entre los arrozales de Canggu. Pista central con grada para 200 espectadores, sauna de vapor, baño de hielo y piscina infinita con vistas a los arrozales.",
    photos: [
      "/photos/extra/bpa/aerial.jpg",
      "/photos/extra/bpa/piscina-atardecer.jpg",
      "/photos/extra/bpa/piscina-arrozales.jpg",
    ],
    group: "padel",
  },
  {
    slug: "partidos",
    title: "Partidos y americanas",
    short: "4 partidos de 1,5 h con el grupo",
    text:
      "Cuatro partidos de hora y media entre los miembros del grupo. Montamos americanas y vamos rotando parejas para que los partidos estén igualados, y al final del viaje os conocéis todos. Da igual si vienes con tu pareja habitual o si vienes solo: aquí siempre se juega.",
    photos: [
      "/photos/bali/partidos/1.jpg",
      "/photos/bali/partidos/2.jpg",
      "/photos/extra/padel-action/1.jpg",
    ],
    group: "padel",
  },
  {
    slug: "clases",
    title: "Clases adaptadas a tu nivel",
    short: "2 h semanales de clase",
    text:
      "Entrenamientos en grupo en Bali Padel Academy, con un máximo de 4 jugadores por clase: dos horas semanales para trabajar técnica, posicionamiento y juego en pareja. Sin presión: el ritmo lo pones tú.",
    photos: [
      "/photos/bali/entrenos/1.jpg",
      "/photos/extra/bpa/1.jpg",
      "/photos/extra/padel-action/2.jpg",
    ],
    group: "padel",
  },
  // ===== TURISMO =====
  {
    slug: "ubud",
    title: "Ubud — Corazón cultural",
    short: "Templo Tirta Empul, terrazas de arroz, Palacio Real y Mercado",
    text:
      "Día en Ubud, centro cultural y artístico de Bali. Templo de Purificación (ritual en piscinas sagradas), campos de arroz de Tegallalang, Palacio Real y el Mercado de Arte Tradicional con tiempo libre para souvenirs.",
    photos: [
      "/photos/bali/ubud/1.jpg",
      "/photos/bali/ubud/2.jpg",
      "/photos/bali/ubud/3.jpg",
      "/photos/bali/ubud/4.jpg",
      "/photos/extra/arrozales/1.jpg",
      "/photos/extra/arrozales/2.jpg",
      "/photos/extra/mercado/1.jpg",
      "/photos/extra/mercado/2.jpg",
    ],
    group: "turismo",
  },
  {
    slug: "uluwatu",
    title: "Uluwatu — Acantilados del sur",
    short: "Playa, acantilados y el templo Pura Luhur",
    text:
      "Uluwatu es famoso por sus impresionantes acantilados, su templo y sus olas desafiantes. Mañana de playa, comida con vistas a los surfistas, paseo por el templo y puesta de sol en Jimbaran de regreso a Canggu.",
    photos: [
      "/photos/bali/uluwatu/1.jpg",
      "/photos/bali/uluwatu/2.jpg",
      "/photos/bali/uluwatu/3.jpg",
      "/photos/extra/atardecer/1.jpg",
      "/photos/extra/atardecer/2.jpg",
    ],
    group: "turismo",
  },
  {
    slug: "amed",
    title: "Amed — Bali Este",
    short: "Pura Lempuyang (Puertas del Cielo) + snorkel",
    text:
      "Hacia el este: Pura Lempuyang, una de las Puertas del Cielo más fotografiadas de Bali, con vistas al volcán Agung. Ruta de miradores y bajada a Amed, costa de arena negra volcánica, snorkel sobre arrecifes de coral.",
    photos: [
      "/photos/bali/amed/1.jpg",
      "/photos/bali/amed/2.jpg",
      "/photos/bali/amed/3.jpg",
      "/photos/bali/amed/4.jpg",
      "/photos/extra/playa/1.jpg",
      "/photos/extra/playa/2.jpg",
    ],
    group: "turismo",
  },
  {
    slug: "ubud-norte",
    title: "Ubud Norte — Naturaleza pura",
    short: "Templo Pura Ulun Danu, cascada y Jatiluwih",
    text:
      "Día en la zona oeste y norte. Templo Pura Ulun Danu Bratan flotando sobre el lago, cascada en Tabanan con piscina natural, y arrozales de Jatiluwih, Patrimonio de la Humanidad por la UNESCO.",
    photos: [
      "/photos/bali/ubud-norte/1.jpg",
      "/photos/bali/ubud-norte/2.jpg",
      "/photos/bali/ubud-norte/3.jpg",
      "/photos/extra/arrozales/3.jpg",
      "/photos/extra/arrozales/4.jpg",
    ],
    group: "turismo",
  },
  {
    slug: "tanah-lot",
    title: "Tanah Lot",
    short: "El templo sobre la roca en el mar",
    text:
      "Tierra en el Mar en idioma balinés. Templo sobre una gran roca rodeada por el océano: con marea baja se accede, con marea alta parece flotar. Uno de los lugares más fotografiados de Bali y peregrinación local.",
    photos: [
      "/photos/bali/tanah-lot/1.jpg",
      "/photos/bali/tanah-lot/2.jpg",
      "/photos/bali/tanah-lot/3.jpg",
      "/photos/extra/templos/1.jpg",
    ],
    group: "turismo",
  },
  {
    slug: "taman-ayun",
    title: "Taman Ayun",
    short: "Templo real declarado Patrimonio de la Humanidad",
    text:
      "Construido en el siglo XVII por la dinastía real de Mengwi, destaca por su diseño armonioso que fusiona arquitectura balinesa tradicional con un extenso jardín rodeado de canales de agua.",
    photos: [
      "/photos/bali/taman-ayun/1.jpg",
      "/photos/bali/taman-ayun/2.jpg",
      "/photos/bali/taman-ayun/3.jpg",
      "/photos/extra/templos/2.jpg",
    ],
    group: "turismo",
  },

  // ===== ACTIVIDADES =====
  {
    slug: "surf",
    title: "Clase de surf",
    short: "Dos horas con instructor experimentado",
    text:
      "Las playas de Bali ofrecen algunas de las mejores olas del mundo. Reservamos una tarde para clases de surf de dos horas con instructor que adaptará la sesión a tu nivel. Terminamos con el atardecer en la misma playa.",
    photos: [
      "/photos/bali/surf/1.jpg",
      "/photos/bali/surf/2.jpg",
      "/photos/extra/surf-extra/1.jpg",
      "/photos/extra/surf-extra/2.jpg",
      "/photos/extra/surf-extra/3.jpg",
    ],
    group: "actividades",
  },
  {
    slug: "cafe",
    title: "Plantación de café",
    short: "Cata del famoso café Luwak",
    text:
      "Visita inmersiva a una plantación tradicional. Descubrirás el proceso del Luwak, uno de los cafés más exclusivos del mundo, cata de robusta y tés balineses, y vistas a los campos y el entorno natural.",
    photos: [
      "/photos/bali/cafe/1.jpg",
      "/photos/bali/cafe/2.jpg",
    ],
    group: "actividades",
  },
  {
    slug: "nusa-penida",
    title: "Nusa Penida (día libre)",
    short: "Angel's Billabong, Kelingking Beach, Crystal Bay",
    text:
      "Isla de ensueño a 40 minutos en ferry. Angel's Billabong (piscina natural entre acantilados), Broken Beach, Kelingking Beach (acantilado con forma de dinosaurio) y Crystal Bay para nadar o hacer snorkel.",
    photos: [
      "/photos/nusa-penida/1.jpg",
      "/photos/nusa-penida/2.jpg",
      "/photos/nusa-penida/3.jpg",
    ],
    group: "actividades",
  },
];

// === BALI ITINERARY — 14 días (13 noches) PT 2027 ===
const baliItinerary: ItineraryDay[] = [
  {
    day: 1,
    weekday: "Día 1",
    title: "Llegada a Bali",
    subtitle: "Aeropuerto, traslado al hotel y bienvenida",
    description:
      "**¡Bienvenido a Bali!**\n\nAterrizas en el aeropuerto de Denpasar y te recogemos con **transporte privado incluido** para llevarte al hotel en **Canggu**, tu hogar durante todo el viaje. Los vuelos no están incluidos, así que eliges con total libertad horario, aerolínea y aeropuerto de salida.\n\nTarde para deshacer maletas, refrescarte y adaptarte al cambio horario. Después, **bienvenida con el grupo y presentación del coordinador**.\n\n**¡Que empiece la aventura!**",
    tags: ["social", "libre"],
    photo: "/photos/villa/1.jpg",
    highlights: [],
  },
  {
    day: 2,
    weekday: "Día 2",
    title: "Partido de pádel y Templo Tanah Lot",
    subtitle: "Introducción al viaje, primer partido en BPA y templo del atardecer",
    description:
      "**Primer día y primer partido.**\n\nPor la mañana, introducción al viaje y traslado a **Bali Padel Academy** para el **primer partido por niveles**: conoces el club, las pistas y al grupo. Comemos en **Bandeja**, el restaurante del club.\n\nPor la tarde, **Tanah Lot**, «Tierra en el Mar» en balinés: un templo alzado sobre una gran roca rodeada por el océano que, con marea alta, parece flotar sobre las olas.\n\n**Atardecer con el templo en silueta**, uno de los lugares más fotografiados de Bali.",
    tags: ["padel", "cultura"],
    photo: "/photos/bali/tanah-lot/1.jpg",
    highlights: [],
  },
  {
    day: 3,
    weekday: "Día 3",
    title: "Ubud",
    subtitle: "Templo de purificación, arrozales y palacio real",
    description:
      "**Un día entero en el corazón cultural de Bali.**\n\nEmpezamos en uno de los **templos más sagrados** de la isla, donde quien quiera puede vivir el **ritual balinés de purificación** sumergiéndose en las aguas que brotan de sus fuentes naturales.\n\nDespués, las **terrazas de arroz de Tegallalang**, uno de los paisajes más icónicos de Bali, y el **Palacio Real de Ubud**, hogar histórico de la familia real.\n\nCerramos con tiempo libre en el **Mercado de Arte Tradicional** («Pasar Seni Ubud») para llevarte algún recuerdo.",
    tags: ["cultura", "naturaleza"],
    photo: "/photos/extra/arrozales/1.jpg",
    highlights: [],
  },
  {
    day: 4,
    weekday: "Día 4",
    title: "Clase de pádel y clase de surf",
    subtitle: "Mañana en BPA, tarde en las olas de Canggu",
    description:
      "**Pádel por la mañana, olas por la tarde.**\n\nPrimera **clase de pádel en BPA** para trabajar técnica y posicionamiento. Descanso y comida en el club.\n\nPor la tarde, **clase de surf en Canggu**, una de las mejores playas del mundo para iniciarse: **2 horas con instructor** que adapta la sesión a tu nivel, con **tabla y traje incluidos**.\n\n**Terminamos en la misma playa viendo la puesta de sol.**",
    tags: ["padel", "playa", "naturaleza"],
    photo: "/photos/bali/surf/1.jpg",
    highlights: [],
  },
  {
    day: 5,
    weekday: "Día 5",
    title: "Uluwatu",
    subtitle: "Playas, templo y atardecer",
    description:
      "**Acantilados, playas de arena blanca y uno de los mejores atardeceres de la isla.**\n\nBajamos al sur de Bali. Mañana de playa con **baño en aguas cristalinas** y comida en la zona de acantilados, viendo a los **mejores surfistas** desafiar las olas.\n\nPor la tarde, paseo por el **templo de Pura Luhur Uluwatu**, en lo alto del acantilado y con vistas espectaculares al océano Índico.\n\nDe vuelta a Canggu, última parada en la playa de **Jimbaran** para ver **uno de los atardeceres más impresionantes de Bali**.",
    tags: ["playa", "cultura"],
    photo: "/photos/bali/uluwatu/1.jpg",
    highlights: [],
  },
  {
    day: 6,
    weekday: "Día 6",
    title: "Partido de pádel y tarde libre",
    subtitle: "Pádel por la mañana, tarde a tu ritmo",
    description:
      "**Pádel por la mañana y tarde a tu ritmo.**\n\n**Partido por niveles en BPA**, descanso y comida en el club.\n\nLa tarde es tuya: **spa balinés, yoga, otra ronda de surf, beach club** frente al mar o **pádel libre** con jugadores internacionales del club.\n\nEl coordinador te recomienda planes según lo que te apetezca.",
    tags: ["padel", "libre"],
    photo: "/photos/bali/entrenos/3.jpg",
    highlights: [],
  },
  {
    day: 7,
    weekday: "Día 7",
    title: "Día libre – El plan lo eliges tú",
    subtitle: "Isla de ensueño a 40 minutos en ferry",
    description:
      "**Excursión a Nusa Penida, la isla de las postales.**\n\nSalimos temprano en **ferry desde el puerto de Sanur**. Al llegar, un **conductor local** nos lleva por los rincones más bonitos de la isla.\n\n**Angel's Billabong**, una piscina natural de agua turquesa entre acantilados. **Broken Beach**, una bahía con un espectacular arco de roca abierto al océano. **Kelingking Beach**, la playa más fotografiada de Instagram, con su acantilado en forma de dinosaurio. Y **Crystal Bay**, para nadar, hacer snorkel o simplemente relajarte.\n\n**A las 17:00 h, ferry de vuelta a Bali.**",
    tags: ["playa", "naturaleza"],
    photo: "/photos/nusa-penida/1.jpg",
    highlights: [],
  },
  {
    day: 8,
    weekday: "Día 8",
    title: "Día libre – El plan lo eliges tú",
    subtitle: "Domingo libre: Nusa Penida o quads y Cretya",
    description:
      "**Domingo libre: tú eliges el plan.**\n\nPuedes **alargar Nusa Penida** un segundo día o apuntarte a la aventura en **quad por los arrozales de Ubud** y rematar en las **piscinas infinitas de Cretya**.\n\nY si prefieres ir a tu aire, Bali tiene mil planes: **playa, spa balinés, surf, beach club** o pádel libre en el club.\n\nEl coordinador te ayuda con lo que elijas.",
    tags: ["libre", "naturaleza"],
    photo: "/photos/extra/la-brisa/5.jpg",
    highlights: [],
  },
  {
    day: 9,
    weekday: "Día 9",
    title: "Partido de pádel, Templo Taman Ayun y Plantación de café",
    subtitle: "Mañana en BPA, tarde cultural",
    description:
      "**Pádel, templo real y café balinés.**\n\nPor la mañana, **partido en BPA** con el grupo y comida en el club.\n\nPor la tarde, el **templo de Taman Ayun**, construido en el siglo XVII por la dinastía real de Mengwi y **Patrimonio de la Humanidad por la UNESCO**, rodeado de jardines y canales que crean un ambiente sereno.\n\nTerminamos en una **plantación tradicional de café**: descubres el proceso del famoso **café Luwak** y haces una **cata de cafés y tés balineses** con vistas a los campos.",
    tags: ["padel", "cultura"],
    photo: "/photos/bali/taman-ayun/3.jpg",
    highlights: [],
  },
  {
    day: 10,
    weekday: "Día 10",
    title: "Ubud Norte",
    subtitle: "Pura Ulun Danu, cascada y Jatiluwih",
    description:
      "**Templos, cascadas y arrozales en el norte de Bali.**\n\nVisitamos **Pura Ulun Danu Bratan**, templo del siglo XVII dedicado a Dewi Danu, la diosa del agua, que **parece flotar sobre el lago** cuando sube el nivel del agua.\n\nDespués, caminata entre vegetación y puentes hasta una **cascada en Tabanan**, con **baño en la piscina natural** de su base.\n\nY para cerrar, los **arrozales de Jatiluwih**, Patrimonio de la Humanidad por la UNESCO, con su sistema de riego tradicional «subak» y el volcán Batukaru al fondo.",
    tags: ["cultura", "naturaleza"],
    photo: "/photos/bali/ubud-norte/1.jpg",
    highlights: [],
  },
  {
    day: 11,
    weekday: "Día 11",
    title: "Clase de pádel y tarde libre",
    subtitle: "Mañana en BPA, tarde a tu ritmo",
    description:
      "**Segunda clase de pádel y tarde de desconexión.**\n\n**Clase en BPA**, descanso y comida en el club.\n\nTarde libre para lo que más te apetezca: **spa, masaje balinés, yoga**, scooter por la costa, mercados, cafés de especialidad o simplemente **piscina y desconexión**.",
    tags: ["padel", "libre"],
    photo: "/photos/bali/entrenos/1.jpg",
    highlights: [],
  },
  {
    day: 12,
    weekday: "Día 12",
    title: "Amed",
    subtitle: "Puertas del Cielo y snorkel en Amed",
    description:
      "**Las Puertas del Cielo y snorkel en el este de Bali.**\n\nEmpezamos en **Pura Lempuyang**, uno de los templos más antiguos y sagrados de la isla, famoso por sus **«Puertas del Cielo»** con el **volcán Agung** enmarcado al fondo.\n\nRuta panorámica de miradores y llegada a **Amed**, pueblo costero de arena negra volcánica y ambiente relajado, donde hacemos **snorkel sobre los arrecifes de coral**.\n\nOpcional: **submarinismo** con centros locales (coste aparte y sujeto a disponibilidad).",
    tags: ["cultura", "playa", "naturaleza"],
    photo: "/photos/bali/amed/1.jpg",
    highlights: [],
  },
  {
    day: 13,
    weekday: "Día 13",
    title: "Último partido y tarde libre",
    subtitle: "Cierre del viaje con el grupo",
    description:
      "**Último partido y tarde libre.**\n\n**Cuarto y último partido en BPA** por niveles con tu pareja, comida en el club y tarde libre para descansar o aprovechar la isla.\n\nPor la noche, **cena de despedida del grupo** en un restaurante especial: brindis, fotos, recuerdos y el cierre de dos semanas inolvidables.",
    tags: ["padel", "social"],
    photo: "/photos/bali/partidos/1.jpg",
    highlights: [],
  },
  {
    day: 14,
    weekday: "Día 14",
    title: "Regreso a casa",
    subtitle: "Hasta la próxima",
    description:
      "**Hasta la próxima, Bali.**\n\n**Traslado privado al aeropuerto** según el horario de tu vuelo de regreso. El coordinador organiza los traslados para que cada uno salga a su hora.\n\nMuchos aprovechan para **alargar la estancia** unos días o combinar Bali con otro destino. Si te quieres quedar más tiempo, **te ayudamos con cualquier reserva extra**.",
    tags: ["libre"],
    photo: "/photos/extra/atardecer/6.jpg",
    highlights: [],
  },
];

const baliHighlights = [
  { icon: "🎾", title: "Pádel en BPA", text: "Club Bali Padel Academy: pistas premium, comunidad local, partidos y clases." },
  { icon: "🏝", title: "Actividades incluidas", text: "Templos, mercados, arrozales, cascada, clase de surf, snorkel y plantación de café." },
  { icon: "🍜", title: "Cultura real, no postal", text: "Vamos a los sitios donde van los locales, no donde van los turistas." },
  { icon: "🧭", title: "Coordinador local", text: "Un coordinador balinés que juega al pádel vive el viaje con el grupo. Y el equipo español PT, que también vive en Bali, de apoyo." },
];

const baliGallery = [
  "/photos/extra/atardecer/1.jpg",
  "/photos/extra/arrozales/1.jpg",
  "/photos/extra/bpa/1.jpg",
  "/photos/extra/padel-action/1.jpg",
  "/photos/bali/uluwatu/1.jpg",
  "/photos/extra/playa/1.jpg",
  "/photos/extra/la-brisa/1.jpg",
  "/photos/bali/ubud/1.jpg",
  "/photos/extra/comida/1.jpg",
  "/photos/extra/atardecer/2.jpg",
  "/photos/bali/tanah-lot/1.jpg",
  "/photos/extra/padel-action/2.jpg",
  "/photos/extra/arrozales/2.jpg",
  "/photos/extra/playa/2.jpg",
  "/photos/villa/1.jpg",
  "/photos/extra/atardecer/3.jpg",
];


// === INDONESIA 2027 (Rev1 30-nov; 8-dic: Gili T en lugar de Komodo; precios por salida 8-dic; 14-dic: empieza en Yakarta, 15 días / 14 noches). ===
const R = "/photos/indonesia/ruta";
export const indonesiaTrips2027 = [
  { n: 1, range: "25 julio – 8 agosto", month: "Julio", shared: "1.850 €", privada: "2.250 €", days: 15 },
  { n: 2, range: "12 – 26 septiembre", month: "Septiembre", shared: "1.675 €", privada: "1.975 €", days: 15 },
];

export const indonesiaStops: { region: string; days: string; text: string; spots: Experience[] }[] = [
  {
    region: "Java",
    days: "6 días",
    text: "Llegada a Yakarta, templos milenarios, el palacio del sultán y el amanecer sobre el volcán Bromo.",
    spots: [
      { slug: "borobudur", group: "turismo", title: "Borobudur, Mendut y Pawon", short: "Patrimonio de la Humanidad", text: "El templo budista más grande del mundo: nueve plataformas, más de 2.600 relieves y unas 500 estatuas de Buda, con los volcanes del valle de fondo. Junto a él, los pequeños templos de Mendut y Pawon.", photos: ["/photos/indonesia/spots/yogyakarta.jpg", `${R}/borobudur.jpg`] },
      { slug: "yogyakarta", group: "turismo", title: "Kraton, Taman Sari y Prambanan", short: "El corazón de Yogyakarta", text: "El palacio donde aún vive el sultán, su antiguo castillo de agua con piscinas y una mezquita subterránea, y Prambanan, el mayor conjunto de templos hindúes de Indonesia, con torres de casi 50 metros.", photos: [`${R}/prambanan.jpg`, `${R}/taman-sari.jpg`] },
      { slug: "bromo", group: "actividades", title: "Amanecer en el Bromo", short: "Jeep 4x4 y guía local", text: "Subimos en jeep al mirador de Penanjakan para ver amanecer sobre la caldera del Tengger, con el Bromo humeante en el centro y el Semeru al fondo. Después, el mar de arena y el borde del cráter.", photos: [`${R}/bromo-aerea.jpg`, `${R}/bromo-humo.jpg`, `${R}/bromo-crater.jpg`] },
    ],
  },
  {
    region: "Lombok",
    days: "6 días",
    text: "La isla vecina de Bali, con el mismo encanto y mucha menos gente. Nuestra base es Kuta, en la costa sur.",
    spots: [
      { slug: "sur-lombok", group: "turismo", title: "Selong Belanak y Lancing", short: "El Lombok más salvaje", text: "Una bahía amplia de aguas tranquilas, perfecta para bañarse o probar el surf, y una playa salvaje y poco conocida para desconectar. Comida en un warung local y, por la tarde, pádel.", photos: [`${R}/selong-belanak.jpg`, `${R}/lombok-sur-aerea.jpg`] },
      { slug: "secret-gili", group: "actividades", title: "Secret Gili", short: "Islas, snorkel y atardecer", text: "Un día saltando en barca entre pequeñas islas de arena blanca que pocos viajeros conocen, con snorkel entre corales y una cena frente al mar viendo la puesta de sol.", photos: [`${R}/secret-gili.jpg`, `${R}/playa-turquesa.jpg`] },
      { slug: "tetebatu", group: "turismo", title: "Tetebatu y Benang Kelambu", short: "Arrozales y cascadas", text: "Paseo entre arrozales en terrazas a los pies del volcán Rinjani hasta cascadas escondidas en la jungla, y Benang Kelambu, donde el agua cae en decenas de hilos finos como una cortina.", photos: [`${R}/benang-kelambu.jpg`, `${R}/tetebatu-arrozales.jpg`, `${R}/tetebatu-cascada.jpg`] },
      { slug: "tanjung-aan", group: "turismo", title: "Tanjung Aan y Merese", short: "Playa, pádel y atardecer", text: "Una de las playas más bonitas de Lombok, de arena fina y agua turquesa entre colinas verdes. Al lado, la colina de Merese, uno de los mejores miradores de la isla para ver el atardecer.", photos: [`${R}/tanjung-aan.jpg`, `${R}/merese.jpg`] },
    ],
  },
  {
    region: "Gili T",
    days: "3 días",
    text: "Terminamos el viaje en Gili Trawangan, una pequeña isla sin coches frente a la costa de Lombok, con pádel, playa y atardeceres.",
    spots: [
      { slug: "gili-padel", group: "actividades", title: "Pádel, playa y atardecer", short: "Llegada a la isla", text: "Cruzamos en barco a Gili Trawangan y pasamos el día entre pádel y playa. Al caer el sol, atardecer frente al mar con el volcán Agung de Bali en el horizonte.", photos: [`${R}/gili-aerea.jpg`, `${R}/gili-columpio.jpg`, `${R}/gili-playa.jpg`] },
      { slug: "gili-snorkel", group: "actividades", title: "Snorkel entre tortugas", short: "Arrecifes y agua turquesa", text: "Las aguas de las Gili son famosas por sus tortugas marinas. Snorkel entre corales y peces de colores a pocos metros de la orilla.", photos: [`${R}/gili-tortuga.jpg`, `${R}/gili-aerea2.jpg`] },
      { slug: "gili-bici", group: "actividades", title: "En bici por la isla", short: "Sin coches ni motos", text: "Gili Trawangan se recorre en bici: caminos de arena, playas tranquilas y pequeños cafés. Y para cerrar, el último atardecer todos juntos.", photos: [`${R}/gili-atardecer.jpg`, `${R}/gili-playa.jpg`] },
    ],
  },
];

const indonesiaItinerary: ItineraryDay[] = [
  { day: 1, weekday: "", subtitle: "Java", title: "Llegada a Yakarta", tags: ["social"], photo: "/photos/indonesia/hoteles/yakarta-lobby.jpg", highlights: [], description: "Llegada a **Yakarta**, donde el coordinador os da la bienvenida. Noche en el **FM7 Resort Hotel**, un 4 estrellas junto al aeropuerto, para descansar del viaje." },
  { day: 2, weekday: "", subtitle: "Java", title: "Vuelo a Yogyakarta y paseo por la ciudad", tags: ["cultura", "social"], photo: `${R}/taman-sari.jpg`, highlights: [], description: "A primera hora volamos juntos a **Yogyakarta** y nos instalamos en el hotel. Día tranquilo para conocer la ciudad más cultural de Java paseando, con su batik, su arte y su vida callejera.\n\nPrimera cena con el grupo y a descansar." },
  { day: 3, weekday: "", subtitle: "Java", title: "Borobudur, Mendut y Pawon", tags: ["cultura"], photo: "/photos/indonesia/spots/yogyakarta.jpg", highlights: [], description: "Visitamos **Borobudur**, el templo budista más grande del mundo y Patrimonio de la Humanidad, con sus 2.600 relieves y unas 500 estatuas de Buda. Completamos el conjunto sagrado con los templos de **Mendut** y **Pawon**.\n\nPor la tarde, de vuelta en Yogyakarta, paseo por **Malioboro**, su calle más animada." },
  { day: 4, weekday: "", subtitle: "Java", title: "Kraton, Taman Sari y Prambanan", tags: ["cultura"], photo: `${R}/prambanan.jpg`, highlights: [], description: "Recorremos el **Kraton**, el palacio donde aún vive el sultán, y **Taman Sari**, su antiguo castillo de agua. Después de comer, **Prambanan**, el mayor complejo de templos hindúes de Indonesia, con torres de casi 50 metros.\n\nAl caer la tarde, regreso al hotel." },
  { day: 5, weekday: "", subtitle: "Java", title: "Ruta hacia el Bromo", tags: ["naturaleza"], photo: `${R}/bromo-humo.jpg`, highlights: [], description: "Salimos de Yogyakarta en van privada, con paradas para comer y tomar un café. Por la tarde llegamos a nuestro hotel en **Cemoro Lawang**, en las faldas del Bromo y rodeado de montañas.\n\nCena tranquila y a descansar para el día siguiente." },
  { day: 6, weekday: "", subtitle: "Java", title: "Amanecer en el Bromo y Surabaya", tags: ["naturaleza"], photo: `${R}/bromo-aerea.jpg`, highlights: [], description: "Subimos en **jeep 4x4 con guía local** al mirador de **Penanjakan** para ver amanecer sobre la caldera del Tengger. Después cruzamos el **mar de arena** y subimos a pie hasta el borde del cráter.\n\nDesayuno en el hotel y, a media mañana, traslado a **Surabaya**, donde pasamos la noche." },
  { day: 7, weekday: "", subtitle: "Lombok", title: "Vuelo a Lombok, beach club y pádel", tags: ["padel", "playa"], photo: `${R}/lombok-sur-aerea.jpg`, highlights: [], description: "Volamos a **Lombok** y nos instalamos en **Kuta**, nuestra base en la costa sur durante 6 noches. Descanso en un beach club y primera tarde de **pádel** con el grupo en **Padel La Reunion**." },
  { day: 8, weekday: "", subtitle: "Lombok", title: "Selong Belanak, Lancing y pádel", tags: ["playa", "padel"], photo: `${R}/selong-belanak.jpg`, highlights: [], description: "Mañana de playas: **Selong Belanak**, una bahía de aguas tranquilas perfecta para bañarse o probar el surf, y **Lancing**, salvaje y poco conocida. Comida en un warung local y, por la tarde, **pádel**." },
  { day: 9, weekday: "", subtitle: "Lombok", title: "Secret Gili", tags: ["playa", "naturaleza"], photo: `${R}/secret-gili.jpg`, highlights: [], description: "Día en barca por las **Secret Gili**, pequeñas islas de arena blanca lejos de las multitudes, con paradas para hacer **snorkel** entre corales y bañarse en playas casi desiertas.\n\nTerminamos con una **cena frente al mar** viendo la puesta de sol." },
  { day: 10, weekday: "", subtitle: "Lombok", title: "Cascadas de Tetebatu y Benang Kelambu", tags: ["naturaleza", "padel"], photo: `${R}/benang-kelambu.jpg`, highlights: [], description: "Paseo entre arrozales en terrazas a los pies del volcán Rinjani hasta las cascadas de **Tetebatu**, con baño en sus pozas, y visita a **Benang Kelambu**, una de las cascadas más bonitas de Lombok.\n\nVolvemos a la costa para jugar al **pádel** por la tarde." },
  { day: 11, weekday: "", subtitle: "Lombok", title: "Tanjung Aan y pádel", tags: ["playa", "padel"], photo: `${R}/tanjung-aan.jpg`, highlights: [], description: "Mañana en **Tanjung Aan**, una gran bahía de arena fina y agua turquesa. Justo al lado, la colina de **Merese**, uno de los mejores miradores de la isla.\n\nPor la tarde, último día de **pádel** con el grupo." },
  { day: 12, weekday: "", subtitle: "Lombok", title: "Día libre", tags: ["libre"], photo: `${R}/lombok-palmeras.jpg`, highlights: [], description: "Día para disfrutar Lombok a tu manera: **surf** en las escuelas de Kuta, un **masaje** o una tarde de spa, una clase de **yoga**, más **pádel** en La Reunion o un **beach club** hasta el atardecer.\n\nEstas actividades no están incluidas. El coordinador os ayuda con toda la información." },
  { day: 13, weekday: "", subtitle: "Gili T", title: "Gili T: pádel, playa y atardecer", tags: ["padel", "playa"], photo: `${R}/gili-columpio.jpg`, highlights: [], description: "Cruzamos en barco a **Gili Trawangan**, una pequeña isla sin coches frente a la costa de Lombok. Día de **pádel** y **playa** con el grupo.\n\nAl caer el sol, **atardecer** frente al mar con el volcán Agung de Bali en el horizonte." },
  { day: 14, weekday: "", subtitle: "Gili T", title: "Snorkel, bici y atardecer", tags: ["playa", "naturaleza"], photo: `${R}/gili-tortuga.jpg`, highlights: [], description: "**Snorkel** entre corales y tortugas marinas en las aguas turquesa de la isla. Después, recorremos la isla en **bici** por sus caminos de arena.\n\nTerminamos con el último **atardecer** todos juntos." },
  { day: 15, weekday: "", subtitle: "Gili T", title: "Regreso a casa", tags: ["social"], photo: `${R}/gili-aerea.jpg`, highlights: [], description: "Barco de vuelta a Lombok y traslado al aeropuerto. Fin del viaje: regreso a casa con nuevos amigos y muchos recuerdos." },
];

const indonesiaIncluded = [
  "14 noches de hotel, con desayuno salvo en Gili Trawangan",
  "5 partidos de pádel con el grupo: 4 en Padel La Reunion (Lombok) y 1 en Gili Trawangan",
  "Van privada con conductor y todos los traslados por tierra de la ruta",
  "Jeep 4x4 y guía local para el amanecer en el Bromo",
  "Todas las actividades y entradas del programa",
  "Coordinador español de Padel Travellers durante todo el viaje",
];

const indonesiaNotIncluded = [
  "Vuelos internacionales de ida y vuelta",
  "Vuelos internos Yakarta – Yogyakarta y Surabaya – Lombok (55 €)",
  "Comidas, cenas y bebidas",
  "Seguro de viaje (obligatorio)",
  "Visado de Indonesia (unos 30 €)",
  "Todo lo que no se mencione en «Incluido»",
];

// === FILIPINAS 2027 (4-17 julio). Precio (Oriol 22-dic-2026): 1.850 € compartida, 2.275 € individual. Sin fotos propias de cada actividad todavía. ===
const F = "/photos/filipinas";
export const filipinasTrips2027 = [
  { n: 1, range: "4 – 17 julio", month: "Julio", shared: "1.850 €", privada: "2.275 €" },
];

export const filipinasStops: { region: string; days: string; text: string; spots: Experience[] }[] = [
  {
    region: "Bohol",
    days: "4 noches · Alona Beach",
    text: "Playas, Balicasag, las Chocolate Hills y pádel en Bohol Padel Club.",
    spots: [
      { slug: "bohol-padel", group: "padel", title: "Pádel en Bohol", short: "2 partidos de pádel", text: "Dos partidos con el grupo en Bohol Padel Club.", photos: [`${F}/2026/padel-bohol-grupo.jpg`, `${F}/2026/padel-bohol-noche.jpg`] },
      { slug: "balicasag", group: "actividades", title: "Balicasag", short: "Isla y snorkel", text: "Día de isla en Balicasag, en barco y con snorkel entre corales.", photos: [`${F}/web/balicasag-aerea.jpg`, `${F}/2026/balicasag-snorkel.jpg`, `${F}/web/tortuga-coral.jpg`, `${F}/2026/balicasag-grupo.jpg`] },
      { slug: "tour-bohol", group: "turismo", title: "Tour por Bohol", short: "Con las Chocolate Hills", text: "Recorrido por la isla con traslado, las Chocolate Hills y otras paradas, y pádel.", photos: [`${F}/web/chocolate-hills.jpg`, `${F}/2026/chocolate-hills.jpg`, `${F}/2026/tour-bohol.jpg`] },
    ],
  },
  {
    region: "Moalboal",
    days: "3 noches",
    text: "Sardinas, tortugas, barranquismo y vistas desde el Osmeña Peak.",
    spots: [
      { slug: "sardine-run", group: "actividades", title: "Sardinas y tortugas", short: "Snorkel", text: "Snorkel con los bancos de sardinas de Moalboal y con tortugas. Posibilidad de bucear (no incluido).", photos: [`${F}/web/sardinas-banco.jpg`, `${F}/web/tortuga.jpg`, `${F}/2026/sardinas.jpg`, `${F}/2026/sardinas-2.jpg`] },
      { slug: "kawasan", group: "actividades", title: "Kawasan Falls y Osmeña Peak", short: "Barranquismo y tirolina", text: "Barranquismo en las cascadas de Kawasan Falls y tirolina. Por la tarde, subida al Osmeña Peak.", photos: [`${F}/web/kawasan-cascada.jpg`, `${F}/2026/kawasan.jpg`, `${F}/2026/kawasan-salto.jpg`, `${F}/2026/kawasan-grupo.jpg`, `${F}/2026/osmena-peak.jpg`] },
    ],
  },
  {
    region: "Siargao",
    days: "5 noches · General Luna",
    text: "Lagunas, bancos de arena, playas y 4 partidos de pádel en Padel and Palms.",
    spots: [
      { slug: "siargao-padel", group: "padel", title: "Pádel en Siargao", short: "4 partidos de pádel", text: "Cuatro partidos con el grupo en Padel and Palms, en General Luna.", photos: [`${F}/2026/padel-palms-pista.jpg`, `${F}/2026/padel-palms-entrada.jpg`] },
      { slug: "island-hopping", group: "actividades", title: "Island hopping", short: "En barco entre islas", text: "Un día en barco saltando entre islas, con pádel después.", photos: [`${F}/web/sandbar-siargao.jpg`, `${F}/2026/island-hopping.jpg`, `${F}/web/isla-siargao.jpg`] },
      { slug: "ruta-siargao", group: "turismo", title: "Ruta por la isla", short: "Coconut road, Magpupungko…", text: "Coconut road, plantación de coco, Maasin River, Magpupungko y Trogon's Perch.", photos: [`${F}/web/coconut-road.jpg`, `${F}/2026/magpupungko.jpg`, `${F}/2026/maasin.jpg`, `${F}/2026/siargao-palmeras.jpg`] },
      { slug: "sugba", group: "actividades", title: "Sugba Lagoon y Kawhagan", short: "Traslado y barco", text: "Sugba Lagoon, el banco de arena de Kawhagan y la playa de Pamomoan, con traslado y barco.", photos: [`${F}/2026/sugba.jpg`, `${F}/2026/sugba-grupo.jpg`] },
    ],
  },
];

const filipinasItinerary: ItineraryDay[] = [
  { day: 1, weekday: "", subtitle: "Manila", title: "Llegada a Manila", tags: ["social"], photo: `${F}/web/manila.jpg`, highlights: [], description: "Llegada a Manila, donde empieza el viaje. Noche en la ciudad antes de partir hacia Bohol." },
  { day: 2, weekday: "", subtitle: "Bohol", title: "Llegada a Bohol y primer pádel", tags: ["padel"], photo: `${F}/2026/padel-bohol-grupo.jpg`, highlights: [], description: "Viajamos a **Bohol**, a la zona de **Alona Beach**. El vuelo Manila – Bohol no está incluido.\n\nPrimer día de **pádel** en **Bohol Padel Club**." },
  { day: 3, weekday: "", subtitle: "Bohol", title: "Isla de Balicasag", tags: ["playa", "naturaleza"], photo: `${F}/web/balicasag-aerea.jpg`, highlights: [], description: "Excursión en barco a la isla de **Balicasag**, con **snorkel** entre corales." },
  { day: 4, weekday: "", subtitle: "Bohol", title: "Tour por Bohol y pádel", tags: ["naturaleza", "cultura", "padel"], photo: `${F}/web/chocolate-hills.jpg`, highlights: [], description: "Tour por la isla con **traslado**, las **Chocolate Hills** y otras paradas. Después, **pádel**." },
  { day: 5, weekday: "", subtitle: "Bohol", title: "Playa de Dumaluan", tags: ["playa"], photo: `${F}/2026/dumaluan.jpg`, highlights: [], description: "Día de playa en la **Playa de Dumaluan**, arena blanca y palmeras en Panglao." },
  { day: 6, weekday: "", subtitle: "Moalboal", title: "Ferry a Oslob y traslado a Moalboal", tags: ["naturaleza"], photo: `${F}/web/moalboal-pescador.jpg`, highlights: [], description: "Dejamos Bohol: **ferry** de Panglao a Oslob y **traslado** hasta **Moalboal**." },
  { day: 7, weekday: "", subtitle: "Moalboal", title: "Snorkel con sardinas y tortugas", tags: ["naturaleza"], photo: `${F}/web/sardinas-banco.jpg`, highlights: [], description: "Día de mar en Moalboal: **snorkel con los bancos de sardinas** y con las **tortugas**. Posibilidad de **bucear** para quien quiera (no incluido)." },
  { day: 8, weekday: "", subtitle: "Moalboal", title: "Kawasan Falls y Osmeña Peak", tags: ["naturaleza"], photo: `${F}/web/kawasan-cascada.jpg`, highlights: [], description: "**Barranquismo** en **Kawasan Falls** y **tirolina**. Después, subida al **Osmeña Peak**." },
  { day: 9, weekday: "", subtitle: "Siargao", title: "Vuelo a Siargao y pádel", tags: ["padel"], photo: `${F}/2026/siargao-costa.jpg`, highlights: [], description: "Vuelo a **Siargao** y llegada a **General Luna**. El vuelo no está incluido.\n\nPrimer día de **pádel** en **Padel and Palms**." },
  { day: 10, weekday: "", subtitle: "Siargao", title: "Island hopping y pádel", tags: ["playa", "padel"], photo: `${F}/web/sandbar-siargao.jpg`, highlights: [], description: "Día de **island hopping** en barco por las islas de Siargao. Después, **pádel**." },
  { day: 11, weekday: "", subtitle: "Siargao", title: "Ruta por la isla y pádel", tags: ["naturaleza", "padel"], photo: `${F}/web/coconut-road.jpg`, highlights: [], description: "Ruta por Siargao: la **coconut road**, una **plantación de coco**, el **Maasin River**, **Magpupungko** y **Trogon's Perch**. Después, **pádel**." },
  { day: 12, weekday: "", subtitle: "Siargao", title: "Sugba Lagoon, Kawhagan y Pamomoan", tags: ["playa", "naturaleza", "padel"], photo: `${F}/2026/sugba.jpg`, highlights: [], description: "Con traslado y barco: **Sugba Lagoon**, el banco de arena de **Kawhagan** y la playa de **Pamomoan**. Después, **pádel**." },
  { day: 13, weekday: "", subtitle: "Siargao", title: "Día libre en Siargao", tags: ["libre", "playa"], photo: `${F}/2026/siargao-playa.jpg`, highlights: [], description: "Día libre: surf, playa, compras o piscina." },
  { day: 14, weekday: "", subtitle: "Siargao", title: "Vuelo a Cebú y fin del viaje", tags: ["social"], photo: `${F}/2026/siargao-palmera.jpg`, highlights: [], description: "Vuelo de Siargao a Cebú (no incluido). Fin del viaje." },
];

const filipinasIncluded = [
  "Alojamiento en habitaciones privadas, máximo 2 personas, nunca con desconocidos",
  "Traslados y todos los ferrys",
  "Todas las excursiones y actividades, con sus entradas",
  "6 partidos de pádel: 2 en Bohol Padel Club y 4 en Padel and Palms (General Luna, Siargao)",
  "Coordinador de Padel Travellers durante todo el viaje",
];

const filipinasNotIncluded = [
  "Vuelos internacionales",
  "Vuelos internos (Manila – Bohol, Cebú – Siargao y Siargao – Cebú)",
  "Desayuno (se paga aparte en los alojamientos)",
  "Comidas y cenas",
  "Seguro de viaje (obligatorio)",
  "Buceo (opcional)",
];

export const destinations: Destination[] = [
  {
    slug: "bali",
    name: "Bali",
    status: "open",
    shortPitch: "14 días en Indonesia — pádel, cultura, surf y aventura.",
    cardTagline: "Pádel, Cultura y Aventura",
    description:
      "Nuestro destino fundacional. Llevamos años llevando grupos a Bali y conocemos la isla como si fuera nuestra casa. Pádel en el club BPA, actividades por toda la isla, alojamiento privado y coordinador local acompañando el viaje completo.",
    hero: "/photos/extra/atardecer/1.jpg",
    heroAlt: "Acantilados de Uluwatu al atardecer",
    duration: "14 días",
    groupSize: "8–12 personas",
    basePrice: "1.490€",
    solo: "1.725€",
    deposit: "100€",
    trips: bali2026,
    highlights: baliHighlights,
    experiences: baliExperiences,
    itinerary: baliItinerary,
    gallery: baliGallery,
    weather:
      "26–32°C todo el año. Estación seca abril–octubre (mejor para viajar). Humedad alta pero llevable.",
    gettingThere:
      "Vuelos desde Madrid/Barcelona vía Dubái, Doha o Singapur. 16–20h totales. El coordinador te aconseja franja ideal de llegada.",
    faqs,
    included,
    notIncluded,
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    status: "open", // 20-dic-2026 (Oriol): ventas abiertas también en la web
    shortPitch: "15 días por Java, Lombok y Gili Trawangan: templos, volcanes, playas y pádel.",
    cardTagline: "Pádel · Java · Lombok · Gili T",
    description:
      "15 días recorriendo Indonesia en grupo: los templos de Borobudur y Prambanan, el amanecer sobre el volcán Bromo, playas, cascadas y pádel en Lombok, y un final de viaje en Gili Trawangan, la isla sin coches.",
    hero: "/photos/indonesia/ruta/bromo-humo.jpg",
    heroAlt: "Volcán Bromo al amanecer",
    duration: "15 días",
    groupSize: "8–12 personas",
    basePrice: "1.675€",
    solo: "1.975€",
    deposit: "100€",
    trips: indonesiaTrips2027,
    highlights: [
      { icon: "🛕", title: "Java", text: "Borobudur, Prambanan y el amanecer sobre el volcán Bromo." },
      { icon: "🎾", title: "Lombok", text: "Playas, cascadas, las Secret Gili y 4 partidos de pádel en Padel La Reunion." },
      { icon: "🐢", title: "Gili T", text: "Pádel, snorkel entre tortugas, bici por la isla y atardeceres." },
    ],
    experiences: indonesiaStops.flatMap((s) => s.spots),
    itinerary: indonesiaItinerary,
    gallery: ["/photos/indonesia/ruta/gili-aerea.jpg", "/photos/indonesia/ruta/bromo-aerea.jpg", "/photos/indonesia/ruta/tanjung-aan.jpg"],
    faqs: [],
    included: indonesiaIncluded,
    notIncluded: indonesiaNotIncluded,
  },
  {
    slug: "filipinas",
    name: "Filipinas",
    status: "open", // 22-dic-2026 (Oriol): reserva online abierta
    shortPitch: "14 días por Bohol, Moalboal y Siargao: islas, snorkel, pádel y aventura.",
    cardTagline: "Pádel · Bohol · Moalboal · Siargao",
    description:
      "14 días recorriendo Filipinas en grupo: Bohol y las Chocolate Hills, Moalboal y su banco de sardinas, y Siargao, la isla del surf. Con 6 partidos de pádel repartidos entre Bohol y Siargao.",
    hero: "/photos/filipinas/2026/siargao-costa.jpg",
    heroAlt: "Palmeras y playa de arena blanca en Filipinas",
    duration: "14 días",
    groupSize: "8–12 personas",
    basePrice: "1.850€",
    solo: "2.275€",
    deposit: "100€",
    trips: filipinasTrips2027,
    highlights: [
      { icon: "🏝️", title: "Bohol", text: "Balicasag, las Chocolate Hills y 2 partidos de pádel en Bohol Padel Club." },
      { icon: "🤿", title: "Moalboal", text: "El banco de sardinas, las tortugas, Kawasan Falls y el Osmeña Peak." },
      { icon: "🏄", title: "Siargao", text: "Island hopping, Sugba Lagoon, Magpupungko y 4 partidos de pádel en Padel and Palms." },
    ],
    experiences: filipinasStops.flatMap((s) => s.spots),
    itinerary: filipinasItinerary,
    gallery: ["/photos/filipinas/2026/siargao-costa.jpg", "/photos/filipinas/web/chocolate-hills.jpg", "/photos/filipinas/2026/kawasan-grupo.jpg"],
    faqs: [],
    included: filipinasIncluded,
    notIncluded: filipinasNotIncluded,
  },
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getOpenDestinations() {
  return destinations.filter((d) => d.status === "open");
}

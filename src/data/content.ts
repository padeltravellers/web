// Padel Travellers — copy oficial + datos producto
// Fuente: Web Text Google Doc + brandbook + memoria operativa
// NUNCA inventar: 61 viajeros totales, NO "150+"

export const brand = {
  name: "Padel Travellers",
  tagline: "Viajes de pádel a Bali. Premium, en grupo, con coordinador local balinés.",
  primaryGreen: "#0E3B2D",
  cream: "#F5EFE6",
};

export const hero = {
  kicker: "Bali · 14 días · 8–12 personas",
  title: "Donde el pádel se vuelve viaje.",
  subtitle:
    "Catorce días en Bali con un grupo afín. Pádel real, alojamiento premium con desayuno, cultura, surf, aventura y un coordinador local con el grupo de principio a fin.",
  ctaPrimary: { label: "Solicitar plaza (100€)", href: "#reservar" },
  ctaSecondary: { label: "Ver fechas 2027", href: "#fechas" },
};

export const valuePillars = [
  {
    icon: "🎾",
    title: "Pádel auténtico",
    text:
      "Dos días de partidos a la semana en BPA y una clase semanal con coach local. Sin overdose: pádel cuando apetece, descanso cuando toca.",
  },
  {
    icon: "🏡",
    title: "Habitación privada con desayuno",
    text:
      "Nunca compartirás con desconocidos. Máximo dos personas por habitación si vais juntos. Desayuno incluido cada mañana.",
  },
  {
    icon: "🧭",
    title: "Coordinador local",
    text:
      "Un coordinador balinés y jugador de pádel viaja con el grupo todo el viaje. Mucha experiencia: conoce la isla como nadie y te la enseña desde dentro, la Bali auténtica. Y con él, el equipo español de Padel Travellers, que también vive en Bali: siempre disponible y compartiendo con el grupo pista y planes durante el viaje.",
  },
  {
    icon: "🌴",
    title: "Todo incluido (sin bote común)",
    text:
      "Alojamiento, pádel, actividades, entradas, transporte interno y el coordinador. Solo te ocupas de tus vuelos y comidas, desde tu origen.",
  },
];

export const trips2027 = [
  { n: 1, range: "20 junio – 3 julio", month: "Junio" },
  { n: 2, range: "4 – 17 julio", month: "Julio" },
  { n: 3, range: "18 – 31 julio", month: "Julio" },
  { n: 4, range: "1 – 14 agosto", month: "Agosto" },
  { n: 5, range: "15 – 28 agosto", month: "Agosto" },
  { n: 6, range: "29 agosto – 11 septiembre", month: "Septiembre" },
  // 2026-12-20 (Oriol): el mismo viaje 6, solo para mayores de 60 (Sheet BALI-60).
  { n: 60, label: "+60", note: "para mayores de 60 años", range: "29 agosto – 11 septiembre", month: "Septiembre" },
  { n: 7, range: "12 – 25 septiembre", month: "Septiembre" },
  { n: 8, range: "26 septiembre – 10 octubre", month: "Octubre" },
];

export const baliExperiences = [
  {
    slug: "club-bali",
    title: "Bali Padel Academy",
    short: "Tu pista durante 14 días",
    text:
      "Club oficial del viaje. Pistas premium, comunidad local que ya nos conoce, ambiente joven. Aquí jugamos los partidos y las clases.",
    photos: ["/photos/bali/club-bali/1.jpg", "/photos/bali/club-bali/2.jpg"],
  },
  {
    slug: "partidos",
    title: "Partidos del grupo",
    short: "Tu nivel encuentra el suyo",
    text:
      "Hacemos americana, formamos parejas rotando y jugamos partidos del grupo. Da igual si vienes con tu pareja habitual o si vienes solo: aquí siempre se juega.",
    photos: ["/photos/bali/partidos/1.jpg", "/photos/bali/partidos/2.jpg"],
  },
  {
    slug: "ubud",
    title: "Ubud — corazón cultural",
    short: "Templos, mercado y arrozales",
    text:
      "Las terrazas de arroz de Tegallalang, el Palacio Real, el templo de purificación y el Mercado de Arte. Día completo con calma para los que quieren sentir Bali más allá de la playa.",
    photos: ["/photos/bali/ubud/1.jpg", "/photos/bali/ubud/2.jpg", "/photos/bali/ubud/3.jpg"],
  },
  {
    slug: "uluwatu",
    title: "Uluwatu — acantilados al sur",
    short: "Templo en el borde del mar",
    text:
      "El templo de Uluwatu sobre los acantilados, la danza kecak con el océano de fondo y la puesta de sol en Jimbaran. Una de las tardes que más recordarás.",
    photos: ["/photos/bali/uluwatu/1.jpg", "/photos/bali/uluwatu/2.jpg"],
  },
  {
    slug: "tanah-lot",
    title: "Tanah Lot",
    short: "El templo sobre la roca",
    text:
      "Tanah Lot al atardecer es de esas postales que crees haber visto mil veces y aun así te quedas sin palabras. Visita guiada y café cerca de la costa.",
    photos: ["/photos/bali/tanah-lot/1.jpg", "/photos/bali/tanah-lot/2.jpg"],
  },
  {
    slug: "taman-ayun",
    title: "Taman Ayun",
    short: "El templo real entre jardines",
    text:
      "Templo real balinés rodeado de un canal y jardines impecables. Parada tranquila, perfecta para hacer foto y respirar.",
    photos: ["/photos/bali/taman-ayun/1.jpg", "/photos/bali/taman-ayun/2.jpg"],
  },
  {
    slug: "ubud-norte",
    title: "Ubud Norte — naturaleza pura",
    short: "Cascadas y junglas escondidas",
    text:
      "Salimos un día entero a la parte norte: cascadas, ríos y jungla que no aparece en los itinerarios estándar. Plan duro y bonito.",
    photos: ["/photos/bali/ubud-norte/1.jpg", "/photos/bali/ubud-norte/2.jpg"],
  },
  {
    slug: "amed",
    title: "Amed — buceo y mar tranquilo",
    short: "Otra cara de Bali, sin masas",
    text:
      "Costa este, mar calmo, snorkel sobre el U.S.A.T. Liberty, pueblo de pescadores. Para los que quieren parar el reloj.",
    photos: ["/photos/bali/amed/1.jpg", "/photos/bali/amed/2.jpg"],
  },
  {
    slug: "cafe",
    title: "Plantación de café",
    short: "Luwak, té y vistas",
    text:
      "Visita a una plantación tradicional con cata de cafés y tés locales. Pequeña, sin masas turísticas, justo lo que toca tras una mañana de pádel.",
    photos: ["/photos/bali/cafe/1.jpg", "/photos/bali/cafe/2.jpg"],
  },
  {
    slug: "surf",
    title: "Surf",
    short: "Olas para todos los niveles",
    text:
      "Día opcional de surf con monitores locales. Playas del sur con olas amables para empezar, y olas serias para quienes ya lo controlan.",
    photos: ["/photos/bali/surf/1.jpg", "/photos/bali/surf/2.jpg"],
  },
  {
    slug: "entrenos",
    title: "Entrenamiento y clases",
    short: "Una clase a la semana",
    text:
      "Una clase semanal con un coach del club. Trabajamos técnica, posicionamiento y juego en pareja. Sin presión: el ritmo lo pones tú.",
    photos: ["/photos/bali/entrenos/1.jpg", "/photos/bali/entrenos/2.jpg"],
  },
];

export const included = [
  "Alojamiento en el hotel del pack seleccionado durante 13 noches",
  "Todos los desayunos",
  "4 partidos con el grupo de 1,5 h y 2 h semanales de clase de pádel",
  "Traslados aeropuerto – hotel – aeropuerto",
  "Traslados días de pádel: hotel ↔ Bali Padel Academy",
  "Traslados hasta el final de cada actividad diaria",
  "Todas las actividades y entradas del itinerario",
  "Coordinador local acompañando al grupo en todas las actividades",
  "Asistencia del equipo español de Padel Travellers en Bali",
];

export const notIncluded = [
  "Vuelos ida y vuelta",
  "Comidas, cenas y consumiciones",
  "Seguro de viaje (obligatorio)",
  "Visado de Indonesia (30€)",
  "Todo lo que no se mencione en «Incluye»",
];

export const pricing = {
  base: "1.490€",
  baseNote: "por persona si vais 2 compartiendo habitación",
  solo: "1.725€",
  soloNote: "si viajas en solitario (suplemento individual 235€)",
  deposit: "100€",
  depositNote: "reserva reembolsable. El resto en dos plazos: 1.000€ al confirmar el grupo y el importe restante antes del viaje.",
};

export const faqs = [
  {
    q: "¿Hace falta un nivel concreto de pádel?",
    a: "Es para todos los niveles, aunque pedimos haber jugado algo antes al pádel. Te pediremos un vídeo corto jugando para organizar los partidos y las clases de antemano.",
  },
  {
    q: "Vengo sola/o, ¿es raro?",
    a: "Más de la mitad del grupo viene en solitario. Es justo la mejor forma de hacer el viaje: conoces a todo el grupo a saco. El coordinador hace que nadie se sienta perdido.",
  },
  {
    q: "¿Qué pasa con los vuelos?",
    a: "Cada persona sale desde su origen. Te decimos la ventana ideal de llegada y salida, y compras tú directamente. Así te flexibilizas: muchos aprovechan para alargar o juntarlo con otro destino.",
  },
  {
    q: "¿Cómo es el alojamiento?",
    a: "Hotel con piscina y desayuno. Habitación privada siempre. Si venís en pareja o grupo cerrado, compartís entre vosotros; si vienes solo, habitación individual.",
  },
  {
    q: "¿Y la comida y cena?",
    a: "No están incluidas, pero solemos comer y cenar juntos: el coordinador propone el sitio y cada uno paga lo suyo. Bali tiene una escena de comida brutal y barata.",
  },
  {
    q: "¿Los días libres son realmente libres?",
    a: "Sí. Son para que disfrutes de lo que más te apetece: Nusa Penida, quads por Ubud, Cretya, beach clubs, spa, surf… Al final el grupo siempre se acaba organizando y los planes se hacen juntos. Los opcionales se pagan aparte.",
  },
  {
    q: "¿Cuánto se paga para reservar?",
    a: "100€ para reservar tu plaza, que te devolvemos si cancelas antes de que se confirme el grupo. Al confirmarse el grupo se pagan 1.000€ y el resto, 30 días antes del viaje.",
  },
  {
    q: "¿Quién organiza esto?",
    a: "Padel Travellers, un equipo español que vive en Bali. Llevamos 61 viajeros con nosotros y cada viaje nos cuentan lo mismo: \"se ha pasado volando\".",
  },
];

export const stats = [
  { value: "61", label: "viajeros con nosotros" },
  { value: "14", label: "días por viaje" },
  { value: "8–12", label: "personas por grupo" },
  { value: "8", label: "salidas en 2027" },
];

export const contact = {
  whatsapp: "+34 614 47 60 68",
  whatsappLink: "https://wa.me/34614476068",
  email: "info@padeltravellers.com",
  instagram: "https://instagram.com/padeltravellers",
};

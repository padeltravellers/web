// Preguntas frecuentes por destino (14-dic-2026). Solo datos ya publicados en la web:
// destinations.ts, booking.ts, content.ts y /preguntas/. Si cambia un precio o una fecha, cambiarlo aquí también.
import type { Faq, TripSchema } from "@/components/DestinationFaq";

const NIVEL: Faq = {
  q: "¿Qué nivel de pádel necesito?",
  a: "El viaje es para todos los niveles, aunque pedimos haber jugado algo antes. Te pediremos un vídeo corto jugando para organizar los partidos por niveles, así siempre juegas con gente de tu nivel.",
};

const RESERVA: Faq = {
  q: "¿Cómo se reserva y cuándo se paga?",
  a: "Reservas tu plaza con 100 €, que te devolvemos si cancelas antes de que se confirme el grupo. Cuando el grupo se confirma se pagan 1.000 € y el resto, 30 días antes de la salida. Puedes reservar en la web o escribirnos por WhatsApp.",
};

export const baliFaqs: Faq[] = [
  {
    q: "¿Qué incluye el viaje de pádel a Bali?",
    a: "13 noches en habitación privada con desayuno, 4 partidos con el grupo y 2 h de clase a la semana en el club BPA, todas las actividades y entradas del itinerario (Ubud, Uluwatu, norte de Bali, Amed, Tanah Lot, Taman Ayun, plantación de café y clase de surf), los traslados del aeropuerto y a las actividades, y el coordinador local con el grupo todo el viaje.",
  },
  {
    q: "¿Cuánto cuesta y cuándo son las salidas en 2027?",
    a: "1.490 € por persona en habitación compartida y 1.725 € en habitación individual. Hay 8 salidas de 14 días entre el 20 de junio y el 9 de octubre de 2027, una cada dos semanas.",
  },
  {
    q: "¿Puedo ir solo o sola?",
    a: "Sí, y es muy habitual: más de la mitad del grupo viene en solitario. Tienes tu propia habitación individual (nunca te ponemos con alguien que no conoces) y desde el primer partido ya formas parte del grupo.",
  },
  NIVEL,
  {
    q: "¿Qué no incluye?",
    a: "Los vuelos, las comidas y cenas, el seguro de viaje (obligatorio), el visado (unos 30 €) y los planes opcionales de los días libres. No hay bote común ni recargos.",
  },
  {
    q: "¿Cuántas personas hay en cada grupo?",
    a: "Entre 8 y 12 viajeros. Cada uno vuela desde su ciudad y nos encontramos en Bali.",
  },
  RESERVA,
  {
    q: "¿Quién organiza el viaje?",
    a: "Padel Travellers, un equipo español que vive en Bali. En 4 años hemos hecho 9 viajes con 61 viajeros.",
  },
];

export const baliTrip: TripSchema = {
  slug: "bali",
  name: "Viaje de pádel a Bali en grupo 2027",
  description:
    "14 días en grupo por Bali con pádel en el club BPA, alojamiento privado con desayuno, cultura, surf y aventura. 8 salidas entre junio y octubre de 2027.",
  image: "/og/bali.jpg",
  places: ["Ubud", "Uluwatu", "Norte de Bali", "Amed", "Tanah Lot", "Taman Ayun"],
  offers: [
    { name: "Habitación compartida", price: 1490 },
    { name: "Habitación individual", price: 1725 },
  ],
};

export const indonesiaFaqs: Faq[] = [
  {
    q: "¿Qué incluye el viaje de pádel a Indonesia?",
    a: "14 noches de hotel con desayuno (salvo en Gili Trawangan), 5 partidos de pádel con el grupo (4 en Padel La Reunion, en Lombok, y 1 en Gili Trawangan), van privada con conductor y todos los traslados por tierra, jeep 4x4 y guía local para el amanecer en el Bromo, todas las actividades y entradas del programa, y el coordinador español de Padel Travellers durante todo el viaje.",
  },
  {
    q: "¿Cuándo es y cuánto cuesta?",
    a: "Hay 2 salidas de 15 días en 2027. Del 25 de julio al 8 de agosto: 1.850 € por persona en habitación compartida y 2.250 € en individual. Del 12 al 26 de septiembre: 1.675 € en compartida y 1.975 € en individual.",
  },
  {
    q: "¿Qué ruta hace el viaje?",
    a: "Empieza en Yakarta (1 noche) y sigue por Yogyakarta (3 noches), con Borobudur y Prambanan, el volcán Bromo (1 noche), Surabaya (1 noche), Lombok (6 noches) y Gili Trawangan (2 noches).",
  },
  {
    q: "¿Dónde empieza y dónde acaba?",
    a: "El día 1 llegas a Yakarta y duermes en el FM7 Resort Hotel, junto al aeropuerto (incluido). El día 2 volamos juntos a primera hora a Yogyakarta. El día 15 volvemos en barco de Gili Trawangan a Lombok y traslado al aeropuerto.",
  },
  {
    q: "¿Qué no incluye?",
    a: "Los vuelos internacionales, los vuelos internos Yakarta – Yogyakarta y Surabaya – Lombok (55 €), las comidas, cenas y bebidas, el seguro de viaje (obligatorio) y el visado de Indonesia (unos 30 €).",
  },
  {
    q: "¿Puedo ir solo o sola?",
    a: "Sí. Tienes tu propia habitación individual y nunca te ponemos con alguien que no conoces. El grupo sale con un mínimo de 8 personas.",
  },
  NIVEL,
  RESERVA,
];

export const indonesiaTrip: TripSchema = {
  slug: "indonesia",
  name: "Viaje de pádel a Indonesia en grupo 2027",
  description:
    "15 días en grupo por Java, Lombok y Gili Trawangan: Borobudur, Prambanan, el amanecer en el Bromo, playas, cascadas y 5 partidos de pádel. Salidas en julio y septiembre de 2027.",
  image: "/og/indonesia.jpg",
  places: ["Yakarta", "Yogyakarta", "Borobudur", "Prambanan", "Volcán Bromo", "Surabaya", "Lombok", "Gili Trawangan"],
  offers: [
    { name: "25 julio – 8 agosto · habitación compartida", price: 1850, validFrom: "2027-07-25" },
    { name: "25 julio – 8 agosto · habitación individual", price: 2250, validFrom: "2027-07-25" },
    { name: "12 – 26 septiembre · habitación compartida", price: 1675, validFrom: "2027-09-12" },
    { name: "12 – 26 septiembre · habitación individual", price: 1975, validFrom: "2027-09-12" },
  ],
};

export const filipinasFaqs: Faq[] = [
  {
    q: "¿Qué incluye el viaje de pádel a Filipinas?",
    a: "Alojamiento en habitaciones privadas (máximo 2 personas, nunca con desconocidos), traslados y todos los ferrys, todas las excursiones y actividades con sus entradas, 6 partidos de pádel (2 en Bohol Padel Club y 4 en Padel and Palms, en Siargao) y el coordinador español de Padel Travellers durante todo el viaje.",
  },
  {
    q: "¿Cuándo es y cuánto cuesta?",
    a: "Es un viaje de 14 días, del 4 al 17 de julio de 2027. Cuesta 1.850 € por persona en habitación compartida y 2.275 € en habitación individual. Los vuelos van aparte y la plaza se reserva con 100 €.",
  },
  {
    q: "¿Qué ruta hace el viaje?",
    a: "Empieza en Manila y recorre Bohol (Balicasag y las Chocolate Hills), Moalboal (el banco de sardinas, las tortugas y Kawasan Falls) y Siargao, la isla del surf, con island hopping y Sugba Lagoon.",
  },
  {
    q: "¿Qué no incluye?",
    a: "Los vuelos internacionales, los vuelos internos (Manila – Bohol, Cebú – Siargao y Siargao – Cebú), el desayuno, las comidas y cenas, el seguro de viaje (obligatorio) y el buceo, que es opcional.",
  },
  {
    q: "¿Puedo ir solo o sola?",
    a: "Sí. Las habitaciones son privadas y nunca te ponemos con alguien que no conoces.",
  },
  NIVEL,
];

export const filipinasTrip: TripSchema = {
  slug: "filipinas",
  name: "Viaje de pádel a Filipinas en grupo 2027",
  description:
    "14 días en grupo por Bohol, Moalboal y Siargao, del 4 al 17 de julio de 2027: islas, snorkel, cascadas y 6 partidos de pádel.",
  image: "/og/filipinas.jpg",
  places: ["Manila", "Bohol", "Moalboal", "Siargao"],
  offers: [
    { name: "4 – 17 julio · habitación compartida", price: 1850, validFrom: "2027-07-04" },
    { name: "4 – 17 julio · habitación individual", price: 2275, validFrom: "2027-07-04" },
  ],
};

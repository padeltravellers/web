// Guías de la web (dic-2026). Precios y fechas salen de booking.ts para que no se queden viejos.
// Datos generales (clima, visado, tasa, comida): fuentes al final de cada guía.
// Cada guía es una lista de secciones; el diseño de cada tipo está en components/guias/Sections.tsx.
import { departures2027, DEPOSIT, eur, FINAL_DAYS_BEFORE, rooms, SECOND_PAYMENT } from "./booking";

export type Photo = { src: string; alt: string; pos?: string };

/** Texto con **negrita** y [enlaces](/ruta/). */
export type Section = { id: string; nav?: string; kicker?: string; title: string; accent?: string; tone?: "white" | "cream" | "pale" } & (
  /** Texto a un lado y una o dos fotos al otro. */
  | { t: "split"; text: string[]; list?: string[]; photos: Photo[]; flip?: boolean }
  /** Tarjetas, con o sin foto. */
  | { t: "cards"; intro?: string; items: { title: string; text: string; tag?: string; photo?: Photo }[] }
  /** Preguntas con nuestra respuesta al lado. */
  | { t: "qa"; intro: string; items: { q: string; a: string }[]; note: string }
  /** Panel verde con foto y lista. */
  | { t: "panel"; items: { title: string; text: string }[]; photo: Photo }
  /** Foto a todo el ancho con una frase. */
  | { t: "wide"; text: string; photo: Photo }
  | { t: "months"; intro: string }
  | { t: "budget"; intro: string; note: string }
  | { t: "trips"; intro: string; note: string }
);

export type Guia = {
  slug: string;
  title: string; // título para Google
  h1: string;
  description: string;
  kicker: string;
  hero: Photo;
  og: string;
  /** Respuesta directa, en 2-3 frases: es lo que citan Google y los asistentes de IA. */
  answer: string;
  facts: [string, string][];
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources?: { name: string; url: string }[];
};

const C = rooms.compartida.price;
const I = rooms.individual.price;

/** Gastos fuera del viaje (orientativos). */
export const extras = { vueloMin: 800, vueloMax: 1100, visado: 30, tasa: 10 };
const X = extras;
export const budget = {
  compartida: { trip: C, min: C + X.vueloMin + X.visado + X.tasa, max: C + X.vueloMax + X.visado + X.tasa },
  individual: { trip: I, min: I + X.vueloMin + X.visado + X.tasa, max: I + X.vueloMax + X.visado + X.tasa },
};

const salidas = departures2027.filter((d) => !d.ageMin);
const conDe = (d: string) => d.replace(/^(\d+) /, "$1 de "); // "20 junio" → "20 de junio"
const primera = conDe(salidas[0].range.split(" – ")[0]);
const ultima = conDe(salidas[salidas.length - 1].range.split(" – ")[1]);

/** Calendario de «Mejor época»: lluvia (0 seca, 1 cambio de estación, 2 lluvias), gente (1-3) y si hay salidas nuestras. */
export const months: { name: string; rain: 0 | 1 | 2; crowd: 1 | 2 | 3; note?: string; trips?: boolean }[] = [
  { name: "Enero", rain: 2, crowd: 1 },
  { name: "Febrero", rain: 2, crowd: 1 },
  { name: "Marzo", rain: 2, crowd: 1 },
  { name: "Abril", rain: 1, crowd: 2 },
  { name: "Mayo", rain: 0, crowd: 2 },
  { name: "Junio", rain: 0, crowd: 2, trips: true },
  { name: "Julio", rain: 0, crowd: 3, trips: true },
  { name: "Agosto", rain: 0, crowd: 3, trips: true },
  { name: "Septiembre", rain: 0, crowd: 2, trips: true },
  { name: "Octubre", rain: 1, crowd: 2, trips: true },
  { name: "Noviembre", rain: 2, crowd: 1 },
  { name: "Diciembre", rain: 2, crowd: 2, note: "Llena en Navidad" },
];

const lista: Guia[] = [
  {
    slug: "viajar-solo-a-bali-en-grupo",
    kicker: "Viajar solo",
    title: "Viajar solo a Bali en grupo: cómo funciona",
    h1: "Viajar solo a Bali en grupo",
    description: "Cómo es ir solo o sola a Bali con un grupo: con quién viajas, cómo son las habitaciones, cuánto cuesta y qué mirar antes de reservar.",
    hero: { src: "/photos/bali/taman-ayun/2.jpg", alt: "Grupo de Padel Travellers en la puerta de un templo de Bali", pos: "50% 62%" },
    og: "/og/guia-viajar-solo.jpg",
    answer: "Reservas tu plaza por tu cuenta y te encuentras allí con el resto. En nuestros viajes de pádel, más de la mitad del grupo viene sin conocer a nadie. Tienes tu propia habitación, un coordinador todo el viaje y un plan hecho para 14 días.",
    facts: [
      ["8 a 12", "personas por grupo"],
      ["Más de la mitad", "viene por su cuenta"],
      ["30 a 50 años", "la mayoría"],
      ["Tu habitación", "nunca con desconocidos"],
    ],
    sections: [
      {
        t: "split", id: "grupo", nav: "Con quién viajas", kicker: "El grupo", title: "Con quién", accent: "vas a viajar",
        text: [
          "Los grupos son de **8 a 12 personas**. Hay gente que viene sola, parejas y amigos. La mayoría tiene entre 30 y 50 años y algo en común desde el primer día: el pádel.",
          "Eso cambia mucho las cosas. El segundo día ya hay partido y vamos rotando parejas, así que en una mañana has jugado con casi todos. No hace falta forzar la conversación.",
        ],
        photos: [
          { src: "/photos/bali/tanah-lot/3.jpg", alt: "Grupo de viajeros en la playa de Tanah Lot", pos: "50% 80%" },
          { src: "/photos/bali/entrenos/2.jpg", alt: "Jugadores del grupo en la pista antes de empezar" },
        ],
      },
      {
        t: "split", id: "habitacion", nav: "Las habitaciones", kicker: "Las habitaciones", title: "Si vienes solo,", accent: "duermes solo", tone: "cream", flip: true,
        text: [
          "**Nunca te ponemos con alguien que no conoces.** Es lo primero que conviene preguntar en cualquier viaje en grupo, porque en muchos se comparte habitación con desconocidos.",
          `La habitación individual cuesta ${eur(I)} y la compartida, ${eur(C)} por persona. Son ${eur(I - C)} de diferencia por 13 noches con tu propio espacio.`,
        ],
        photos: [
          { src: "/photos/villa/1.jpg", alt: "Habitación del hotel en Canggu" },
          { src: "/photos/villa/4.jpg", alt: "Piscina del hotel en Canggu" },
        ],
      },
      {
        t: "cards", id: "plan", nav: "Qué está organizado", kicker: "El plan", title: "Qué está organizado y qué haces a tu aire",
        items: [
          { title: "Organizado", text: "El hotel, los desayunos, los traslados, los partidos, las clases, las visitas y las entradas.", photo: { src: "/photos/bali/ubud/3.jpg", alt: "Grupo en los arrozales de Ubud", pos: "50% 75%" } },
          { title: "Acompañado", text: "Un coordinador local, balinés y jugador de pádel, está con el grupo todo el viaje.", photo: { src: "/photos/bali/cafe/2.jpg", alt: "El grupo escucha la explicación en una plantación de café" } },
          { title: "Libre", text: "Hay días y tardes sin plan, para disfrutar de lo que más te apetece: apuntarte a algo o descansar.", photo: { src: "/photos/bali/surf/1.jpg", alt: "Grupo con tablas de surf en la playa" } },
          { title: "En la mesa", text: "Comidas y cenas no están incluidas, pero solemos hacerlas juntos. El coordinador propone el sitio y cada uno paga lo suyo.", photo: { src: "/photos/bali/uluwatu/3.jpg", alt: "Cena del grupo en la playa al atardecer", pos: "50% 80%" } },
        ],
      },
      {
        t: "wide", id: "vuelo", title: "El vuelo, desde tu ciudad",
        text: "Cada uno vuela por su cuenta y nos encontramos en Bali. Te decimos a qué hora conviene llegar y te recogemos en el aeropuerto. También puedes ir unos días antes o quedarte después.",
        photo: { src: "/photos/bali/amed/4.jpg", alt: "Volcán de Bali sobre un mar de nubes al amanecer" },
      },
      {
        t: "qa", id: "preguntas-clave", nav: "Qué preguntar antes", kicker: "Antes de reservar", title: "5 preguntas para hacer", accent: "a cualquier viaje en grupo", tone: "pale",
        intro: "Con nosotros o con otros. Estas son nuestras respuestas.",
        items: [
          { q: "¿Dormiré con alguien que no conozco?", a: "No, nunca." },
          { q: "¿Hay bote común al llegar?", a: "No hay bote." },
          { q: "¿Cuántas personas habrá?", a: "Entre 8 y 12." },
          { q: "¿Qué pasa con mi dinero si el grupo no sale?", a: "Te lo devolvemos todo o cambias de fecha." },
          { q: "¿Quién estará con nosotros?", a: "Un coordinador, todo el viaje." },
        ],
        note: `La plaza se reserva con ${eur(DEPOSIT)} y los recuperas si cancelas antes de que se confirme el grupo. Mira [cómo se reserva](/como-reservar/).`,
      },
    ],
    faqs: [
      { q: "¿Es raro ir solo a un viaje de pádel en grupo?", a: "No. Más de la mitad del grupo viene en solitario. Al rotar parejas en los partidos, conoces a todos desde el primer día." },
      { q: "¿Y si soy el único que viaja solo?", a: "Sería raro, porque es lo más habitual. Si te preocupa, escríbenos y te contamos cómo va el grupo de tu fecha." },
      { q: "¿Necesito pareja de pádel?", a: "No. Las parejas van cambiando y los partidos se organizan por niveles. Pedimos haber jugado algo antes y un vídeo corto jugando." },
    ],
  },
  {
    slug: "jugar-al-padel-en-bali",
    kicker: "Pádel",
    title: "Jugar al pádel en Bali: pistas, clima y consejos",
    h1: "Jugar al pádel en Bali",
    description: "Cómo es jugar al pádel en Bali: el club, las pistas cubiertas, a qué hora jugar con el calor, qué llevar en la maleta y cómo encontrar partido.",
    hero: { src: "/photos/hero/2-padel.jpg", alt: "Partido con público en la pista central de Bali Padel Academy" },
    og: "/og/guia-padel.jpg",
    answer: "Sí, se puede jugar al pádel en Bali, y muy bien. Canggu, en la costa suroeste, es la zona con más ambiente. Nosotros jugamos en Bali Padel Academy: 7 pistas cubiertas entre arrozales. Por el calor, lo mejor es jugar por la mañana.",
    facts: [
      ["7 pistas", "todas cubiertas"],
      ["Canggu", "la zona con más pádel"],
      ["Por la mañana", "la mejor hora"],
      ["Playtomic", "para reservar pista"],
    ],
    sections: [
      {
        t: "split", id: "club", nav: "El club", kicker: "Bali Padel Academy", title: "Un club", accent: "entre arrozales",
        text: [
          "Hace unos años casi nadie jugaba al pádel en Bali. Hoy hay clubs por toda la zona de Canggu y una comunidad de jugadores que viven en la isla o están de paso.",
          "El club de nuestros viajes es Bali Padel Academy. Juegas a la sombra y no pierdes el partido si llueve.",
        ],
        list: ["7 pistas cubiertas", "Pista central con grada para 200 personas", "Piscina con vistas a los arrozales", "Sauna de vapor y baño de hielo", "Restaurante en el propio club"],
        photos: [
          { src: "/photos/bali/club-bali/1.jpg", alt: "Edificio de Bali Padel Academy reflejado en un arrozal" },
          { src: "/photos/bali/club-bali/2.jpg", alt: "Una de las 7 pistas cubiertas del club" },
        ],
      },
      {
        t: "cards", id: "dia", nav: "Un día de pádel", kicker: "A qué hora jugar", title: "Un día de pádel en Bali", tone: "cream",
        intro: "Bali es húmeda todo el año y un partido de hora y media se nota más que en España. Por eso lo ponemos por la mañana.",
        items: [
          { tag: "Mañana", title: "Partido o clase", text: "Hora y media de partido por niveles, o una hora de clase en grupos de hasta 4.", photo: { src: "/photos/bali/partidos/2.jpg", alt: "Partido del grupo en Bali Padel Academy", pos: "50% 70%" } },
          { tag: "Mediodía", title: "Piscina y comida", text: "Un baño con los arrozales delante y a comer en Bandeja, el restaurante del club.", photo: { src: "/photos/bali/club-bali/3.jpg", alt: "Piscina de Bali Padel Academy con vistas a los arrozales", pos: "50% 70%" } },
          { tag: "Tarde", title: "Playa, surf o templo", text: "Con el calor más suave, toca salir: una clase de surf, un templo o el atardecer en la playa.", photo: { src: "/photos/extra/atardecer/6.jpg", alt: "Atardecer en una playa de Canggu", pos: "50% 65%" } },
        ],
      },
      {
        t: "panel", id: "maleta", nav: "Qué llevar", kicker: "La maleta", title: "Qué llevar para jugar",
        photo: { src: "/photos/bali/entrenos/1.jpg", alt: "Clase de pádel con un entrenador del club", pos: "50% 60%" },
        items: [
          { title: "Tu pala", text: "Pregunta a tu aerolínea si la aceptan en cabina. Si no, bien protegida en la maleta facturada." },
          { title: "Zapatillas de pádel", text: "Y calcetines de sobra: con la humedad tardan en secarse." },
          { title: "Overgrips", text: "Con el sudor duran menos que en casa." },
          { title: "Dos camisetas por partido", text: "Una toalla pequeña también ayuda." },
          { title: "Agua", text: "Bebe antes de empezar, no solo durante el partido." },
        ],
      },
      {
        t: "split", id: "libre", nav: "Si vas por libre", kicker: "Por tu cuenta", title: "Encontrar partido", accent: "si vas por libre", flip: true,
        text: [
          "Bali Padel Academy está en Playtomic, así que puedes reservar pista o apuntarte a partidos igual que en España.",
          "Reserva con días de margen si viajas en julio o agosto. Y el primer día, baja una marcha: vienes de un vuelo largo y con 6 horas de diferencia en verano.",
        ],
        photos: [{ src: "/photos/extra/padel-action/5.jpg", alt: "Pista de Bali Padel Academy vista desde la zona de descanso" }],
      },
      {
        t: "split", id: "viaje", nav: "En nuestro viaje", kicker: "Con Padel Travellers", title: "El pádel", accent: "en nuestro viaje", tone: "pale",
        text: [
          "En 14 días jugamos **4 partidos de hora y media** y hacemos **2 horas de clase a la semana**. Las parejas rotan y los partidos se organizan por niveles.",
          "No todo es pádel. También hay templos, arrozales, playas y una clase de surf. Lo tienes día a día en el [viaje de pádel a Bali](/bali/).",
        ],
        photos: [{ src: "/photos/bali/entrenos/3.jpg", alt: "Grupo de Padel Travellers en la pista con las palas" }],
      },
    ],
    faqs: [
      { q: "¿Qué nivel hace falta?", a: "Vale cualquier nivel si has jugado algo antes. Pedimos un vídeo corto para que juegues siempre con gente parecida." },
      { q: "¿Las pistas son cubiertas?", a: "Las de Bali Padel Academy, el club de nuestro viaje, sí: las 7." },
      { q: "¿Hay que llevar pala?", a: "Lo mejor es que lleves la tuya, que es con la que estás a gusto." },
    ],
    sources: [{ name: "Playtomic · Bali Padel Academy", url: "https://playtomic.com/es/clubs/bali-padel-academy" }],
  },
  {
    slug: "mejor-epoca-para-viajar-a-bali",
    kicker: "Cuándo ir",
    title: "Mejor época para viajar a Bali, mes a mes",
    h1: "Mejor época para viajar a Bali",
    description: "Cuándo ir a Bali: época seca de abril a octubre, lluvias de noviembre a marzo, qué meses hay más gente y cuáles elegir para playa, surf y pádel.",
    hero: { src: "/photos/extra/arrozales/6.jpg", alt: "Terrazas de arroz con agua y cielo azul en Bali", pos: "50% 60%" },
    og: "/og/guia-mejor-epoca.jpg",
    answer: "La mejor época para viajar a Bali es la seca, de abril a octubre, con temperaturas de entre 22 y 30 grados. Julio y agosto son los meses con más gente. Mayo, junio y septiembre tienen el mismo buen tiempo con menos turistas. De noviembre a marzo es cuando más llueve y más calor hace.",
    facts: [
      ["Abril a octubre", "época seca"],
      ["22 a 30 °C", "en época seca"],
      ["Julio y agosto", "con más gente"],
      ["Enero", "el mes que más llueve"],
    ],
    sections: [
      {
        t: "months", id: "calendario", nav: "Mes a mes", kicker: "El año en Bali", title: "Bali, mes a mes", tone: "cream",
        intro: "En Bali no hay invierno ni verano. Hay una época seca y otra de lluvias, y la temperatura cambia poco de un mes a otro.",
      },
      {
        t: "cards", id: "elegir", nav: "Qué mes elegir", kicker: "Qué mes elegir", title: "Según lo que busques",
        items: [
          { tag: "Abril y mayo", title: "Bali en verde", text: "Acaban las lluvias y los arrozales y las cascadas están en su mejor momento.", photo: { src: "/photos/bali/ubud-norte/2.jpg", alt: "Cascada en el norte de Bali" } },
          { tag: "Junio y septiembre", title: "El equilibrio", text: "Tiempo seco y menos gente que en pleno verano. Si puedes elegir, son una gran opción.", photo: { src: "/photos/bali/uluwatu/2.jpg", alt: "Templo de Uluwatu sobre el acantilado" } },
          { tag: "Julio y agosto", title: "Pleno ambiente", text: "Época seca con la isla llena de vida. Reserva el vuelo y el hotel con meses de antelación.", photo: { src: "/photos/bali/surf/2.jpg", alt: "Clase de surf en la playa", pos: "50% 60%" } },
          { tag: "Octubre", title: "Final de temporada", text: "Sigue siendo época seca, con alguna lluvia a final de mes. Bueno para playa y buceo.", photo: { src: "/photos/bali/amed/1.jpg", alt: "Bahía de Amed con el volcán Agung al fondo" } },
        ],
      },
      {
        t: "split", id: "lluvias", nav: "La época de lluvias", kicker: "De noviembre a marzo", title: "¿Y en época", accent: "de lluvias?", tone: "pale", flip: true,
        text: [
          "También se puede. Lo normal son chaparrones fuertes que duran un rato, no días enteros de lluvia. Aun así, las excursiones y los barcos dependen más del día.",
          "En marzo cae el **Nyepi**, el día del silencio. La isla se para 24 horas: nadie sale a la calle y el aeropuerto cierra. Es muy especial, pero mira la fecha antes de comprar el vuelo.",
        ],
        photos: [
          { src: "/photos/bali/ubud-norte/3.jpg", alt: "Templo Ulun Danu en el lago Bratan, con cielo nublado" },
        ],
      },
      {
        t: "trips", id: "fechas", nav: "Nuestras fechas", kicker: "Calendario 2027", title: "Por eso viajamos", accent: "de junio a octubre",
        intro: `En pádel se nota más la humedad que la temperatura, y en estos meses hay menos. Nuestras ${salidas.length} salidas y la de mayores de 60 años van del ${primera} al ${ultima}, siempre en época seca.`,
        note: "Todo lo que incluye está en el [viaje de pádel a Bali](/bali/).",
      },
    ],
    faqs: [
      { q: "¿Cuál es el mes que más llueve en Bali?", a: "Enero. La época de lluvias va de noviembre a marzo." },
      { q: "¿Qué temperatura hace en Bali en verano?", a: "Entre 22 y 30 grados de junio a septiembre, con menos humedad que el resto del año." },
      { q: "¿Es buena idea ir a Bali en agosto?", a: "Sí por el tiempo, porque es plena época seca. Es temporada alta, así que conviene reservar el vuelo y el hotel con meses de antelación." },
    ],
    sources: [
      { name: "Climate-Data · Clima de Bali", url: "https://es.climate-data.org/asia/indonesia/bali-880/" },
      { name: "Holidayguru · Mejor época para viajar a Bali", url: "https://www.holidayguru.es/calendario-de-viajes/mejor-epoca-para-viajar-a-bali/" },
    ],
  },
  {
    slug: "cuanto-cuesta-viajar-a-bali",
    kicker: "Presupuesto",
    title: "Cuánto cuesta viajar a Bali 2 semanas en 2027",
    h1: "Cuánto cuesta viajar a Bali",
    description: "Presupuesto real para 2 semanas en Bali en 2027: vuelos desde España, hotel, visado, tasa turística, seguro y comidas, con un ejemplo sumado.",
    hero: { src: "/photos/bali/taman-ayun/1.jpg", alt: "Torres del templo de Taman Ayun, en Bali", pos: "50% 55%" },
    og: "/og/guia-presupuesto.jpg",
    answer: `Para 2 semanas en Bali en 2027 cuenta con entre ${eur(budget.compartida.min)} y ${eur(budget.compartida.max)} por persona, compartiendo habitación. Sale de sumar nuestro viaje en grupo (${eur(C)}), el vuelo desde España, el visado y la tasa turística. Aparte van el seguro, las comidas y los extras.`,
    facts: [
      [`Desde ${eur(C)}`, "el viaje, 14 días"],
      [`${X.vueloMin} a ${eur(X.vueloMax)}`, "el vuelo desde España"],
      [`Unos ${eur(X.visado)}`, "el visado"],
      ["Menos de 3 €", "un plato en un warung"],
    ],
    sections: [
      {
        t: "budget", id: "ejemplo", nav: "El ejemplo, sumado", kicker: "El ejemplo", title: "Dos semanas en Bali, sumadas",
        intro: "Lo que más pesa es el viaje y el vuelo. Una vez allí, el día a día es barato.",
        note: "Faltan por sumar el seguro de viaje, las comidas y cenas y lo que hagas en los días libres.",
      },
      {
        t: "split", id: "vuelo", nav: "El vuelo", kicker: "El vuelo", title: "Entre 800 y 1.100 €,", accent: "con una escala", tone: "pale",
        text: [
          `No hay vuelos directos entre España y Bali: se hace una escala como mínimo. Con antelación, lo habitual es pagar entre ${X.vueloMin} y ${eur(X.vueloMax)} ida y vuelta.`,
          "Julio y agosto son los meses más caros. Es un precio orientativo que cambia cada día, así que compra en cuanto se confirme el grupo.",
        ],
        photos: [
          { src: "/photos/bali/amed/3.jpg", alt: "Viajeros en las Puertas del Cielo del templo de Lempuyang" },
          { src: "/photos/bali/uluwatu/1.jpg", alt: "Playa de agua turquesa en el sur de Bali" },
        ],
      },
      {
        t: "cards", id: "alli", nav: "Los gastos allí", kicker: "En Bali", title: "Lo que pagarás allí", tone: "cream",
        items: [
          { tag: `Unos ${eur(X.visado)}`, title: "Visado", text: "500.000 rupias. Se saca online antes de viajar o al llegar al aeropuerto. El pasaporte debe tener 6 meses de validez.", photo: { src: "/photos/extra/templos/2.jpg", alt: "Templo junto a una calle de Bali", pos: "50% 60%" } },
          { tag: "Menos de 10 €", title: "Tasa turística", text: "150.000 rupias por persona. Se paga online o al llegar a la isla.", photo: { src: "/photos/bali/tanah-lot/1.jpg", alt: "Templo de Tanah Lot al atardecer", pos: "50% 60%" } },
          { tag: "Menos de 3 €", title: "Comer en un warung", text: "Es el restaurante local de toda la vida. Un plato cuesta entre 25.000 y 50.000 rupias.", photo: { src: "/photos/extra/comida/nasi-goreng-arrozales.jpg", alt: "Plato de nasi goreng con vistas a los arrozales", pos: "50% 80%" } },
          { tag: "Según el sitio", title: "Cafés de Canggu", text: "En los cafés y restaurantes de Canggu o Seminyak pagarás más que en un warung.", photo: { src: "/photos/extra/comida/4.jpg", alt: "Desayuno en un café de Canggu" } },
        ],
      },
      {
        t: "split", id: "incluye", nav: "Qué incluye el viaje", kicker: "El viaje", title: "Qué entra", accent: `en los ${eur(C)}`, flip: true,
        text: [`No hay bote común al llegar. Se paga en 3 plazos: ${eur(DEPOSIT)} al reservar, ${eur(SECOND_PAYMENT)} cuando se confirma el grupo y el resto, ${FINAL_DAYS_BEFORE} días antes de salir.`],
        list: [
          "13 noches de hotel en habitación privada, con desayuno",
          "4 partidos con el grupo y 2 horas de clase a la semana",
          "Las excursiones del itinerario con sus entradas",
          "Una clase de surf",
          "Los traslados del aeropuerto, a las pistas y a las actividades",
          "Un coordinador local todo el viaje",
        ],
        photos: [
          { src: "/photos/hero/1-piscina.jpg", alt: "Piscina de Bali Padel Academy sobre los arrozales" },
        ],
      },
      {
        t: "panel", id: "ahorrar", nav: "Cómo gastar menos", kicker: "Ahorrar", title: "Cómo gastar menos",
        photo: { src: "/photos/bali/ubud/4.jpg", alt: "Viajeros en el mercado de Ubud" },
        items: [
          { title: "Comparte habitación", text: `Si vienes con alguien, son ${eur(I - C)} menos por persona.` },
          { title: "Evita julio y agosto", text: "En junio, septiembre u octubre los vuelos suelen ser más baratos." },
          { title: "Compra el vuelo pronto", text: "En cuanto te digamos que el grupo está confirmado." },
          { title: "Come en warungs", text: "Es de lo mejor de Bali." },
          { title: "No dejes el seguro para el final", text: "Es obligatorio en nuestros viajes y tiene que cubrir el pádel. El precio depende de tu edad y de la cobertura." },
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto dinero hay que llevar a Bali para 2 semanas?", a: "Si el hotel y las excursiones ya están pagados, sobre todo necesitas para comidas, cenas y planes opcionales. Un plato en un warung cuesta menos de 3 €. En los restaurantes de Canggu se paga más." },
      { q: "¿Cuánto cuesta el vuelo a Bali desde España?", a: `Lo habitual es entre ${X.vueloMin} y ${eur(X.vueloMax)} ida y vuelta, con una escala como mínimo y comprando con antelación.` },
      { q: "¿Cuánto cuesta el visado de Bali?", a: `500.000 rupias, unos ${eur(X.visado)}. Aparte está la tasa turística de Bali, de 150.000 rupias, menos de 10 €.` },
    ],
    sources: [
      { name: "Embajada de España en Yakarta · Recomendaciones de viaje", url: "https://www.exteriores.gob.es/Embajadas/Yakarta/es/ViajarA/Paginas/Recomendaciones-de-viaje.aspx" },
      { name: "Bali.com · Visado para españoles", url: "https://bali.com/es/visa-bali-para-espanoles/" },
      { name: "Inivie · Comer barato en Canggu", url: "https://inivie.com/discover-bali/cheap-eats-in-canggu" },
    ],
  },
];

/** El importe y su símbolo van siempre en la misma línea (espacio duro). */
export const guias: Guia[] = JSON.parse(JSON.stringify(lista).replace(/(\d) (€|°C)/g, "$1\u00a0$2"));

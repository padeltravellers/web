// Guías de la web (borrador 23-dic-2026). Precios y fechas salen de booking.ts para que no se queden viejos.
// Datos generales (clima, visado, tasa, comida): fuentes al final de cada guía.
import { departures2027, DEPOSIT, eur, FINAL_DAYS_BEFORE, rooms, SECOND_PAYMENT } from "./booking";

/** Texto con **negrita** y [enlaces](/ruta/). */
export type Block =
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "ul"; x: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export type Guia = {
  slug: string;
  title: string; // título para Google
  h1: string;
  description: string;
  kicker: string;
  photo: string;
  photoAlt: string;
  /** Respuesta directa, en 2-3 frases: es lo que citan Google y los asistentes de IA. */
  answer: string;
  body: Block[];
  faqs: { q: string; a: string }[];
  sources?: { name: string; url: string }[];
};

const C = rooms.compartida.price;
const I = rooms.individual.price;
const VUELO_MIN = 800;
const VUELO_MAX = 1100;
const VISADO = 30;
const salidas = departures2027.filter((d) => !d.ageMin);
const primera = salidas[0].range.split(" – ")[0];
const ultima = salidas[salidas.length - 1].range.split(" – ")[1];

export const guias: Guia[] = [
  {
    slug: "viajar-solo-a-bali-en-grupo",
    kicker: "Viajar solo",
    title: "Viajar solo a Bali en grupo: cómo funciona",
    h1: "Viajar solo a Bali en grupo",
    description: "Cómo es ir solo o sola a Bali con un grupo: con quién viajas, cómo son las habitaciones, cuánto cuesta y qué mirar antes de reservar.",
    photo: "/photos/bali/tanah-lot/1.jpg",
    photoAlt: "Templo de Tanah Lot, en Bali",
    answer: `Ir solo a Bali en grupo es reservar tu plaza por tu cuenta y encontrarte allí con el resto. En nuestros viajes de pádel más de la mitad del grupo viene sin conocer a nadie. Tienes tu propia habitación, un coordinador todo el viaje y un plan hecho para 14 días.`,
    body: [
      { t: "p", x: "Quieres ir a Bali, pero tus amigos no cuadran fechas o no juegan al pádel. Es lo que más nos cuentan. Aquí tienes cómo funciona, sin adornos." },
      { t: "h2", x: "Con quién vas a viajar" },
      { t: "p", x: "Los grupos son de **8 a 12 personas**. Hay gente que viene sola, parejas y amigos. La mayoría tiene entre 30 y 50 años y algo en común desde el primer día: el pádel." },
      { t: "p", x: "Eso cambia mucho las cosas. El segundo día ya hay partido y vamos rotando parejas, así que en una mañana has jugado con casi todos. No hace falta forzar la conversación." },
      { t: "h2", x: "Las habitaciones" },
      { t: "p", x: "Si vienes solo, duermes solo. **Nunca te ponemos con alguien que no conoces.** Es lo primero que conviene preguntar en cualquier viaje en grupo, porque en muchos se comparte habitación con desconocidos." },
      { t: "p", x: `La habitación individual cuesta ${eur(I)} y la compartida, ${eur(C)} por persona. Son ${eur(I - C)} de diferencia por 13 noches con tu propio espacio.` },
      { t: "h2", x: "Qué está organizado y qué haces a tu aire" },
      { t: "ul", x: [
        "**Organizado:** el hotel, los desayunos, los traslados, los partidos, las clases, las visitas y las entradas.",
        "**Acompañado:** un coordinador local, balinés y jugador de pádel, está con el grupo todo el viaje.",
        "**Libre:** hay días y tardes sin plan. Son para disfrutar de lo que más te apetece: apuntarte a algo o descansar.",
        "**Comidas y cenas:** no están incluidas, pero solemos comer y cenar juntos. El coordinador propone el sitio y cada uno paga lo suyo.",
      ] },
      { t: "h2", x: "El vuelo, ¿con el grupo o por tu cuenta?" },
      { t: "p", x: "Cada uno vuela desde su ciudad y nos encontramos en Bali. Te decimos a qué hora conviene llegar y te recogemos en el aeropuerto. También puedes llegar unos días antes o quedarte después." },
      { t: "h2", x: "5 preguntas para hacer antes de reservar con cualquiera" },
      { t: "ul", x: [
        "¿Dormiré con alguien que no conozco?",
        "¿Hay bote común al llegar? ¿De cuánto?",
        "¿Cuántas personas habrá, como mínimo y como máximo?",
        "¿Qué pasa con mi dinero si el grupo no sale?",
        "¿Quién estará con nosotros en el destino?",
      ] },
      { t: "p", x: `Nuestras respuestas: no, no hay bote, entre 8 y 12, te lo devolvemos todo o te pasamos a otra fecha, y un coordinador todo el viaje. La plaza se reserva con ${eur(DEPOSIT)} y los recuperas si cancelas antes de que se confirme el grupo.` },
      { t: "p", x: "Mira el [viaje de pádel a Bali](/bali/) día a día o [cómo se reserva](/como-reservar/)." },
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
    photo: "/photos/extra/bpa/5.jpg",
    photoAlt: "Bali Padel Academy entre arrozales, en Canggu",
    answer: "Sí, se puede jugar al pádel en Bali, y muy bien. Canggu, en la costa suroeste, es la zona con más ambiente. Nosotros jugamos en Bali Padel Academy: 7 pistas cubiertas entre arrozales. Por el calor, lo mejor es jugar por la mañana.",
    body: [
      { t: "p", x: "Hace unos años casi nadie jugaba al pádel en Bali. Hoy hay clubs por toda la zona de Canggu y una comunidad de jugadores que viven en la isla o están de paso." },
      { t: "h2", x: "Dónde jugamos: Bali Padel Academy" },
      { t: "p", x: "Está en Canggu, entre arrozales, y es el club de nuestros viajes. Esto es lo que te encuentras:" },
      { t: "ul", x: [
        "**7 pistas cubiertas.** Juegas a la sombra y no pierdes el partido si llueve.",
        "**Una pista central con grada** para 200 personas.",
        "**Piscina con vistas a los arrozales,** sauna de vapor y baño de hielo para después.",
        "**Restaurante en el propio club,** donde solemos quedarnos a comer.",
      ] },
      { t: "h2", x: "A qué hora jugar" },
      { t: "p", x: "Bali es húmeda todo el año. Un partido de hora y media se nota más que en España, sobre todo los primeros días. Por eso jugamos por la mañana y dejamos la tarde para la playa o una visita." },
      { t: "ul", x: [
        "Bebe agua antes de empezar, no solo durante el partido.",
        "Lleva dos camisetas por partido y una toalla pequeña.",
        "El primer día, baja una marcha. Vienes de un vuelo largo y con 6 horas de diferencia en verano.",
      ] },
      { t: "h2", x: "Qué llevar en la maleta" },
      { t: "ul", x: [
        "**Tu pala.** Pregunta a tu aerolínea si la aceptan en cabina. Si no, bien protegida en la maleta facturada.",
        "**Zapatillas de pádel** y calcetines de sobra: con la humedad tardan en secarse.",
        "**Overgrips.** Con el sudor duran menos.",
        "**Gorra y crema solar** para antes y después del partido.",
      ] },
      { t: "h2", x: "Cómo encontrar partido si vas por libre" },
      { t: "p", x: "Bali Padel Academy está en Playtomic, así que puedes reservar pista o apuntarte a partidos igual que en España. Mira la equivalencia de niveles y reserva con días de margen si viajas en julio o agosto." },
      { t: "h2", x: "Cómo es el pádel en nuestro viaje" },
      { t: "p", x: "En 14 días jugamos **4 partidos de hora y media** y hacemos **2 horas de clase a la semana**, con un máximo de 4 jugadores por clase. Las parejas rotan y los partidos se organizan por niveles." },
      { t: "p", x: "No todo es pádel. También hay templos, arrozales, playas y una clase de surf. Lo tienes día a día en el [viaje de pádel a Bali](/bali/)." },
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
    photo: "/photos/bali/ubud/3.jpg",
    photoAlt: "Grupo de Padel Travellers en los arrozales de Ubud",
    answer: "La mejor época para viajar a Bali es la seca, de abril a octubre, con temperaturas de entre 22 y 30 grados. Julio y agosto son los meses con más gente. Mayo, junio y septiembre tienen el mismo buen tiempo con menos turistas. De noviembre a marzo es cuando más llueve y más calor hace.",
    body: [
      { t: "p", x: "En Bali no hay invierno ni verano. Hay una época seca y otra de lluvias, y la temperatura cambia poco de un mes a otro." },
      { t: "h2", x: "Bali mes a mes" },
      { t: "table", head: ["Meses", "Tiempo", "Gente", "Ideal para"], rows: [
        ["Abril y mayo", "Empieza la época seca. Todo está muy verde", "Media", "Arrozales, cascadas y visitas"],
        ["Junio", "Seco y con menos humedad", "Media", "Todo: playa, pádel, surf y templos"],
        ["Julio y agosto", "Seco y con menos humedad", "Alta", "Todo, reservando con tiempo"],
        ["Septiembre", "Seco y soleado", "Media", "Todo, con más calma que en agosto"],
        ["Octubre", "Termina la época seca. Alguna lluvia a final de mes", "Media", "Playa, buceo y visitas"],
        ["Noviembre a marzo", "Época de lluvias, con más calor y humedad", "Baja, salvo Navidad", "Viajar más barato, con planes flexibles"],
      ] },
      { t: "h2", x: "¿Se puede ir en época de lluvias?" },
      { t: "p", x: "Sí. Lo normal son chaparrones fuertes que duran un rato, no días enteros de lluvia. Aun así, enero es el mes que más llueve, y las excursiones y los barcos dependen más del día." },
      { t: "p", x: "En marzo cae el **Nyepi**, el día del silencio. La isla se para 24 horas: nadie sale a la calle y el aeropuerto cierra. Es muy especial, pero mira la fecha antes de comprar el vuelo." },
      { t: "h2", x: "Los mejores meses para jugar al pádel" },
      { t: "p", x: "Los de la época seca, porque hay menos humedad. En los partidos se nota más la humedad que la temperatura." },
      { t: "h2", x: "Por qué viajamos entre junio y octubre" },
      { t: "p", x: `Por eso todas nuestras salidas de 2027 caen en la época seca, del ${primera} al ${ultima}. Son ${salidas.length} fechas de 14 días:` },
      { t: "ul", x: salidas.map((d) => `**Viaje ${d.n}:** ${d.range}`) },
      { t: "p", x: "Si puedes elegir, junio y septiembre son una gran opción. Si solo tienes vacaciones en agosto, también: es época seca y nosotros nos encargamos del hotel, las pistas y los traslados. Tienes todo en el [viaje de pádel a Bali](/bali/)." },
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
    photo: "/photos/bali/uluwatu/2.jpg",
    photoAlt: "Templo de Uluwatu sobre el acantilado, al sur de Bali",
    answer: `Para 2 semanas en Bali en 2027 cuenta con unos ${eur(C + VUELO_MIN + VISADO + 10)} – ${eur(C + VUELO_MAX + VISADO + 10)} por persona, compartiendo habitación. Sale de sumar nuestro viaje en grupo (${eur(C)}), el vuelo desde España (${VUELO_MIN} – ${eur(VUELO_MAX)}), el visado y la tasa turística. Aparte van el seguro, las comidas y los planes opcionales.`,
    body: [
      { t: "p", x: "El precio de un viaje a Bali depende sobre todo de dos cosas: el vuelo y el hotel. Una vez allí, el día a día es barato. Vamos por partes." },
      { t: "h2", x: "El ejemplo, sumado" },
      { t: "table", head: ["Concepto", "Compartida", "Individual"], rows: [
        ["Viaje de pádel de 14 días", eur(C), eur(I)],
        ["Vuelo de ida y vuelta desde España", `${VUELO_MIN} – ${eur(VUELO_MAX)}`, `${VUELO_MIN} – ${eur(VUELO_MAX)}`],
        ["Visado de turista", `unos ${eur(VISADO)}`, `unos ${eur(VISADO)}`],
        ["Tasa turística de Bali", "menos de 10 €", "menos de 10 €"],
        ["**Total aproximado**", `**${eur(C + VUELO_MIN + VISADO + 10)} – ${eur(C + VUELO_MAX + VISADO + 10)}**`, `**${eur(I + VUELO_MIN + VISADO + 10)} – ${eur(I + VUELO_MAX + VISADO + 10)}**`],
      ] },
      { t: "p", x: "Faltan por sumar el seguro de viaje, las comidas y cenas y lo que hagas en los días libres." },
      { t: "h2", x: "El vuelo" },
      { t: "p", x: `No hay vuelos directos entre España y Bali: se hace una escala como mínimo. Con antelación, lo habitual es pagar entre ${VUELO_MIN} y ${eur(VUELO_MAX)} ida y vuelta. Julio y agosto son los meses más caros. Es un precio orientativo que cambia cada día.` },
      { t: "h2", x: "El visado y la tasa turística" },
      { t: "ul", x: [
        `**Visado:** 500.000 rupias, unos ${eur(VISADO)}. Se saca online antes de viajar o al llegar al aeropuerto. El pasaporte debe tener al menos 6 meses de validez.`,
        "**Tasa de Bali:** 150.000 rupias por persona, menos de 10 €. Se paga online o al llegar.",
      ] },
      { t: "h2", x: "Las comidas" },
      { t: "p", x: "En un warung, el restaurante local de toda la vida, un plato cuesta entre 25.000 y 50.000 rupias, menos de 3 €. En los cafés y restaurantes de Canggu o Seminyak pagarás más, según el sitio." },
      { t: "h2", x: "El seguro" },
      { t: "p", x: "En nuestros viajes es obligatorio y tiene que cubrir el pádel y las actividades. El precio depende de tu edad y de la cobertura. No lo dejes para el final: es lo que paga el hospital si pasa algo." },
      { t: "h2", x: `Qué entra en los ${eur(C)}` },
      { t: "ul", x: [
        "13 noches de hotel en habitación privada, con desayuno",
        "4 partidos con el grupo y 2 horas de clase a la semana",
        "Las excursiones del itinerario con sus entradas, y una clase de surf",
        "Los traslados del aeropuerto, a las pistas y a las actividades",
        "Un coordinador local todo el viaje",
      ] },
      { t: "p", x: `No hay bote común al llegar. Se paga en 3 plazos: ${eur(DEPOSIT)} al reservar, ${eur(SECOND_PAYMENT)} cuando se confirma el grupo y el resto, ${FINAL_DAYS_BEFORE} días antes de salir.` },
      { t: "h2", x: "Cómo gastar menos" },
      { t: "ul", x: [
        "Viaja con alguien y comparte habitación.",
        "Elige junio, septiembre u octubre: los vuelos suelen bajar.",
        "Espera a que el grupo esté confirmado y compra el vuelo ese mismo día.",
        "Come en warungs. Es de lo mejor de Bali.",
      ] },
      { t: "p", x: "Mira las fechas y los precios del [viaje de pádel a Bali](/bali/) o los de [Indonesia](/indonesia/) y [Filipinas](/filipinas/)." },
    ],
    faqs: [
      { q: "¿Cuánto dinero hay que llevar a Bali para 2 semanas?", a: "Si el hotel y las excursiones ya están pagados, sobre todo necesitas para comidas, cenas y planes opcionales. Un plato en un warung cuesta menos de 3 €. En los restaurantes de Canggu se paga más." },
      { q: "¿Cuánto cuesta el vuelo a Bali desde España?", a: `Lo habitual es entre ${VUELO_MIN} y ${eur(VUELO_MAX)} ida y vuelta, con una escala como mínimo y comprando con antelación.` },
      { q: "¿Cuánto cuesta el visado de Bali?", a: `500.000 rupias, unos ${eur(VISADO)}. Aparte está la tasa turística de Bali, de 150.000 rupias, menos de 10 €.` },
    ],
    sources: [
      { name: "Embajada de España en Yakarta · Recomendaciones de viaje", url: "https://www.exteriores.gob.es/Embajadas/Yakarta/es/ViajarA/Paginas/Recomendaciones-de-viaje.aspx" },
      { name: "Bali.com · Visado para españoles", url: "https://bali.com/es/visa-bali-para-espanoles/" },
      { name: "Inivie · Comer barato en Canggu", url: "https://inivie.com/discover-bali/cheap-eats-in-canggu" },
    ],
  },
];

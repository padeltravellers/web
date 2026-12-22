// Datos de la reserva online Bali 2027.
// Fechas en ISO para calcular plazos (pago final = 30 días antes del inicio).

export type Departure = {
  n: number;
  start: string; // YYYY-MM-DD
  end: string;
  range: string;
  month: string;
  photo: string;
  /** Precio por persona de esta salida (Indonesia cambia según la fecha). Sin él, el de `rooms`. */
  prices?: { compartida: number; individual: number };
  /** Nombre del viaje si no es un número (p. ej. «+60»). */
  label?: string;
  /** Edad mínima/máxima el día de salida si es distinta de la general (Viaje +60). */
  ageMin?: number;
  /** Edad mínima que acepta de verdad la reserva online, si es más baja que la anunciada (Viaje +60 acepta desde 55). */
  ageCheckMin?: number;
  ageMax?: number;
  /** Edad máxima que acepta de verdad la reserva online, si es más alta que la anunciada (excepciones puntuales). */
  ageCheckMax?: number;
};

export const departures2027: Departure[] = [
  { n: 1, start: "2027-06-20", end: "2027-07-03", range: "20 junio – 3 julio", month: "Junio", photo: "/photos/bali/club-bali/1.jpg" },
  { n: 2, start: "2027-07-04", end: "2027-07-17", range: "4 – 17 julio", month: "Julio", photo: "/photos/bali/ubud/1.jpg" },
  // TEMPORAL 2026-12-22 (Oriol): acepta hasta 60 años para que entre una reserva; quitar ageCheckMax cuando avise (y EDAD_MAX_TEMPORAL en Code.gs).
  { n: 3, ageCheckMax: 60, start: "2027-07-18", end: "2027-07-31", range: "18 – 31 julio", month: "Julio", photo: "/photos/bali/uluwatu/1.jpg" },
  { n: 4, start: "2027-08-01", end: "2027-08-14", range: "1 – 14 agosto", month: "Agosto", photo: "/photos/bali/amed/1.jpg" },
  { n: 5, start: "2027-08-15", end: "2027-08-28", range: "15 – 28 agosto", month: "Agosto", photo: "/photos/bali/tanah-lot/1.jpg" },
  { n: 6, start: "2027-08-29", end: "2027-09-11", range: "29 agosto – 11 septiembre", month: "Septiembre", photo: "/photos/bali/ubud-norte/1.jpg" },
  // 2026-12-20 (Oriol): «Viaje +60» — el mismo viaje 6 (fechas, precio, todo), solo para mayores de 60. Código BALI-60.
  { n: 60, label: "+60", ageMin: 60, ageCheckMin: 55, ageMax: 100, start: "2027-08-29", end: "2027-09-11", range: "29 agosto – 11 septiembre", month: "Septiembre", photo: "/photos/bali/taman-ayun/1.jpg" },
  { n: 7, start: "2027-09-12", end: "2027-09-25", range: "12 – 25 septiembre", month: "Septiembre", photo: "/photos/bali/surf/1.jpg" },
  { n: 8, start: "2027-09-26", end: "2027-10-09", range: "26 septiembre – 9 octubre", month: "Octubre", photo: "/photos/bali/partidos/1.jpg" },
];

export const rooms = {
  compartida: {
    label: "Habitación compartida",
    price: 1490,
    note: "Compartes con la persona con la que viajas. Nunca con desconocidos.",
  },
  individual: {
    label: "Habitación individual",
    price: 1725,
    note: "Tu propia habitación privada. Suplemento de 235 €.",
  },
} as const;

export type RoomKey = keyof typeof rooms;

// 2026-12-09 (Oriol): reserva online abierta también para Indonesia. Precios por salida (programa del 9-dic).
export const indonesiaDepartures: Departure[] = [
  { n: 1, start: "2027-07-25", end: "2027-08-08", range: "25 julio – 8 agosto", month: "Julio", photo: "/photos/indonesia/ruta/bromo-humo.jpg", prices: { compartida: 1850, individual: 2250 } },
  { n: 2, start: "2027-09-12", end: "2027-09-26", range: "12 – 26 septiembre", month: "Septiembre", photo: "/photos/indonesia/ruta/gili-aerea.jpg", prices: { compartida: 1675, individual: 1975 } },
];

// 2026-12-22 (Oriol): reserva online abierta también para Filipinas.
export const filipinasDepartures: Departure[] = [
  { n: 1, start: "2027-07-04", end: "2027-07-17", range: "4 – 17 julio", month: "Julio", photo: "/photos/filipinas/2026/siargao-costa.jpg", prices: { compartida: 1850, individual: 2275 } },
];

export type BookingDest = {
  slug: string;
  name: string;
  /** Prefijo de los códigos de salida del Sheet (BALI-1, IND-1…) */
  prefix: string;
  departures: Departure[];
  includes: [string, string][];
  notIncluded: string;
  /** Página con las condiciones que se aceptan al reservar este destino. */
  conditionsHref: string;
};

export const bookingDests: Record<string, BookingDest> = {
  bali: {
    slug: "bali",
    name: "Bali",
    prefix: "BALI",
    departures: departures2027,
    includes: [
      ["🏝", "13 noches en habitación privada con desayuno"],
      ["🎾", "4 partidos con el grupo y 2 h de clase a la semana"],
      ["🛕", "Ubud, Uluwatu, norte de Bali, Amed, Tanah Lot"],
      ["🏄", "Clase de surf, Taman Ayun y plantación de café"],
      ["🚐", "Traslados del aeropuerto y a las actividades"],
      ["🧭", "Coordinador local con el grupo todo el viaje"],
    ],
    notIncluded: "No incluye vuelos, comidas y cenas, seguro (obligatorio, con pádel) ni visado (aprox. 30 €).",
    conditionsHref: "/condiciones-de-contratacion/",
  },
  indonesia: {
    slug: "indonesia",
    name: "Indonesia",
    prefix: "IND",
    departures: indonesiaDepartures,
    includes: [
      ["🏨", "14 noches de hotel (desayuno salvo en Gili T)"],
      ["🎾", "5 partidos: 4 en Padel La Reunion y 1 en Gili T"],
      ["🛕", "Borobudur, Prambanan y el amanecer en el Bromo"],
      ["🏝", "Playas, cascadas y Secret Gili en Lombok"],
      ["🚐", "Van privada, jeep en el Bromo y todos los traslados"],
      ["🧭", "Coordinador español de Padel Travellers todo el viaje"],
    ],
    notIncluded: "No incluye vuelos internacionales, los vuelos internos Yakarta – Yogyakarta y Surabaya – Lombok, comidas y cenas, seguro (obligatorio, con pádel) ni visado (aprox. 30 €).",
    conditionsHref: "/condiciones-de-contratacion/indonesia/",
  },
  filipinas: {
    slug: "filipinas",
    name: "Filipinas",
    prefix: "FIL",
    departures: filipinasDepartures,
    includes: [
      ["🏨", "13 noches en habitación privada"],
      ["🎾", "6 partidos: 2 en Bohol y 4 en Siargao"],
      ["🏝", "Balicasag, island hopping y Sugba Lagoon"],
      ["🤿", "Sardinas, tortugas y barranquismo en Kawasan"],
      ["⛴", "Traslados de la ruta y todos los ferrys"],
      ["🧭", "Coordinador de Padel Travellers todo el viaje"],
    ],
    notIncluded: "No incluye vuelos internacionales, los vuelos internos Manila – Bohol, Cebú – Siargao y Siargao – Cebú, desayunos, comidas y cenas, ni el seguro (obligatorio, con pádel y actividades).",
    conditionsHref: "/condiciones-de-contratacion/filipinas/",
  },
};

export function priceOf(d: Departure | null | undefined, room: RoomKey): number {
  return d?.prices?.[room] ?? rooms[room].price;
}
/** Precio más bajo de una habitación entre las salidas del destino (para mostrarlo antes de elegir fecha). */
export function minPrice(ds: Departure[], room: RoomKey): number {
  return Math.min(...ds.map((d) => priceOf(d, room)));
}

export const DEPOSIT = 100;
export const SECOND_PAYMENT = 1000;
export const FINAL_DAYS_BEFORE = 30;

export const padelLevels = [
  "0 - Iniciación",
  "1 - Bajo",
  "2 - Intermedio",
  "3 - Medio",
  "4 - Avanzado",
  "5 - Competitivo",
  "6 - Pro",
];

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export function finalPaymentDate(startISO: string): string {
  const d = new Date(startISO + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() - FINAL_DAYS_BEFORE);
  return `${d.getUTCDate()} de ${MONTHS[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}

export function eur(n: number): string {
  // es-ES no agrupa números de 4 cifras ("1490"); la marca usa "1.490 €".
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €";
}

// ---------- Formulario de viajeros ----------

export type Country = { name: string; iso: string; code: string };

/** Prefijos telefónicos (España primero). La bandera se calcula a partir del código ISO. */
export const countries: Country[] = [
  { name: "España", iso: "ES", code: "+34" },
  { name: "Portugal", iso: "PT", code: "+351" },
  { name: "Francia", iso: "FR", code: "+33" },
  { name: "Italia", iso: "IT", code: "+39" },
  { name: "Alemania", iso: "DE", code: "+49" },
  { name: "Reino Unido", iso: "GB", code: "+44" },
  { name: "Irlanda", iso: "IE", code: "+353" },
  { name: "Países Bajos", iso: "NL", code: "+31" },
  { name: "Bélgica", iso: "BE", code: "+32" },
  { name: "Suiza", iso: "CH", code: "+41" },
  { name: "Austria", iso: "AT", code: "+43" },
  { name: "Andorra", iso: "AD", code: "+376" },
  { name: "Mónaco", iso: "MC", code: "+377" },
  { name: "Luxemburgo", iso: "LU", code: "+352" },
  { name: "Dinamarca", iso: "DK", code: "+45" },
  { name: "Suecia", iso: "SE", code: "+46" },
  { name: "Noruega", iso: "NO", code: "+47" },
  { name: "Finlandia", iso: "FI", code: "+358" },
  { name: "Polonia", iso: "PL", code: "+48" },
  { name: "Chequia", iso: "CZ", code: "+420" },
  { name: "Grecia", iso: "GR", code: "+30" },
  { name: "Rumanía", iso: "RO", code: "+40" },
  { name: "Estados Unidos", iso: "US", code: "+1" },
  { name: "Canadá", iso: "CA", code: "+1" },
  { name: "México", iso: "MX", code: "+52" },
  { name: "Argentina", iso: "AR", code: "+54" },
  { name: "Brasil", iso: "BR", code: "+55" },
  { name: "Chile", iso: "CL", code: "+56" },
  { name: "Colombia", iso: "CO", code: "+57" },
  { name: "Perú", iso: "PE", code: "+51" },
  { name: "Venezuela", iso: "VE", code: "+58" },
  { name: "Uruguay", iso: "UY", code: "+598" },
  { name: "Paraguay", iso: "PY", code: "+595" },
  { name: "Ecuador", iso: "EC", code: "+593" },
  { name: "Bolivia", iso: "BO", code: "+591" },
  { name: "Costa Rica", iso: "CR", code: "+506" },
  { name: "Panamá", iso: "PA", code: "+507" },
  { name: "República Dominicana", iso: "DO", code: "+1" },
  { name: "Puerto Rico", iso: "PR", code: "+1" },
  { name: "Cuba", iso: "CU", code: "+53" },
  { name: "Marruecos", iso: "MA", code: "+212" },
  { name: "Israel", iso: "IL", code: "+972" },
  { name: "Emiratos Árabes Unidos", iso: "AE", code: "+971" },
  { name: "Indonesia", iso: "ID", code: "+62" },
  { name: "Filipinas", iso: "PH", code: "+63" },
  { name: "Singapur", iso: "SG", code: "+65" },
  { name: "Tailandia", iso: "TH", code: "+66" },
  { name: "Australia", iso: "AU", code: "+61" },
  { name: "Nueva Zelanda", iso: "NZ", code: "+64" },
  { name: "Sudáfrica", iso: "ZA", code: "+27" },
];

export function flag(iso: string): string {
  return iso.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

/** Nacionalidad = país (todos los del mundo). Los más habituales primero; el resto, por orden alfabético. */
export const nationalitiesTop = [
  "España", "Portugal", "Francia", "Italia", "Andorra", "Alemania", "Reino Unido", "Países Bajos", "Bélgica",
  "Suiza", "Estados Unidos", "México", "Argentina",
];

export const nationalitiesAll = [
  "Afganistán", "Albania", "Alemania", "Andorra", "Angola", "Antigua y Barbuda", "Arabia Saudí", "Argelia",
  "Argentina", "Armenia", "Australia", "Austria", "Azerbaiyán", "Bahamas", "Bangladés", "Barbados", "Baréin",
  "Bélgica", "Belice", "Benín", "Bielorrusia", "Bolivia", "Bosnia y Herzegovina", "Botsuana", "Brasil", "Brunéi",
  "Bulgaria", "Burkina Faso", "Burundi", "Bután", "Cabo Verde", "Camboya", "Camerún", "Canadá", "Catar", "Chad",
  "Chequia", "Chile", "China", "Chipre", "Ciudad del Vaticano", "Colombia", "Comoras", "Congo", "Corea del Norte",
  "Corea del Sur", "Costa Rica", "Côte d’Ivoire", "Croacia", "Cuba", "Dinamarca", "Dominica", "Ecuador", "Egipto",
  "El Salvador", "Emiratos Árabes Unidos", "Eritrea", "Eslovaquia", "Eslovenia", "España", "Estados Unidos",
  "Estonia", "Esuatini", "Etiopía", "Filipinas", "Finlandia", "Fiyi", "Francia", "Gabón", "Gambia", "Georgia",
  "Ghana", "Granada", "Grecia", "Guatemala", "Guinea", "Guinea Ecuatorial", "Guinea-Bisáu", "Guyana", "Haití",
  "Honduras", "Hungría", "India", "Indonesia", "Irak", "Irán", "Irlanda", "Islandia", "Islas Marshall", "Israel",
  "Italia", "Jamaica", "Japón", "Jordania", "Kazajistán", "Kenia", "Kirguistán", "Kiribati", "Kosovo", "Kuwait",
  "Laos", "Lesoto", "Letonia", "Líbano", "Liberia", "Libia", "Liechtenstein", "Lituania", "Luxemburgo",
  "Macedonia del Norte", "Madagascar", "Malasia", "Malaui", "Maldivas", "Mali", "Malta", "Marruecos", "Mauricio",
  "Mauritania", "México", "Micronesia", "Moldavia", "Mónaco", "Mongolia", "Montenegro", "Mozambique",
  "Myanmar (Birmania)", "Namibia", "Nauru", "Nepal", "Nicaragua", "Níger", "Nigeria", "Noruega", "Nueva Zelanda",
  "Omán", "Países Bajos", "Pakistán", "Palaos", "Panamá", "Papúa Nueva Guinea", "Paraguay", "Perú", "Polonia",
  "Portugal", "Puerto Rico", "RAE de Hong Kong (China)", "RAE de Macao (China)", "Reino Unido",
  "República Centroafricana", "República Democrática del Congo", "República Dominicana", "Ruanda", "Rumanía",
  "Rusia", "Samoa", "San Cristóbal y Nieves", "San Marino", "San Vicente y las Granadinas", "Santa Lucía",
  "Santo Tomé y Príncipe", "Senegal", "Serbia", "Seychelles", "Sierra Leona", "Singapur", "Siria", "Somalia",
  "Sri Lanka", "Sudáfrica", "Sudán", "Sudán del Sur", "Suecia", "Suiza", "Surinam", "Tailandia", "Taiwán",
  "Tanzania", "Tayikistán", "Territorios Palestinos", "Timor-Leste", "Togo", "Tonga", "Trinidad y Tobago", "Túnez",
  "Turkmenistán", "Turquía", "Tuvalu", "Ucrania", "Uganda", "Uruguay", "Uzbekistán", "Vanuatu", "Venezuela",
  "Vietnam", "Yemen", "Yibuti", "Zambia", "Zimbabue",
];

const DNI_LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

/** Valida DNI/NIE españoles (con letra de control) o un pasaporte genérico. Devuelve un mensaje de error o "".
 * El formato español del DNI solo se exige si la nacionalidad es España: un DNI de Andorra u otro país
 * se valida como documento genérico (2026-11-17, una viajera andorrana no podía reservar). */
export function docError(tipo: string, raw: string, nacionalidad = "España"): string {
  const v = raw.replace(/[\s-]/g, "").toUpperCase();
  if (!v) return "Obligatorio";
  if (tipo === "DNI" && nacionalidad && nacionalidad !== "España") {
    return /^[A-Z0-9]{5,15}$/.test(v) ? "" : "Entre 5 y 15 letras o números";
  }
  if (tipo === "DNI") {
    if (!/^\d{8}[A-Z]$/.test(v)) return "8 números y una letra, p. ej. 12345678Z";
    return DNI_LETTERS[Number(v.slice(0, 8)) % 23] === v[8] ? "" : "La letra no corresponde a ese número";
  }
  if (tipo === "NIE") {
    if (!/^[XYZ]\d{7}[A-Z]$/.test(v)) return "Formato X1234567L";
    const n = Number("XYZ".indexOf(v[0]) + v.slice(1, 8));
    return DNI_LETTERS[n % 23] === v[8] ? "" : "La letra no corresponde a ese número";
  }
  return /^[A-Z0-9]{6,12}$/.test(v) ? "" : "Entre 6 y 12 letras o números";
}

/** 2026-12-09 (Oriol): reservas online solo de 25 a 55 años (edad el día de salida).
 *  Fuera de ese rango, que escriban y Oriol decide caso a caso. */
export const AGE_MIN = 25;
export const AGE_MAX = 55;

/** Rango de edad de una salida y cómo decirlo («de 25 a 55 años» / «de 60 años o más»). */
// 2026-12-22 (Oriol): la +60 se sigue anunciando «de 60 años o más», pero la validación acepta desde 55 (ageCheckMin).
export function ageRange(d?: { ageMin?: number; ageCheckMin?: number; ageMax?: number; ageCheckMax?: number } | null): { min: number; max: number; text: string } {
  const shown = d?.ageMin ?? AGE_MIN;
  const min = d?.ageCheckMin ?? shown;
  const shownMax = d?.ageMax ?? AGE_MAX;
  const max = d?.ageCheckMax ?? shownMax;
  return { min, max, text: d?.ageMin ? `de ${shown} años o más` : `de ${shown} a ${shownMax} años` };
}

export const tripName = (d: { n: number; label?: string }) => `Viaje ${d.label ?? d.n}`;

/** Edad en años cumplidos en la fecha `on` (por defecto hoy). */
export function ageOn(birthISO: string, on = new Date()): number {
  const b = new Date(birthISO + "T12:00:00");
  if (isNaN(b.getTime())) return -1;
  let a = on.getFullYear() - b.getFullYear();
  const m = on.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < b.getDate())) a--;
  return a;
}

export function maxBirthDateISO(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 18);
  return d.toISOString().slice(0, 10);
}

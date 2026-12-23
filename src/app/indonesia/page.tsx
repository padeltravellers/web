import { pageMeta } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import Header from "@/components/Header";
import DestinationFaq from "@/components/DestinationFaq";
import { indonesiaFaqs, indonesiaTrip } from "@/data/faqsDestinos";
import Footer from "@/components/Footer";
import TrackView from "@/components/TrackView";
import PhotoCarousel from "@/components/PhotoCarousel";
import TripCards from "@/components/TripCards";
import StickyMobileCta from "@/components/StickyMobileCta";
import BookingSteps from "@/components/BookingSteps";
import GoogleReviews, { RatingSummary } from "@/components/GoogleReviews";
import { contact } from "@/data/content";
import { getDestination, indonesiaStops, indonesiaTrips2027, Experience } from "@/data/destinations";

// Programa Pádel e Indonesia 2027 (Rev1, 30-nov-2026). Precio por salida (8-dic-2026).

const TAG_LABEL: Record<string, { label: string; color: string }> = {
  padel:      { label: "Pádel",       color: "bg-pt-green text-white" },
  cultura:    { label: "Cultura",     color: "bg-pt-clay text-white" },
  naturaleza: { label: "Naturaleza",  color: "bg-pt-green-soft text-white" },
  playa:      { label: "Playa",       color: "bg-pt-sand text-pt-ink" },
  libre:      { label: "Libre",       color: "bg-pt-green-pale text-pt-green" },
  social:     { label: "Social",      color: "bg-pt-cream text-pt-ink" },
};

const heroSlides = [
  { src: "/photos/indonesia/ruta/bromo-humo.jpg", alt: "Volcán Bromo al amanecer" },
  { src: "/photos/indonesia/ruta/lombok-sur-aerea.jpg", alt: "Costa sur de Lombok" },
  { src: "/photos/indonesia/ruta/gili-aerea.jpg", alt: "Gili Trawangan desde el aire" },
  { src: "/photos/indonesia/spots/yogyakarta.jpg", alt: "Templo de Borobudur al amanecer" },
];

const wa = (msg: string) => `${contact.whatsappLink}?text=${encodeURIComponent(msg)}`;
const WA_INFO = wa("Hola! Me interesa el viaje Pádel e Indonesia 2027 (Java, Lombok y Gili Trawangan). ¿Me contáis más?");

export const metadata = pageMeta({
  path: "/indonesia/",
  title: "Viaje de pádel a Indonesia en grupo 2027, 15 días",
  description:
    "15 días en grupo por Java, Lombok y Gili Trawangan: Borobudur, amanecer en el Bromo, playas y 5 partidos de pádel. Julio y septiembre de 2027, desde 1.675 €.",
  image: "/og/indonesia.jpg",
  imageAlt: "Volcán Bromo al amanecer, viaje Pádel e Indonesia 2027",
  absolute: true,
});

function SpotCard({ e }: { e: Experience }) {
  return (
    <article className="group bg-white border border-pt-green/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <PhotoCarousel photos={e.photos} alt={e.title} aspectClass="aspect-[4/3] rounded-none" sizes="(max-width:1024px) 50vw, 33vw" />
      <div className="p-6">
        <p className="font-display uppercase tracking-[0.22em] text-[10px] text-pt-clay mb-2">{e.short}</p>
        <h3 className="font-display font-bold text-xl text-pt-green mb-3 leading-tight">{e.title}</h3>
        <p className="text-sm text-pt-muted leading-relaxed">{e.text}</p>
      </div>
    </article>
  );
}

const HT = "/photos/indonesia/hoteles";
// 2026-12-09 (Oriol): «hay que poner mucho en valor los hoteles, son muy premium… hazle wooow».
// Datos SOLO del programa de Oriol (PDF 9-dic) y de las fichas de los hoteles. Gili T (Home Dejavu) NO incluye desayuno.
const BASE_STAY = {
  where: "Kuta, Lombok",
  name: "El Tropico Boutique Hotel",
  nights: "6 noches",
  stars: 4,
  kind: "Hotel boutique",
  text: "Nuestra casa en Lombok durante seis noches. Un hotel boutique de 4 estrellas de estilo mediterráneo y tropical, a 7 minutos a pie de la playa de Kuta, con tres piscinas para volver después de cada partido, cada playa y cada cascada.",
  highlights: ["3 piscinas entre jardines tropicales", "A 7 minutos a pie de la playa de Kuta", "Estilo mediterráneo y tropical", "Algunas habitaciones con piscina privada"],
  photos: [`${HT}/lombok-piscina.jpg`, `${HT}/lombok-piscina-2.jpg`, `${HT}/lombok-habitacion.jpg`, `${HT}/lombok-noche.jpg`],
};
const STAYS = [
  {
    where: "Yakarta",
    name: "FM7 Resort Hotel",
    nights: "1 noche",
    stars: 4,
    text: "Empezamos en Yakarta, en un hotel de 4 estrellas junto al aeropuerto, para descansar del viaje largo y volar a Yogyakarta a primera hora.",
    tags: ["Junto al aeropuerto", "Piscina", "Restaurante"],
    photos: [`${HT}/yakarta-habitacion.jpg`, `${HT}/yakarta-lobby.jpg`, `${HT}/yakarta-habitacion-2.jpg`, `${HT}/yakarta-hotel.jpg`],
  },
  {
    where: "Yogyakarta",
    name: "1O1 Style Yogyakarta Malioboro",
    nights: "3 noches",
    stars: 4,
    text: "Tres noches por todo lo alto: piscina en la azotea con vistas a la ciudad, gimnasio y restaurante, a unos 15 minutos a pie del centro y de Malioboro.",
    tags: ["Piscina en la azotea", "Gimnasio", "Restaurante"],
    photos: [`${HT}/yogya-piscina.jpg`, `${HT}/yogya-habitacion.jpg`, `${HT}/yogya-lobby.jpg`, `${HT}/yogya-hotel.jpg`],
  },
  {
    where: "Bromo",
    name: "Bawangan Bromo Hotel",
    nights: "1 noche",
    stars: 0,
    text: "Un hotel de madera de estilo javanés en las faldas del volcán, a unos 15 minutos de la entrada del parque, con jardín y vistas a las montañas. Dormir aquí es lo que permite ver el amanecer sobre el Bromo.",
    tags: ["Estilo javanés", "Vistas a las montañas", "Jardín"],
    photos: [`${HT}/bromo-habitacion.jpg`, `${HT}/bromo-cama.jpg`, `${HT}/bromo-terraza.jpg`, `${HT}/bromo-hotel.jpg`, "/photos/indonesia/ruta/bromo-volcan.jpg"],
  },
  {
    where: "Surabaya",
    name: "Platinum Hotel Tunjungan",
    nights: "1 noche",
    stars: 4,
    text: "Después del volcán, una noche para recargar en pleno centro de Surabaya: piscina, spa, gimnasio y restaurante antes de volar a Lombok.",
    tags: ["Piscina", "Spa", "Gimnasio"],
    photos: [`${HT}/surabaya-piscina.jpg`, `${HT}/surabaya-habitacion.jpg`, `${HT}/surabaya-hotel.jpg`],
  },
  {
    where: "Gili Trawangan",
    name: "Home Dejavu",
    nights: "2 noches",
    stars: 3,
    text: "El cierre en la isla sin coches: un hotel de 3 estrellas con piscina, jardín y restaurante, para moverte a pie o en bici hasta la playa y los atardeceres.",
    tags: ["Piscina", "Jardín", "Restaurante"],
    photos: [`${HT}/gili-piscina.jpg`, `${HT}/gili-habitacion.jpg`, `${HT}/gili-noche.jpg`, `${HT}/gili-bano.jpg`],
  },
];

function Stars({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="text-[#E9C58F] tracking-[0.18em] text-sm" aria-label={`${n} estrellas`}>
      {"★".repeat(n)}
    </span>
  );
}

export default function IndonesiaPage() {
  const d = getDestination("indonesia")!;
  const blocks = [
    ["Java · 6 días", d.itinerary.slice(0, 6)],
    ["Lombok · 6 días", d.itinerary.slice(6, 12)],
    ["Gili T · 3 días", d.itinerary.slice(12, 15)],
  ] as const;

  return (
    <>
      <Header transparent />
      <TrackView name="Indonesia" category="destino" />
      <main className="text-pt-ink">
        {/* HERO */}
        <section className="relative h-[85svh] min-h-[600px] overflow-hidden">
          {heroSlides.map((s, i) => (
            <div key={s.src} className="hero-slide">
              <Img src={s.src} alt={s.alt} fill priority={i === 0} loading={i === 0 ? undefined : "lazy"} className="object-cover" sizes="100vw" />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-pt-ink/30 via-pt-ink/20 to-pt-ink/90" />
          <div className="absolute inset-0 flex items-end pb-12">
            <div className="w-full px-6 sm:pr-6 sm:pl-10 md:pl-16 lg:pl-24 max-w-6xl text-white text-center sm:text-left fade-up">
              <h1>
                <span className="block font-display uppercase tracking-[0.26em] text-pt-cream text-sm md:text-base font-semibold mb-4">Nuevo · Viaje de pádel en grupo 2027</span>
                <span className="block font-display font-medium text-7xl md:text-9xl lg:text-[12rem] leading-[0.88] tracking-tight">Indonesia</span>
              </h1>
              <p className="mt-6 md:mt-8 max-w-2xl text-lg md:text-2xl font-medium leading-snug text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]">
                {d.shortPitch}
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto sm:mx-0">
                <Link href="#itinerario" className="px-9 py-4 rounded-full bg-white text-pt-green font-display font-semibold text-base md:text-lg text-center hover:bg-pt-cream transition">
                  Ver itinerario
                </Link>
                <Link href="#fechas" className="px-9 py-4 rounded-full bg-white text-pt-green font-display font-semibold text-base md:text-lg text-center hover:bg-pt-cream transition">
                  Fechas 2027
                </Link>
                <Link href="/reservar/?destino=indonesia" className="px-9 py-4 rounded-full bg-pt-clay text-white font-display font-semibold text-base md:text-lg text-center hover:brightness-105 shadow-lg shadow-pt-ink/30 transition">
                  Reservar plaza
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DATOS CLAVE */}
        <section className="bg-pt-green text-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 text-center">
            {[
              ["15 días", "Java, Lombok y Gili T"],
              ["2 salidas", "julio y septiembre"],
              ["5 días", "de pádel"],
              ["Coordinador español", "con el grupo todo el viaje"],
            ].map(([a, b]) => (
              <div key={a}>
                <p className="font-display font-semibold text-xl md:text-2xl leading-tight">{a}</p>
                <p className="text-pt-cream/75 text-sm mt-0.5">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INTRO */}
        <section className="px-6 lg:px-12 py-12 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Pádel e Indonesia</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-pt-green mb-7">
                Más allá
                <br />
                <span className="accent text-pt-clay inline-block mt-1">de Bali</span>
              </h2>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Esto no es un viaje organizado de los de siempre. Son 15 días recorriendo Indonesia con un grupo de gente
                como tú, con ganas de jugar a pádel, descubrir y vivir una aventura de verdad.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Empezamos en Java, entre los templos de Borobudur y Prambanan y el amanecer sobre el volcán Bromo. Seguimos
                en Lombok, con pádel, playas, cascadas y las Secret Gili. Y terminamos en Gili Trawangan, una pequeña isla sin
                coches, con más pádel, snorkel entre tortugas y atardeceres frente al mar.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed">
                Durante todo el viaje te acompaña el coordinador español de Padel Travellers, que vive en Bali y juega al pádel: en
                las excursiones, en el club y en cada plan. Vengas solo o acompañado, volverás con nuevos amigos.
              </p>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Img src="/photos/indonesia/ruta/prambanan.jpg" alt="Templo de Prambanan" fill className="object-cover" sizes="(max-width:1024px) 50vw, 30vw" />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Img src="/photos/indonesia/ruta/gili-columpio.jpg" alt="Atardecer en Gili Trawangan" fill className="object-cover" sizes="(max-width:1024px) 50vw, 30vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LA RUTA */}
        <section className="py-12 lg:py-14 px-6 lg:px-12 bg-pt-cream/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 max-w-2xl mx-auto">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">La ruta</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-[1.05]">Tres islas, un viaje</h2>
            </div>
            {indonesiaStops.map((s, si) => (
              <div key={s.region} className={si > 0 ? "mt-12" : ""}>
                <div className="mb-6 flex items-baseline justify-between border-b border-pt-green/15 pb-3 gap-4">
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-pt-green">{s.region}</h3>
                  <span className="font-display font-semibold text-pt-clay text-base md:text-xl shrink-0">{s.days}</span>
                </div>
                <p className="text-pt-muted mb-6 max-w-3xl">{s.text}</p>
                <div className={`grid gap-5 lg:gap-6 sm:grid-cols-2 ${s.spots.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                  {s.spots.map((e) => <SpotCard key={e.slug} e={e} />)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ITINERARIO */}
        <section id="itinerario" className="py-12 lg:py-14 px-6 lg:px-12 bg-pt-green-pale/40 scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 text-center">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Itinerario</p>
              <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-tight">15 días. Día a día.</h2>
              <p className="text-pt-muted mt-3">Pulsa cada día para ver el detalle.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-x-6 gap-y-8 items-start">
              {blocks.map(([label, days]) => (
                <div key={label}>
                  <p className="font-display font-semibold text-pt-green mb-3">{label}</p>
                  <div className="space-y-2">
                    {days.map((day) => (
                      <details key={day.day} className="day-card bg-white border border-pt-green/10 hover:border-pt-green/30 rounded-2xl overflow-hidden">
                        <summary className="day-summary cursor-pointer p-2 pr-4 flex items-center gap-3">
                          <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-pt-green-pale">
                            <Img src={day.photo} alt={day.title} fill className="object-cover" sizes="44px" loading="lazy" />
                          </div>
                          <span className="font-display font-bold text-xs uppercase tracking-[0.1em] text-pt-clay w-12 shrink-0">Día {day.day}</span>
                          <span className="flex-1 min-w-0 font-display font-medium text-pt-ink/90 leading-snug">{day.title}</span>
                          <span className="day-arrow w-7 h-7 rounded-full bg-pt-green-pale text-pt-green flex items-center justify-center transition-transform duration-300 shrink-0" aria-hidden>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </span>
                        </summary>
                        <div className="border-t border-pt-green/10 p-5">
                          <div className="space-y-3 text-[15px] text-pt-ink/85 leading-relaxed mb-4">
                            {day.description.split("\n\n").map((para, pi) => (
                              <p key={pi}>
                                {para.split(/\*\*(.+?)\*\*/g).map((chunk, ci) =>
                                  ci % 2 === 1 ? <strong key={ci} className="font-semibold text-pt-ink">{chunk}</strong> : chunk
                                )}
                              </p>
                            ))}
                          </div>
                          <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-pt-green-pale">
                            <Img src={day.photo} alt={day.title} fill className="object-cover" sizes="(max-width:1024px) 90vw, 400px" loading="lazy" />
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {day.tags.map((t) => (
                              <span key={t} className={`px-2.5 py-0.5 rounded-full text-[10px] font-display uppercase tracking-[0.18em] ${TAG_LABEL[t].color}`}>
                                {TAG_LABEL[t].label}
                              </span>
                            ))}
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PÁDEL */}
        <section className="py-12 lg:py-14 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">El pádel</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl leading-[1.05] text-pt-green mb-6">
                5 partidos de pádel
                <br />
                <span className="accent text-pt-clay">en Lombok y Gili T</span>
              </h2>
              <p className="text-pt-muted text-lg leading-relaxed mb-4">
                Jugamos en Padel La Reunion, el primer club de pádel de Kuta, con 6 pistas panorámicas cubiertas e
                iluminadas para jugar sin preocuparse del sol ni de la lluvia. Tiene cafetería, tienda y vestuarios.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed">
                Sea cual sea tu nivel, formamos parejas equilibradas para que cada partido sea igualado y todos disfruten.
                Combinamos el pádel con playas, cascadas y excursiones, y el último día de pádel lo jugamos en Gili Trawangan.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 lg:gap-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Img src="/photos/hero/5-grupo-padel.jpg" alt="Grupo de Padel Travellers jugando al pádel" fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" style={{ objectPosition: "50% 80%" }} />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Img src="/photos/indonesia/ruta/merese.jpg" alt="Colina de Merese, Lombok" fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
              </div>
            </div>
          </div>
        </section>

        {/* ALOJAMIENTO — 9-dic: hoteles muy en valor */}
        <section id="hoteles" className="relative overflow-hidden bg-pt-green text-white py-16 lg:py-24 px-6 lg:px-12">
          <div className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-pt-clay/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-48 -left-40 w-[560px] h-[560px] rounded-full bg-white/5 blur-3xl" aria-hidden />
          <div className="relative max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
              <p className="font-display uppercase tracking-[0.16em] text-base md:text-lg font-semibold text-pt-cream/70 mb-3">Alojamiento</p>
              <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.05]">
                Hoteles que también
                <br />
                <span className="accent text-pt-cream">son parte del viaje</span>
              </h2>
              <p className="text-white/80 text-lg mt-6 leading-relaxed">
                Los hemos elegido uno a uno para que, después de un día de templos, volcanes o pádel, vuelvas a un sitio que apetece de verdad: piscinas en la azotea, un hotel boutique con tres piscinas a un paso de la playa y una isla sin coches para cerrar el viaje.
              </p>
            </div>

            <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden mb-12 lg:mb-14">
              {[
                ["14", "noches de hotel"],
                ["6", "hoteles en la ruta"],
                ["4", "de 4 estrellas"],
                ["7", "piscinas para disfrutar"],
              ].map(([n, t]) => (
                <div key={t} className="bg-pt-green px-4 py-5 md:py-6 text-center">
                  <dt className="sr-only">{t}</dt>
                  <dd>
                    <span className="block font-display font-medium text-4xl md:text-5xl text-pt-cream">{n}</span>
                    <span className="block text-sm text-white/70 mt-1">{t}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* La base: El Tropico */}
            <article className="grid lg:grid-cols-12 gap-0 rounded-[28px] overflow-hidden bg-white/[0.06] border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] mb-6 lg:mb-8">
              <div className="relative lg:col-span-7">
                <PhotoCarousel photos={BASE_STAY.photos} alt={`${BASE_STAY.name}, ${BASE_STAY.where}`} aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px] rounded-none" sizes="(max-width:1024px) 100vw, 60vw" />
                <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-pt-clay px-4 py-1.5 font-display uppercase tracking-[0.16em] text-[11px] font-semibold text-white shadow-lg">
                  Nuestra base · {BASE_STAY.nights}
                </span>
              </div>
              <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-center">
                <p className="font-display uppercase tracking-[0.16em] text-xs font-semibold text-pt-cream/70">{BASE_STAY.where}</p>
                <h3 className="font-display font-medium text-3xl md:text-4xl leading-tight mt-2">{BASE_STAY.name}</h3>
                <p className="mt-2 flex items-center gap-3 text-sm text-white/70">
                  <Stars n={BASE_STAY.stars} /> {BASE_STAY.kind}
                </p>
                <p className="text-white/85 leading-relaxed mt-5">{BASE_STAY.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {BASE_STAY.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-white/90">
                      <span className="text-pt-clay mt-0.5" aria-hidden>✦</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Resto de la ruta */}
            <div className="grid gap-6 lg:gap-8 md:grid-cols-2">
              {STAYS.map((h, i) => (
                <article key={h.where} className={`${i === STAYS.length - 1 && STAYS.length % 2 ? "md:col-span-2 " : ""}group rounded-[28px] overflow-hidden bg-white/[0.06] border border-white/10 hover:bg-white/[0.09] hover:-translate-y-1 transition-all duration-300`}>
                  <div className="relative">
                    <PhotoCarousel photos={h.photos} alt={`${h.name}, ${h.where}`} aspectClass={`aspect-[16/10] ${i === STAYS.length - 1 && STAYS.length % 2 ? "md:aspect-[21/9] " : ""}rounded-none`} sizes="(max-width:768px) 100vw, 50vw" />
                    <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-pt-green/90 backdrop-blur px-3.5 py-1.5 font-display uppercase tracking-[0.14em] text-[11px] font-semibold text-white">
                      {String(i < 4 ? i + 1 : i + 2).padStart(2, "0")} · {h.where} · {h.nights}
                    </span>
                  </div>
                  <div className="p-6 lg:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display font-medium text-2xl md:text-3xl leading-tight">{h.name}</h3>
                      <Stars n={h.stars} />
                    </div>
                    <p className="text-white/80 leading-relaxed mt-3">{h.text}</p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {h.tags.map((t) => (
                        <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-pt-cream">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="text-center text-sm text-white/60 mt-10 max-w-2xl mx-auto leading-relaxed">
              Habitación compartida con tu acompañante o privada, como prefieras. Desayuno incluido en todos los hoteles menos en Gili Trawangan.
            </p>
          </div>
        </section>

        {/* INCLUIDO / NO INCLUIDO */}
        <section className="py-12 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Qué incluye</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-pt-green leading-[1.05]">Nos encargamos de todo</h2>
            </div>
            <div className="grid md:grid-cols-5 gap-5">
              <div className="md:col-span-3 bg-white rounded-3xl p-8 md:p-10 border border-pt-green/10 shadow-sm">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-11 h-11 rounded-2xl bg-pt-green text-white flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-pt-green">Incluido</h3>
                </div>
                <ul className="space-y-4">
                  {d.included.map((i) => (
                    <li key={i} className="flex gap-3 text-pt-ink leading-relaxed border-b border-pt-green/10 pb-4 last:border-0 last:pb-0">
                      <span className="text-pt-green text-xl leading-none shrink-0 mt-0.5">✓</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2 bg-pt-ink/95 text-pt-cream rounded-3xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-11 h-11 rounded-2xl bg-pt-clay text-white flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-pt-cream">No incluido</h3>
                </div>
                <ul className="space-y-4">
                  {d.notIncluded.map((i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-pt-cream/85 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <span className="text-pt-clay shrink-0">—</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ¿ES PARA TI? */}
        <section className="py-12 px-6 lg:px-12 bg-pt-green-pale/40">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">¿Es este viaje para ti?</p>
            <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green leading-[1.05] mb-6">Más que un viaje turístico</h2>
            <p className="text-pt-muted text-lg leading-relaxed mb-4">
              Es compartir cada día con un grupo que viene con ganas de jugar, reír y vivir algo diferente. Partidos en los
              que las sonrisas pesan más que el marcador y cenas entre desconocidos que acaban siendo amigos.
            </p>
            <p className="text-pt-muted text-lg leading-relaxed">
              Indonesia es su gente, su cultura y su ritmo: templos, volcanes, islas de agua turquesa y atardeceres que no se
              olvidan. Si te apetece descubrirla jugando al pádel y en buena compañía, este viaje es para ti.
            </p>
          </div>
        </section>

        {/* RESEÑAS */}
        <section className="py-12 lg:py-14 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">Reseñas</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 text-pt-green leading-[1.05]">
                Lo que dicen los que
                <br />
                <span className="accent text-pt-clay">ya viajaron</span>
              </h2>
              <div className="mt-8 flex justify-center divide-x divide-pt-green/15">
                {[["4", "años"], ["9", "viajes"], ["61", "viajeros"]].map(([n, l]) => (
                  <div key={l} className="px-6 md:px-10">
                    <p className="font-display font-semibold text-4xl md:text-5xl text-pt-green leading-none">{n}</p>
                    <p className="font-display uppercase tracking-[0.18em] text-xs text-pt-clay mt-2">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-center"><RatingSummary /></div>
            </div>
            <GoogleReviews />
          </div>
        </section>

        {/* FECHAS Y PRECIO */}
        <section id="fechas" className="py-12 lg:py-12 px-6 lg:px-12 bg-white scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Calendario 2027</p>
              <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-[1.05]">
                Dos salidas.
                <br />
                <span className="accent text-pt-clay">Elige la tuya</span>
              </h2>
            </div>

            <div className="max-w-xl mx-auto">
              <TripCards
                trips={indonesiaTrips2027}
                prefix="IND"
                gridClass="grid-cols-1 sm:grid-cols-2"
                hrefs={Object.fromEntries(indonesiaTrips2027.map((t) => [t.n, `/reservar/?destino=indonesia&viaje=${t.n}`]))}
              />
            </div>

            <p className="mt-8 text-sm text-pt-muted text-center max-w-2xl mx-auto leading-relaxed">
              Precio por persona según la salida y el tipo de habitación. Reservas tu plaza con 100 €, reembolsables hasta que se confirma el grupo.
              <br />
              ¿No sabes cuál te encaja? <a href={WA_INFO} className="text-pt-green font-medium hover:underline">Pregúntanos por WhatsApp</a>.
            </p>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES + datos estructurados (SEO, 14-dic-2026) */}
        <DestinationFaq title="Lo que más nos preguntan sobre Indonesia" faqs={indonesiaFaqs} trip={indonesiaTrip} />

        {/* CÓMO RESERVAR — mismo componente en todos los destinos */}
        <BookingSteps dest="indonesia" salidas="2 salidas, en julio y septiembre" />

        {/* CTA FINAL */}
        <section className="py-10 lg:py-12 px-6 lg:px-12 bg-pt-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-[1.05] mb-7">¿Vamos a Indonesia?</h2>
            <p className="text-pt-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Escríbenos por WhatsApp y te contamos todos los detalles del viaje.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={WA_INFO} className="px-10 py-4 rounded-full bg-pt-green text-white font-display font-bold text-lg hover:bg-pt-green-soft transition shadow-xl shadow-pt-green/20">
                Hablar por WhatsApp
              </a>
              <Link href="/bali" className="px-10 py-4 rounded-full border-2 border-pt-green text-pt-green font-display font-bold text-lg hover:bg-pt-green hover:text-white transition">
                Ver también Bali
              </Link>
            </div>
            <p className="mt-8 text-xs text-pt-muted/80">
              Foto de Borobudur: Wikimedia Commons,{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Borobudur_Sunrise_2012-01-05.jpg" target="_blank" rel="noopener" className="underline underline-offset-2">Borobudur</a> (Justine Hong, CC BY 2.0).
            </p>
          </div>
        </section>
      </main>
      <StickyMobileCta price={getDestination("indonesia")!.basePrice} dest="indonesia" />
      <Footer />
    </>
  );
}

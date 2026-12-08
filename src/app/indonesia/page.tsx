import Img from "@/components/Img";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackView from "@/components/TrackView";
import PhotoCarousel from "@/components/PhotoCarousel";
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

export const metadata = {
  title: "Indonesia · 14 días",
  description:
    "Pádel e Indonesia 2027: 14 días en grupo por Java, Lombok y Gili Trawangan. Borobudur, el amanecer en el Bromo, playas, cascadas y 5 días de pádel. Salidas en julio y septiembre.",
  openGraph: {
    images: [{ url: "https://padeltravellers.com/og/indonesia.jpg", width: 1200, height: 630, alt: "Volcán Bromo al amanecer — viaje Pádel e Indonesia 2027" }],
  },
};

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
const STAYS = [
  {
    where: "Yogyakarta",
    name: "1O1 STYLE Yogyakarta Malioboro",
    nights: "3 noches",
    text: "Hotel de 4 estrellas en pleno centro, cerca de Malioboro, con piscina en lo alto y vistas a toda la ciudad, gimnasio y un buen desayuno buffet.",
    tags: ["Piscina con vistas", "Gimnasio", "Desayuno buffet"],
    photos: [`${HT}/yogya-piscina.jpg`, `${HT}/yogya-habitacion.jpg`, `${HT}/yogya-lobby.jpg`, `${HT}/yogya-hotel.jpg`],
    wide: false,
  },
  {
    where: "Bromo",
    name: "Bawangan Bromo Hotel",
    nights: "1 noche",
    text: "Hotel de madera de estilo javanés en las faldas del volcán, a unos 15 minutos de la entrada del parque, con vistas a las montañas.",
    tags: ["Estilo javanés", "Vistas a las montañas"],
    photos: [`${HT}/bromo-habitacion.jpg`, "/photos/indonesia/ruta/bromo-volcan.jpg"],
    wide: false,
  },
  {
    where: "Surabaya",
    name: "Platinum Hotel Tunjungan",
    nights: "1 noche",
    text: "Hotel de 4 estrellas en pleno centro de la ciudad, con piscina infinita en la azotea, spa y gimnasio.",
    tags: ["Piscina en la azotea", "Spa", "Gimnasio"],
    photos: [`${HT}/surabaya-piscina.jpg`, `${HT}/surabaya-habitacion.jpg`, `${HT}/surabaya-hotel.jpg`],
    wide: false,
  },
  {
    where: "Kuta, Lombok",
    name: "El Tropico Boutique Hotel",
    nights: "6 noches",
    text: "Hotel boutique de 4 estrellas de estilo mediterráneo y tropical, a 7 minutos a pie de la playa de Kuta. Nuestra casa en Lombok, con tres piscinas para descansar entre partido y partido.",
    tags: ["3 piscinas", "A 7 min de la playa", "Boutique"],
    photos: [`${HT}/lombok-piscina.jpg`, `${HT}/lombok-piscina-2.jpg`, `${HT}/lombok-habitacion.jpg`],
    wide: true,
  },
  {
    where: "Gili T",
    name: "Home Dejavu",
    nights: "2 noches",
    text: "Hotel con encanto de madera y piedra entre jardines tropicales, cerca de la playa y del puerto de Gili Trawangan, con piscina, jacuzzi y habitaciones con terraza. Sus huéspedes le dan un 9 sobre 10.",
    tags: ["Piscina", "Jacuzzi", "9/10 en Booking"],
    photos: [`${HT}/gili-piscina.jpg`, `${HT}/gili-habitacion.jpg`, `${HT}/gili-noche.jpg`, `${HT}/gili-bano.jpg`],
    wide: true,
  },
];

const STEPS = [
  ["Llamada inicial", "Una videollamada para conocernos, explicarte el viaje en detalle y resolver todas tus dudas."],
  ["Reserva tu plaza", "Confirma la fecha y reserva tu plaza con solo 100 €, reembolsables."],
  ["Confirmación del grupo", "Con 8 reservas se confirma el viaje. Es el momento de comprar los vuelos, y te ayudamos a encontrar las mejores combinaciones."],
  ["Segundo pago", "1.000 € al confirmarse el grupo."],
  ["Llamada grupal", "Un encuentro online para que el grupo se conozca y ultimar detalles."],
  ["Último pago", "El resto, 30 días antes del viaje. ¡Y a preparar la maleta!"],
];

export default function IndonesiaPage() {
  const d = getDestination("indonesia")!;
  const blocks = [
    ["Java · 5 días", d.itinerary.slice(0, 5)],
    ["Lombok · 6 días", d.itinerary.slice(5, 11)],
    ["Gili T · 3 días", d.itinerary.slice(11, 14)],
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
              <p className="font-display uppercase tracking-[0.26em] text-pt-cream text-sm md:text-base font-semibold mb-4">Nuevo · Viaje en grupo 2027</p>
              <h1 className="font-display font-medium text-7xl md:text-9xl lg:text-[12rem] leading-[0.88] tracking-tight">Indonesia</h1>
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
                <a href={WA_INFO} className="px-9 py-4 rounded-full bg-pt-clay text-white font-display font-semibold text-base md:text-lg text-center hover:brightness-105 shadow-lg shadow-pt-ink/30 transition">
                  Quiero información
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DATOS CLAVE */}
        <section className="bg-pt-green text-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 text-center">
            {[
              ["14 días", "Java, Lombok y Gili T"],
              ["2 salidas", "julio y septiembre"],
              ["5 días", "de pádel"],
              ["Coordinador", "con el grupo todo el viaje"],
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
                Esto no es un viaje organizado de los de siempre. Son 14 días recorriendo Indonesia con un grupo de gente
                como tú, con ganas de jugar a pádel, descubrir y vivir una aventura de verdad.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Empezamos en Java, entre los templos de Borobudur y Prambanan y el amanecer sobre el volcán Bromo. Seguimos
                en Lombok, con pádel, playas, cascadas y las Secret Gili. Y terminamos en Gili Trawangan, una pequeña isla sin
                coches, con más pádel, snorkel entre tortugas y atardeceres frente al mar.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed">
                Durante todo el viaje te acompaña un coordinador de Padel Travellers que vive en Bali y juega al pádel: en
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
              <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-tight">14 días. Día a día.</h2>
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
                            <Img src={day.photo} alt="" fill className="object-cover" sizes="44px" loading="lazy" />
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
                5 días de pádel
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

        {/* ALOJAMIENTO */}
        <section className="py-12 lg:py-14 px-6 lg:px-12 bg-pt-cream/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Alojamiento</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-[1.05]">13 noches en hoteles con encanto</h2>
              <p className="text-pt-muted text-lg mt-4 max-w-2xl mx-auto">Piscinas infinitas, un hotel boutique a un paso de la playa y una isla sin coches para terminar. Todos con desayuno, en habitación compartida con tu acompañante o privada, como prefieras.</p>
            </div>
            <div className="grid gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-6">
              {STAYS.map((h) => (
                <article
                  key={h.where}
                  className={`group bg-white border border-pt-green/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${h.wide ? "lg:col-span-3" : "lg:col-span-2"}`}
                >
                  <div className="relative">
                    <PhotoCarousel
                      photos={h.photos}
                      alt={`${h.name}, ${h.where}`}
                      aspectClass={`${h.wide ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"} rounded-none`}
                      sizes={h.wide ? "(max-width:1024px) 50vw, 50vw" : "(max-width:1024px) 50vw, 33vw"}
                    />
                    <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-pt-green/90 backdrop-blur px-3.5 py-1.5 font-display uppercase tracking-[0.14em] text-[11px] font-semibold text-white">
                      {h.where} · {h.nights}
                    </span>
                  </div>
                  <div className="p-6 lg:p-7">
                    <h3 className="font-display font-bold text-2xl text-pt-green leading-tight mb-3">{h.name}</h3>
                    <p className="text-pt-muted leading-relaxed mb-4">{h.text}</p>
                    <div className="flex flex-wrap gap-2">
                      {h.tags.map((t) => (
                        <span key={t} className="rounded-full bg-pt-cream/70 px-3 py-1 text-xs font-medium text-pt-green">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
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
        <section id="fechas" className="py-12 px-6 lg:px-12 bg-pt-green text-white relative overflow-hidden scroll-mt-20">
          <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-pt-clay/20 blur-3xl" />
          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/70">Salidas 2027</span>
              <h2 className="font-display font-medium text-3xl md:text-5xl mt-2 leading-tight">Dos fechas, 14 días</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {indonesiaTrips2027.map((t) => (
                <a
                  key={t.n}
                  href={wa(`Hola! Me interesa el viaje Pádel e Indonesia 2027, salida del ${t.range}.`)}
                  className="group bg-white text-pt-ink rounded-3xl p-7 flex flex-col hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-display font-light text-4xl text-pt-green">{String(t.n).padStart(2, "0")}</span>
                    <span className="font-display uppercase tracking-[0.22em] text-[10px] text-pt-muted">{t.month}</span>
                  </div>
                  <div className="font-display font-semibold text-2xl leading-tight">{t.range}</div>
                  <div className="text-sm text-pt-muted mt-1 mb-5">14 días · Java, Lombok y Gili T</div>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="rounded-2xl bg-pt-cream/50 px-4 py-3">
                      <div className="font-display font-bold text-2xl text-pt-green">{t.shared}</div>
                      <div className="text-xs text-pt-muted mt-0.5">habitación compartida</div>
                    </div>
                    <div className="rounded-2xl bg-pt-cream/50 px-4 py-3">
                      <div className="font-display font-bold text-2xl text-pt-green">{t.privada}</div>
                      <div className="text-xs text-pt-muted mt-0.5">habitación privada</div>
                    </div>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-2 font-display font-semibold text-pt-clay group-hover:gap-3 transition-all">
                    Pedir información <span aria-hidden>→</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-10 max-w-3xl mx-auto bg-white/10 backdrop-blur rounded-3xl p-7 md:p-8 border border-white/20 text-center">
              <p className="font-display uppercase tracking-[0.14em] text-sm font-semibold text-pt-cream/80 mb-2">Reserva tu plaza</p>
              <p className="font-display font-semibold text-2xl md:text-3xl">Desde 1.650 € por persona</p>
              <p className="text-pt-cream/85 mt-3 leading-relaxed">
                Precio por persona según la salida y el tipo de habitación. Reservas tu plaza con{" "}
                <span className="accent text-xl text-pt-cream">100 €</span>, reembolsables hasta que se confirma el grupo.
              </p>
            </div>
          </div>
        </section>

        {/* CÓMO RESERVAR */}
        <section className="py-12 px-6 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Cómo reservar</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-[1.05]">¿Te animas?</h2>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STEPS.map(([t, x], i) => (
                <li key={t} className="rounded-2xl border border-pt-green/10 p-6 bg-pt-cream/30">
                  <span className="font-display font-light text-4xl text-pt-clay">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display font-bold text-lg text-pt-green mt-2 mb-1.5">{t}</h3>
                  <p className="text-sm text-pt-muted leading-relaxed">{x}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-pt-muted text-center max-w-2xl mx-auto">
              Si no se forma el grupo mínimo de 8 personas, te devolvemos el 100 % o te ofrecemos cambiar de fecha.
            </p>
          </div>
        </section>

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
      <Footer />
    </>
  );
}

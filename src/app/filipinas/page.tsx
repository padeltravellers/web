import Img from "@/components/Img";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackView from "@/components/TrackView";
import PhotoCarousel from "@/components/PhotoCarousel";
import GoogleReviews, { RatingSummary } from "@/components/GoogleReviews";
import { contact } from "@/data/content";
import { getDestination, filipinasStops, Experience } from "@/data/destinations";

// Programa Pádel y Filipinas 2027 (4-17 julio). Precio por confirmar. Fotos del viaje 2026 en /photos/filipinas/2026.

const TAG_LABEL: Record<string, { label: string; color: string }> = {
  padel:      { label: "Pádel",       color: "bg-pt-green text-white" },
  cultura:    { label: "Cultura",     color: "bg-pt-clay text-white" },
  naturaleza: { label: "Naturaleza",  color: "bg-pt-green-soft text-white" },
  playa:      { label: "Playa",       color: "bg-pt-sand text-pt-ink" },
  libre:      { label: "Libre",       color: "bg-pt-green-pale text-pt-green" },
  social:     { label: "Social",      color: "bg-pt-cream text-pt-ink" },
};

const heroSlides = [
  { src: "/photos/filipinas/2026/siargao-costa.jpg", alt: "Costa de Siargao con palmeras" },
  { src: "/photos/filipinas/web/chocolate-hills-2.jpg", alt: "Chocolate Hills en Bohol" },
  { src: "/photos/filipinas/2026/osmena-peak.jpg", alt: "Vistas desde Osmeña Peak, Cebú" },
  { src: "/photos/filipinas/2026/kawasan-grupo.jpg", alt: "El grupo en Kawasan Falls" },
];

const wa = (msg: string) => `${contact.whatsappLink}?text=${encodeURIComponent(msg)}`;
const WA_INFO = wa("Hola! Me interesa el viaje Pádel y Filipinas 2027 (4-17 julio). ¿Me contáis más?");

export const metadata = {
  title: "Filipinas · 14 días",
  description:
    "Pádel y Filipinas 2027: 14 días en grupo por Bohol, Moalboal y Siargao, del 4 al 17 de julio. 6 días de partidos de pádel, snorkel con sardinas, Kawasan Falls e island hopping.",
  openGraph: {
    images: [{ url: "https://padeltravellers.com/og/filipinas.jpg", width: 1200, height: 630, alt: "Costa de Siargao — viaje Pádel y Filipinas 2027" }],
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

const A = "/photos/filipinas/web";
const ALOJAMIENTOS = [
  { zona: "Manila", noches: "1 noche", text: "Hotel en la ciudad para la primera noche, antes de volar a Bohol.", photos: [`${A}/manila-bahia.jpg`] },
  { zona: "Bohol · Alona Beach", noches: "4 noches", text: "Hotel en la zona de Alona Beach, en Panglao.", photos: [`${A}/aloj-bohol.jpg`, `${A}/aloj-bohol-2.jpg`] },
  { zona: "Moalboal", noches: "3 noches", text: "Resort frente al mar, con piscina.", photos: [`${A}/aloj-moalboal.jpg`, `${A}/aloj-moalboal-2.jpg`] },
  { zona: "Siargao · General Luna", noches: "5 noches", text: "Alojamiento entre palmeras, con piscina, en General Luna.", photos: [`${A}/aloj-siargao.jpg`, `${A}/aloj-siargao-2.jpg`, `${A}/aloj-siargao-3.jpg`] },
];

const STEPS = [
  ["Escríbenos", "Cuéntanos qué te interesa y resolvemos todas tus dudas por WhatsApp."],
  ["Reserva tu plaza", "La reserva es de 100 €."],
  ["Prepara tu viaje", "Compras tus vuelos desde tu origen (llegada a Manila el 4 de julio) y te acompañamos con los detalles."],
];

export default function FilipinasPage() {
  const d = getDestination("filipinas")!;
  const blocks = [
    ["Manila · 1 noche", d.itinerary.slice(0, 1)],
    ["Bohol · 4 noches", d.itinerary.slice(1, 5)],
    ["Moalboal · 3 noches", d.itinerary.slice(5, 8)],
    ["Siargao · 5 noches", d.itinerary.slice(8, 14)],
  ] as const;

  return (
    <>
      <Header transparent />
      <TrackView name="Filipinas" category="destino" />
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
              <h1 className="font-display font-medium text-7xl md:text-9xl lg:text-[12rem] leading-[0.88] tracking-tight">Filipinas</h1>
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
              ["14 días", "Bohol, Moalboal y Siargao"],
              ["4 – 17 julio", "una sola salida"],
              ["6 días", "de partidos de pádel"],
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
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Pádel y Filipinas</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-pt-green mb-7">
                Tres islas
                <br />
                <span className="accent text-pt-clay inline-block mt-1">y mucho pádel</span>
              </h2>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                14 días recorriendo Filipinas con un grupo de gente como tú, con ganas de jugar a pádel,
                descubrir y vivir una aventura de verdad.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Empezamos en Manila y seguimos en Bohol, con Balicasag y las Chocolate Hills. Después, Moalboal, con el
                banco de sardinas, las tortugas y Kawasan Falls. Terminamos en Siargao, con island hopping, lagunas y
                playas.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed">
                Te acompaña un coordinador de Padel Travellers durante todo el viaje. Cada viajero vuela desde su origen.
                Vengas solo o acompañado, volverás con nuevos amigos.
              </p>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Img src="/photos/filipinas/2026/intro-kawasan.jpg" alt="El grupo en el cañón de Kawasan Falls, Moalboal" fill className="object-cover" sizes="(max-width:1024px) 50vw, 30vw" />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Img src="/photos/filipinas/2026/intro-maasin.jpg" alt="El grupo en canoa por el Maasin River, Siargao" fill className="object-cover" sizes="(max-width:1024px) 50vw, 30vw" />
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
            {filipinasStops.map((s, si) => (
              <div key={s.region} className={si > 0 ? "mt-12" : ""}>
                <div className="mb-6 flex items-baseline justify-between border-b border-pt-green/15 pb-3 gap-4">
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-pt-green">{s.region}</h3>
                  <span className="font-display font-semibold text-pt-clay text-base md:text-xl shrink-0">{s.days}</span>
                </div>
                <p className="text-pt-muted mb-6 max-w-3xl">{s.text}</p>
                <div className={`grid gap-5 lg:gap-6 sm:grid-cols-2 ${s.spots.length === 4 ? "lg:grid-cols-4" : s.spots.length === 2 ? "max-w-4xl mx-auto" : "lg:grid-cols-3"}`}>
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

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 items-start">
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
                6 días de partidos
                <br />
                <span className="accent text-pt-clay">en dos islas</span>
              </h2>
              <p className="text-pt-muted text-lg leading-relaxed mb-4">
                Jugamos 2 días en Bohol Padel Club y 4 días en Padel and Palms, en General Luna (Siargao). Son solo
                partidos con el grupo, sin clases.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed">
                Sea cual sea tu nivel, formamos parejas equilibradas para que cada partido sea igualado y todos disfruten.
                Combinamos el pádel con playas, cascadas y excursiones.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 lg:gap-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Img src="/photos/filipinas/2026/padel-bohol-grupo.jpg" alt="El grupo en Bohol Padel Club" fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Img src="/photos/filipinas/2026/padel-palms-pista.jpg" alt="Pista de Padel and Palms en Siargao" fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
              </div>
            </div>
          </div>
        </section>

        {/* ALOJAMIENTO */}
        <section className="py-12 lg:py-14 px-6 lg:px-12 bg-pt-cream/40">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Alojamiento</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-[1.05] mb-5">13 noches en habitación privada</h2>
              <p className="text-pt-muted text-lg leading-relaxed">
                Habitaciones privadas, con un máximo de 2 personas y nunca con desconocidos. El desayuno no está incluido.
              </p>
            </div>
            <div className="grid gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ALOJAMIENTOS.map((a) => (
                <article key={a.zona} className="bg-white border border-pt-green/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <PhotoCarousel photos={a.photos} alt={`Alojamiento en ${a.zona}`} aspectClass="aspect-[4/5] rounded-none" sizes="(max-width:1024px) 50vw, 25vw" />
                  <div className="p-6">
                    <p className="font-display uppercase tracking-[0.22em] text-[10px] text-pt-clay mb-2">{a.noches}</p>
                    <h3 className="font-display font-bold text-xl text-pt-green mb-3 leading-tight">{a.zona}</h3>
                    <p className="text-sm text-pt-muted leading-relaxed">{a.text}</p>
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
              Filipinas es mar, islas y trayectos entre ellas. Habrá excursiones de día entero, de 8:00 a 17:00, y quizá
              algún chaparrón tropical que cambie los planes. Si eso también te parece parte de la aventura, este viaje es
              para ti.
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
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/70">Salida 2027</span>
              <h2 className="font-display font-medium text-3xl md:text-5xl mt-2 leading-tight">4 – 17 julio, 14 días</h2>
            </div>
            <div className="grid gap-5 max-w-md mx-auto">
              {d.trips.map((t) => (
                <a
                  key={t.n}
                  href={wa(`Hola! Me interesa el viaje Pádel y Filipinas 2027, salida del ${t.range}.`)}
                  className="group bg-white text-pt-ink rounded-3xl p-7 flex flex-col hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-display font-light text-4xl text-pt-green">{String(t.n).padStart(2, "0")}</span>
                    <span className="font-display uppercase tracking-[0.22em] text-[10px] text-pt-muted">{t.month}</span>
                  </div>
                  <div className="font-display font-semibold text-2xl leading-tight">{t.range}</div>
                  <div className="text-sm text-pt-muted mt-1 mb-5">14 días · Bohol, Moalboal y Siargao</div>
                  <span className="mt-auto inline-flex items-center gap-2 font-display font-semibold text-pt-clay group-hover:gap-3 transition-all">
                    Pedir información <span aria-hidden>→</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-10 max-w-3xl mx-auto bg-white/10 backdrop-blur rounded-3xl p-7 md:p-8 border border-white/20 text-center">
              <p className="font-display uppercase tracking-[0.14em] text-sm font-semibold text-pt-cream/80 mb-2">Precio 2027</p>
              <p className="font-display font-semibold text-2xl md:text-3xl">Por confirmar</p>
              <p className="text-pt-cream/85 mt-3 leading-relaxed">
                Estamos cerrando el precio. Escríbenos y te lo enviamos en cuanto esté. La reserva es de{" "}
                <span className="accent text-xl text-pt-cream">100 €</span>.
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
           </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-10 lg:py-12 px-6 lg:px-12 bg-pt-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-[1.05] mb-7">¿Vamos a Filipinas?</h2>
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
           </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

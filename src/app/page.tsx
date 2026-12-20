import Img from "@/components/Img";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleReviews, { RatingSummary } from "@/components/GoogleReviews";
import { contact } from "@/data/content";
import { destinations } from "@/data/destinations";

export const metadata = {
  title: { absolute: "Viajes de pádel en grupo a Bali, Indonesia y Filipinas 2027 · Padel Travellers" },
  description:
    "Viajes de pádel en grupo a Bali, Indonesia y Filipinas en 2027. Pádel con partidos por niveles, cultura y aventura, alojamiento privado y coordinador con el grupo todo el viaje. Ven solo o acompañado.",
};

const heroSlides = [
  { src: "/photos/hero/1-piscina.jpg", alt: "Piscina del club sobre los arrozales" },
  { src: "/photos/hero/4-grupo-cancha.jpg", alt: "Grupo Padel Travellers en la cancha" },
  { src: "/photos/indonesia/ruta/bromo-volcan.jpg", alt: "Amanecer en el volcán Bromo, Java (Indonesia)" },
  { src: "/photos/hero/2-padel.jpg", alt: "Partido de pádel en BPA" },
  { src: "/photos/filipinas/web/sandbar-siargao.jpg", alt: "Playa de arena blanca en Siargao (Filipinas)" },
  { src: "/photos/hero/5-grupo-padel.jpg", alt: "Grupo de pádel", position: "50% 80%" },
  { src: "/photos/hero/3-sunset.jpg", alt: "Atardecer en la costa de Bali" },
];

const ptStats = [
  { value: "4", label: "Años organizando", suffix: "" },
  { value: "9", label: "Viajes completados", suffix: "" },
  { value: "61", label: "Viajeros", suffix: "" },
];

// 2026-12-20 (Oriol): los 5 pilares, genéricos para todos los destinos y con más fotos.
const pillars = [
  {
    kicker: "El pádel",
    title: "Pádel de verdad, en los mejores clubs",
    text:
      "En cada destino elegimos el club: Bali Padel Academy entre los arrozales de Bali, Padel La Reunion en Lombok, Bohol Padel Club y Padel and Palms en Filipinas. Partidos con el grupo en pistas igualadas y, en Bali, clases de máximo 4 jugadores.",
    chips: ["Partidos igualados", "Clases de máx. 4", "Ven solo o en pareja"],
    photos: ["/photos/bali/partidos/2.jpg", "/photos/filipinas/2026/padel-bohol-noche.jpg", "/photos/bali/entrenos/3.jpg"],
  },
  {
    kicker: "Los alojamientos",
    title: "Hoteles que también son parte del viaje",
    text:
      "Hoteles boutique y de 4 estrellas, muchos con piscina, elegidos uno a uno. Siempre en habitación privada: máximo dos personas y nunca compartes con desconocidos.",
    chips: ["Habitación privada", "Elegidos uno a uno", "Con piscina"],
    photos: ["/photos/indonesia/hoteles/lombok-noche.jpg", "/photos/indonesia/hoteles/bromo-cama.jpg", "/photos/indonesia/hoteles/yogya-piscina.jpg"],
  },
  {
    kicker: "Los destinos",
    title: "Sitios que conocemos de primera mano",
    text:
      "Vivimos en Bali y cada ruta la recorremos antes nosotros: probamos los hoteles, las pistas, los barcos y las excursiones. Solo llevamos al grupo a los sitios que nos han enamorado.",
    chips: ["Vivimos en Bali", "Rutas probadas", "Rincones auténticos"],
    photos: ["/photos/filipinas/2026/kawasan-salto.jpg", "/photos/indonesia/ruta/borobudur.jpg", "/photos/bali/ubud-norte/1.jpg"],
  },
  {
    kicker: "El acompañamiento",
    title: "Contigo de principio a fin",
    text:
      "Un coordinador de Padel Travellers viaja con el grupo todo el viaje: te recibe al aterrizar, organiza cada traslado, comparte pista contigo y está para lo que necesites. Tú solo disfrutas.",
    chips: ["Desde que aterrizas", "Juega con el grupo", "Siempre disponible"],
    photos: ["/photos/bali/tanah-lot/2.jpg", "/photos/filipinas/2026/island-hopping.jpg", "/photos/filipinas/2026/sugba-grupo.jpg"],
  },
  {
    kicker: "Todo incluido",
    title: "Un precio cerrado, sin bote común",
    text:
      "Alojamiento, pádel, actividades y entradas, transporte durante el viaje y coordinador. Lo sabes todo desde el primer día: sin bote común ni sorpresas en destino. Fuera quedan solo los vuelos, las comidas y el seguro.",
    chips: ["Sin bote común", "Actividades y entradas", "Traslados incluidos"],
    photos: ["/photos/filipinas/2026/kawasan-grupo.jpg", "/photos/bali/surf/1.jpg", "/photos/filipinas/2026/balicasag-grupo.jpg"],
  },
];

export default function Home() {
  return (
    <>
      <Header transparent />
      <main className="text-pt-ink">
        {/* HERO */}
        <section className="relative h-[85svh] min-h-[600px] overflow-hidden">
          {heroSlides.map((s, i) => (
            <div key={s.src} className="hero-slide">
              <Img
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                className="object-cover"
                sizes="100vw"
                style={(s as { position?: string }).position ? { objectPosition: (s as { position?: string }).position } : undefined}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-pt-green/40 via-pt-green/15 to-pt-green/85" />
          <div className="absolute inset-0 flex items-end pb-12 lg:pb-10">
            <div className="w-full px-6 sm:pr-6 sm:pl-10 md:pl-16 lg:pl-24 max-w-6xl text-white text-center sm:text-left fade-up">
              <h1 className="font-display font-medium text-[40px] leading-[1.1] sm:text-5xl md:text-7xl lg:text-8xl md:leading-[1.15] tracking-tight">
                Viajes en Grupo
                <br />
                <span className="accent">Pádel y Aventura</span>
              </h1>
              <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto sm:mx-0">
                <Link href="/reservar/" className="px-9 py-4 rounded-full bg-pt-clay text-white font-display font-semibold text-base md:text-lg text-center hover:brightness-105 shadow-lg shadow-pt-ink/30 transition">
                  Reservar plaza
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* STATS — compacto */}
        <section className="bg-pt-cream py-12 lg:py-12 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto text-center">
            <div className="grid grid-cols-3 items-end gap-4 md:gap-8 divide-x divide-pt-green/25">
              {ptStats.map((s) => (
                <div key={s.label} className="px-1 md:px-4">
                  <div className="flex items-start justify-center text-pt-green">
                    {s.suffix && (
                      <span className="font-display font-bold text-3xl md:text-5xl mt-1 md:mt-3">{s.suffix}</span>
                    )}
                    <span className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-[0.85]">
                      {s.value}
                    </span>
                  </div>
                  <div className="font-display font-semibold uppercase tracking-[0.24em] text-[10px] md:text-sm text-pt-green mt-3 md:mt-4">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ¿Qué es Padel Travellers? */}
        <section className="px-6 lg:px-12 py-10 lg:py-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">¿Qué es Padel Travellers?</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-pt-green mb-8">
                Viajes que combinan
                <br />
                <span className="accent text-pt-clay">pádel y aventura</span>
              </h2>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Padel Travellers nació como la unión de dos pasiones: viajar y el pádel. Diseñamos viajes en
                grupo a destinos que conocemos bien, donde se combinan pista, cultura y descubrimiento.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed mb-5">
                Somos viajeros, jugadores y apasionados de los sitios que elegimos. Nuestra misión es abrir
                esas puertas al resto del mundo, vivir cada destino como locales: enseñar los rincones que nos
                inspiran, colaborar con proveedores de la zona y respetar la cultura del lugar.
              </p>
              <p className="text-pt-muted text-lg leading-relaxed mb-8">
                Aquí no importa si vienes acompañado o solo, si llevas años jugando al pádel o si acabas de
                empezar. Lo único que necesitas son ganas de vivir la aventura.
              </p>
              <Link href="/sobre" className="inline-flex items-center gap-2 font-display font-medium text-base text-pt-green hover:gap-3 transition-all">
                Conoce el equipo y la historia
                <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="lg:col-span-7 grid gap-3 lg:gap-4">
              <div className="aspect-[16/9] relative rounded-2xl overflow-hidden">
                <Img src="/photos/bali/entrenos/3.jpg" alt="Grupo de Padel Travellers en la pista de Bali Padel Academy" fill className="object-cover" sizes="(max-width:1024px) 100vw, 55vw" />
              </div>
              <div className="aspect-[16/9] relative rounded-2xl overflow-hidden">
                <Img src="/photos/bali/ubud-norte/1.jpg" alt="Terrazas de arroz con palmeras en el norte de Ubud" fill className="object-cover" sizes="(max-width:1024px) 100vw, 55vw" />
              </div>
            </div>
          </div>
        </section>

        {/* DESTINOS */}
        <section id="destinos" className="bg-pt-cream/50 py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">Viajes</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05] text-pt-green">
                Nuestros destinos
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {destinations.map((d) => (
                <Link
                  key={d.slug}
                  href={`/${d.slug}`}
                  className="group relative aspect-[4/5] lg:aspect-[4/3] rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-500 no-tap-highlight"
                >
                  <Img src={d.hero} alt={d.heroAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:1024px) 100vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pt-ink via-pt-ink/30 to-transparent" />
                  {d.status !== "open" && (
                    <span className={`absolute top-5 left-5 px-3 py-1.5 rounded-full backdrop-blur text-white text-[11px] font-display uppercase tracking-[0.22em] ${d.status === "info" ? "bg-pt-green/85" : "bg-pt-clay/85"}`}>
                      {d.status === "info" ? "Nuevo 2027" : "Próximamente"}
                    </span>
                  )}
                  <div className="absolute left-6 right-6 bottom-6 text-white">
                    <h3 className="font-display text-5xl md:text-6xl font-medium leading-none mb-3">{d.name}</h3>
                    <p className="text-white/95 text-base md:text-lg leading-snug mb-4 max-w-md font-light">{d.cardTagline}</p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm md:text-base mb-5">
                      <span><span className="opacity-70">Duración </span>{d.duration}</span>
                      {d.status === "open" && (
                        <>
                          <span><span className="opacity-70">Grupo </span>{d.groupSize}</span>
                          <span><span className="opacity-70">Desde </span>{d.basePrice}</span>
                        </>
                      )}
                    </div>
                    <div className="inline-flex items-center gap-2 font-display font-semibold text-base group-hover:gap-3 transition-all">
                      {d.status === "comingsoon" ? "Lista de espera" : "Ver destino"}
                      <span aria-hidden>→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ¿POR QUÉ PADEL TRAVELLERS? — 5 pilares en zigzag con mosaico de fotos */}
        <section className="py-12 lg:py-16 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">¿Por qué Padel Travellers?</span>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05] text-pt-green">
              Cinco cosas
              <br />
              <span className="accent text-pt-clay">que nos hacen diferentes</span>
            </h2>
          </div>
          <div className="space-y-14 lg:space-y-20">
            {pillars.map((p, i) => (
              <div key={p.title} className="grid lg:grid-cols-12 gap-7 lg:gap-14 items-center">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="grid grid-cols-5 grid-rows-2 gap-3 lg:gap-4 h-[340px] sm:h-[420px] lg:h-[460px]">
                    <div className="group relative col-span-3 row-span-2 rounded-3xl overflow-hidden">
                      <Img src={p.photos[0]} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:1024px) 60vw, 35vw" />
                    </div>
                    {p.photos.slice(1).map((ph) => (
                      <div key={ph} className="group relative col-span-2 rounded-3xl overflow-hidden">
                        <Img src={ph} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:1024px) 40vw, 22vw" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="font-display font-medium text-6xl lg:text-7xl leading-none text-pt-clay/30 tabular-nums">0{i + 1}</span>
                    <span className="font-display uppercase tracking-[0.14em] text-sm font-semibold text-pt-clay">{p.kicker}</span>
                  </div>
                  <h3 className="font-display font-medium text-3xl md:text-4xl leading-[1.1] text-pt-green mb-5">{p.title}</h3>
                  <p className="text-pt-muted text-lg leading-relaxed mb-6">{p.text}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <li key={c} className="inline-flex items-center gap-2 rounded-full bg-pt-green-pale/60 text-pt-green px-4 py-2 text-sm font-display font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-pt-clay" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CÓMO RESERVAR — recorrido con línea que une los pasos + calendario de pagos */}
        <section className="relative bg-pt-green text-pt-cream py-14 lg:py-20 px-6 lg:px-12 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-pt-clay/20 blur-3xl" aria-hidden />
          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/80">Cómo reservar</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05]">
                De la idea a la pista, <span className="accent text-pt-cream">en cuatro pasos</span>
              </h2>
            </div>
            <ol className="relative grid md:grid-cols-4 gap-8 md:gap-6">
              <span className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-pt-cream/30" aria-hidden />
              <span className="md:hidden absolute left-7 top-7 bottom-7 border-l-2 border-dashed border-pt-cream/30" aria-hidden />
              {[
                { n: "1", title: "Eliges destino y fecha", text: "Bali, Indonesia o Filipinas, de junio a octubre. ¿Dudas? Te ayudamos por WhatsApp." },
                { n: "2", title: "Reservas online", text: "En cinco minutos: eliges habitación, rellenas tus datos y te llega la confirmación por email." },
                { n: "3", title: "Aseguras tu plaza", text: "Con 100 €, reembolsables hasta que se confirma el grupo." },
                { n: "4", title: "Vives el viaje", text: "Te recibimos al aterrizar y te acompañamos hasta el último día." },
              ].map((s, i) => (
                <li key={s.n} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                  <div className={`relative z-10 shrink-0 w-14 h-14 rounded-full grid place-items-center font-display font-semibold text-xl ring-8 ring-pt-green ${i === 3 ? "bg-pt-clay text-white" : "bg-pt-cream text-pt-green"}`}>{s.n}</div>
                  <div className="pt-2 md:pt-5">
                    <h3 className="font-display font-semibold text-xl mb-2">{s.title}</h3>
                    <p className="text-pt-cream/80 leading-relaxed text-[15px] md:max-w-[15rem] md:mx-auto">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-14 lg:mt-16 rounded-3xl bg-pt-cream/[0.07] border border-pt-cream/15 p-6 md:p-8">
              <p className="font-display uppercase tracking-[0.14em] text-xs font-semibold text-pt-cream/70 mb-5 text-center md:text-left">Así pagas, sin sorpresas</p>
              <div className="grid sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x divide-pt-cream/15">
                {[
                  { when: "Hoy, al reservar", amount: "100 €", note: "Reembolsables hasta que se confirma el grupo" },
                  { when: "Al confirmarse el grupo", amount: "1.000 €", note: "Con un mínimo de 8 viajeros" },
                  { when: "30 días antes de salir", amount: "El resto", note: "Y a hacer la maleta" },
                ].map((p) => (
                  <div key={p.when} className="sm:px-6 first:sm:pl-0 last:sm:pr-0 text-center sm:text-left">
                    <div className="text-sm text-pt-cream/70">{p.when}</div>
                    <div className="font-display font-semibold text-3xl my-1">{p.amount}</div>
                    <div className="text-xs text-pt-cream/60">{p.note}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/reservar/" className="inline-block text-center px-10 py-4 rounded-full bg-pt-cream text-pt-green font-display font-semibold text-lg hover:bg-white transition shadow-2xl shadow-pt-ink/30">
                Reservar plaza
              </Link>
              <a href={contact.whatsappLink} className="inline-block text-center px-10 py-4 rounded-full border-2 border-pt-cream/40 font-display font-semibold text-lg hover:bg-pt-cream/10 transition">
                Preguntar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* REVIEWS — Featurable widget (real Google reviews) */}
        <section className="py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">Reseñas</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 text-pt-green leading-[1.05]">
                Lo que dicen
                <br />
                <span className="accent text-pt-clay">nuestros viajeros</span>
              </h2>
              <div className="mt-7 flex justify-center"><RatingSummary /></div>
            </div>

            <GoogleReviews />

            <div className="text-center mt-10">
              <a
                href="https://maps.app.goo.gl/VKFUsVDmY8sWB2DU7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-display font-medium text-pt-green hover:bg-pt-green-pale transition group"
              >
                Ver todas las reseñas en Google
                <span aria-hidden className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative py-10 lg:py-18 overflow-hidden bg-pt-ink text-white">
          <div className="absolute inset-0">
            <Img src="/photos/extra/atardecer/3.jpg" alt="" fill className="object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-br from-pt-ink via-pt-ink/85 to-pt-green/60" />
          </div>
          <div className="relative px-6 lg:px-12 max-w-4xl mx-auto text-center">
            <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/80 mb-3 inline-block">Temporada 2027</span>
            <h2 className="font-display font-medium text-5xl md:text-7xl leading-[1.05] mb-10">
              Tres destinos
              <br />
              <span className="accent text-pt-cream">elige el tuyo</span>
            </h2>
            <p className="text-lg text-pt-cream/85 max-w-2xl mx-auto mb-12 leading-relaxed">
              Bali, Indonesia y Filipinas, con salidas de junio a octubre. Las fechas de verano se llenan antes:
              si ya sabes cuándo puedes, mejor no dejarlo para el final.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
              {[
                ["Bali", "/bali/"],
                ["Indonesia", "/indonesia/"],
                ["Filipinas", "/filipinas/"],
              ].map(([name, href]) => (
                <Link key={href} href={href} className="px-9 py-4 rounded-full bg-white text-pt-green font-display font-bold text-base hover:bg-pt-cream transition shadow-2xl shadow-pt-green/30">
                  Fechas {name} 2027
                </Link>
              ))}
            </div>
            <a href={contact.whatsappLink} className="inline-block mt-6 font-display font-semibold text-pt-cream/85 underline underline-offset-4 hover:text-white">
              ¿Dudas? Escríbenos por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

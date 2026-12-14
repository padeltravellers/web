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
  { src: "/photos/hero/2-padel.jpg", alt: "Partido de pádel en BPA" },
  { src: "/photos/hero/5-grupo-padel.jpg", alt: "Grupo de pádel", position: "50% 80%" },
  { src: "/photos/hero/3-sunset.jpg", alt: "Atardecer en la costa de Bali" },
];

const ptStats = [
  { value: "4", label: "Años organizando", suffix: "" },
  { value: "9", label: "Viajes completados", suffix: "" },
  { value: "61", label: "Viajeros", suffix: "" },
];

const pillars = [
  {
    title: "Pádel en clubs premium",
    text:
      "Pistas seleccionadas en cada destino. En Bali jugamos en BPA: 7 pistas cubiertas de clase mundial entre los arrozales de Canggu, con coaches NOX.",
    photo: "/photos/extra/bpa/aerial.jpg",
  },
  {
    title: "Alojamientos confort",
    text:
      "Hoteles con desayuno incluido. Habitaciones privadas siempre — nunca compartirás con desconocidos. Máximo dos personas por habitación si vais juntos.",
    photo: "/photos/villa/1.jpg",
  },
  {
    title: "Coordinador local",
    text:
      "Un coordinador balinés y jugador de pádel viaja con el grupo todo el viaje. Mucha experiencia: conoce la isla como nadie y te la enseña desde dentro, la Bali auténtica. Y con él, el equipo español de Padel Travellers, que también vive en Bali: siempre disponible y compartiendo con el grupo pista y planes durante el viaje.",
    photo: "/photos/extra/la-brisa/2.jpg",
  },
  {
    title: "Sin bote común",
    text:
      "Alojamiento, pádel, actividades, entradas, transporte interno y coordinador incluidos. Un precio cerrado, sin sorpresas en destino.",
    photo: "/photos/extra/comida/1.jpg",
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
                <Link href="/bali/" className="px-9 py-4 rounded-full bg-white text-pt-green font-display font-semibold text-base md:text-lg text-center hover:bg-pt-cream transition">
                  Descubre Bali 2027
                </Link>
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
                grupo a destinos pensados, donde se combinan pista, cultura y descubrimiento.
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

        {/* ¿POR QUÉ ELEGIRNOS? — con foto en cada card */}
        <section className="py-10 lg:py-10 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">¿Por qué elegirnos?</span>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05] text-pt-green">
              Cuatro razones
              <br />
              <span className="accent text-pt-clay">que cambian el viaje</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <div key={p.title} className="group bg-white border border-pt-green/10 rounded-3xl overflow-hidden hover:border-pt-green hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden bg-pt-cream/40">
                  <Img src={p.photo} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:1024px) 50vw, 25vw" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-pt-green mb-3">{p.title}</h3>
                  <p className="text-sm text-pt-muted leading-relaxed">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CÓMO RESERVAR */}
        <section className="bg-pt-green text-pt-cream py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/80">Cómo reservar</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05]">
                Cuatro pasos <span className="accent text-pt-cream">sin sorpresas</span>
              </h2>
            </div>
            <ol className="relative grid md:grid-cols-4 gap-6 md:gap-8 max-w-md md:max-w-none mx-auto">
              <span className="md:hidden absolute left-5 top-6 bottom-6 w-px bg-pt-cream/25" aria-hidden />
              {[
                { n: "01", title: "Eliges fecha", text: "8 salidas a Bali de junio a octubre. Si dudas, te ayudamos por WhatsApp." },
                { n: "02", title: "Reservas online", text: "En unos minutos: eliges habitación, rellenas tus datos y te llega la confirmación por email." },
                { n: "03", title: "100 € reembolsables", text: "Aseguran tu plaza hasta que se confirma el grupo. El resto, en dos pagos." },
                { n: "04", title: "Vives el viaje", text: "El coordinador te espera al aterrizar y no te suelta hasta volver." },
              ].map((s) => (
                <li key={s.n} className="relative flex gap-4 md:block">
                  <div className="relative z-10 shrink-0 w-10 h-10 md:w-auto md:h-auto rounded-full md:rounded-none bg-pt-clay md:bg-transparent grid place-items-center md:block font-display font-semibold md:font-medium text-sm md:text-6xl text-white md:text-pt-cream/40 md:mb-4">{s.n}</div>
                  <div className="pt-1.5 md:pt-0">
                  <h3 className="font-display font-semibold text-lg md:text-xl mb-1 md:mb-3">{s.title}</h3>
                  <p className="text-pt-cream/85 leading-relaxed text-[15px] md:text-sm">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-14 text-center">
              <Link href="/reservar/" className="inline-block px-10 py-4 rounded-full bg-pt-cream text-pt-green font-display font-semibold text-lg hover:bg-white transition shadow-2xl shadow-pt-cream/20">
                Reservar plaza
              </Link>
            </div>
          </div>
        </section>

        {/* REVIEWS — Featurable widget (real Google reviews) */}
        <section className="py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay">Reseñas</span>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 text-pt-green leading-[1.05]">
                Lo que dicen los que
                <br />
                <span className="accent text-pt-clay">ya volvieron</span>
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
            <span className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/80 mb-3 inline-block">Próximas fechas 2027</span>
            <h2 className="font-display font-medium text-5xl md:text-7xl leading-[1.05] mb-10">
              Ocho salidas
              <br />
              <span className="accent text-pt-cream">elige la tuya</span>
            </h2>
            <p className="text-lg text-pt-cream/85 max-w-2xl mx-auto mb-12 leading-relaxed">
              De junio a octubre. Cada quincena, un viaje. Los del verano se llenan antes — si te encaja agosto,
              mejor que hablemos pronto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/bali" className="px-10 py-4 rounded-full bg-white text-pt-green font-display font-bold text-base hover:bg-pt-cream transition shadow-2xl shadow-pt-green/30">
                Ver fechas Bali 2027
              </Link>
              <a href={contact.whatsappLink} className="px-10 py-4 rounded-full border-2 border-white/40 font-display font-bold text-base hover:bg-white/10 transition">
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

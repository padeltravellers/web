import Link from "next/link";
import Img from "@/components/Img";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { bookingSteps, StepsList } from "@/components/BookingSteps";
import { contact, pricing } from "@/data/content";
import { destinations } from "@/data/destinations";

export const metadata = {
  alternates: { canonical: "/como-reservar/" },
  title: "Cómo reservar",
  description: "Cómo reservar tu plaza paso a paso: reserva online con 100 € reembolsables, confirmación del grupo, segundo pago y pago final.",
};

const steps = bookingSteps({ salidas: "Bali, Indonesia o Filipinas, con salidas de junio a octubre.", online: true });

const cancellationRules = [
  {
    label: "Antes de confirmar el grupo",
    detail: "Te devolvemos todo lo pagado, también la reserva.",
  },
  {
    label: "Grupo confirmado",
    detail: "No hay devolución. Aun así, intentamos recuperar lo posible de los proveedores y estudiamos cada caso.",
  },
  {
    label: "Si no llegamos a 8 viajeros",
    detail: "Te devolvemos el 100 % o te pasamos a otra salida.",
  },
];

export default function ReservarPage() {
  return (
    <>
      <Header />
      <main className="text-pt-ink">
        <section className="px-6 lg:px-12 pt-14 pb-12 lg:pt-14 lg:pb-12 max-w-5xl mx-auto text-center">
          <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Cómo reservar</p>
          <h1 className="font-display font-medium text-5xl md:text-7xl text-pt-green leading-[1.05]">
            Cuatro pasos
            <br />
            <span className="accent text-pt-clay">sin sorpresas</span>
          </h1>
          <p className="text-lg text-pt-muted max-w-2xl mx-auto mt-7 leading-relaxed">
            Reserva con 100 € reembolsables y el resto, en dos pagos antes del viaje.
          </p>
        </section>

        <section className="px-6 lg:px-12 pb-10 max-w-6xl mx-auto">
          {/* Móvil: línea de tiempo compacta. Escritorio: 4 tarjetas. */}
          <StepsList steps={steps} />
        </section>

        {/* DESTINOS */}
        <section className="bg-pt-cream/50 py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3 text-center">Elige destino</p>
            <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green text-center leading-[1.05] mb-12">
              ¿A dónde quieres viajar?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {destinations.map((d) => (
                <Link
                  key={d.slug}
                  href={d.status === "open" ? `/reservar/?destino=${d.slug}` : `/${d.slug}`}
                  className={`group relative aspect-[4/3] rounded-3xl overflow-hidden ${d.status === "open" ? "" : "opacity-90"}`}
                >
                  <Img src={d.hero} alt={d.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pt-ink to-pt-ink/10" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-display uppercase tracking-[0.22em] ${d.status === "open" ? "bg-white/20 backdrop-blur text-white" : "bg-pt-clay text-white"}`}>
                      {d.status === "open" ? "Disponible 2027" : d.status === "info" ? "Nuevo 2027" : "Próximamente"}
                    </span>
                  </div>
                  <div className="absolute left-5 right-5 bottom-5 text-white">
                    <h3 className="font-display font-medium text-5xl mb-2">{d.name}</h3>
                    <p className="text-white/90 text-sm mb-4">{d.shortPitch}</p>
                    <span className="inline-flex items-center gap-2 font-display font-semibold text-sm group-hover:gap-3 transition-all">
                      {d.status === "open" ? "Reservar" : d.status === "info" ? "Ver el viaje" : "Lista de espera"}
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PRECIO + Política de cancelación */}
        <section className="py-10 lg:py-10 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-5">
            <div className="bg-pt-green text-white rounded-3xl p-7 md:p-12 relative overflow-hidden">
              <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-pt-clay/20 blur-3xl" />
              <div className="relative">
                <p className="font-display uppercase tracking-[0.26em] text-xs font-semibold text-pt-cream/70 mb-5">Pagos</p>
                <h2 className="font-display font-medium text-3xl md:text-4xl leading-tight mb-7">
                  Tres plazos.<br/>
                  <span className="accent text-pt-cream">Sin sorpresas</span>
                </h2>
                <ul className="space-y-3 text-pt-cream/90">
                  <li className="flex justify-between gap-4 border-b border-white/15 pb-3">
                    <span className="font-display">Reserva</span>
                    <span className="font-display font-bold">{pricing.deposit}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-b border-white/15 pb-3">
                    <span className="font-display">Confirmación del grupo</span>
                    <span className="font-display font-bold">1.000€</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="font-display">30 días antes del viaje</span>
                    <span className="font-display font-bold">Resto</span>
                  </li>
                </ul>
                <p className="text-pt-cream/75 text-sm mt-7 leading-relaxed">
                  El precio total depende del destino y la fecha: Bali desde <strong className="text-white">{pricing.base}</strong> e
                  Indonesia desde <strong className="text-white">1.675€</strong> por persona en habitación compartida. Lo tienes en la página de cada viaje.
                </p>
              </div>
            </div>

            <div className="bg-white border border-pt-green/10 rounded-3xl p-7 md:p-12">
              <p className="font-display uppercase tracking-[0.26em] text-xs font-semibold text-pt-clay mb-5">Política de cancelación</p>
              <h2 className="font-display font-medium text-3xl md:text-4xl text-pt-green leading-tight mb-7">
                Flexibles cuando podemos
              </h2>
              <ul className="space-y-3">
                {cancellationRules.map((r) => (
                  <li key={r.label} className="border-t border-pt-green/10 pt-3">
                    <div className="font-display font-semibold text-pt-green text-sm">{r.label}</div>
                    <div className="text-sm text-pt-muted">{r.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FORM DE CONTACTO */}
        <section className="py-10 lg:py-10 px-6 lg:px-12 bg-pt-cream">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Empieza por aquí</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-pt-green leading-[1.05] mb-6">
                Déjanos tus datos
                <br />
                <span className="accent text-pt-clay">y te escribimos</span>
              </h2>
              <p className="text-pt-muted text-lg max-w-xl mx-auto leading-relaxed">
                Si prefieres ir más rápido, escríbenos por WhatsApp y respondemos el mismo día.
              </p>
            </div>

            <LeadForm />

            <div className="mt-10 text-center text-sm text-pt-muted">
              <span>O directo: </span>
              <a
                href={`${contact.whatsappLink}?text=${encodeURIComponent("Hola! Me interesan vuestros viajes de pádel. ¿Me contáis?")}`}
                className="font-display font-semibold text-pt-green hover:underline"
              >
                WhatsApp {contact.whatsapp}
              </a>
              <span> · </span>
              <a href={`mailto:${contact.email}`} className="font-display font-semibold text-pt-green hover:underline">
                {contact.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

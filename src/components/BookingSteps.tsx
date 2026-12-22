// «Cómo reservar»: un único bloque para la portada, los destinos y /como-reservar/.
// 2026-12-22 (Oriol): el diseño de la portada en todas partes. La bola va botando de paso en paso y acaba en «Vives el viaje».
// En los destinos, los importes salen de las salidas (src/data/booking.ts): si cambia un precio, cambia aquí solo.
import Link from "next/link";
import InView from "@/components/InView";
import PaymentPlan, { type PlanOption } from "@/components/PaymentPlan";
import { contact } from "@/data/content";
import { bookingDests, DEPOSIT, eur, priceOf, SECOND_PAYMENT, type RoomKey } from "@/data/booking";

type Props = {
  /** Destino de la página. Sin él, textos generales (portada). */
  dest?: "bali" | "indonesia" | "filipinas";
  /** Frase de salidas del paso 1, p. ej. «8 salidas, de junio a octubre». */
  salidas?: string;
  heading?: "h1" | "h2";
  /** Calendario de pagos + botones. */
  payments?: boolean;
};

function planOptions(dest: NonNullable<Props["dest"]>): PlanOption[] {
  const ds = bookingDests[dest].departures;
  return (["compartida", "individual"] as RoomKey[]).map((room) => {
    const prices = ds.map((d) => priceOf(d, room));
    const min = Math.min(...prices);
    const varies = Math.max(...prices) !== min;
    return { key: room, label: room === "compartida" ? "compartida" : "individual", total: eur(min), rest: eur(min - DEPOSIT - SECOND_PAYMENT), varies };
  });
}

// Cada bote es una parábola entre dos círculos (centros al 12,5 / 37,5 / 62,5 / 87,5 % del ancho).
const ARCS = [125, 375, 625].map((x) => `M${x} 64 Q${x + 125} -56 ${x + 250} 64`).join(" ");

export default function BookingSteps({ dest, salidas, heading = "h2", payments = true }: Props) {
  const H = heading;
  const bd = dest ? bookingDests[dest] : null;
  const waText = `Hola! Quiero reservar un viaje de pádel${bd ? ` a ${bd.name}` : ""} y tengo una duda.`;
  const steps = [
    {
      title: bd ? "Eliges fecha" : "Eliges destino y fecha",
      text: bd ? (
        <>
          <a href="#fechas" className="text-pt-cream underline decoration-pt-cream/40 underline-offset-4 hover:decoration-pt-cream">{salidas}</a>. ¿Dudas? Te ayudamos por WhatsApp.
        </>
      ) : (
        "Bali, Indonesia o Filipinas, de junio a octubre. ¿Dudas? Te ayudamos por WhatsApp."
      ),
    },
    { title: "Reservas online", text: "En cinco minutos: eliges habitación, rellenas tus datos y te llega la confirmación por email." },
    { title: "Aseguras tu plaza", text: "Con 100 €, reembolsables hasta que se confirma el grupo." },
    { title: "Vives el viaje", text: "Te recibimos al aterrizar y te acompañamos hasta el último día." },
  ];

  return (
    <section id="como-reservar" className="relative bg-pt-green text-pt-cream py-14 lg:py-20 px-6 lg:px-12 overflow-hidden scroll-mt-16">
      <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-pt-clay/20 blur-3xl" aria-hidden />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-24">
          <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/80">Cómo reservar</p>
          <H className="font-display font-medium text-4xl md:text-5xl lg:text-6xl mt-2 leading-[1.05] text-balance">
            Reserva tu plaza, <span className="accent text-pt-cream">en cuatro pasos</span>
          </H>
        </div>

        <InView className="bounce relative">
          {/* Escritorio: trayectoria de la bola */}
          <div className="hidden md:block absolute inset-x-0 -top-16 h-16 pointer-events-none" aria-hidden>
            <svg viewBox="0 0 1000 64" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
              <path d={ARCS} fill="none" stroke="currentColor" strokeOpacity="0.38" strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="bounce-x absolute bottom-0 left-[12.5%] w-3/4">
              <span className="bounce-ball absolute bottom-0 -left-2 w-4 h-4 rounded-full bg-pt-clay" />
            </span>
          </div>

          <ol className="relative grid md:grid-cols-4 gap-9 md:gap-0">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:text-center md:px-3">
                {i < steps.length - 1 && (
                  <span className="md:hidden absolute left-7 top-14 -bottom-9 border-l-2 border-dotted border-pt-cream/40" aria-hidden />
                )}
                <div
                  className={`bounce-hit relative z-10 shrink-0 w-14 h-14 rounded-full grid place-items-center font-display font-semibold text-xl ${i === 3 ? "bg-pt-clay text-white" : "bg-pt-cream text-pt-green"}`}
                  style={{ "--hit": i } as React.CSSProperties}
                  aria-hidden
                >
                  {i + 1}
                </div>
                <div className="pt-1.5 md:pt-5">
                  <h3 className="font-display font-semibold text-xl mb-2">{s.title}</h3>
                  <p className="text-pt-cream/80 leading-relaxed text-[15px] md:max-w-[15rem] md:mx-auto text-pretty">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </InView>

        {payments && (
          <>
            <PaymentPlan deposit={eur(DEPOSIT)} second={eur(SECOND_PAYMENT)} options={dest ? planOptions(dest) : undefined} />
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href={dest ? `/reservar/?destino=${dest}` : "/reservar/"} className="inline-block text-center px-10 py-4 rounded-full bg-pt-cream text-pt-green font-display font-semibold text-lg hover:bg-white transition shadow-2xl shadow-pt-ink/30">
                Reservar plaza
              </Link>
              <a href={`${contact.whatsappLink}?text=${encodeURIComponent(waText)}`} className="inline-block text-center px-10 py-4 rounded-full border-2 border-pt-cream/40 font-display font-semibold text-lg hover:bg-pt-cream/10 transition">
                Preguntar por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

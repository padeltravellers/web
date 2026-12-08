// «Cómo reservar»: un único proceso para todos los destinos.
// Bali es la referencia; Indonesia, Filipinas y los que vengan usan exactamente estos pasos.
// Solo cambian la frase de salidas (paso 1) y, si el destino aún no tiene reserva online,
// el paso 2 (se reserva por WhatsApp).

export type BookingStep = { n: string; title: string; text: string };

export function bookingSteps(opts: { salidas: string; online: boolean }): BookingStep[] {
  return [
    {
      n: "01",
      title: "Eliges fecha",
      text: `${opts.salidas} Si dudas, te ayudamos por WhatsApp a elegir la que mejor encaja.`,
    },
    opts.online
      ? {
          n: "02",
          title: "Reservas online",
          text: "En unos minutos: eliges habitación, rellenas tus datos y te llega la confirmación por email.",
        }
      : {
          n: "02",
          title: "Reservas tu plaza",
          text: "Nos escribes por WhatsApp, eliges habitación y te guiamos con la reserva.",
        },
    {
      n: "03",
      title: "100 € reembolsables",
      text: "Aseguran tu plaza hasta que se confirma el grupo. El resto, en dos pagos.",
    },
    {
      n: "04",
      title: "Vives el viaje",
      text: "El coordinador te espera al aterrizar y no te suelta hasta volver. A disfrutar.",
    },
  ];
}

export function StepsList({ steps }: { steps: BookingStep[] }) {
  return (
    <ol className="relative md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 lg:gap-7 space-y-6 md:space-y-0 max-w-md md:max-w-none mx-auto">
      <span className="md:hidden absolute left-5 top-6 bottom-6 w-px bg-pt-clay/30" aria-hidden />
      {steps.map((s) => (
        <li key={s.n} className="relative flex gap-4 md:block md:bg-white md:border md:border-pt-green/10 md:rounded-3xl md:p-7 md:hover:shadow-xl md:transition">
          <span className="relative z-10 shrink-0 w-10 h-10 md:w-auto md:h-auto rounded-full md:rounded-none bg-pt-clay md:bg-transparent text-white md:text-pt-clay/80 grid place-items-center md:block font-display font-semibold md:font-medium text-sm md:text-5xl md:mb-4">
            {s.n}
          </span>
          <div className="pt-1.5 md:pt-0">
            <h3 className="font-display font-bold text-lg md:text-xl text-pt-green mb-1 md:mb-3 leading-tight">{s.title}</h3>
            <p className="text-[15px] md:text-sm text-pt-muted leading-relaxed">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Sección para las páginas de destino: mismos pasos, mismos pagos y misma nota en todas.
export default function BookingSteps({ salidas, online }: { salidas: string; online: boolean }) {
  return (
    <section className="py-12 px-6 lg:px-12 bg-pt-cream/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Cómo reservar</p>
          <h2 className="font-display font-medium text-4xl md:text-6xl text-pt-green leading-[1.05]">
            Cuatro pasos
            <br />
            <span className="accent text-pt-clay">sin sorpresas</span>
          </h2>
        </div>
        <StepsList steps={bookingSteps({ salidas, online })} />
        <p className="mt-10 text-sm text-pt-muted text-center max-w-2xl mx-auto leading-relaxed">
          Pagos: 100 € de reserva, 1.000 € al confirmarse el grupo y el resto, 30 días antes del viaje.
          <br />
          Si no llegamos a 8 viajeros, te devolvemos el 100 % o te pasamos a otra salida.
        </p>
      </div>
    </section>
  );
}

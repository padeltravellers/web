import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/data/content";

export const metadata = pageMeta({
  path: "/preguntas/",
  title: "Preguntas frecuentes sobre los viajes de pádel",
  description:
    "Qué incluye el viaje, cómo se reserva y se paga, cancelaciones, nivel de pádel, habitaciones, vuelos, seguro, visado y pasaporte.",
});

type Faq = { q: string; a: string };

const groups: { title: string; items: Faq[] }[] = [
  {
    title: "El viaje",
    items: [
      {
        q: "¿Qué incluye el precio?",
        a: "Alojamiento en habitación privada, los partidos de pádel con el grupo, todas las actividades y entradas del itinerario, los traslados y barcos durante el viaje y el coordinador de Padel Travellers con el grupo de principio a fin. El detalle de cada viaje lo tienes en la página de su destino.",
      },
      {
        q: "¿Qué no incluye?",
        a: "Los vuelos internacionales, las comidas y cenas, el seguro de viaje (obligatorio), el visado si hace falta y los planes opcionales de los días libres. En algunas rutas tampoco entran ciertos vuelos internos: lo indicamos en la página de cada viaje. No hay bote común ni recargos.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Depende del destino y la fecha. Por persona en habitación compartida: Bali, desde 1.490 €; Indonesia, desde 1.675 €, y Filipinas, 1.850 €. La habitación individual lleva suplemento. Tienes todos los precios en la página de cada viaje.",
      },
      {
        q: "¿Cuántas personas sois en cada grupo?",
        a: "Entre 8 y 12 viajeros. El viaje se confirma cuando el grupo llega a 8.",
      },
      {
        q: "Voy solo o sola, ¿es raro?",
        a: "Al contrario: mucha gente viene sola y es la mejor forma de conocer a todo el grupo. Te asignamos habitación individual y desde el primer partido ya no vas solo.",
      },
      {
        q: "¿Cómo son las habitaciones?",
        a: "Hoteles elegidos uno a uno, muchos con piscina. Si vienes con alguien, compartís habitación entre vosotros; si vienes solo, habitación individual. Nunca te ponemos con alguien que no conoces.",
      },
      {
        q: "¿Quién nos acompaña?",
        a: "Un coordinador de Padel Travellers, que conoce el destino y juega al pádel, va con el grupo durante todo el viaje: te recibe al aterrizar, organiza cada traslado y está para lo que necesites.",
      },
      {
        q: "¿Y las comidas y cenas?",
        a: "No están incluidas, pero solemos comer y cenar juntos: el coordinador propone el sitio y cada uno paga lo suyo. En todos nuestros destinos se come muy bien y a buen precio.",
      },
      {
        q: "¿Los días libres son realmente libres?",
        a: "Sí. Son para que hagas lo que más te apetezca: una excursión, playa, beach clubs, spa, surf… Al final el grupo siempre se acaba organizando y los planes se hacen juntos. Los opcionales se pagan aparte.",
      },
      {
        q: "¿Qué destinos tenéis?",
        a: "En 2027 tenemos tres viajes: Bali (14 días, con 8 salidas de junio a octubre y una salida especial para mayores de 60), Pádel e Indonesia (15 días por Java, Lombok y Gili Trawangan, del 25 de julio al 8 de agosto y del 12 al 26 de septiembre) y Pádel y Filipinas (14 días por Bohol, Moalboal y Siargao, del 4 al 17 de julio). Cada uno tiene su página con el itinerario día a día.",
      },
    ],
  },
  {
    title: "Pádel",
    items: [
      {
        q: "¿Necesito un nivel concreto?",
        a: "Es para todos los niveles, aunque pedimos haber jugado algo antes al pádel. Te pediremos un vídeo corto jugando para organizar los partidos y las clases de antemano.",
      },
      {
        q: "¿Cómo es el pádel durante el viaje?",
        a: "Partidos con el grupo en parejas equilibradas, en los mejores clubs de cada destino. En Bali, además, 2 h de clase a la semana en grupos de máximo 4 jugadores. Cuántos partidos tiene cada viaje lo tienes en su página.",
      },
    ],
  },
  {
    title: "Reserva y pagos",
    items: [
      {
        q: "¿Cómo reservo?",
        a: "Desde la web: eliges destino, fecha y habitación, rellenas tus datos y reservas con 100 €. Si vienes con alguien en habitación compartida, reserváis los dos a la vez. Te llega la confirmación de la reserva por email. También puedes escribirnos por WhatsApp y te ayudamos.",
      },
      {
        q: "¿Cómo se paga?",
        a: "En tres pagos: 100 € para reservar, 1.000 € cuando se confirma el grupo y el resto 30 días antes del viaje. Te indicamos cómo pagar cada plazo en el email de confirmación.",
      },
      {
        q: "¿Y si el grupo no llega a 8 personas?",
        a: "Te devolvemos el 100 % de lo pagado o, si lo prefieres, te pasamos a otra salida.",
      },
      {
        q: "¿Qué pasa si tengo que cancelar?",
        a: "Si cancelas antes de que se confirme el grupo, te devolvemos todo, también la reserva. Una vez confirmado el grupo no hay devolución, aunque intentamos recuperar lo posible de los proveedores y estudiamos cada caso.",
      },
      {
        q: "¿Quién organiza el viaje?",
        a: "Padel Travellers, un equipo español que vive en Bali. Llevamos 4 temporadas organizando viajes y 61 viajeros han venido con nosotros.",
      },
    ],
  },
  {
    title: "Documentación y salud",
    items: [
      {
        q: "¿Necesito seguro de viaje?",
        a: "Sí, es obligatorio. Tiene que cubrir asistencia médica, repatriación, el pádel y las actividades del viaje, y nos envías una copia al menos 15 días antes de salir. Nuestros viajeros suelen ir con el seguro Mochilero de IATI, que es para residentes en España de hasta 70 años. Si no es tu caso, elige otro que cubra lo mismo.",
      },
      {
        q: "¿Necesito visado?",
        a: "Depende del destino y de tu nacionalidad. Para Indonesia (Bali incluida), los ciudadanos españoles necesitan un visado de turista de unos 30 €, que se saca online en la web oficial de inmigración o al llegar al aeropuerto. Para Filipinas, los españoles no necesitan visado para estancias cortas. Si tienes otra nacionalidad, te ayudamos a comprobarlo.",
      },
      {
        q: "¿Hay alguna tasa al llegar?",
        a: "En Bali, sí: cobra a los turistas extranjeros una tasa de 150.000 rupias (menos de 10 €) por persona, que se paga online o al llegar. No está incluida en el precio.",
      },
      {
        q: "¿Qué validez tiene que tener el pasaporte?",
        a: "Al menos 6 meses desde la fecha de entrada en el país. Compruébalo antes de comprar los vuelos.",
      },
      {
        q: "¿Hay vacunas obligatorias?",
        a: "No hay ninguna vacuna obligatoria para entrar en Indonesia ni en Filipinas. Consulta con tu centro de salud o de vacunación internacional por si te recomiendan alguna.",
      },
      {
        q: "¿Incluye los vuelos?",
        a: "No. Cada viajero compra su vuelo desde su ciudad. Te decimos la ventana ideal de llegada y salida para coincidir con el grupo. Lo mejor es comprarlos cuando el grupo esté confirmado.",
      },
    ],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) => g.items).map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function slug(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function PreguntasPage() {
  return (
    <>
      <Header />
      <main className="text-pt-ink">
        <section className="px-6 lg:px-12 pt-14 pb-10 lg:pt-14 lg:pb-12 max-w-4xl mx-auto text-center">
          <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Preguntas frecuentes</p>
          <h1 className="font-display font-medium text-5xl md:text-7xl text-pt-green leading-[1.05]">
            Lo que nos
            <br />
            <span className="accent text-pt-clay">preguntáis</span>
          </h1>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="px-6 lg:px-12 pb-12 max-w-3xl mx-auto">
          <nav className="flex flex-wrap justify-center gap-2 mb-10" aria-label="Temas">
            {groups.map((g) => (
              <a key={g.title} href={`#${slug(g.title)}`} className="px-4 py-2 rounded-full border border-pt-green/20 text-pt-green font-display font-semibold text-sm hover:bg-pt-green hover:text-white transition">
                {g.title}
              </a>
            ))}
          </nav>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.title} id={slug(g.title)} className="scroll-mt-28">
                <h2 className="font-display uppercase tracking-[0.14em] text-sm font-semibold text-pt-clay mb-4">{g.title}</h2>
                <div className="space-y-3">
                  {g.items.map((f) => (
                    <details
                      key={f.q}
                      className="group bg-white rounded-2xl border border-pt-green/10 hover:border-pt-green/30 transition overflow-hidden"
                    >
                      <summary className="cursor-pointer list-none flex items-center justify-between gap-5 px-6 md:px-8 py-5 md:py-6">
                        <span className="font-display font-semibold text-lg md:text-xl text-pt-green leading-tight">{f.q}</span>
                        <span className="w-9 h-9 rounded-full bg-pt-green-pale text-pt-green flex items-center justify-center text-xl group-open:rotate-45 transition-transform shrink-0">
                          +
                        </span>
                      </summary>
                      <div className="px-6 md:px-8 pb-6 md:pb-7 -mt-1">
                        <p className="text-pt-muted leading-relaxed text-base">{f.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-pt-muted mt-12">
            Todas las condiciones del viaje están en <Link href="/condiciones-de-contratacion/" className="underline underline-offset-2 text-pt-green">condiciones de contratación</Link>.
          </p>
        </section>

        <section className="py-10 lg:py-10 px-6 lg:px-12 bg-pt-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green leading-tight mb-6">
              ¿No has encontrado tu pregunta?
            </h2>
            <p className="text-pt-muted text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Escríbenos por WhatsApp y te la resolvemos el mismo día.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={contact.whatsappLink} className="px-9 py-4 rounded-full bg-pt-green text-white font-display font-bold text-base hover:bg-pt-green-soft transition">
                WhatsApp
              </a>
              <a href={`mailto:${contact.email}`} className="px-9 py-4 rounded-full border-2 border-pt-green text-pt-green font-display font-bold text-base hover:bg-pt-green hover:text-white transition">
                Email
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

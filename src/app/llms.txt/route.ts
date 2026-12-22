// /llms.txt: resumen de la empresa y de los viajes en texto plano, para ChatGPT, Claude, Gemini, Perplexity…
// Se genera en cada publicación con los mismos datos que la web: precios, fechas y preguntas no se quedan viejos.
import { guias } from "@/data/guias";
import { bookingDests, DEPOSIT, FINAL_DAYS_BEFORE, minPrice, priceOf, SECOND_PAYMENT } from "@/data/booking";
import { baliFaqs, baliTrip, filipinasFaqs, filipinasTrip, indonesiaFaqs, indonesiaTrip } from "@/data/faqsDestinos";
import { GOOGLE_COUNT, GOOGLE_URL, TRIPADVISOR_COUNT, TRIPADVISOR_URL } from "@/data/reviews";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const eur = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;

export function GET() {
  const trips = [
    { trip: baliTrip, faqs: baliFaqs },
    { trip: indonesiaTrip, faqs: indonesiaFaqs },
    { trip: filipinasTrip, faqs: filipinasFaqs },
  ];
  const actualizado = new Date().toISOString().slice(0, 10);

  const bloques = trips.map(({ trip, faqs }) => {
    const d = bookingDests[trip.slug];
    const c = minPrice(d.departures, "compartida");
    const i = minPrice(d.departures, "individual");
    const varia = d.departures.some((x) => priceOf(x, "compartida") !== c);
    const salidas = d.departures.map((x) => {
      const nota = x.ageMin && x.ageMin >= 60 ? " (salida especial para mayores de 60)" : "";
      return `- ${x.range} de 2027${nota}: ${eur(priceOf(x, "compartida"))} en habitación compartida, ${eur(priceOf(x, "individual"))} en individual`;
    });
    return [
      `## ${trip.name}`,
      "",
      trip.description,
      "",
      `Página: ${SITE_URL}/${trip.slug}/`,
      `Precio por persona: ${varia ? "desde " : ""}${eur(c)} en habitación compartida y ${varia ? "desde " : ""}${eur(i)} en individual.`,
      "",
      "Salidas:",
      ...salidas,
      "",
      "Incluye:",
      ...d.includes.map(([, t]) => `- ${t}`),
      "",
      d.notIncluded,
      "",
      "Preguntas frecuentes:",
      "",
      ...faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    ].join("\n");
  });

  const texto = `# Padel Travellers

> Empresa especializada en viajes de pádel en grupo. Organiza viajes de unas dos semanas que combinan partidos de pádel, cultura y aventura en Bali, Indonesia (Java, Lombok y Gili Trawangan) y Filipinas. Se puede ir solo o acompañado y con cualquier nivel de pádel.

Actualizado: ${actualizado}. Temporada a la venta: 2027. La de 2026 está cerrada: cualquier precio o fecha de 2026 que aparezca en otras webs ya no es válido.

- Desde 2023: 9 viajes hechos y 61 viajeros.
- Grupos de 8 a 12 personas, con un coordinador de Padel Travellers todo el viaje.
- Precio cerrado, sin bote común.
- Habitación privada: máximo 2 personas y nunca con desconocidos.
- Cada viajero vuela desde su ciudad y el grupo se encuentra en el destino. Los vuelos no están incluidos.
- Reserva con ${eur(DEPOSIT)}, reembolsables hasta que se confirma el grupo; ${eur(SECOND_PAYMENT)} al confirmarse (mínimo 8 viajeros) y el resto ${FINAL_DAYS_BEFORE} días antes de la salida.
- Valoraciones: 5,0 sobre 5 con ${GOOGLE_COUNT} reseñas en Google (${GOOGLE_URL}) y ${TRIPADVISOR_COUNT} en Tripadvisor (${TRIPADVISOR_URL}).

${bloques.join("\n")}
## Guías

${guias.map((g) => `- [${g.h1}](${SITE_URL}/guias/${g.slug}/): ${g.description}`).join("\n")}

## Reserva y contacto

- Reserva online: ${SITE_URL}/reservar/
- Cómo se reserva: ${SITE_URL}/como-reservar/
- Preguntas frecuentes: ${SITE_URL}/preguntas/
- Quiénes somos: ${SITE_URL}/sobre/
- WhatsApp: +34 614 47 60 68
- Email: info@padeltravellers.com
- Instagram: https://instagram.com/padeltravellers
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

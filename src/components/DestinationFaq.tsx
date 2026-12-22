// Preguntas frecuentes de cada destino + datos estructurados (14-dic-2026, SEO y resumen IA de Google).
// Respuestas cortas y con datos concretos (fechas, precios, qué incluye): es el formato que más citan
// Google y sus resúmenes de IA. Mismo bloque en Bali, Indonesia y Filipinas.
// Cada página pasa también su ficha de viaje (TouristTrip) y la ruta de migas (BreadcrumbList).

const SITE = "https://padeltravellers.com";

export type Faq = { q: string; a: string };

export type TripSchema = {
  slug: string;
  name: string;
  description: string;
  image: string;
  places: string[];
  offers?: { price: number; validFrom?: string; name: string }[];
};

export default function DestinationFaq({ title, faqs, trip }: { title: string; faqs: Faq[]; trip: TripSchema }) {
  const url = `${SITE}/${trip.slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: trip.name,
      description: trip.description,
      url,
      image: `${SITE}${trip.image}`,
      touristType: ["Jugadores de pádel", "Viajeros en grupo", "Viajeros que viajan solos"],
      itinerary: {
        "@type": "ItemList",
        itemListElement: trip.places.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: p } })),
      },
      provider: { "@id": `${SITE}/#organization` },
      ...(trip.offers?.length
        ? {
            offers: trip.offers.map((o) => ({
              "@type": "Offer",
              name: o.name,
              price: o.price,
              priceCurrency: "EUR",
              url,
              availability: "https://schema.org/InStock",
            })),
          }
        : {}),
    },
    // Precio visible en Google. Bali lleva su propia ficha (con las reseñas) en su página.
    ...(trip.slug !== "bali" && trip.offers?.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: trip.name,
            description: trip.description,
            image: `${SITE}${trip.image}`,
            brand: { "@type": "Brand", name: "Padel Travellers" },
            offers: {
              "@type": "AggregateOffer",
              lowPrice: Math.min(...trip.offers.map((o) => o.price)),
              highPrice: Math.max(...trip.offers.map((o) => o.price)),
              offerCount: trip.offers.length,
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
              url,
            },
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: trip.name, item: url },
      ],
    },
  ];

  return (
    <section id="preguntas" className="py-12 lg:py-14 px-6 lg:px-12 bg-pt-cream scroll-mt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Preguntas frecuentes</p>
          <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green leading-[1.05] text-balance">{title}</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-white rounded-2xl border border-pt-green/10 hover:border-pt-green/30 transition overflow-hidden">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-5 px-6 md:px-8 py-5 md:py-6">
                <h3 className="font-display font-semibold text-lg md:text-xl text-pt-green leading-tight">{f.q}</h3>
                <span className="w-9 h-9 rounded-full bg-pt-green-pale text-pt-green flex items-center justify-center text-xl group-open:rotate-45 transition-transform shrink-0" aria-hidden>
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
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Img from "@/components/Img";
import { GuideCard, GuideSection, Kicker } from "@/components/guias/Sections";
import { contact } from "@/data/content";
import { DEPOSIT, eur } from "@/data/booking";
import { guias } from "@/data/guias";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = guias.find((x) => x.slug === slug);
  return g ? pageMeta({ path: `/guias/${g.slug}/`, title: g.title, description: g.description, image: g.og, imageAlt: g.hero.alt }) : {};
}

const PUBLISHED = "2026-12-23";

export default async function GuiaPage({ params }: Props) {
  const { slug } = await params;
  const g = guias.find((x) => x.slug === slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guias/${g.slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      image: `${SITE_URL}${g.og}`,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "es",
      mainEntityOfPage: url,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guías", item: `${SITE_URL}/guias/` },
        { "@type": "ListItem", position: 3, name: g.h1, item: url },
      ],
    },
  ];
  const nav = g.sections.filter((s) => s.nav);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header transparent />
      <main className="text-pt-ink">
        <article>
          {/* PORTADA */}
          <section className="relative h-[72svh] min-h-[30rem] overflow-hidden">
            <Img src={g.hero.src} alt={g.hero.alt} fill priority sizes="100vw" className="object-cover" style={g.hero.pos ? { objectPosition: g.hero.pos } : undefined} />
            <div className="absolute inset-0 bg-gradient-to-b from-pt-ink/45 via-pt-ink/15 to-pt-ink/90" />
            <div className="absolute inset-0 flex items-end">
              <div className="w-full px-6 lg:px-12 pb-10 lg:pb-14 text-white fade-up">
                <div className="max-w-7xl mx-auto">
                <Link href="/guias/" className="inline-block font-display uppercase tracking-[0.12em] text-pt-cream text-base md:text-lg font-semibold mb-3 hover:text-white">Guías · {g.kicker}</Link>
                <h1 className="font-display font-medium text-5xl md:text-7xl lg:text-8xl leading-[0.98] tracking-tight text-balance max-w-5xl">{g.h1}</h1>
                </div>
              </div>
            </div>
          </section>

          {/* DATOS CLAVE */}
          <section className="bg-pt-green text-white" aria-label="Datos clave">
            <dl className="max-w-6xl mx-auto px-6 lg:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 text-center">
              {g.facts.map(([a, b]) => (
                <div key={a} className="flex flex-col">
                  <dt className="order-2 text-pt-cream/75 text-sm mt-0.5 text-balance">{b}</dt>
                  <dd className="font-display font-semibold text-xl md:text-2xl leading-tight">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* RESPUESTA CORTA + ÍNDICE */}
          <section className="px-6 lg:px-12 py-12 lg:py-16">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-9 lg:gap-16">
              <div className="lg:col-span-8">
                <Kicker>La respuesta corta</Kicker>
                <p className="font-display font-medium text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.32] text-pt-green text-pretty">{g.answer}</p>
              </div>
              <nav className="lg:col-span-4 lg:border-l border-pt-green/15 lg:pl-10" aria-label="En esta guía">
                <p className="font-display font-semibold text-lg text-pt-ink mb-3">En esta guía</p>
                <ul className="flex flex-wrap lg:flex-col gap-2 lg:gap-0 lg:divide-y divide-pt-green/10">
                  {nav.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block rounded-full lg:rounded-none border lg:border-0 border-pt-green/20 px-4 lg:px-0 py-2 lg:py-2.5 font-display font-medium text-pt-green hover:text-pt-clay transition-colors">{s.nav}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          {g.sections.map((s) => <GuideSection key={s.id} s={s} />)}

          {/* PREGUNTAS */}
          <section id="preguntas" className="py-12 lg:py-16 px-6 lg:px-12 bg-pt-cream scroll-mt-16">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-[1.05] text-center text-balance mb-9">Preguntas rápidas</h2>
              <div className="space-y-3">
                {g.faqs.map((f) => (
                  <details key={f.q} className="group bg-white rounded-2xl border border-pt-green/10 hover:border-pt-green/30 transition overflow-hidden">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-5 px-6 md:px-8 py-5 md:py-6">
                      <h3 className="font-display font-semibold text-lg md:text-xl text-pt-green leading-tight text-balance">{f.q}</h3>
                      <span className="w-9 h-9 rounded-full bg-pt-green-pale text-pt-green flex items-center justify-center text-xl group-open:rotate-45 transition-transform shrink-0" aria-hidden>+</span>
                    </summary>
                    <p className="px-6 md:px-8 pb-6 md:pb-7 -mt-1 text-pt-muted leading-relaxed text-pretty">{f.a}</p>
                  </details>
                ))}
              </div>
              {g.sources && (
                <p className="mt-8 text-sm text-pt-muted leading-relaxed text-center text-balance">
                  Fuentes:{" "}
                  {g.sources.map((s, i) => (
                    <span key={s.url}>{i > 0 && ", "}<a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-pt-green">{s.name}</a></span>
                  ))}. Los datos pueden cambiar: compruébalos antes de viajar.
                </p>
              )}
            </div>
          </section>
        </article>

        {/* RESERVA */}
        <section className="bg-pt-green text-white px-6 lg:px-12 py-14 lg:py-20 text-center">
          <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.05] text-balance">¿Te vienes a Bali en 2027?</h2>
          <p className="mt-5 text-white/85 text-lg max-w-xl mx-auto leading-relaxed text-balance">Reserva tu plaza con {eur(DEPOSIT).replace(" ", "\u00a0")}, reembolsables hasta que se confirma el grupo.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center max-w-xs sm:max-w-none mx-auto">
            <Link href="/bali/" className="px-9 py-4 rounded-full bg-white text-pt-green font-display font-semibold text-lg hover:bg-pt-cream transition">Ver el viaje</Link>
            <Link href="/reservar/" className="px-9 py-4 rounded-full bg-pt-clay text-white font-display font-semibold text-lg hover:brightness-105 transition">Reservar plaza</Link>
            <a href={contact.whatsappLink} className="px-9 py-4 rounded-full border-2 border-white/60 text-white font-display font-semibold text-lg hover:bg-white hover:text-pt-green transition">WhatsApp</a>
          </div>
        </section>

        {/* OTRAS GUÍAS */}
        <section className="px-6 lg:px-12 pt-12 lg:pt-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green leading-[1.05] mb-7 md:mb-9">Sigue leyendo</h2>
            <ul className="grid md:grid-cols-3 gap-5 lg:gap-6">
              {guias.filter((x) => x.slug !== g.slug).map((o) => <li key={o.slug}><GuideCard g={o} sizes="(max-width:768px) 100vw, 33vw" /></li>)}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

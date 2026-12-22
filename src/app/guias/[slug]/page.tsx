import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Img from "@/components/Img";
import { contact } from "@/data/content";
import { guias, type Block } from "@/data/guias";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = guias.find((x) => x.slug === slug);
  return g ? pageMeta({ path: `/guias/${g.slug}/`, title: g.title, description: g.description }) : {};
}

/** **negrita** y [enlaces](/ruta/) */
function rich(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-pt-ink">{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <Link key={i} href={m[2]} className="text-pt-green font-semibold underline underline-offset-4 decoration-pt-clay/60 hover:decoration-pt-clay">{m[1]}</Link>;
    return part;
  });
}

function Bloque({ b }: { b: Block }) {
  if (b.t === "h2") return <h2 className="font-display font-medium text-2xl md:text-4xl text-pt-green leading-tight text-balance pt-8">{b.x}</h2>;
  if (b.t === "p") return <p className="text-lg leading-relaxed text-pt-ink/85 text-pretty">{rich(b.x)}</p>;
  if (b.t === "ul")
    return (
      <ul className="space-y-3">
        {b.x.map((x) => (
          <li key={x} className="flex gap-3 text-lg leading-relaxed text-pt-ink/85">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-pt-clay" aria-hidden />
            <span className="text-pretty">{rich(x)}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <>
    {/* Móvil: una ficha por fila, para no tener que deslizar la tabla */}
    <dl className="md:hidden rounded-2xl border border-pt-green/15 divide-y divide-pt-green/10">
      {b.rows.map((r) => (
        <div key={r[0]} className="px-5 py-4">
          <dt className="font-display font-semibold text-lg text-pt-green">{rich(r[0])}</dt>
          {r.slice(1).map((c, i) => (
            <dd key={i} className="mt-1 flex gap-3 text-base leading-relaxed">
              <span className="w-28 shrink-0 text-pt-muted">{b.head[i + 1]}</span>
              <span className="text-pt-ink/85">{rich(c)}</span>
            </dd>
          ))}
        </div>
      ))}
    </dl>
    <div className="hidden md:block overflow-hidden rounded-2xl border border-pt-green/15">
      <table className="w-full text-left text-base">
        <thead className="bg-pt-green text-white font-display">
          <tr>{b.head.map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r[0]} className="border-t border-pt-green/10 align-top">
              {r.map((c, i) => <td key={i} className={`px-5 py-3 ${i ? "text-pt-ink/80" : "font-semibold text-pt-green"}`}>{rich(c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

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
      image: `${SITE_URL}${g.photo}`,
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
  const otras = guias.filter((x) => x.slug !== g.slug);

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="text-pt-ink">
        <article>
          <header className="px-6 lg:px-12 pt-12 pb-10 max-w-4xl mx-auto">
            <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">{g.kicker}</p>
            <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.05] tracking-tight text-pt-green text-balance">{g.h1}</h1>
          </header>
          <div className="px-6 lg:px-12 max-w-5xl mx-auto">
            <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden">
              <Img src={g.photo} alt={g.photoAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="px-6 lg:px-12 py-10 max-w-3xl mx-auto space-y-5">
            <p className="rounded-2xl bg-pt-cream px-6 py-6 md:px-8 md:py-7 text-lg md:text-xl leading-relaxed text-pt-green text-pretty">{g.answer}</p>
            {g.body.map((b, i) => <Bloque key={i} b={b} />)}

            <h2 className="font-display font-medium text-2xl md:text-4xl text-pt-green leading-tight pt-8">Preguntas rápidas</h2>
            <dl className="divide-y divide-pt-green/15 border-y border-pt-green/15">
              {g.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-display font-semibold text-lg md:text-xl text-pt-green text-balance">{f.q}</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-pt-ink/85 text-pretty">{f.a}</dd>
                </div>
              ))}
            </dl>
            {g.sources && (
              <p className="text-sm text-pt-muted leading-relaxed">
                Fuentes:{" "}
                {g.sources.map((s, i) => (
                  <span key={s.url}>{i > 0 && ", "}<a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2">{s.name}</a></span>
                ))}. Los precios y requisitos pueden cambiar: compruébalos antes de viajar.
              </p>
            )}
          </div>
        </article>

        <section className="bg-pt-cream px-6 lg:px-12 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <p className="font-display font-medium text-2xl md:text-4xl text-pt-green leading-tight text-balance">¿Te vienes a Bali en 2027?</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/bali/" className="px-8 py-4 rounded-full bg-pt-green text-white font-display font-bold text-center hover:bg-pt-green-soft transition">Ver el viaje</Link>
                <a href={contact.whatsappLink} className="px-8 py-4 rounded-full border-2 border-pt-green text-pt-green font-display font-bold text-center hover:bg-pt-green hover:text-white transition">WhatsApp</a>
              </div>
            </div>
            <ul className="mt-10 grid sm:grid-cols-3 gap-x-8 border-t border-pt-green/15">
              {otras.map((o) => (
                <li key={o.slug} className="pt-5">
                  <Link href={`/guias/${o.slug}/`} className="font-display font-semibold text-lg text-pt-green leading-snug hover:text-pt-clay transition">{o.h1} →</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

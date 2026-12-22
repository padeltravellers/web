import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Img from "@/components/Img";
import { guias } from "@/data/guias";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/guias/",
  title: "Guías para viajar a Bali y jugar al pádel",
  description: "Lo que conviene saber antes de viajar a Bali: ir solo en grupo, jugar al pádel, la mejor época y cuánto cuesta.",
});

export default function GuiasPage() {
  return (
    <>
      <Header />
      <main className="text-pt-ink px-6 lg:px-12 pt-12 pb-6 max-w-6xl mx-auto">
        <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Guías</p>
        <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.05] tracking-tight text-pt-green text-balance max-w-3xl">Antes de viajar a Bali</h1>
        <ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-12">
          {guias.map((g) => (
            <li key={g.slug}>
              <Link href={`/guias/${g.slug}/`} className="group block">
                <span className="relative block aspect-[3/2] rounded-3xl overflow-hidden">
                  <Img src={g.photo} alt={g.photoAlt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="mt-5 block font-display font-semibold text-2xl text-pt-green leading-snug text-balance">{g.h1}</span>
                <span className="mt-2 block text-pt-muted leading-relaxed text-pretty">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}

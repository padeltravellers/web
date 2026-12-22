import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GuideCard, Kicker } from "@/components/guias/Sections";
import { guias } from "@/data/guias";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/guias/",
  title: "Guías para viajar a Bali y jugar al pádel",
  description: "Lo que conviene saber antes de viajar a Bali: ir solo en grupo, jugar al pádel, la mejor época y cuánto cuesta.",
  image: "/og/bali.jpg",
  imageAlt: "Bali con Padel Travellers: piscina del club sobre los arrozales",
});

export default function GuiasPage() {
  return (
    <>
      <Header />
      <main className="text-pt-ink px-6 lg:px-12 pt-10 lg:pt-14">
        <div className="max-w-7xl mx-auto">
          <Kicker>Guías</Kicker>
          <h1 className="font-display font-medium text-5xl md:text-7xl leading-[1] tracking-tight text-pt-green text-balance">
            Antes de viajar <span className="accent text-pt-clay">a Bali</span>
          </h1>
          <p className="mt-5 text-pt-muted text-lg md:text-xl leading-relaxed max-w-2xl text-pretty">Cuándo ir, cuánto cuesta, cómo es viajar solo y dónde se juega al pádel. Con lo que hemos aprendido en 9 viajes.</p>
          <ul className="mt-9 md:mt-12 grid sm:grid-cols-2 gap-5 lg:gap-6">
            {guias.map((g) => <li key={g.slug}><GuideCard g={g} big sizes="(max-width:640px) 100vw, 50vw" /></li>)}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

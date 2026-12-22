import { pageMeta } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/data/content";

export const metadata = pageMeta({
  path: "/sobre/",
  title: "Quiénes somos",
  description:
    "Quiénes somos y qué nos diferencia: un equipo pequeño, con raíces en España, que organiza viajes de pádel en grupo a Bali, Indonesia y Filipinas desde 2023.",
});

const principles = [
  {
    n: "01",
    title: "Cada viaje primero lo viajamos nosotros",
    text:
      "Antes de abrir un destino, lo recorremos. Jugamos en los clubs, dormimos en los hoteles, hacemos las excursiones y comemos donde luego proponemos comer. Si no nos convence a nosotros, no se abre.",
  },
  {
    n: "02",
    title: "Sin bote común",
    text:
      "Un precio cerrado que incluye alojamiento, pádel, actividades y entradas, traslados y coordinador. Sabes lo que pagas desde el primer día, sin sorpresas al llegar.",
  },
  {
    n: "03",
    title: "Grupos pequeños siempre",
    text:
      "Entre 8 y 12 personas por viaje. Es el tamaño que nos permite cuidar cada detalle: alojamiento, transporte, pista y atención.",
  },
  {
    n: "04",
    title: "Un coordinador que vive el viaje contigo",
    text:
      "En cada viaje va con el grupo, de principio a fin, un coordinador de Padel Travellers que conoce el destino y juega al pádel. Te recibe al aterrizar, te enseña cada sitio desde dentro, comparte pista contigo y está para lo que necesites.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Header />
      <main className="text-pt-ink">
        {/* HERO */}
        <section className="px-6 lg:px-12 pt-12 pb-10 lg:pt-14 lg:pb-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Sobre nosotros</p>
              <h1 className="font-display font-medium text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-pt-green">
                Pequeños,
                <br />
                cuidadosos,
                <br />
                <span className="accent text-pt-clay">honestos</span>
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-5 text-lg leading-relaxed text-pt-ink/85">
              <p>
                Padel Travellers nació en 2023 de una idea sencilla: si íbamos a viajar igualmente para jugar al
                pádel, qué tal si lo abríamos a más gente.
              </p>
              <p>
                Cuatro temporadas después somos un equipo pequeño, con raíces en España, que organiza viajes de pádel en grupo a Bali, Indonesia y Filipinas. Y muchos de nuestros viajeros ya han repetido con nosotros.
              </p>
            </div>
          </div>
        </section>

        {/* PRINCIPIOS */}
        <section className="px-6 lg:px-12 py-10 lg:py-10 max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">Filosofía</p>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-pt-green max-w-3xl">
              Cuatro decisiones
              <br />
              <span className="accent text-pt-clay">que no negociamos</span>
            </h2>
          </div>
          <ol className="space-y-10">
            {principles.map((p) => (
              <li key={p.n} className="grid grid-cols-1 sm:grid-cols-[64px_1fr] md:grid-cols-[100px_1fr] gap-2 sm:gap-5 md:gap-8 items-start border-t border-pt-green/15 pt-8">
                <span className="font-display font-medium text-5xl md:text-7xl text-pt-clay leading-none">{p.n}</span>
                <div>
                  <h3 className="font-display font-semibold text-2xl text-pt-green mb-3">{p.title}</h3>
                  <p className="text-pt-muted leading-relaxed text-lg">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="py-10 lg:py-10 px-6 lg:px-12 bg-pt-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-medium text-3xl md:text-5xl text-pt-green mb-6 leading-tight">
              ¿Te encajan estos principios?
            </h2>
            <p className="text-pt-muted text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Si te has reconocido en cómo trabajamos, posiblemente tengamos que hablar.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/#destinos" className="px-9 py-4 rounded-full bg-pt-green text-white font-display font-bold text-base hover:bg-pt-green-soft transition">
                Ver destinos 2027
              </Link>
              <a href={contact.whatsappLink} className="px-9 py-4 rounded-full border-2 border-pt-green text-pt-green font-display font-bold text-base hover:bg-pt-green hover:text-white transition">
                Hablamos por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

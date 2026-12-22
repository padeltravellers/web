// Secciones de las guías (/guias/…). Mismos formatos que las páginas de destino: antetítulo tierra,
// título verde con acento, fotos redondeadas, franjas crema y verde.
import type { ReactNode } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import TripCards from "@/components/TripCards";
import { getDestination } from "@/data/destinations";
import { eur } from "@/data/booking";
import { budget, extras, months, type Guia, type Photo, type Section } from "@/data/guias";

/** **negrita** y [enlaces](/ruta/) */
export function rich(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-pt-ink">{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <Link key={i} href={m[2]} className="text-pt-green font-semibold underline underline-offset-4 decoration-pt-clay/60 hover:decoration-pt-clay">{m[1]}</Link>;
    return part;
  });
}

const TONE = { white: "", cream: "bg-pt-cream/40", pale: "bg-pt-green-pale/40" };

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-clay mb-3">{children}</p>;
}

function Title({ s, className = "" }: { s: Section; className?: string }) {
  return (
    <h2 className={`font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-pt-green text-balance ${className}`}>
      {s.title}
      {s.accent && <> <span className="accent text-pt-clay block mt-1">{s.accent}</span></>}
    </h2>
  );
}

function Shot({ p, className, sizes }: { p: Photo; className: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden bg-pt-green-pale ${className}`}>
      <Img src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" style={p.pos ? { objectPosition: p.pos } : undefined} />
    </div>
  );
}

function Split({ s }: { s: Section & { t: "split" } }) {
  const two = s.photos.length > 1;
  return (
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-9 lg:gap-16 items-center">
      <div className={`lg:col-span-5 ${s.flip ? "lg:order-2" : ""}`}>
        {s.kicker && <Kicker>{s.kicker}</Kicker>}
        <Title s={s} className="mb-6 lg:mb-7" />
        <div className="space-y-5 text-pt-muted text-lg leading-relaxed text-pretty">
          {s.text.map((x) => <p key={x}>{rich(x)}</p>)}
        </div>
        {s.list && (
          <ul className="mt-6 space-y-3 text-pt-ink/85">
            {s.list.map((x) => (
              <li key={x} className="flex gap-3 leading-relaxed"><span className="text-pt-green font-semibold" aria-hidden>✓</span><span className="text-pretty">{x}</span></li>
            ))}
          </ul>
        )}
      </div>
      <div className={`lg:col-span-7 ${s.flip ? "lg:order-1" : ""} ${two ? "grid grid-cols-2 gap-3 lg:gap-4" : ""}`}>
        {two ? (
          <>
            <Shot p={s.photos[0]} className="aspect-[3/4] rounded-2xl" sizes="(max-width:1024px) 50vw, 30vw" />
            <Shot p={s.photos[1]} className="aspect-[3/4] rounded-2xl mt-8 lg:mt-14" sizes="(max-width:1024px) 50vw, 30vw" />
          </>
        ) : (
          <Shot p={s.photos[0]} className="aspect-[4/3] rounded-3xl" sizes="(max-width:1024px) 100vw, 58vw" />
        )}
      </div>
    </div>
  );
}

function Heading({ s, intro }: { s: Section; intro?: string }) {
  return (
    <div className="text-center mb-9 md:mb-12 max-w-3xl mx-auto">
      {s.kicker && <Kicker>{s.kicker}</Kicker>}
      <Title s={s} />
      {intro && <p className="mt-5 text-pt-muted text-lg leading-relaxed text-balance max-w-2xl mx-auto">{rich(intro)}</p>}
    </div>
  );
}

function Cards({ s }: { s: Section & { t: "cards" } }) {
  const four = s.items.length === 4;
  return (
    <div className="max-w-7xl mx-auto">
      <Heading s={s} intro={s.intro} />
      <ul className={`grid gap-5 lg:gap-6 ${four ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {s.items.map((c) => (
          <li key={c.title} className="bg-white border border-pt-green/10 rounded-3xl overflow-hidden flex flex-col">
            {c.photo && (
              <Shot
                p={c.photo}
                className={four ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]"}
                sizes={four ? "(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" : "(max-width:768px) 100vw, 33vw"}
              />
            )}
            <div className="p-6">
              {c.tag && <p className="font-display font-semibold text-pt-clay text-base mb-1">{c.tag}</p>}
              <h3 className="font-display font-bold text-xl md:text-2xl text-pt-green mb-2 leading-tight">{c.title}</h3>
              <p className="text-pt-muted leading-relaxed text-pretty">{rich(c.text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Qa({ s }: { s: Section & { t: "qa" } }) {
  return (
    <div className="max-w-5xl mx-auto">
      <Heading s={s} intro={s.intro} />
      <ol className="bg-white rounded-3xl border border-pt-green/10 divide-y divide-pt-green/10 px-6 md:px-10">
        {s.items.map((x, i) => (
          <li key={x.q} className="py-5 md:py-6 grid grid-cols-[2rem_1fr] md:grid-cols-[3rem_1fr_19rem] gap-x-3 md:gap-x-6 items-baseline">
            <span className="font-display font-semibold text-2xl md:text-3xl text-pt-clay" aria-hidden>{i + 1}</span>
            <h3 className="font-display font-medium text-xl md:text-2xl text-pt-ink/90 leading-snug text-balance">{x.q}</h3>
            <p className="col-start-2 md:col-start-3 mt-1.5 md:mt-0 font-display font-semibold text-lg text-pt-green leading-snug text-balance">{x.a}</p>
          </li>
        ))}
      </ol>
      <p className="mt-7 text-center text-pt-muted text-lg leading-relaxed text-balance max-w-2xl mx-auto">{rich(s.note)}</p>
    </div>
  );
}

function Panel({ s }: { s: Section & { t: "panel" } }) {
  return (
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 rounded-3xl overflow-hidden bg-pt-green text-white">
      <Shot p={s.photo} className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]" sizes="(max-width:1024px) 100vw, 42vw" />
      <div className="lg:col-span-7 p-7 md:p-12 lg:p-14 self-center">
        <p className="font-display uppercase tracking-[0.12em] text-base md:text-lg font-semibold text-pt-cream/70 mb-3">{s.kicker}</p>
        <h2 className="font-display font-medium text-4xl md:text-5xl leading-[1.05] text-balance mb-7">{s.title}</h2>
        <ul className="divide-y divide-white/15">
          {s.items.map((x) => (
            <li key={x.title} className="py-4 first:pt-0 last:pb-0 grid md:grid-cols-[13rem_1fr] gap-x-6 gap-y-1">
              <h3 className="font-display font-semibold text-xl leading-snug text-pt-cream text-balance">{x.title}</h3>
              <p className="text-white/80 leading-relaxed text-pretty">{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Wide({ s }: { s: Section & { t: "wide" } }) {
  return (
    <section id={s.id} className="relative min-h-[30rem] md:min-h-[34rem] flex items-end overflow-hidden scroll-mt-20">
      <Img src={s.photo.src} alt={s.photo.alt} fill sizes="100vw" className="object-cover" style={s.photo.pos ? { objectPosition: s.photo.pos } : undefined} />
      <div className="absolute inset-0 bg-gradient-to-t from-pt-ink/90 via-pt-ink/35 to-transparent" />
      <div className="relative w-full px-6 lg:px-12 py-12 md:py-16 text-white">
        <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-medium text-4xl md:text-6xl leading-[1.05] text-balance">{s.title}</h2>
        <p className="mt-5 max-w-2xl text-lg md:text-xl leading-relaxed text-white/90 text-pretty">{s.text}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Mejor época: calendario ---------- */

const RAIN = [
  { label: "Seco", box: "bg-white border-pt-green/15", name: "text-pt-green" },
  { label: "Alguna lluvia", box: "bg-pt-green-pale border-pt-green/10", name: "text-pt-green" },
  { label: "Lluvias", box: "bg-pt-green border-transparent text-white", name: "text-white" },
];
const CROWD = ["", "Poca gente", "Algo de gente", "Mucha gente"];

function Weather({ rain }: { rain: 0 | 1 | 2 }) {
  const cloud = "M7 17.5a3.8 3.8 0 0 1-.4-7.6 5.4 5.4 0 0 1 10.4-1 4.3 4.3 0 0 1 .3 8.6z";
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-9 md:h-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {rain === 0 && (<><circle cx="12" cy="12" r="4.2" /><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M18.6 5.4l-1.5 1.5M6.9 17.1l-1.5 1.5" /></>)}
      {rain === 1 && (<><path d="M8.2 5.2a4 4 0 0 1 6.6 1.2M5 3.6l.9 1M9.6 1.9v1.3M3 7.8h1.3" /><path d={cloud} transform="translate(0 2)" /></>)}
      {rain === 2 && (<><path d={cloud} transform="translate(0 -3)" /><path d="M8 17.5l-1 3M12.5 17.5l-1 3M17 17.5l-1 3" /></>)}
    </svg>
  );
}

function Months({ s }: { s: Section & { t: "months" } }) {
  return (
    <div className="max-w-6xl mx-auto">
      <Heading s={s} intro={s.intro} />
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        {months.map((m) => {
          const r = RAIN[m.rain];
          const wet = m.rain === 2;
          return (
            <li key={m.name} className={`relative rounded-2xl border p-4 md:p-5 flex flex-col ${r.box}`}>
              <div className="flex items-start justify-between">
                <span className={wet ? "text-pt-cream" : "text-pt-clay"}><Weather rain={m.rain} /></span>
                {m.trips && <span className="rounded-full bg-pt-clay text-white font-display font-semibold text-xs px-2.5 py-1">Viajamos</span>}
              </div>
              <h3 className={`mt-4 font-display font-semibold text-xl leading-tight ${r.name}`}>{m.name}</h3>
              <p className={`text-sm mt-0.5 ${wet ? "text-white/80" : "text-pt-muted"}`}>{r.label}</p>
              <p className={`mt-3 flex flex-col items-start gap-1.5 text-sm ${wet ? "text-white/80" : "text-pt-muted"}`}>
                <span className="flex gap-1" aria-hidden>
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={`w-2 h-2 rounded-full ${n <= m.crowd ? (wet ? "bg-pt-cream" : "bg-pt-green") : wet ? "bg-white/25" : "bg-pt-green/15"}`} />
                  ))}
                </span>
                {m.note ?? CROWD[m.crowd]}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- Presupuesto ---------- */

function BudgetCard({ kind }: { kind: "compartida" | "individual" }) {
  const b = budget[kind];
  const dark = kind === "compartida";
  const muted = dark ? "text-pt-cream/75" : "text-pt-muted";
  const rows: [string, string, number, string][] = [
    ["Viaje de 14 días", eur(b.trip), b.trip, "bg-pt-clay"],
    ["Vuelo, ida y vuelta", `${extras.vueloMin} – ${eur(extras.vueloMax)}`, (extras.vueloMin + extras.vueloMax) / 2, dark ? "bg-pt-cream" : "bg-pt-green"],
    ["Visado y tasa turística", `unos ${eur(extras.visado + extras.tasa)}`, extras.visado + extras.tasa, dark ? "bg-pt-green-pale/60" : "bg-pt-clay-2"],
  ];
  const total = rows.reduce((a, r) => a + r[2], 0);
  return (
    <div className={`rounded-3xl p-7 md:p-10 ${dark ? "bg-pt-green text-white" : "bg-white border border-pt-green/15"}`}>
      <h3 className={`font-display font-semibold text-lg ${dark ? "text-pt-cream" : "text-pt-clay"}`}>
        {dark ? "Compartiendo habitación" : "Con habitación individual"}
      </h3>
      <p className={`mt-3 font-display font-semibold text-4xl md:text-5xl leading-none tracking-tight whitespace-nowrap ${dark ? "" : "text-pt-green"}`}>
        {eur(b.min).replace(" €", "")} – {eur(b.max)}
      </p>
      <p className={`mt-2 ${muted}`}>por persona</p>
      <div className="mt-7 flex h-3 rounded-full overflow-hidden gap-0.5" aria-hidden>
        {rows.map((r) => <span key={r[0]} className={r[3]} style={{ width: `${Math.max(2.5, (r[2] / total) * 100)}%` }} />)}
      </div>
      <dl className={`mt-5 divide-y ${dark ? "divide-white/15" : "divide-pt-green/10"}`}>
        {rows.map((r) => (
          <div key={r[0]} className="py-3.5 flex items-baseline gap-3">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${r[3]}`} aria-hidden />
            <dt className={`flex-1 leading-snug text-[15px] sm:text-base ${dark ? "text-white/90" : "text-pt-ink/85"}`}>{r[0]}</dt>
            <dd className={`font-display font-semibold text-base sm:text-lg whitespace-nowrap ${dark ? "" : "text-pt-green"}`}>{r[1]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- Render ---------- */

export function GuideSection({ s }: { s: Section }) {
  if (s.t === "wide") return <Wide s={s} />;
  return (
    <section id={s.id} className={`px-6 lg:px-12 py-12 lg:py-16 scroll-mt-16 ${TONE[s.tone ?? "white"]}`}>
      {s.t === "split" && <Split s={s} />}
      {s.t === "cards" && <Cards s={s} />}
      {s.t === "qa" && <Qa s={s} />}
      {s.t === "panel" && <Panel s={s} />}
      {s.t === "months" && <Months s={s} />}
      {s.t === "budget" && (
        <div className="max-w-5xl mx-auto">
          <Heading s={s} intro={s.intro} />
          <div className="grid gap-5 max-w-xl lg:max-w-none mx-auto lg:grid-cols-2"><BudgetCard kind="compartida" /><BudgetCard kind="individual" /></div>
          <p className="mt-7 text-center text-pt-muted text-lg leading-relaxed text-balance max-w-2xl mx-auto">{s.note}</p>
        </div>
      )}
      {s.t === "trips" && (
        <div className="max-w-6xl mx-auto">
          <Heading s={s} intro={s.intro} />
          <TripCards trips={getDestination("bali")!.trips} gridClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-8 text-center text-pt-muted text-lg">{rich(s.note)}</p>
        </div>
      )}
    </section>
  );
}

/** Tarjeta de una guía (índice y «Sigue leyendo»). */
export function GuideCard({ g, sizes, big = false }: { g: Guia; sizes: string; big?: boolean }) {
  return (
    <Link href={`/guias/${g.slug}/`} className="group relative block overflow-hidden rounded-3xl bg-pt-green">
      <div className={`relative ${big ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3] md:aspect-[4/5]"}`}>
        <Img src={g.hero.src} alt={g.hero.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={g.hero.pos ? { objectPosition: g.hero.pos } : undefined} />
        <div className="absolute inset-0 bg-gradient-to-t from-pt-ink/90 via-pt-ink/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
          <p className="font-display font-semibold text-pt-cream mb-1.5">{g.kicker}</p>
          <p className={`font-display font-medium leading-[1.08] text-balance ${big ? "text-3xl md:text-4xl lg:text-5xl" : "text-3xl"}`}>{g.h1}</p>
          <p className="mt-4 inline-flex items-center gap-2 font-display font-semibold">
            Leer la guía
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </p>
        </div>
      </div>
    </Link>
  );
}

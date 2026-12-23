"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { contact } from "@/data/content";
import { WA_ICON } from "@/components/SocialIcons";

// Plazas reales de cada salida, leídas en directo del Sheet "Reservas PT 2027" a través del Apps Script
// (se actualizan solas en cada visita: en cuanto entra una reserva, la web la cuenta).
// Cada tarjeta muestra 12 «plazas» que se llenan con las reservas y «Quedan X de 12 plazas».
// La salida con más reservas lleva la etiqueta «La más reservada»; con 4 o menos libres, «Últimas plazas» en color tierra.
// Sin endpoint (o si falla), las tarjetas se muestran sin contador.
const ENDPOINT = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT || "";
const MAX = 12;

// 2026-12-23 (Oriol): cada salida lleva su propio enlace de WhatsApp con el viaje ya escrito.
const VIAJE: Record<string, string> = { BALI: "el viaje a Bali", IND: "el viaje Pádel e Indonesia", FIL: "el viaje Pádel y Filipinas" };
const waTrip = (prefix: string, t: { range: string; label?: string }) =>
  `${contact.whatsappLink}?text=${encodeURIComponent(`Hola! Me interesa ${VIAJE[prefix] ?? "el viaje"}${t.label ? ` (${t.label})` : ""}, del ${t.range.replace(/\s*–\s*/, " al ")} de 2027. ¿Me contáis más?`)}`;

type Trip = { n: number; range: string; month: string; shared?: string; privada?: string; days?: number; label?: string; note?: string };
type Plaza = { codigo: string; libres: number; estado: string };

// Indonesia y Filipinas (sin reserva online): `hrefs` lleva cada tarjeta a WhatsApp, `gridClass` ajusta la rejilla
// y, si la salida trae `shared`/`privada`, la tarjeta muestra los dos precios.
export default function TripCards({
  trips,
  prefix = "BALI",
  bookHref = "/reservar/",
  hrefs,
  gridClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}: {
  trips: Trip[];
  prefix?: string;
  bookHref?: string;
  hrefs?: Record<number, string>;
  gridClass?: string;
}) {
  const [plazas, setPlazas] = useState<Record<string, Plaza>>({});
  const [lit, setLit] = useState(false); // dispara la animación de las plazas al llegar los datos

  useEffect(() => {
    if (!ENDPOINT) return;
    let cancelled = false;
    // El Apps Script a veces falla en frío: hasta 3 intentos (0 s, 2 s, 5 s) antes de quedarse sin contador.
    const load = (attempt: number) =>
      fetch(`${ENDPOINT}?action=plazas`)
        .then((r) => r.json())
        .then((d: { ok: boolean; salidas?: Plaza[] }) => {
          if (!d.ok || !d.salidas) throw new Error("sin datos");
          if (cancelled) return;
          setPlazas(Object.fromEntries(d.salidas.map((s) => [s.codigo, s])));
          requestAnimationFrame(() => requestAnimationFrame(() => setLit(true)));
        })
        .catch(() => {
          if (!cancelled && attempt < 2) setTimeout(() => load(attempt + 1), attempt === 0 ? 2000 : 5000);
        });
    load(0);
    return () => {
      cancelled = true;
    };
  }, []);

  const takenOf = (n: number) => {
    const p = plazas[`${prefix}-${n}`];
    return p ? MAX - Math.min(MAX, Math.max(0, p.libres)) : 0;
  };
  const maxTaken = Math.max(0, ...trips.map((t) => takenOf(t.n)));

  return (
    <div className={`grid ${gridClass} gap-x-3 gap-y-5 lg:gap-x-4 lg:gap-y-6 pt-2`}>
      {trips.map((t) => {
        const p = plazas[`${prefix}-${t.n}`];
        const left = p ? Math.min(MAX, Math.max(0, p.libres)) : undefined;
        const taken = left === undefined ? 0 : MAX - left;
        const full = left === 0;
        const urgent = left !== undefined && left > 0 && left <= 4;
        const popular = !urgent && !full && taken >= 2 && taken === maxTaken;
        const tone = urgent ? "clay" : "green";

        const badge = full ? null : urgent ? "Últimas plazas" : popular ? "La más reservada" : null;

        const body = (
          <>
            {badge && (
              <span
                className={`absolute -top-2.5 left-5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-white shadow-md ${
                  urgent ? "bg-pt-clay shadow-pt-clay/30" : "bg-pt-green shadow-pt-green/30"
                }`}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                {badge}
              </span>
            )}
            <div className={`font-display font-light text-3xl mb-3 ${urgent ? "text-pt-clay" : "text-pt-green"}`}>Viaje {t.label ?? t.n}</div>
            <div className="font-display font-semibold text-pt-ink leading-tight">{t.range}</div>
            <div className="text-xs text-pt-muted mt-1 mb-5">{t.days ?? 14} días{t.note ? ` · ${t.note}` : ""}</div>
            {t.shared && t.privada && (
              <div className="grid grid-cols-2 gap-2 mb-5">
                <div className="rounded-xl bg-pt-cream/60 px-3 py-2.5">
                  <div className="font-display font-bold text-xl text-pt-green tabular-nums">{t.shared}</div>
                  <div className="text-[11px] text-pt-muted mt-0.5">habitación compartida</div>
                </div>
                <div className="rounded-xl bg-pt-cream/60 px-3 py-2.5">
                  <div className="font-display font-bold text-xl text-pt-green tabular-nums">{t.privada}</div>
                  <div className="text-[11px] text-pt-muted mt-0.5">habitación privada</div>
                </div>
              </div>
            )}

            <div className="mt-auto">
              {left !== undefined && (
                <div
                  className="grid grid-cols-12 gap-[5px] mb-3"
                  role="img"
                  aria-label={full ? "Salida completa" : `${taken} de ${MAX} plazas reservadas`}
                >
                  {Array.from({ length: MAX }).map((_, i) => {
                    const on = i < taken;
                    return (
                      <span
                        key={i}
                        className={`relative aspect-square rounded-full border ${
                          full ? "border-pt-ink/15" : tone === "clay" ? "border-pt-clay/35" : "border-pt-green/20"
                        }`}
                      >
                        <span
                          className={`absolute inset-[-1px] rounded-full transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${
                            full ? "bg-pt-ink/30" : tone === "clay" ? "bg-pt-clay" : "bg-pt-green"
                          } ${on && lit ? "scale-100" : "scale-0"}`}
                          style={{ transitionDelay: `${150 + i * 70}ms` }}
                        />
                      </span>
                    );
                  })}
                </div>
              )}

              {full ? (
                <div className="text-xs font-display font-semibold text-pt-ink/50">Completo</div>
              ) : left === undefined ? (
                <div className="text-xs font-display font-semibold text-pt-green">Plazas disponibles</div>
              ) : (
                <div className={`font-display leading-none ${urgent ? "text-pt-clay" : "text-pt-green"}`}>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] block mb-1 opacity-80">
                    {taken === 0 ? "Plazas libres" : left === 1 ? "Última plaza" : "Quedan"}
                  </span>
                  <span className="text-2xl font-semibold tabular-nums">{left}</span>
                  <span className="text-sm font-medium opacity-60"> de {MAX} plazas</span>
                </div>
              )}
            </div>
          </>
        );
        const base = "relative group flex flex-col rounded-2xl border p-5 transition-all duration-300";
        return full ? (
          <div key={t.n} className={`${base} bg-pt-ink/[0.03] border-pt-green/10 opacity-70`} aria-disabled="true">
            {body}
          </div>
        ) : (
          <div
            key={t.n}
            className={`${base} hover:-translate-y-0.5 ${
              urgent
                ? "bg-pt-clay/5 border-pt-clay/30 hover:border-pt-clay hover:shadow-xl"
                : popular
                ? "bg-pt-green-pale/40 border-pt-green/30 hover:border-pt-green hover:shadow-xl"
                : "bg-white border-pt-green/10 hover:border-pt-green hover:shadow-xl"
            }`}
          >
            {/* El enlace a la reserva cubre toda la tarjeta; el de WhatsApp queda por encima */}
            <Link href={hrefs?.[t.n] ?? `${bookHref}?viaje=${t.n}`} aria-label={`Reservar Viaje ${t.label ?? t.n}, ${t.range}`} className="absolute inset-0 z-[1] rounded-2xl" />
            {body}
            <a
              href={waTrip(prefix, t)}
              target="_blank"
              rel="noopener"
              className="relative z-[2] -mx-5 -mb-5 mt-5 flex items-center justify-center gap-2 border-t border-pt-green/10 rounded-b-2xl px-3 py-3 font-display font-semibold text-sm text-pt-green hover:bg-pt-green-pale/60 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-[#1fa855]"><path d={WA_ICON} /></svg>
              Preguntar por WhatsApp
            </a>
          </div>
        );
      })}
    </div>
  );
}

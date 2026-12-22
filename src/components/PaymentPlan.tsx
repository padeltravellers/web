"use client";
import { useState } from "react";

export type PlanOption = { key: string; label: string; total: string; rest: string; /** El precio cambia según la fecha → «desde». */ varies: boolean };

/** «Así pagas, sin sorpresas». Con `options` (páginas de destino) enseña el importe real según la habitación. */
export default function PaymentPlan({ deposit, second, options }: { deposit: string; second: string; options?: PlanOption[] }) {
  const [sel, setSel] = useState(0);
  const o = options?.[sel];
  const cols = [
    { when: "Hoy, al reservar", amount: deposit, note: "Reembolsables hasta que se confirma el grupo" },
    { when: "Al confirmarse el grupo", amount: second, note: "Con un mínimo de 8 viajeros" },
    { when: "30 días antes de salir", from: o?.varies, amount: o ? o.rest : "El resto", note: o?.varies ? "Según la fecha que elijas" : "Y a hacer la maleta" },
  ];
  return (
    <div className="mt-14 lg:mt-16 rounded-3xl bg-pt-cream/[0.07] border border-pt-cream/15 p-5 sm:p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
        <p className="font-display text-xl font-semibold text-center md:text-left">Así pagas, sin sorpresas</p>
        {o && options && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3">
            <p className="text-[15px] text-pt-cream/80 text-center text-balance" aria-live="polite">
              Total{o.varies ? " desde" : ""} <strong className="font-display font-semibold text-lg text-pt-cream tabular-nums">{o.total}</strong> por persona, en habitación
            </p>
            <div role="group" aria-label="Tipo de habitación" className="inline-flex rounded-full bg-pt-ink/40 p-1">
              {options.map((x, i) => (
                <button
                  key={x.key}
                  type="button"
                  aria-pressed={i === sel}
                  onClick={() => setSel(i)}
                  className={`px-4 py-2 rounded-full font-display font-semibold text-sm transition-colors ${i === sel ? "bg-pt-cream text-pt-green" : "text-pt-cream/85 hover:text-pt-cream"}`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Móvil: lista con el importe a la derecha. Desde sm: tres columnas. */}
      <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-pt-cream/15">
        {cols.map((p) => (
          <div key={p.when} className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-4 first:pt-0 last:pb-0 sm:block sm:py-0 sm:px-6 first:sm:pl-0 last:sm:pr-0">
            <div className="text-[15px] sm:text-sm text-pt-cream sm:text-pt-cream/80">{p.when}</div>
            <div className="row-span-2 text-right sm:text-left font-display font-semibold text-2xl sm:text-3xl lg:text-4xl sm:my-1 tabular-nums whitespace-nowrap">
              {p.from && <span className="text-base sm:text-lg font-medium text-pt-cream/80">desde </span>}
              {p.amount}
            </div>
            <div className="text-[13px] text-pt-cream/75 text-pretty">{p.note}</div>
          </div>
        ))}
      </div>
      <p className="mt-7 pt-5 border-t border-pt-cream/15 text-[15px] text-pt-cream/85 text-center text-balance">
        Si no llegamos a 8 viajeros, te devolvemos el 100 % o te pasamos a otra salida.
      </p>
    </div>
  );
}

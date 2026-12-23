"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * 2026-12-23 (Oriol): barra fija en el móvil con el precio. En las páginas de destino el precio salía a 17-22 pantallas
 * del principio. Aparece al pasar la foto de portada; antes de las fechas lleva a ellas y después, a reservar.
 * Se esconde mientras se ven las fechas y en el pie. Deja sitio a la derecha para el botón de WhatsApp.
 */
export default function StickyMobileCta({ price, dest }: { price: string; dest: string }) {
  const [mode, setMode] = useState<"off" | "fechas" | "reservar">("off");

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const vh = window.innerHeight;
      const f = document.getElementById("fechas")?.getBoundingClientRect();
      const foot = document.querySelector("footer")?.getBoundingClientRect();
      if (!f || window.scrollY < vh * 0.6 || (foot && foot.top < vh)) return setMode("off");
      if (f.top < vh * 0.75 && f.bottom > vh * 0.4) return setMode("off");
      setMode(f.top >= vh * 0.75 ? "fechas" : "reservar");
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const off = mode === "off";
  const cls = "shrink-0 font-display font-semibold bg-pt-clay text-white px-5 py-3 rounded-full";
  return (
    <div
      data-oa="barra-precio"
      inert={off}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-pt-green/10 pl-5 pr-24 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 transition-transform duration-300 ${off ? "translate-y-full" : ""}`}
    >
      <p className="font-display leading-tight text-pt-green">
        <span className="block text-xs text-pt-muted">Desde</span>
        <span className="block font-bold text-xl tabular-nums whitespace-nowrap">{price.replace(/\s*€/, " €")}</span>
      </p>
      {mode === "reservar" ? (
        <Link href={`/reservar/?destino=${dest}`} className={cls}>Reservar plaza</Link>
      ) : (
        <a href="#fechas" className={cls}>Ver fechas</a>
      )}
    </div>
  );
}

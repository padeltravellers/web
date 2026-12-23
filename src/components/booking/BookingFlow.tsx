"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Img from "@/components/Img";
import CountryPicker from "@/components/CountryPicker";
import { track, trackStep } from "@/lib/track";
import { WA_ICON } from "@/components/SocialIcons";
import { destinations } from "@/data/destinations";
import { contact } from "@/data/content";
import {
  bookingDests,
  priceOf,
  minPrice,
  rooms,
  RoomKey,
  DEPOSIT,
  SECOND_PAYMENT,
  padelLevels,
  finalPaymentDate,
  eur,
  countries,
  flag,
  nationalitiesTop,
  nationalitiesAll,
  docError,
  ageOn,
  ageRange,
  tripName,
  maxBirthDateISO,
  type Departure,
} from "@/data/booking";

// Web app de Google Apps Script (apps-script/reservas): guarda la reserva en el
// Sheet "Reservas PT 2027", genera los contratos y los envía desde reservas@.
// GET ?action=plazas devuelve las plazas libres de cada salida.
// Sin URL, el formulario funciona en modo prototipo (simula el envío).
const ENDPOINT = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT || "";

/** 2026-11-17: registro de incidencias de la reserva (Oriol: «si los clientes se quejan, poder identificarlo rápido»).
 * Se manda al Apps Script con sendBeacon (no bloquea ni falla aunque el usuario cierre la página).
 * Nunca se envían números de documento ni datos de salud: solo qué falló, en qué paso y el navegador. */
const SID = typeof window !== "undefined" ? Math.random().toString(36).slice(2, 10) : "";
function logReserva(evento: string, detalle: Record<string, unknown> = {}) {
  if (!ENDPOINT || typeof navigator === "undefined") return;
  try {
    const body = new URLSearchParams({
      action: "log",
      evento,
      sesion: SID, // ¡no llamarlo «sid»! Google rechaza las peticiones con ese parámetro (2026-11-17)
      detalle: JSON.stringify(detalle).slice(0, 1500),
      pagina: window.location.pathname + window.location.search,
      ua: navigator.userAgent.slice(0, 300),
    });
    if (!navigator.sendBeacon?.(ENDPOINT, body)) fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {}
}

const STEPS = ["Destino", "Fecha", "Viajeros", "Confirmar"] as const;
const BOOKABLE = Object.keys(bookingDests);

type Plaza = { codigo: string; libres: number; estado: string };
const dial = (iso: string) => countries.find((c) => c.iso === iso)?.code || "";

type Traveller = {
  nombre: string;
  apellidos: string;
  email: string;
  prefijo: string;
  telefono: string;
  nacimiento: string;
  nacionalidad: string;
  docTipo: "DNI" | "NIE" | "Pasaporte";
  docNumero: string;
  ciudad: string;
  nivel: string;
  salud: string;
  emergenciaNombre: string;
  emergenciaPrefijo: string;
  emergenciaTelefono: string;
};

const emptyTraveller = (): Traveller => ({
  nombre: "",
  apellidos: "",
  email: "",
  prefijo: "ES",
  telefono: "",
  nacimiento: "",
  nacionalidad: "España",
  docTipo: "DNI",
  docNumero: "",
  ciudad: "",
  nivel: "",
  salud: "",
  emergenciaNombre: "",
  emergenciaPrefijo: "ES",
  emergenciaTelefono: "",
});

// 2026-12-23 (Oriol): si alguien sale a medias, al volver encuentra lo que llevaba. El viaje elegido se guarda 30 días en su
// navegador; nombre, email, teléfono, ciudad y nivel, solo mientras la pestaña siga abierta. El documento, la fecha de
// nacimiento, la salud y el contacto de emergencia NO se guardan nunca: se piden siempre.
const SAVE_TRIP = "pt_reserva";
const SAVE_PEOPLE = "pt_reserva_datos";
const SAVE_DAYS = 30;
const SAFE_FIELDS = ["nombre", "apellidos", "email", "prefijo", "telefono", "ciudad", "nivel"] as const;
type Saved = { dest: string; n: number; room: RoomKey | null; ts: number };
function readSaved(): Saved | null {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_TRIP) || "null") as Saved | null;
    if (!s || Date.now() - s.ts > SAVE_DAYS * 86400000) return null;
    const d = bookingDests[s.dest]?.departures.find((x) => x.n === s.n);
    return d && Date.parse(d.start) > Date.now() ? s : null;
  } catch {
    return null;
  }
}
function readPeople(): Partial<Traveller>[] {
  try {
    const p = JSON.parse(sessionStorage.getItem(SAVE_PEOPLE) || "[]");
    return Array.isArray(p) ? p : [];
  } catch {
    return [];
  }
}
function clearSaved() {
  try {
    localStorage.removeItem(SAVE_TRIP);
    sessionStorage.removeItem(SAVE_PEOPLE);
  } catch {}
}

const STEP_LABEL = ["paso-1-destino", "paso-2-fecha", "paso-3-datos", "paso-4-confirmar"];

type Errors = Partial<Record<keyof Traveller, string>>;

const EDAD_FUERA = "edad_fuera";
const waEdad = (txt: string) => `${contact.whatsappLink}?text=${encodeURIComponent(`Hola! Quiero reservar un viaje, pero estoy fuera del rango de edad (${txt}). ¿Podemos verlo?`)}`;

function validate(t: Traveller, startISO?: string, ages = ageRange()): Errors {
  const e: Errors = {};
  const req: (keyof Traveller)[] = ["nombre", "apellidos", "email", "telefono", "nacimiento", "nacionalidad", "ciudad", "nivel", "emergenciaNombre", "emergenciaTelefono"];
  req.forEach((k) => {
    if (!String(t[k]).trim()) e[k] = "Obligatorio";
  });
  if (t.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email.trim())) e.email = "Revisa el email";
  const digits = (s: string) => s.replace(/\D/g, "").length;
  if (t.telefono && digits(t.telefono) < 6) e.telefono = "Número demasiado corto";
  if (t.emergenciaTelefono && digits(t.emergenciaTelefono) < 6) e.emergenciaTelefono = "Número demasiado corto";
  if (t.nacimiento) {
    const a = ageOn(t.nacimiento);
    // Edad el día de salida (si ya ha elegido salida)
    const aViaje = startISO ? ageOn(t.nacimiento, new Date(startISO + "T12:00:00")) : a;
    if (a < 0 || a > 100) e.nacimiento = "Revisa la fecha";
    else if (aViaje < ages.min || aViaje > ages.max) e.nacimiento = EDAD_FUERA;
  }
  const d = docError(t.docTipo, t.docNumero, t.nacionalidad);
  if (d) e.docNumero = d;
  return e;
}

/** Noches de una salida según sus fechas (Bali 14 días · 13 noches; Indonesia 15 · 14). */
function nightsOf(t: { start: string; end: string } | null): number {
  if (!t) return 13;
  return Math.round((Date.parse(t.end) - Date.parse(t.start)) / 86400000);
}

export default function BookingFlow() {
  const [step, setStep] = useState(0);
  const [dest, setDest] = useState<string | null>(null);
  const [tripN, setTripN] = useState<number | null>(null);
  const [room, setRoom] = useState<RoomKey | null>(null);
  const [travellers, setTravellers] = useState<Traveller[]>([emptyTraveller()]);
  const [accepted, setAccepted] = useState(false);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "err">("idle");
  const [errMsg, setErrMsg] = useState("");
  const [plazas, setPlazas] = useState<Record<string, Plaza>>({});
  const [hp, setHp] = useState(""); // honeypot anti-bots
  const [saved, setSaved] = useState<Saved | null>(null);

  // Lo que dejó a medias la última vez
  useEffect(() => {
    setSaved(readSaved());
    const people = readPeople();
    if (people.length) setTravellers(people.slice(0, 2).map((p) => ({ ...emptyTraveller(), ...Object.fromEntries(SAFE_FIELDS.filter((k) => typeof p?.[k] === "string").map((k) => [k, p[k]])) })));
  }, []);
  useEffect(() => {
    if (!dest || tripN === null || status === "done") return;
    try {
      localStorage.setItem(SAVE_TRIP, JSON.stringify({ dest, n: tripN, room, ts: Date.now() }));
    } catch {}
  }, [dest, tripN, room, status]);
  useEffect(() => {
    if (status === "done" || !travellers.some((t) => t.nombre || t.email || t.telefono)) return;
    try {
      sessionStorage.setItem(SAVE_PEOPLE, JSON.stringify(travellers.map((t) => Object.fromEntries(SAFE_FIELDS.map((k) => [k, t[k]])))));
    } catch {}
  }, [travellers, status]);

  // Medición: a qué paso llega cada visita (una vez por paso)
  const seenSteps = useRef(new Set<number>());
  useEffect(() => {
    if (seenSteps.current.has(step)) return;
    seenSteps.current.add(step);
    trackStep(STEP_LABEL[step]);
  }, [step]);

  useEffect(() => {
    if (!ENDPOINT) return;
    fetch(`${ENDPOINT}?action=plazas`)
      .then((r) => r.json())
      .then((d: { ok: boolean; salidas?: Plaza[] }) => {
        if (d.ok && d.salidas) setPlazas(Object.fromEntries(d.salidas.map((s) => [s.codigo, s])));
      })
      .catch(() => {});
  }, []);

  // Viene de una fecha concreta (/reservar/?viaje=3, o ?destino=indonesia&viaje=1): destino y salida ya elegidos.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = Number(q.get("viaje"));
    const ds = bookingDests[q.get("destino") || "bali"] ? q.get("destino") || "bali" : "bali";
    if (q.get("destino") && bookingDests[ds] && !n) {
      setDest(ds);
      setStep(1);
      window.history.replaceState({ ...(window.history.state || {}), ptStep: 1 }, "");
      return;
    }
    if (bookingDests[ds].departures.some((d) => d.n === n)) {
      setDest(ds);
      setTripN(n);
      setStep(1);
      window.history.replaceState({ ...(window.history.state || {}), ptStep: 1 }, "");
    }
  }, []);

  // 2026-11-17: el botón «atrás» del navegador (o el gesto del móvil) vuelve al paso anterior del formulario
  // en vez de salir de la página. Cada paso se apunta en el historial; los datos ya escritos se mantienen.
  useEffect(() => {
    if (window.history.state?.ptStep === undefined) window.history.replaceState({ ...(window.history.state || {}), ptStep: 0 }, "");
    const onPop = (e: PopStateEvent) => {
      const st = e.state?.ptStep;
      if (typeof st === "number") {
        setTouched(false);
        setStep(st);
        document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Habitación compartida = 2 viajeros obligatorios.
  useEffect(() => {
    setTravellers((tv) => {
      const n = room === "compartida" ? 2 : 1;
      if (tv.length === n) return tv;
      return n === 2 ? [tv[0], tv[1] || emptyTraveller()] : [tv[0]];
    });
  }, [room]);

  /** Sigue donde lo dejó. Apunta los pasos en el historial para que «atrás» funcione como siempre. */
  function resume(s: Saved) {
    setDest(s.dest);
    setTripN(s.n);
    setRoom(s.room);
    setSaved(null);
    const n = s.room === "compartida" ? 2 : 1;
    const l = plazas[`${bookingDests[s.dest].prefix}-${s.n}`]?.libres;
    const to = s.room && (l === undefined || l >= n) ? 2 : 1;
    const st = window.history.state || {};
    window.history.replaceState({ ...st, ptStep: 0 }, "");
    for (let i = 1; i <= to; i++) window.history.pushState({ ...st, ptStep: i }, "");
    setTouched(false);
    setStep(to);
    trackStep("reanuda");
    document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const bd = bookingDests[dest || "bali"];
  const code = (n: number) => `${bd.prefix}-${n}`;
  const trip = bd.departures.find((d) => d.n === tripN) || null;
  const destination = destinations.find((d) => d.slug === dest) || null;
  const pax = room === "compartida" ? 2 : 1;
  const price = room ? priceOf(trip, room) : null;
  const libres = (n: number) => plazas[code(n)]?.libres;
  const fits = (n: number) => libres(n) === undefined || (libres(n) as number) >= pax;

  const errors = useMemo(() => travellers.map((t) => validate(t, trip?.start, ageRange(trip))), [travellers, trip]);
  const travellersOk = errors.every((e) => Object.keys(e).length === 0);
  const tripOk = tripN !== null && room !== null && fits(tripN);
  const canNext = [dest !== null, tripOk, travellersOk, accepted][step];

  function setField<K extends keyof Traveller>(i: number, k: K, v: Traveller[K]) {
    setTravellers((tv) => tv.map((t, j) => (j === i ? { ...t, [k]: v } : t)));
  }

  function go(to: number) {
    // Atrás del formulario = atrás del navegador (así el historial y la pantalla nunca se descuadran)
    const cur = window.history.state?.ptStep;
    if (typeof cur === "number" && to === cur - 1 && to >= 0) {
      window.history.back();
      return;
    }
    setTouched(false);
    // Meta/GA: ha elegido salida y habitación y pasa a los datos de los viajeros
    if (to === 2 && step === 1 && trip && room) {
      track("InitiateCheckout", { content_name: code(trip.n), content_category: room, value: priceOf(trip, room) * travellers.length, currency: "EUR", num_items: travellers.length });
    }
    setStep(to);
    if (to !== cur) window.history.pushState({ ...(window.history.state || {}), ptStep: to }, "");
    document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const lastValLog = useRef("");
  function next() {
    if (!canNext) {
      setTouched(true);
      if (step === 2) {
        // Qué campos impiden avanzar (sin sus valores), una vez por combinación
        const resumen = errors.map((e, i) => ({ viajero: i + 1, errores: e, nacionalidad: travellers[i]?.nacionalidad, doc: travellers[i]?.docTipo }));
        const key = JSON.stringify(resumen);
        if (key !== lastValLog.current) { lastValLog.current = key; logReserva("validacion", { paso: step, viajeros: resumen }); }
      }
      return;
    }
    go(Math.min(step + 1, STEPS.length - 1));
  }

  // Errores de JavaScript mientras se reserva → al registro
  useEffect(() => {
    const onErr = (e: ErrorEvent) => logReserva("error_js", { msg: String(e.message).slice(0, 300), src: `${e.filename}:${e.lineno}` });
    const onRej = (e: PromiseRejectionEvent) => logReserva("error_js", { msg: String((e.reason as Error)?.message || e.reason).slice(0, 300) });
    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    return () => { window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onRej); };
  }, []);

  // El aviso de error se ve siempre: se lleva a la vista
  useEffect(() => {
    if (status === "err") document.getElementById("reserva-error")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  // Mientras se procesa: no dejar salir de la página ni hacer scroll detrás del aviso.
  useEffect(() => {
    if (status !== "sending") return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("beforeunload", warn);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("beforeunload", warn);
    };
  }, [status]);

  async function submit() {
    if (!accepted || !trip || !room || status === "sending") return;
    setStatus("sending");
    setErrMsg("");
    const body = new URLSearchParams({
      destino: bd.name,
      salida: code(trip.n),
      habitacion: room,
      viajeros: JSON.stringify(
        travellers.map((t) => ({
          ...t,
          telefono: `${dial(t.prefijo)} ${t.telefono.trim()}`,
          emergenciaTelefono: `${dial(t.emergenciaPrefijo)} ${t.emergenciaTelefono.trim()}`,
          docNumero: t.docNumero.replace(/[\s-]/g, "").toUpperCase(),
        })),
      ),
      acepta: "si",
      website: hp,
      sesion: SID, // ¡no llamarlo «sid»! Google rechaza las peticiones con ese parámetro (2026-11-17)
      ua: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : "",
    });
    try {
      if (ENDPOINT) {
        // form-urlencoded: Apps Script no admite preflight CORS.
        const r = await fetch(ENDPOINT, { method: "POST", body });
        const d = (await r.json()) as { ok: boolean; error?: string; libres?: number; viajero?: number; campos?: string[] };
        if (!d.ok) {
          if (d.error === "completo") {
            setPlazas((p) => ({ ...p, [code(trip.n)]: { codigo: code(trip.n), libres: d.libres ?? 0, estado: "Completa" } }));
            setErrMsg("Justo se han ocupado las últimas plazas de esta salida. Elige otra fecha o escríbenos por WhatsApp para la lista de espera.");
          } else {
            // 2026-11-17: motivo concreto en vez de un error genérico
            const quien = d.viajero ? ` del viajero ${d.viajero}` : "";
            const NOMBRES: Record<string, string> = { nombre: "nombre", apellidos: "apellidos", email: "email", telefono: "teléfono", nacimiento: "fecha de nacimiento", nacionalidad: "nacionalidad", docTipo: "tipo de documento", docNumero: "número de documento", ciudad: "ciudad", nivel: "nivel de pádel", emergenciaNombre: "contacto de emergencia", emergenciaTelefono: "teléfono de emergencia" };
            const msgs: Record<string, string> = {
              faltan_datos: d.campos?.length ? `Falta completar ${d.campos.map((c) => NOMBRES[c] || c).join(", ")}${quien}.` : `Faltan datos${quien}. Revisa el formulario.`,
              email: `El email${quien} no es válido.`,
              menor: `Para reservar hay que ser mayor de edad (revisa la fecha de nacimiento${quien}).`,
              edad: `Las reservas online de esta salida son para viajeros ${ageRange(trip).text}${quien ? ` (revisa la fecha de nacimiento${quien})` : ""}. Si estás fuera de ese rango, escríbenos por WhatsApp y lo vemos contigo.`,
              contrato: "Tienes que aceptar las condiciones del viaje y la política de privacidad.",
              ocupado: "Ahora mismo hay varias reservas a la vez. Espera unos segundos y vuelve a pulsar «Reservar mi plaza».",
            };
            setErrMsg((d.error && msgs[d.error]) || "No hemos podido registrar tu reserva. Recarga la página y prueba de nuevo, o escríbenos por WhatsApp.");
          }
          setStatus("err");
          return;
        }
      } else {
        await new Promise((res) => setTimeout(res, 900));
        console.info("[reserva prototipo]", Object.fromEntries(body));
      }
      setStatus("done");
      clearSaved();
      trackStep("reserva-enviada");
      track("Purchase", { content_name: code(trip.n), content_category: room, value: priceOf(trip, room) * travellers.length, currency: "EUR", num_items: travellers.length });
      document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      logReserva("fallo_envio", { error: String((e as Error)?.message || e).slice(0, 300), salida: trip ? code(trip.n) : "", habitacion: room });
      setErrMsg("No hemos podido conectar para registrar tu reserva. Comprueba tu conexión y vuelve a pulsar «Reservar mi plaza».");
      setStatus("err");
    }
  }

  if (status === "done" && trip && room) {
    return <Confirmation travellers={travellers} trip={trip} price={priceOf(trip, room)} destName={bd.name} />;
  }

  return (
    <div id="reserva" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 pb-28 lg:pb-20 scroll-mt-24">
      <Stepper step={step} onJump={(i) => i < step && go(i)} />

      <div className={`grid gap-8 lg:gap-12 mt-8 ${step === 1 || step === 2 ? "lg:grid-cols-[1fr_360px]" : ""}`}>
        <div className={`min-w-0 ${step === 3 ? "max-w-5xl w-full mx-auto" : ""}`}>
          {/* PASO 1 · DESTINO */}
          {step === 0 && (
            <section>
              {saved && <ResumeCard saved={saved} onResume={() => resume(saved)} onDiscard={() => { clearSaved(); setSaved(null); setTravellers([emptyTraveller()]); }} />}
              <StepTitle eyebrow="Paso 1" title="Elige destino" />
              <div className="grid lg:grid-cols-3 gap-5">
                {destinations.map((d) => {
                  const open = BOOKABLE.includes(d.slug);
                  return (
                    <button
                      key={d.slug}
                      type="button"
                      disabled={!open}
                      onClick={() => {
                        if (d.slug !== dest) setTripN(null);
                        setDest(d.slug);
                        go(1);
                      }}
                      className={`group relative text-left rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[16/9] lg:aspect-[3/4] transition ${open ? "cursor-pointer hover:shadow-2xl hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-pt-clay/40 outline-none" : "cursor-not-allowed"}`}
                    >
                      <Img src={d.hero} alt={d.name} fill sizes="(max-width:1024px) 100vw, 33vw" className={`object-cover transition-transform duration-700 ${open ? "group-hover:scale-105" : "grayscale-[60%]"}`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-pt-ink/90 via-pt-ink/25 to-transparent" />
                      <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-display uppercase tracking-[0.22em] ${open ? "bg-white text-pt-green" : "bg-white/20 backdrop-blur text-white"}`}>
                        {open ? "Reserva abierta 2027" : d.status === "info" ? "Nuevo 2027" : "Próximamente"}
                      </span>
                      <div className="absolute left-6 right-6 bottom-6 text-white">
                        <h3 className="font-display font-medium text-5xl leading-none">{d.name}</h3>
                        <p className="text-white/90 text-base mt-3 leading-relaxed text-pretty lg:min-h-[4.9rem]">{d.shortPitch}</p>
                        {open && (
                          <p className="mt-4 font-display">
                            <span className="text-white/80 text-sm">Desde </span>
                            <span className="font-semibold text-2xl tabular-nums">{eur(minPrice(bookingDests[d.slug].departures, "compartida"))}</span>
                            <span className="text-white/80 text-sm"> / persona</span>
                          </p>
                        )}
                        {open ? (
                          <span className="inline-flex items-center gap-2 mt-6 font-display font-semibold text-lg bg-pt-clay text-white px-7 py-3.5 rounded-full shadow-lg group-hover:gap-3 group-hover:brightness-105 transition-all">
                            Reservar {d.name} <span aria-hidden>→</span>
                          </span>
                        ) : (
                          <span className="inline-block mt-6 font-display font-semibold text-base text-white/80">{d.status === "info" ? "Reserva por WhatsApp, info en su página" : "Lista de espera en su página"}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* PASO 2 · FECHA + HABITACIÓN */}
          {step === 1 && (
            <section className="space-y-10">
              <div>
                <StepTitle eyebrow="Paso 2" title="Elige tu fecha" />
                <div className="bg-white border border-pt-green/10 rounded-3xl divide-y divide-pt-green/8 overflow-hidden">
                  {bd.departures.map((d) => {
                    const active = d.n === tripN;
                    const l = libres(d.n);
                    const isFull = l === 0;
                    return (
                      <button
                        key={d.n}
                        type="button"
                        disabled={isFull}
                        onClick={() => setTripN(d.n)}
                        aria-pressed={active}
                        className={`w-full flex items-center gap-4 sm:gap-6 px-5 sm:px-7 py-4 sm:py-5 text-left transition ${active ? "bg-pt-cream/70" : "hover:bg-pt-green/[0.03]"} disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <span className={`w-6 h-6 rounded-full border-2 shrink-0 grid place-items-center ${active ? "border-pt-clay" : "border-pt-green/25"}`}>
                          {active && <span className="w-3 h-3 rounded-full bg-pt-clay" />}
                        </span>
                        <span className={`shrink-0 w-[84px] text-center rounded-full py-1.5 font-display font-semibold text-sm ${active ? "bg-pt-clay text-white" : "bg-pt-green/[0.07] text-pt-green"}`}>{tripName(d)}</span>
                        <span className="flex-1 min-w-0 flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-between">
                        <span className="flex items-center gap-3 sm:gap-4">
                          <DateMark iso={d.start} />
                          <span className="text-pt-clay text-lg" aria-hidden>→</span>
                          <DateMark iso={d.end} />
                        </span>
                        {l !== undefined && (isFull || l <= 8) && (
                          <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-display font-semibold ${isFull ? "bg-pt-ink/10 text-pt-ink/60" : l <= 4 ? "bg-pt-clay/15 text-pt-clay" : "bg-pt-green/10 text-pt-green"}`}>
                            {isFull ? "Completo" : l === 1 ? "Última plaza" : `Quedan ${l}`}
                          </span>
                        )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-display font-medium text-2xl md:text-3xl text-pt-green mb-5">Elige tu habitación</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {(Object.keys(rooms) as RoomKey[]).map((k) => {
                    const active = room === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setRoom(k)}
                        aria-pressed={active}
                        className={`text-left rounded-3xl p-6 border-2 transition hover:shadow-lg ${active ? "border-pt-clay bg-pt-cream/60" : "border-pt-green/10 bg-white hover:border-pt-green/30"}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-display font-bold text-lg text-pt-green">{k === "compartida" ? "Compartida · 2 personas" : "Individual · 1 persona"}</h4>
                            <p className="text-sm text-pt-muted mt-1">{k === "compartida" ? "Para dos personas que viajan juntas." : "Una habitación solo para ti."}</p>
                          </div>
                          <span className={`w-6 h-6 rounded-full border-2 grid place-items-center shrink-0 ${active ? "border-pt-clay bg-pt-clay text-white" : "border-pt-green/25"}`}>
                            {active && <span className="text-xs">✓</span>}
                          </span>
                        </div>
                        <p className="font-display font-medium text-3xl text-pt-green mt-5">
                          {trip || new Set(bd.departures.map((d) => priceOf(d, k))).size === 1 ? "" : <span className="text-sm font-body text-pt-muted">desde </span>}
                          {eur(trip ? priceOf(trip, k) : minPrice(bd.departures, k))} <span className="text-sm font-body text-pt-muted">/ persona</span>
                        </p>
                      </button>
                    );
                  })}
                </div>
                {tripN !== null && room === "compartida" && !fits(tripN) && (
                  <p className="text-sm text-red-700 mt-4" role="alert">En esta salida solo queda 1 plaza. Elige habitación individual u otra fecha.</p>
                )}
              </div>
              {touched && !tripOk && (
                <p className="text-sm text-red-700" role="alert">Elige una fecha y el tipo de habitación.</p>
              )}
            </section>
          )}

          {/* PASO 3 · VIAJEROS */}
          {step === 2 && (
            <section>
              <StepTitle
                eyebrow="Paso 3"
                title={pax === 2 ? "Vuestros datos" : "Tus datos"}
                text="Ten a mano el DNI o el pasaporte y escríbelos tal como aparecen."
              />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] w-px h-px opacity-0" value={hp} onChange={(e) => setHp(e.target.value)} />
              <div className="space-y-6">
                {travellers.map((t, i) => (
                  <TravellerForm
                    key={i}
                    index={i}
                    total={travellers.length}
                    t={t}
                    ages={ageRange(trip)}
                    errors={touched ? errors[i] : {}}
                    onChange={(k, v) => setField(i, k, v)}
                  />
                ))}
              </div>
              {touched && !travellersOk && (
                <p className="text-sm text-red-700 mt-4" role="alert">Revisa los campos marcados en rojo.</p>
              )}
            </section>
          )}

          {/* PASO 4 · CONFIRMAR */}
          {step === 3 && trip && room && destination && (
            <section>
              <StepTitle eyebrow="Paso 4" title={pax === 2 ? "Vuestro viaje, en un vistazo" : "Tu viaje, en un vistazo"} text={pax === 2 ? "Revisad los datos y confirmad la reserva." : "Revisa los datos y confirma tu reserva."} />
              <Ticket destinationName={destination.name} hero={destination.hero} trip={trip} room={room} price={priceOf(trip, room)} travellers={travellers} />
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <Card title="Qué incluye">
                  <ul className="space-y-2.5 text-[15px] text-pt-ink/85">
                    {bd.includes.map(([i, x]) => (
                      <li key={x} className="flex gap-3 sm:whitespace-nowrap"><span aria-hidden>{i}</span>{x}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-pt-muted mt-4">{bd.notIncluded}</p>
                </Card>
                <Card title="Si hay que cancelar">
                  <ul className="space-y-2.5 text-[15px] text-pt-ink/85">
                    <li><strong className="text-pt-green">Antes de confirmarse el grupo:</strong> devolvemos todo, también la reserva.</li>
                    <li><strong className="text-pt-green">Una vez confirmado el grupo:</strong> no hay devolución. Aun así, intentamos recuperar lo posible de los proveedores y estudiamos cada caso.</li>
                    <li><strong className="text-pt-green">Si no llegamos a 8 viajeros:</strong> devolvemos el 100 % o te pasamos a otra salida.</li>
                  </ul>
                </Card>
              </div>
              <label className="flex gap-4 items-start bg-pt-cream/60 border border-pt-clay/30 rounded-3xl p-6 cursor-pointer mt-6">
                <input type="checkbox" className="mt-1 w-5 h-5 accent-[var(--pt-green)] shrink-0" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
                <span className="text-sm text-pt-ink/90 leading-relaxed">
                  {pax === 2 ? "Los dos hemos leído y aceptamos" : "He leído y acepto"} las{" "}
                  <a href={bd.conditionsHref} target="_blank" className="underline underline-offset-2 text-pt-green font-medium">condiciones del viaje</a> y la{" "}
                  <a href="/politica-de-privacidad-y-proteccion-de-datos/" target="_blank" className="underline underline-offset-2 text-pt-green font-medium">política de privacidad</a>.
                </span>
              </label>
              {touched && !accepted && <p className="text-sm text-red-700 mt-3" role="alert">Acepta las condiciones para confirmar la reserva.</p>}
              {status === "err" && (
                <div id="reserva-error" role="alert" className="mt-5 flex gap-3 items-start rounded-2xl border-2 border-red-300 bg-red-50 px-5 py-4">
                  <span aria-hidden className="text-xl leading-none mt-0.5">⚠️</span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-display font-semibold text-red-800 text-base">No hemos podido completar la reserva</p>
                    <p className="text-red-800 mt-1">{errMsg}</p>
                    <p className="text-pt-ink/80 mt-2">
                      Si sigue sin funcionar, escríbenos por{" "}
                      <a href={contact.whatsappLink} target="_blank" rel="noopener" className="underline underline-offset-2 font-medium text-pt-green">WhatsApp ({contact.whatsapp})</a>{" "}
                      y te reservamos la plaza nosotros.
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Dudas: WhatsApp con el viaje ya escrito */}
          {step > 0 && <HelpLine text={trip ? `Hola! Estoy reservando el viaje a ${bd.name} (Viaje ${trip.label ?? trip.n}, del ${trip.range.replace(/\s*–\s*/, " al ")} de 2027) y tengo una duda` : `Hola! Me interesa el viaje a ${bd.name} y tengo una duda sobre la reserva`} />}

          {/* Navegación */}
          {step > 0 && (
            <div className="flex items-center justify-between gap-4 mt-10">
              <button type="button" onClick={() => go(step - 1)} className="font-display font-semibold text-pt-green px-6 py-3.5 rounded-full border border-pt-green/20 hover:bg-pt-green/5 hover:border-pt-green/40 transition">
                ← Atrás
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" onClick={next} className={`hidden lg:inline-flex font-display font-semibold text-lg bg-pt-green text-white px-9 py-4 rounded-full shadow-md hover:bg-pt-ink hover:shadow-lg transition ${canNext ? "" : "opacity-50"}`}>
                  Continuar →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => (accepted ? submit() : setTouched(true))}
                  disabled={status === "sending"}
                  className={`hidden lg:inline-flex font-display font-semibold text-lg bg-pt-clay text-white px-9 py-4 rounded-full shadow-md hover:brightness-95 hover:shadow-lg transition disabled:opacity-50 ${accepted ? "" : "opacity-50"}`}
                >
                  {status === "sending" ? "Reservando…" : `Reservar ${pax === 2 ? "2 plazas" : "mi plaza"} · ${eur(DEPOSIT * pax)}`}
                </button>
              )}
            </div>
          )}
        </div>

        {(step === 1 || step === 2) && (
          <aside className="hidden lg:block">
            <Summary destinationName={bd.name} trip={trip} room={room} price={price} pax={pax} />
          </aside>
        )}
      </div>

      {status === "sending" && <ProcessingOverlay pax={pax} />}

      {/* Barra móvil */}
      {step > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-pt-green/10 pl-4 pr-24 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-pt-muted font-display truncate">{trip ? `${bd.name} · ${trip.range}` : `${bd.name} 2027`}</p>
            <p className="font-display font-bold text-pt-green text-[13px] min-[420px]:text-base whitespace-nowrap">{price ? `${eur(price * pax)} · hoy ${eur(DEPOSIT * pax)}` : `Reserva con ${eur(DEPOSIT)}`}</p>
          </div>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className={`shrink-0 font-display font-semibold bg-pt-green text-white px-5 py-3 rounded-full ${canNext ? "" : "opacity-50"}`}>
              Continuar
            </button>
          ) : (
            <button type="button" onClick={() => (accepted ? submit() : setTouched(true))} disabled={status === "sending"} className={`shrink-0 font-display font-semibold bg-pt-clay text-white px-5 py-3 rounded-full ${accepted ? "" : "opacity-50"}`}>
              {status === "sending" ? "…" : "Reservar"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Aviso mientras se procesa la reserva ----------

function ProcessingOverlay({ pax }: { pax: number }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-pt-green/80 backdrop-blur-sm px-6 cursor-wait"
      role="alertdialog"
      aria-modal="true"
      aria-live="assertive"
      aria-label="Procesando tu reserva"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full px-8 py-10 text-center">
        <div className="mx-auto h-12 w-12 rounded-full border-4 border-pt-green/15 border-t-pt-green animate-spin" aria-hidden="true" />
        <p className="font-display font-bold text-pt-green text-xl mt-6">Procesando tu reserva…</p>
        <p className="text-sm text-pt-muted mt-3 leading-relaxed">
          Estamos guardando {pax === 2 ? "vuestras plazas" : "tu plaza"} y preparando la confirmación. Tarda unos segundos.
        </p>
        <p className="text-sm font-semibold text-pt-ink mt-4">No cierres ni recargues esta página.</p>
      </div>
    </div>
  );
}

// ---------- Formulario de un viajero ----------

const inputCls =
  "block w-full min-w-0 rounded-2xl border bg-white px-4 py-3 text-[15px] text-pt-ink placeholder:text-pt-muted/60 focus:outline-none focus:ring-2 transition";
const okCls = "border-pt-green/15 focus:border-pt-green focus:ring-pt-green/15";
const errCls = "border-red-400 focus:border-red-500 focus:ring-red-200";

function TravellerForm({
  index,
  total,
  t,
  ages,
  errors,
  onChange,
}: {
  index: number;
  total: number;
  t: Traveller;
  ages: { min: number; max: number; text: string };
  errors: Errors;
  onChange: <K extends keyof Traveller>(k: K, v: Traveller[K]) => void;
}) {
  const cls = (k: keyof Traveller) => `${inputCls} ${errors[k] ? errCls : okCls}`;
  const title = total === 1 ? "Tus datos" : `Viajero ${index + 1}`;
  return (
    <div className="bg-white border border-pt-green/10 rounded-3xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-7">
        <span className="w-9 h-9 rounded-full bg-pt-green text-white grid place-items-center font-display font-bold">{index + 1}</span>
        <h3 className="font-display font-bold text-xl text-pt-green">{title}</h3>
        {index === 0 && <span className="ml-auto text-xs text-pt-muted"><span className="text-pt-clay font-bold">*</span> obligatorio</span>}
      </div>

      <div className="space-y-8">
        <Group title="Datos personales">
          <Field label="Nombre" error={errors.nombre}>
            <input className={cls("nombre")} value={t.nombre} onChange={(e) => onChange("nombre", e.target.value)} autoComplete={index === 0 ? "given-name" : "off"} />
          </Field>
          <Field label="Apellidos" error={errors.apellidos}>
            <input className={cls("apellidos")} value={t.apellidos} onChange={(e) => onChange("apellidos", e.target.value)} autoComplete={index === 0 ? "family-name" : "off"} />
          </Field>
          <Field label="Email" hint={index === 0 ? "Aquí recibes la confirmación." : "También recibe su confirmación."} error={errors.email}>
            <input type="email" inputMode="email" className={cls("email")} value={t.email} onChange={(e) => onChange("email", e.target.value)} autoComplete={index === 0 ? "email" : "off"} />
          </Field>
          <Field label="Teléfono (WhatsApp)" error={errors.telefono}>
            <PhoneInput prefix={t.prefijo} number={t.telefono} invalid={!!errors.telefono} onPrefix={(v) => onChange("prefijo", v)} onNumber={(v) => onChange("telefono", v)} />
          </Field>
          <Field
            label="Fecha de nacimiento"
            hint={`Las reservas online son ${ages.text}.`}
            error={
              errors.nacimiento === EDAD_FUERA ? (
                <span className="block rounded-xl bg-pt-cream border border-pt-clay/30 text-pt-ink px-3 py-2.5 text-[13px] leading-snug">
                  Las reservas online son para viajeros {ages.text}.{" "}
                  {total > 1 && index > 0 ? "Si tu acompañante está" : "Si estás"} fuera de ese rango,{" "}
                  <a href={waEdad(ages.text)} target="_blank" rel="noopener noreferrer" className="font-semibold text-pt-green underline">escríbenos por WhatsApp</a> y lo vemos contigo.
                </span>
              ) : (
                errors.nacimiento
              )
            }
          >
            <input type="date" max={maxBirthDateISO()} min="1930-01-01" className={cls("nacimiento")} value={t.nacimiento} onChange={(e) => onChange("nacimiento", e.target.value)} autoComplete={index === 0 ? "bday" : "off"} />
          </Field>
          <Field label="Ciudad desde la que viajas" error={errors.ciudad}>
            <input className={cls("ciudad")} value={t.ciudad} onChange={(e) => onChange("ciudad", e.target.value)} placeholder="Barcelona, Madrid…" />
          </Field>
        </Group>

        <Group title="Documento">
          <Field label="Nacionalidad" error={errors.nacionalidad}>
            <select className={cls("nacionalidad")} value={t.nacionalidad} onChange={(e) => onChange("nacionalidad", e.target.value)}>
              <option value="">Elige país</option>
              <optgroup label="Más habituales">
                {nationalitiesTop.map((n) => (
                  <option key={`top-${n}`} value={n}>{n}</option>
                ))}
              </optgroup>
              <optgroup label="Todos los países">
                {nationalitiesAll.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </optgroup>
            </select>
          </Field>
          <Field label="Tipo de documento">
            <select className={`${inputCls} ${okCls}`} value={t.docTipo} onChange={(e) => onChange("docTipo", e.target.value as Traveller["docTipo"])}>
              <option value="DNI">{t.nacionalidad && t.nacionalidad !== "España" ? "DNI / documento de identidad" : "DNI"}</option>
              <option value="NIE">NIE</option>
              <option value="Pasaporte">Pasaporte</option>
            </select>
          </Field>
          <Field label={`Número de ${t.docTipo}`} error={errors.docNumero}>
            <input
              className={`${cls("docNumero")} uppercase tracking-wide`}
              value={t.docNumero}
              onChange={(e) => onChange("docNumero", e.target.value.toUpperCase())}
              placeholder={t.docTipo === "DNI" ? (t.nacionalidad && t.nacionalidad !== "España" ? "Número del documento" : "12345678Z") : t.docTipo === "NIE" ? "X1234567L" : "PAA123456"}
              autoComplete="off"
              spellCheck={false}
            />
          </Field>
        </Group>

        <Group title="Pádel y salud">
          <Field label="Nivel de pádel" error={errors.nivel}>
            <select className={cls("nivel")} value={t.nivel} onChange={(e) => onChange("nivel", e.target.value)}>
              <option value="">Elige nivel</option>
              {padelLevels.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
          <Field label="Lesiones o alergias" optional>
            <input className={`${inputCls} ${okCls}`} value={t.salud} onChange={(e) => onChange("salud", e.target.value)} placeholder="Nada que destacar" />
          </Field>
        </Group>

        <Group title="Contacto de emergencia">
          <Field label="Nombre" error={errors.emergenciaNombre}>
            <input className={cls("emergenciaNombre")} value={t.emergenciaNombre} onChange={(e) => onChange("emergenciaNombre", e.target.value)} />
          </Field>
          <Field label="Teléfono" error={errors.emergenciaTelefono}>
            <PhoneInput prefix={t.emergenciaPrefijo} number={t.emergenciaTelefono} invalid={!!errors.emergenciaTelefono} onPrefix={(v) => onChange("emergenciaPrefijo", v)} onNumber={(v) => onChange("emergenciaTelefono", v)} />
          </Field>
        </Group>
      </div>
    </div>
  );
}

function PhoneInput({ prefix, number, invalid, onPrefix, onNumber }: { prefix: string; number: string; invalid: boolean; onPrefix: (v: string) => void; onNumber: (v: string) => void }) {
  return (
    <div className={`relative flex rounded-2xl border bg-white focus-within:ring-2 transition ${invalid ? "border-red-400 focus-within:ring-red-200" : "border-pt-green/15 focus-within:border-pt-green focus-within:ring-pt-green/15"}`}>
      <CountryPicker iso={prefix} onChange={onPrefix} />
      <input type="tel" inputMode="tel" value={number} onChange={(e) => onNumber(e.target.value.replace(/[^\d\s]/g, ""))} placeholder="600 000 000" className="flex-1 min-w-0 bg-transparent px-3 py-3 text-[15px] text-pt-ink placeholder:text-pt-muted/60 rounded-r-2xl focus:outline-none" />
    </div>
  );
}

// ---------- Piezas ----------

function Stepper({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-3" aria-label="Pasos de la reserva">
      {STEPS.map((s, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <li key={s} className="flex items-center gap-2 sm:gap-3 flex-1 last:flex-none">
            <button type="button" onClick={() => onJump(i)} disabled={!done} aria-current={active ? "step" : undefined} className="flex items-center gap-2 shrink-0 disabled:cursor-default">
              <span className={`w-8 h-8 rounded-full grid place-items-center text-sm font-display font-bold transition ${active ? "bg-pt-green text-white" : done ? "bg-pt-clay text-white" : "bg-white text-pt-green/50 border border-pt-green/15"}`}>
                {done ? "✓" : i + 1}
              </span>
              <span className={`hidden sm:inline font-display text-sm font-semibold ${active ? "text-pt-green" : "text-pt-muted"}`}>{s}</span>
            </button>
            {i < STEPS.length - 1 && <span className={`h-px flex-1 ${done ? "bg-pt-clay" : "bg-pt-green/15"}`} />}
          </li>
        );
      })}
    </ol>
  );
}

/** Reserva a medias de otra visita: seguir o empezar de nuevo. */
function ResumeCard({ saved, onResume, onDiscard }: { saved: Saved; onResume: () => void; onDiscard: () => void }) {
  const b = bookingDests[saved.dest];
  const d = b.departures.find((x) => x.n === saved.n)!;
  return (
    <div className="mb-10 rounded-3xl border-2 border-pt-clay/40 bg-pt-cream/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
      <div>
        <p className="font-display font-semibold text-pt-clay text-sm">Tienes una reserva a medias</p>
        <p className="font-display font-medium text-xl text-pt-green mt-1 text-balance">{b.name}, {d.range}</p>
        {saved.room && <p className="text-sm text-pt-muted mt-0.5">{rooms[saved.room].label}</p>}
      </div>
      <div className="flex items-center gap-5">
        <button type="button" onClick={onResume} className="font-display font-semibold bg-pt-green text-white px-7 py-3.5 rounded-full hover:bg-pt-ink transition">Seguir</button>
        <button type="button" onClick={onDiscard} className="font-display font-medium text-sm text-pt-green underline underline-offset-4">Empezar de nuevo</button>
      </div>
    </div>
  );
}

function HelpLine({ text }: { text: string }) {
  return (
    <a
      href={`${contact.whatsappLink}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener"
      className="mt-8 flex items-center gap-3 rounded-2xl border border-pt-green/15 bg-white px-5 py-4 text-pt-green hover:border-pt-green/40 transition-colors"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="shrink-0 text-[#1fa855]"><path d={WA_ICON} /></svg>
      <span className="text-[15px] leading-snug"><strong className="font-display font-semibold block">¿Dudas?</strong>Escríbenos por WhatsApp</span>
      <span aria-hidden className="ml-auto">→</span>
    </a>
  );
}

function StepTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="mb-7">
      <p className="font-display uppercase tracking-[0.14em] text-sm font-semibold text-pt-clay mb-2">{eyebrow}</p>
      <h2 className="font-display font-medium text-3xl md:text-4xl text-pt-green leading-tight">{title}</h2>
      {text && <p className="text-pt-muted text-[17px] mt-3 leading-relaxed">{text}</p>}
    </header>
  );
}

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

/** Fecha en bloque: día grande, mes y día de la semana debajo. */
function DateMark({ iso }: { iso: string }) {
  const d = new Date(iso + "T12:00:00Z");
  return (
    <span className="flex items-baseline gap-1.5">
      <span className="font-display font-semibold text-2xl sm:text-[28px] leading-none text-pt-green tabular-nums">{d.getUTCDate()}</span>
      <span className="flex flex-col leading-tight">
        <span className="font-display font-semibold text-sm text-pt-green">{MESES[d.getUTCMonth()]}</span>
        <span className="text-[11px] text-pt-muted">{DIAS[d.getUTCDay()]}</span>
      </span>
    </span>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-display uppercase tracking-[0.14em] text-xs font-semibold text-pt-clay mb-4">{title}</legend>
      <div className="grid sm:grid-cols-2 gap-x-5 gap-y-5 items-start">{children}</div>
    </fieldset>
  );
}

function Field({ label, hint, error, optional, children }: { label: string; hint?: string; error?: React.ReactNode; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label className="block">
        <span className="block text-sm font-medium text-pt-ink mb-1.5">
          {label}
          {optional ? <span className="font-normal text-pt-muted"> (opcional)</span> : <span className="text-pt-clay font-bold" aria-hidden> *</span>}
        </span>
        {children}
      </label>
      {error ? (typeof error === "string" ? <p className="text-xs text-red-700 mt-1.5">{error}</p> : <div className="mt-1.5">{error}</div>) : hint ? <p className="text-xs text-pt-muted mt-1.5">{hint}</p> : null}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-pt-green/10 rounded-3xl p-6">
      <h3 className="font-display font-bold text-pt-green mb-4">{title}</h3>
      {children}
    </div>
  );
}

type Trip = Departure;

/** Resumen final en formato "billete". */
function Ticket({ destinationName, hero, trip, room, price, travellers }: { destinationName: string; hero: string; trip: Trip; room: RoomKey; price: number; travellers: Traveller[] }) {
  const pax = travellers.length;
  const total = price * pax;
  const resto = price - DEPOSIT - SECOND_PAYMENT;
  return (
    <div className="rounded-[28px] overflow-hidden shadow-[0_30px_60px_-25px_rgba(14,59,45,0.45)] bg-white">
      <div className="relative h-64">
        <Img src={hero} alt="" fill sizes="(max-width:1024px) 100vw, 700px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-pt-green via-pt-green/40 to-transparent" />
        <div className="absolute top-5 left-6 right-6 flex justify-between text-white/90 font-display uppercase tracking-[0.22em] text-[10px]">
          <span>Padel Travellers</span>
          <span>{tripName(trip)} · 2027</span>
        </div>
        <div className="absolute left-6 right-6 bottom-5 text-white flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="font-display font-medium text-5xl sm:text-6xl md:text-7xl leading-none">{destinationName}</p>
            <p className="accent text-pt-cream text-xl sm:text-2xl mt-1 whitespace-nowrap">pádel y aventura</p>
          </div>
          <div className="sm:text-right">
            <p className="font-display font-semibold text-xl md:text-2xl leading-tight">{trip.range}</p>
            <p className="text-white/80 text-sm">{nightsOf(trip) + 1} días · {nightsOf(trip)} noches</p>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-8 py-6 grid sm:grid-cols-3 gap-5 bg-pt-green text-white">
        <TicketItem k={pax === 2 ? "Viajeros" : "Viajero"} v={travellers.map((t) => `${t.nombre} ${t.apellidos}`.trim()).join(" y ")} />
        <TicketItem k="Habitación" v={room === "compartida" ? "Compartida, 2 personas" : "Individual"} />
        <TicketItem k="Total" v={pax === 2 ? `${eur(total)} (${eur(price)} por persona)` : eur(total)} />
      </div>

      {/* perforado */}
      <div className="relative h-0 border-t-2 border-dashed border-pt-green/15">
        <span className="absolute -left-4 -top-4 w-8 h-8 rounded-full bg-[#FBFAF5]" />
        <span className="absolute -right-4 -top-4 w-8 h-8 rounded-full bg-[#FBFAF5]" />
      </div>

      <div className="px-6 md:px-8 py-7">
        <p className="font-display uppercase tracking-[0.2em] text-[10px] text-pt-muted mb-5">Calendario de pagos {pax === 2 ? "(por persona)" : ""}</p>
        <ol className="grid grid-cols-3 gap-3 relative">
          <span className="absolute left-[16%] right-[16%] top-4 h-px bg-pt-green/15" aria-hidden />
          {[
            { t: "Hoy", a: eur(DEPOSIT), n: "Reserva reembolsable hasta confirmar grupo", on: true },
            { t: "Grupo confirmado", a: eur(SECOND_PAYMENT), n: "Al llegar a 8 viajeros" },
            { t: `Antes del ${finalPaymentDate(trip.start).replace(/ de 2027$/, "")}`, a: eur(resto), n: "Pago final" },
          ].map((p) => (
            <li key={p.t} className="relative text-center">
              <span className={`relative z-10 mx-auto w-8 h-8 rounded-full grid place-items-center text-xs font-bold ${p.on ? "bg-pt-clay text-white ring-4 ring-pt-clay/20" : "bg-white border-2 border-pt-green/20 text-pt-green"}`}>
                {p.on ? "✓" : "·"}
              </span>
              <p className="font-display font-bold text-xl md:text-2xl text-pt-green mt-3">{p.a}</p>
              <p className="text-xs font-semibold text-pt-ink mt-1">{p.t}</p>
              <p className="text-[11px] text-pt-muted mt-1 leading-snug hidden sm:block">{p.n}</p>
            </li>
          ))}
        </ol>
        {pax === 2 && (
          <p className="text-sm text-pt-ink/80 mt-6 text-center">
            Hoy reserváis los dos: <strong className="text-pt-green">{eur(DEPOSIT * 2)}</strong> en total.
          </p>
        )}
      </div>
    </div>
  );
}

function TicketItem({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <p className="font-display uppercase tracking-[0.2em] text-[10px] text-pt-cream/70">{k}</p>
      <p className="font-display font-semibold mt-1 leading-snug break-words">{v}</p>
    </div>
  );
}

function Summary({ destinationName, trip, room, price, pax }: { destinationName: string; trip: Trip | null; room: RoomKey | null; price: number | null; pax: number }) {
  return (
    <div className="sticky top-24 bg-pt-green text-white rounded-3xl overflow-hidden">
      <div className="relative h-32">
        <Img src={trip?.photo || "/photos/extra/atardecer/1.jpg"} alt="" fill sizes="360px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-pt-green to-pt-green/10" />
        <div className="absolute left-6 bottom-4">
          <p className="font-display uppercase tracking-[0.22em] text-[10px] text-pt-cream/80">{destinationName} 2027</p>
          <p className="font-display font-medium text-2xl leading-tight">{trip ? trip.range : "Elige fecha"}</p>
        </div>
      </div>
      <div className="p-6 space-y-5">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-pt-cream/75">{room ? (room === "compartida" ? "Compartida · 2 personas" : "Individual") : "Habitación"}</span>
            <span className="font-display font-bold">{price ? `${eur(price)}${pax === 2 ? " por persona" : ""}` : "—"}</span>
          </div>
          {price && pax === 2 && (
            <div className="flex justify-between border-t border-white/15 pt-2">
              <span className="text-pt-cream/75">Total, 2 personas</span>
              <span className="font-display font-bold">{eur(price * 2)}</span>
            </div>
          )}
        </div>
        <div>
          <p className="font-display uppercase tracking-[0.2em] text-[10px] text-pt-cream/70 mb-3">Cómo pagas {pax === 2 ? "(por persona)" : ""}</p>
          <ol className="relative border-l border-white/20 ml-1.5 space-y-4">
            <Pay title="Hoy, para reservar" amount={eur(DEPOSIT)} note="Reembolsable hasta que se confirme el grupo" highlight />
            <Pay title="Al confirmarse el grupo" amount={eur(SECOND_PAYMENT)} note="Mínimo 8 viajeros" />
            <Pay title={trip ? `Antes del ${finalPaymentDate(trip.start)}` : "30 días antes del viaje"} amount={price ? eur(price - DEPOSIT - SECOND_PAYMENT) : "Resto"} note="Pago final" />
          </ol>
        </div>
      </div>
    </div>
  );
}

function Pay({ title, amount, note, highlight }: { title: string; amount: string; note: string; highlight?: boolean }) {
  return (
    <li className="pl-5 relative">
      <span className={`absolute -left-[7px] top-1 w-3 h-3 rounded-full ${highlight ? "bg-pt-clay ring-4 ring-pt-clay/30" : "bg-white/40"}`} />
      <div className="flex justify-between gap-3">
        <span className="text-sm">{title}</span>
        <span className="font-display font-bold">{amount}</span>
      </div>
      <p className="text-xs text-pt-cream/60 mt-0.5">{note}</p>
    </li>
  );
}

function Confirmation({ travellers, trip, price, destName }: { travellers: Traveller[]; trip: Trip; price: number; destName: string }) {
  const pax = travellers.length;
  const names = travellers.map((t) => t.nombre).join(" y ");
  return (
    <div id="reserva" className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 text-center fade-up scroll-mt-24">
      <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-pt-clay text-white text-2xl mb-6" aria-hidden>✓</span>
      <h2 className="font-display font-medium text-4xl md:text-5xl text-pt-green leading-tight">
        ¡Hecho, {names}!
        <br />
        <span className="accent text-pt-clay text-3xl md:text-4xl">nos vemos en {destName}</span>
      </h2>
      <p className="text-pt-muted mt-6 text-lg">
        {pax === 2 ? "Tenéis vuestras plazas" : "Tenemos tu plaza"} para el {tripName(trip)} · {trip.range}.
      </p>
      <ol className="text-left mt-10 space-y-4">
        {[
          ["Revisa tu email", pax === 2 ? `Cada uno recibe la confirmación de su reserva (${travellers.map((t) => t.email).join(" y ")}).` : `Te hemos enviado la confirmación de tu reserva a ${travellers[0].email}.`],
          [`Paga la reserva de ${eur(DEPOSIT)}${pax === 2 ? " por persona" : ""}`, "En el mismo email tienes cómo pagarla. Hasta que se confirme el grupo, es 100 % reembolsable."],
          ["Te avisamos al confirmarse el grupo", `Entonces se abonan ${eur(SECOND_PAYMENT)} y el resto (${eur(price - DEPOSIT - SECOND_PAYMENT)}) antes del ${finalPaymentDate(trip.start)}${pax === 2 ? ", por persona" : ""}.`],
          ["Compra tus vuelos", "Cuando el grupo esté confirmado. Te diremos la ventana ideal de llegada y salida."],
          ["Contrata tu seguro de viaje", "Es obligatorio y tiene que cubrir el pádel y las actividades del viaje. Envíanos una copia al menos 15 días antes de salir."],
        ].map(([title, text], i) => (
          <li key={title} className="flex gap-4 bg-white border border-pt-green/10 rounded-3xl p-5">
            <span className="font-display font-medium text-3xl text-pt-clay/80 w-10 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-display font-bold text-pt-green">{title}</p>
              <p className="text-sm text-pt-muted mt-1 leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 bg-pt-green text-white rounded-3xl p-6 md:p-7 text-left">
        <p className="font-display font-bold text-lg">¿Aún sin seguro?</p>
        <p className="text-sm text-pt-cream/80 mt-1 leading-relaxed">
          Nuestros viajeros suelen ir con el seguro Mochilero de IATI, que es para residentes en España de hasta 70 años. Si no es tu caso, elige otro que cubra lo mismo.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <a href="https://www.iatiseguros.com/seguros-viaje/21841/seguro-de-viaje-mochilero/?r=09220966471371" target="_blank" rel="noreferrer" className="font-display font-semibold bg-white text-pt-green px-5 py-2.5 rounded-full hover:bg-pt-cream transition">Contratar con IATI →</a>
        </div>
      </div>
    </div>
  );
}

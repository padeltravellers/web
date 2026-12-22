import type { Metadata } from "next";

export const SITE_URL = "https://padeltravellers.com";

/** Metadatos de una página: canónica y tarjeta para compartir con su propio título (openGraph no se hereda por partes). */
export function pageMeta(o: { path: string; title: string; description: string; image?: string; imageAlt?: string; absolute?: boolean }): Metadata {
  const image = { url: `${SITE_URL}${o.image ?? "/og/home.jpg"}`, width: 1200, height: 630, alt: o.imageAlt ?? "Grupo Padel Travellers en la cancha · Bali" };
  return {
    title: o.absolute ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: { type: "website", locale: "es_ES", siteName: "Padel Travellers", url: `${SITE_URL}${o.path}`, title: o.title, description: o.description, images: [image] },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image.url] },
  };
}

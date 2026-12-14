"use client";
// Cargador de next/image para la exportación estática (14-dic-2026).
// Las fotos de /photos tienen versiones WebP reducidas en /_img/<ancho>/ (scripts/gen-image-variants.mjs).
// Se sirve la versión más pequeña que cubra el ancho pedido; por encima de 1920 px, el original.
const WIDTHS = [160, 480, 828, 1280, 1920];

export default function imgLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const path = base && src.startsWith(base + "/") ? src.slice(base.length) : src;
  if (!path.startsWith("/photos/") || !/\.(jpe?g|png|webp)$/i.test(path)) return src;
  const w = WIDTHS.find((x) => x >= width);
  if (!w) return src;
  return `${base}/_img/${w}${path.replace(/\.(jpe?g|png|webp)$/i, ".webp")}`;
}

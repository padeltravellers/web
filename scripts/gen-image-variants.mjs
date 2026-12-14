// Genera versiones reducidas (WebP) de las fotos de public/photos para servir a cada pantalla
// el tamaño que necesita (14-dic-2026, SEO/velocidad). El original NO se toca: las pantallas
// grandes siguen recibiendo la foto original. Salida: public/_img/<ancho>/photos/...webp
// (no se sube a git; se genera en cada build, y solo lo que falta o ha cambiado).
// El cargador src/lib/imgLoader.ts elige la versión según el ancho que pide el navegador.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const WIDTHS = [160, 480, 828, 1280, 1920];
const SRC = 'public/photos';
const OUT = 'public/_img';
const EXT = /\.(jpe?g|png|webp)$/i;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : EXT.test(e.name) ? [p] : [];
  });
}

const files = walk(SRC);
let made = 0;
const t0 = Date.now();
const queue = [];
for (const f of files) {
  const rel = path.relative('public', f); // photos/...
  const st = fs.statSync(f);
  for (const w of WIDTHS) {
    const out = path.join(OUT, String(w), rel.replace(EXT, '.webp'));
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= st.mtimeMs) continue;
    queue.push({ f, out, w });
  }
}
const CONC = 6;
async function worker() {
  while (queue.length) {
    const { f, out, w } = queue.shift();
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(f).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82, effort: 4 }).toFile(out);
    made++;
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(`[img-variants] ${files.length} fotos, ${made} versiones nuevas en ${((Date.now() - t0) / 1000).toFixed(1)} s`);

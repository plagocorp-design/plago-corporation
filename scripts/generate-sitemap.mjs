// Genera public/sitemap.xml a partir de las rutas reales del proyecto.
// Ejecutar antes de cada build: `npm run gen:sitemap` (ya va enganchado a prebuild).
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const BASE = 'https://plago.co';
const hoy = new Date().toISOString().slice(0, 10);

/** Extrae los `slug: '...'` de un archivo de datos sin necesidad de transpilar TS. */
function slugs(file) {
  const src = readFileSync(join(root, file), 'utf8');
  return [...src.matchAll(/^\s{4}slug:\s*'([a-z0-9-]+)'/gm)].map((m) => m[1]);
}

/** Extrae los slugs del blog (formato distinto: slug:"...") */
function blogSlugs() {
  const src = readFileSync(join(root, 'src/data/blog-posts.ts'), 'utf8');
  return [...new Set([...src.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]))];
}

const servicios = slugs('src/data/servicios.ts');
const ciudades = slugs('src/data/ciudades.ts');
const posts = blogSlugs();
const cursos = ['ia-emprendedores', 'ia-oficinistas'];

const urls = [];
const add = (loc, priority, changefreq) =>
  urls.push({ loc: `${BASE}${loc}`, priority, changefreq, lastmod: hoy });

add('/', '1.0', 'weekly');
add('/combos', '0.95', 'weekly');
add('/servicios', '0.9', 'weekly');
add('/portafolio', '0.8', 'monthly');
add('/trayectoria', '0.8', 'monthly');
add('/academy', '0.9', 'weekly');
add('/academy/banco', '0.7', 'monthly');
add('/blog', '0.9', 'weekly');
add('/contactanos', '0.8', 'monthly');

// Páginas de servicio: son las que definen qué vendemos → máxima prioridad
for (const s of servicios) add(`/servicios/${s}`, '0.9', 'monthly');

// Las 16 URLs de /zonas se quitaron del sitemap el 2026-08-06: src/pages/Zonas.tsx
// y ZonaPage.tsx existen pero nunca se conectaron al router de App.tsx, así que
// /zonas devolvía "Producto no encontrado" y /zonas/:zona el 404 — con HTTP 200
// en ambos casos, o sea 16 soft 404 anunciados a Google. Si algún día se
// reconectan las rutas, hay que volver a añadirlas aquí.

for (const c of cursos) add(`/academy/curso/${c}`, '0.8', 'monthly');
for (const p of posts) add(`/blog/${p}`, '0.7', 'monthly');

// Landings programáticas: servicio × ciudad
for (const s of servicios) {
  for (const c of ciudades) {
    // Bogotá y Fontibón son mercados prioritarios
    const pri = c === 'bogota' ? '0.8' : c === 'fontibon' ? '0.75' : '0.6';
    add(`/servicios/${s}/${c}`, pri, 'monthly');
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), xml, 'utf8');
console.log(
  `sitemap.xml: ${urls.length} URLs\n` +
    `  ${servicios.length} páginas de servicio\n` +
    `  ${servicios.length * ciudades.length} landings servicio×ciudad\n` +
    `  ${posts.length} artículos · ${cursos.length} cursos`
);

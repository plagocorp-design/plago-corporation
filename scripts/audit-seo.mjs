// Audita los <title> y <meta description> de todas las URLs indexables.
// Uso: npm run audit:seo
//
// Comprueba tres cosas y devuelve código de salida 1 si alguna falla, para
// poder engancharlo al prebuild más adelante:
//   1. Ningún título pasa de 50 caracteres (corte de Google en móvil)
//   2. Ninguna descripción pasa de 120
//   3. No hay títulos ni descripciones repetidos entre URLs
//
// Lee los metadatos de src/seo/meta.ts, que es el mismo módulo que importan
// las páginas. Node 22+ ejecuta el TypeScript directamente; no hay que
// transpilar ni mantener una copia de las fórmulas aquí.
//
// Ojo con lo que este script NO comprueba: lee el código, no el HTML servido.
// Si una página deja de llamar a <Seo> o el despliegue falla, esto sigue
// pasando en verde. Para verificar producción hay que mirar el DOM real.

import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { pathToFileURL } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(root, p)).href);

const { SERVICIOS } = await imp('src/data/servicios.ts');
const { CIUDADES } = await imp('src/data/ciudades.ts');
const meta = await imp('src/seo/meta.ts');

const {
  LIMITE_TITULO, LIMITE_DESCRIPCION, META_ESTATICAS,
  tituloServicio, descripcionServicio,
  tituloServicioCiudad, descripcionServicioCiudad,
  SEO_CORTO,
} = meta;

// ── Construir el inventario de URLs ────────────────────────────────────────
const filas = [];
const add = (path, title, description, origen) =>
  filas.push({ path, title, description, origen });

for (const [path, m] of Object.entries(META_ESTATICAS)) {
  add(path, m.title, m.description, 'estática');
}
for (const s of SERVICIOS) {
  add(`/servicios/${s.slug}`, tituloServicio(s), descripcionServicio(s), 'servicio');
  for (const c of CIUDADES) {
    add(`/servicios/${s.slug}/${c.slug}`,
        tituloServicioCiudad(s, c), descripcionServicioCiudad(s, c), 'servicio×ciudad');
  }
}

// ── Comprobaciones ─────────────────────────────────────────────────────────
const problemas = [];

for (const f of filas) {
  if (f.title.length > LIMITE_TITULO)
    problemas.push(`título ${f.title.length}/${LIMITE_TITULO}  ${f.path}\n    ${f.title}`);
  if (f.description.length > LIMITE_DESCRIPCION)
    problemas.push(`descripción ${f.description.length}/${LIMITE_DESCRIPCION}  ${f.path}\n    ${f.description}`);
}

const repetidos = (campo) => {
  const mapa = new Map();
  for (const f of filas) {
    if (!mapa.has(f[campo])) mapa.set(f[campo], []);
    mapa.get(f[campo]).push(f.path);
  }
  return [...mapa.entries()].filter(([, rutas]) => rutas.length > 1);
};

for (const [valor, rutas] of repetidos('title'))
  problemas.push(`título repetido en ${rutas.length} URLs: "${valor}"\n    ${rutas.slice(0, 4).join(', ')}${rutas.length > 4 ? ' …' : ''}`);
for (const [valor, rutas] of repetidos('description'))
  problemas.push(`descripción repetida en ${rutas.length} URLs\n    ${rutas.slice(0, 4).join(', ')}${rutas.length > 4 ? ' …' : ''}`);

// Todo servicio del catálogo debe tener etiqueta corta propia; si no, cae al
// `nombre` largo y el título se pasa sin que nadie se entere.
for (const s of SERVICIOS) {
  if (!SEO_CORTO[s.slug]) problemas.push(`sin SEO_CORTO: "${s.slug}" — usará el nombre largo`);
}

// ── Contraste con el sitemap ───────────────────────────────────────────────
// Detecta URLs anunciadas a Google para las que no hay metadatos definidos.
let huerfanas = [];
try {
  const xml = readFileSync(join(root, 'public/sitemap.xml'), 'utf8');
  const enSitemap = [...xml.matchAll(/<loc>https:\/\/plago\.co([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
  const conMeta = new Set(filas.map((f) => f.path));
  // Blog y cursos tienen sus metadatos en sus propios archivos de datos.
  const exentas = (p) => p.startsWith('/blog/') || p.startsWith('/academy/curso/');
  huerfanas = enSitemap.filter((p) => !conMeta.has(p) && !exentas(p));
} catch {
  problemas.push('no se pudo leer public/sitemap.xml — corre `npm run gen:sitemap`');
}

// ── Informe ────────────────────────────────────────────────────────────────
const largosT = filas.map((f) => f.title.length);
const largosD = filas.map((f) => f.description.length);
const max = (a) => Math.max(...a);
const media = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);

console.log(`\nAuditoría SEO — ${filas.length} URLs con metadatos propios\n`);
console.log(`  Título       máx ${max(largosT)}/${LIMITE_TITULO}   media ${media(largosT)}`);
console.log(`  Descripción  máx ${max(largosD)}/${LIMITE_DESCRIPCION}  media ${media(largosD)}`);
console.log(`  Únicos       ${new Set(filas.map((f) => f.title)).size} títulos · ${new Set(filas.map((f) => f.description)).size} descripciones`);

if (huerfanas.length) {
  console.log(`\n  ${huerfanas.length} URL(s) en el sitemap sin metadatos definidos aquí:`);
  for (const p of huerfanas.slice(0, 20)) console.log(`    ${p}`);
  if (huerfanas.length > 20) console.log(`    … y ${huerfanas.length - 20} más`);
}

if (problemas.length) {
  console.log(`\n✗ ${problemas.length} problema(s):\n`);
  for (const p of problemas) console.log(`  · ${p}`);
  console.log();
  process.exit(1);
}

console.log('\n✓ Sin títulos ni descripciones largos o repetidos.\n');

// Constantes canónicas del sitio. Única fuente de verdad para SEO.

export const SITE = {
  url: 'https://plago.co',
  name: 'Plago Corporation',
  shortName: 'Plago Corp.',
  legalName: 'Plago Corporation',
  founder: 'David Jaimes',
  email: 'plago.corp@gmail.com',
  phone: '+57-321-688-6568',
  phoneRaw: '573216886568',
  city: 'Bogotá',
  region: 'Bogotá D.C.',
  country: 'CO',
  locale: 'es_CO',
  lang: 'es-CO',
  instagram: 'https://www.instagram.com/plagocorp/',
  tiktok: 'https://www.tiktok.com/@plagocorp',
  facebook: 'https://www.facebook.com/plago.corporation',
  linkedin: 'https://www.linkedin.com/company/plago-corporation',
  ogImage: 'https://plago.co/og-image.jpg',
  foundingDate: '2020-05-24',
} as const;

export const abs = (path: string) => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

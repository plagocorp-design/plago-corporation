// Constructores de JSON-LD. Cada página inyecta solo los nodos que le aplican.
import { SITE, abs } from './site';

export const ORG_ID = `${SITE.url}/#organization`;
export const SITE_ID = `${SITE.url}/#website`;

export function organization() {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: abs('/favicon.svg') },
    image: SITE.ogImage,
    description:
      'Agencia creativa colombiana especializada en marketing digital, branding, desarrollo de software y soluciones tecnológicas.',
    slogan: 'Impulsamos marcas al siguiente nivel.',
    foundingDate: SITE.foundingDate,
    founder: { '@type': 'Person', name: SITE.founder, '@id': `${SITE.url}/#david-jaimes` },
    priceRange: '$$',
    areaServed: [
      { '@type': 'Country', name: 'Colombia' },
      { '@type': 'AdministrativeArea', name: 'Bogotá D.C.' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'sales',
        availableLanguage: ['Spanish', 'English'],
        areaServed: 'CO',
      },
      {
        '@type': 'ContactPoint',
        email: SITE.email,
        contactType: 'customer support',
        availableLanguage: ['Spanish'],
      },
    ],
    sameAs: [SITE.instagram, SITE.tiktok, SITE.facebook, SITE.linkedin],
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    publisher: { '@id': ORG_ID },
    inLanguage: SITE.lang,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/servicios?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function person() {
  return {
    '@type': 'Person',
    '@id': `${SITE.url}/#david-jaimes`,
    name: SITE.founder,
    jobTitle: 'CEO y Fundador',
    worksFor: { '@id': ORG_ID },
    knowsAbout: [
      'Marketing digital',
      'Desarrollo de software',
      'Inteligencia artificial local',
      'Branding',
      'Estrategia digital',
    ],
    sameAs: [SITE.instagram, SITE.tiktok, SITE.facebook, SITE.linkedin],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function article(p: {
  title: string;
  description: string;
  slug: string;
  date: string;
  tags?: string[];
}) {
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(`/blog/${p.slug}`)}#article`,
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: SITE.lang,
    keywords: p.tags?.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(`/blog/${p.slug}`) },
    author: { '@id': `${SITE.url}/#david-jaimes` },
    publisher: { '@id': ORG_ID },
    image: SITE.ogImage,
  };
}

export function course(p: {
  id: string;
  title: string;
  description: string;
  hours: number;
  level: string;
}) {
  return {
    '@type': 'Course',
    '@id': `${abs(`/academy/curso/${p.id}`)}#course`,
    name: p.title,
    description: p.description,
    inLanguage: SITE.lang,
    educationalLevel: p.level,
    provider: { '@id': ORG_ID },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP', category: 'Free' },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: `PT${p.hours}H`,
      instructor: { '@id': `${SITE.url}/#david-jaimes` },
    },
  };
}

export function faq(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function service(p: {
  name: string;
  description: string;
  path: string;
  cityName?: string;
}) {
  return {
    '@type': 'Service',
    '@id': `${abs(p.path)}#service`,
    serviceType: p.name,
    name: p.cityName ? `${p.name} en ${p.cityName}` : p.name,
    description: p.description,
    provider: { '@id': ORG_ID },
    areaServed: p.cityName
      ? { '@type': 'City', name: p.cityName, addressCountry: 'CO' }
      : { '@type': 'Country', name: 'Colombia' },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: abs(p.path),
      servicePhone: SITE.phone,
    },
  };
}

/** Envuelve nodos en un @graph con contexto. */
export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}

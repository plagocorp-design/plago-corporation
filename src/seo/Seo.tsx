import React from 'react';
import { SITE, abs } from './site';

// React 19 eleva <title>/<meta>/<link>/<script> al <head> automáticamente.
// OJO: <title> solo se eleva con UN hijo de texto — por eso se pasa ya compuesto.

interface Props {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  keywords?: string;
  jsonLd?: object;
}

const Seo: React.FC<Props> = ({
  title,
  description,
  path,
  image = SITE.ogImage,
  type = 'website',
  noindex = false,
  keywords,
  jsonLd,
}) => {
  const url = abs(path);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'}
      />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:site_name" content={SITE.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Geo (refuerza señales locales) */}
      <meta name="geo.region" content="CO-DC" />
      <meta name="geo.placename" content={SITE.city} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </>
  );
};

export default Seo;

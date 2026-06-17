// <head> + structured data builder. One source of truth for SEO.
import { SITE, LANGS } from './partials.mjs';

const GSAP_VER = '3.12.5';

// Organization / LegalService base schema (reused, injected once per page)
export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LegalService', 'Attorney'],
    '@id': SITE.domain + '/#legalservice',
    name: SITE.name,
    legalName: SITE.legalName,
    description: 'Abogado en Irún especializado en derecho administrativo y contencioso-administrativo, función pública, accidentes de tráfico y derecho penal.',
    url: SITE.domain + '/',
    telephone: SITE.phone,
    email: SITE.email,
    image: SITE.domain + '/assets/img/brand/og-default.jpg',
    logo: SITE.domain + '/assets/icons/icon-512.png',
    priceRange: '€€',
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Gipuzkoa' },
      { '@type': 'AdministrativeArea', name: 'País Vasco' },
      { '@type': 'Country', name: 'España' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postal,
      addressCountry: SITE.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00', closes: '19:00',
    }],
    knowsLanguage: ['es', 'eu', 'en', 'fr'],
    founder: { '@type': 'Person', name: SITE.legalName, jobTitle: 'Abogado', alumniOf: 'Universidad del País Vasco (UPV/EHU)' },
    sameAs: [],
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name,
      item: SITE.domain + '/' + (it.href || ''),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceSchema(svc) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: svc.name,
    provider: { '@id': SITE.domain + '/#legalservice' },
    areaServed: { '@type': 'AdministrativeArea', name: 'Gipuzkoa' },
    description: svc.description,
    url: SITE.domain + '/' + svc.href,
  };
}

/**
 * Build the full <head>.
 * page: { lang, path, title, description, keywords, og, schemas:[], preloadImg }
 */
export function head(page) {
  const lang = page.lang || 'es';
  const url = SITE.domain + '/' + (page.path || '');
  const ogImg = page.og || (SITE.domain + '/assets/img/brand/og-default.jpg');
  const schemas = [orgSchema(), ...(page.schemas || [])];
  const schemaTags = schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ');

  // hreflang alternates — only for languages that are actually live, to avoid
  // pointing search engines at pages that don't exist yet.
  const altBase = page.altPath != null ? page.altPath : (page.path || '');
  const alts = [
    ...LANGS.filter((l) => l.live).map((l) =>
      `<link rel="alternate" hreflang="${l.code}" href="${SITE.domain}/${l.code === 'es' ? '' : l.code + '/'}${altBase}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE.domain}/${altBase}">`,
  ].join('\n  ');

  const preload = page.preloadImg
    ? `<link rel="preload" as="image" href="${page.preloadImg}" fetchpriority="high">` : '';

  return `<!DOCTYPE html>
<html lang="${lang}" class="no-js">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${page.title}</title>
  <meta name="description" content="${page.description}">
  ${page.keywords ? `<meta name="keywords" content="${page.keywords}">` : ''}
  <meta name="author" content="${SITE.legalName}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${url}">
  ${alts}

  <!-- Geo -->
  <meta name="geo.region" content="ES-PV">
  <meta name="geo.placename" content="Irún, Gipuzkoa">
  <meta name="geo.position" content="${SITE.geo.lat};${SITE.geo.lng}">
  <meta name="ICBM" content="${SITE.geo.lat}, ${SITE.geo.lng}">

  <!-- Open Graph -->
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:locale" content="es_ES">
  <meta property="og:title" content="${page.ogTitle || page.title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImg}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${SITE.name} — defensa jurídica en Irún">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${page.ogTitle || page.title}">
  <meta name="twitter:description" content="${page.description}">
  <meta name="twitter:image" content="${ogImg}">

  <!-- Icons / theme -->
  <link rel="icon" href="assets/icons/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/icons/icon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="assets/icons/icon-192.png">
  <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">
  <meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#15161a" media="(prefers-color-scheme: dark)">
  <meta name="format-detection" content="telephone=yes">

  <!-- Fonts: preconnect not needed (self-hosted). Preload critical faces. -->
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/spectral-600-normal-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/archivo-400-normal-latin.woff2" crossorigin>
  ${preload}

  <!-- Styles -->
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
  <link rel="stylesheet" href="assets/css/layout.css">
  <link rel="stylesheet" href="assets/css/responsive.css">

  <!-- Structured data -->
  ${schemaTags}

  <!-- GSAP (deferred, SRI-pinned; site fully works without it) -->
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/${GSAP_VER}/gsap.min.js" integrity="sha384-g4NTh/Iv5PPU4xPyhEWqPcwtNXOvdaDI8LLnyYfyNZOjKJeYQyjzQ9X5275eBjpt" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/${GSAP_VER}/ScrollTrigger.min.js" integrity="sha384-Z3REaz79l2IaAZqJsSABtTbhjgOUYyV3p90XNnAPCSHg3EMTz1fouunq9WZRtj3d" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
  <script defer src="assets/js/scale.js"></script>
  <script defer src="assets/js/cookies.js"></script>
  <script defer src="assets/js/app.js"></script>
  ${(page.scripts || []).map((s) => `<script defer src="${s}"></script>`).join('\n  ')}
</head>`;
}

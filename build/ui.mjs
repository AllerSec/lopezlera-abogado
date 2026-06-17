// Reusable content UI helpers + shared data (practice areas, icons, images).
import { ICON } from './partials.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// intrinsic image dimensions (for width/height attrs → no layout shift)
const _dir = dirname(fileURLToPath(import.meta.url));
const _manifest = JSON.parse(readFileSync(join(_dir, '..', 'assets', 'img', 'photos', 'manifest.json'), 'utf8'));
const DIMS = {};
for (const t in _manifest) for (const im of _manifest[t]) DIMS[im.name] = [im.w, im.h];

// ---- Practice-area icons (animated line SVGs, no emoji) ----
export const PICON = {
  admin: `<svg class="practice__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 42h36"/><path d="M10 42V20m28 22V20M16 42V20m16 22V20M24 42V20"/><path d="M8 20 24 8l16 12Z"/><path d="M24 13.5v.01"/></svg>`,
  scale: `<svg class="practice__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 8v32M14 40h20"/><path d="M9 14h30M24 8l-1 .5"/><path d="M9 14 4 26a6 6 0 0 0 10 0L9 14Zm30 0-5 12a6 6 0 0 0 10 0l-5-12Z"/></svg>`,
  car: `<svg class="practice__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 30l3-10a4 4 0 0 1 3.8-2.8h22.4A4 4 0 0 1 39 20l3 10v8h-6v-4H12v4H6Z"/><circle cx="14" cy="34" r="2.5"/><circle cx="34" cy="34" r="2.5"/><path d="M6 30h36"/></svg>`,
  gavel: `<svg class="practice__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 6l12 12-5 5L25 11z"/><path d="M27 9 13 23m6 4L7 39m0 0 3 3m-3-3 3 3"/><path d="M28 38h14"/></svg>`,
};

export const PRACTICE = [
  {
    id: 'derecho-administrativo', n: 'I', icon: PICON.admin,
    title: 'Derecho administrativo',
    short: 'Tu defensa cuando la Administración se equivoca: sanciones, licencias, expropiaciones, responsabilidad patrimonial y silencio administrativo.',
    img: 'columns-05-ZLhiJvB8fxQ',
  },
  {
    id: 'funcion-publica', n: 'II', icon: PICON.scale,
    title: 'Función pública',
    short: 'Oposiciones, concursos y procesos de estabilización. Anulación de convocatorias y defensa frente a requisitos lingüísticos que vulneran la igualdad.',
    img: 'court-03-0LUqdizULdY',
  },
  {
    id: 'accidentes-trafico', n: 'III', icon: PICON.car,
    title: 'Accidentes de tráfico',
    short: 'Reclamación de la máxima indemnización por daños personales: lesiones, secuelas e incapacidad. No cobras hasta que cobras.',
    img: 'road-04-1jtExSGqIOE',
  },
  {
    id: 'derecho-penal', n: 'IV', icon: PICON.gavel,
    title: 'Derecho penal',
    short: 'Defensa penal rigurosa e independiente, desde la detención hasta el juicio. Tu derecho a un proceso justo, sin concesiones.',
    img: 'pen-05-wB9iWZKwljw',
  },
];

// image helper — uses the verified WebP photos (with -sm variant + dims)
export function media(name, alt, opts = {}) {
  const cls = opts.class || '';
  const sizes = opts.sizes || '(max-width: 920px) 100vw, 50vw';
  const loading = opts.eager ? '' : 'loading="lazy" decoding="async"';
  const fp = opts.eager ? 'fetchpriority="high"' : '';
  const ratio = opts.ratio ? `style="aspect-ratio:${opts.ratio}"` : '';
  const d = DIMS[name] || [1600, 1067];
  return `<figure class="media media--duotone ${opts.hover ? 'media--hover' : ''} ${cls}" ${ratio}>
    <img src="assets/img/photos/${name}.webp"
         srcset="assets/img/photos/${name}-sm.webp 760w, assets/img/photos/${name}.webp 1600w"
         sizes="${sizes}" width="${d[0]}" height="${d[1]}" alt="${alt}" ${loading} ${fp}>
  </figure>`;
}

export function sectionHead(opts) {
  const center = opts.center ? ' section-head--center' : '';
  const label = opts.label ? `<p class="label${opts.center ? ' label--center' : ''}">${opts.label}</p>` : '';
  return `<div class="section-head${center}">
    ${label}
    <h2>${opts.title}</h2>
    ${opts.lede ? `<p>${opts.lede}</p>` : ''}
  </div>`;
}

export const ARROW = ICON.arrow;
export const ARROW_SM = ICON.arrowSm;

export function tlink(href, label) {
  return `<a class="tlink" href="${href}"><span class="tlink__line">${label}</span>${ICON.arrowSm}</a>`;
}

// non-anchor variant (used inside a wrapping <a>, e.g. practice cards)
export function tlinkSpan(label) {
  return `<span class="tlink"><span class="tlink__line">${label}</span>${ICON.arrowSm}</span>`;
}

// breadcrumb trail
export function crumbs(items) {
  return `<nav aria-label="Migas de pan"><ol class="crumbs" role="list">${items.map((it, i) => {
    const last = i === items.length - 1;
    const sep = i > 0 ? '<li class="sep" aria-hidden="true">/</li>' : '';
    const inner = last || !it.href ? `<span aria-current="page">${it.name}</span>` : `<a href="${it.href}">${it.name}</a>`;
    return `${sep}<li>${inner}</li>`;
  }).join('')}</ol></nav>`;
}

// interior page hero with bg image, breadcrumb, title, lede
export function pageHero(opts) {
  const d = DIMS[opts.bg] || [1600, 1067];
  return `
  <section class="page-hero">
    <div class="page-hero__bg" aria-hidden="true">
      <img src="assets/img/photos/${opts.bg}.webp" width="${d[0]}" height="${d[1]}" alt="" fetchpriority="high" decoding="async">
    </div>
    <div class="wrap page-hero__inner">
      ${crumbs(opts.crumbs)}
      ${opts.label ? `<p class="label" style="margin-top:1.4rem">${opts.label}</p>` : ''}
      <h1>${opts.title}</h1>
      ${opts.lede ? `<p class="page-hero__lede">${opts.lede}</p>` : ''}
    </div>
  </section>`;
}

// CTA band (reusable across pages)
export function ctaBand(opts = {}) {
  return `
  <section class="section">
    <div class="wrap">
      <div class="cta-band" data-reveal>
        <div class="cta-band__deco" aria-hidden="true">
          <svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="0.4" opacity="0.5"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="20"/></svg>
        </div>
        <div class="cta-band__inner">
          <p class="label label--center" style="color:oklch(.95 .02 24)">Primera valoración sin compromiso</p>
          <h2>${opts.title || '¿Hablamos de tu caso?'}</h2>
          <p>${opts.text || 'Cuéntame tu situación. La estudio personalmente y te digo con claridad qué se puede hacer.'}</p>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
            <a class="btn btn--on-night btn--lg" href="contacto.html" data-magnetic="0.3">Pedir cita ${ARROW}</a>
            <a class="btn btn--ghost btn--lg" href="tel:+34943000000" style="--btn-fg:var(--paper);border-color:oklch(1 0 0 / .4)">Llamar ahora</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

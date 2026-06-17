// Shared layout partials (header, footer, loader, drawer, cookie, head).
// Single source of truth for chrome across all pages & languages.
// Output is plain HTML strings assembled by build.mjs.

export const SITE = {
  name: 'López Lera Abogado',
  legalName: 'Francisco Ignacio López Lera',
  domain: 'https://lopezleraabogado.es',
  phone: '+34 943 000 000',
  phoneHuman: '943 00 00 00',
  email: 'info@lopezleraabogado.es',
  whatsapp: '34943000000',
  street: 'Palacio de Justicia, entorno',
  city: 'Irún',
  region: 'Gipuzkoa',
  postal: '20302',
  country: 'ES',
  geo: { lat: '43.3378', lng: '-1.7888' },
  designer: 'https://unaxaller.com',
};

// inline brand mark (justice scale) — crisp at any size
export const MARK = `<svg class="brand__mark" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" focusable="false"><rect x="48.5" y="20" width="3" height="62" rx="1.5"/><path d="M38 84h24a2 2 0 0 1 0 4H38a2 2 0 0 1 0-4Z"/><path d="M44 79h12v3H44Z"/><circle cx="50" cy="17.5" r="3.4"/><rect x="16" y="24.4" width="68" height="3" rx="1.5"/><circle cx="16" cy="25.9" r="2.2"/><circle cx="84" cy="25.9" r="2.2"/><path d="M16 27 9 47M16 27l7 20" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M84 27l-7 20M84 27l7 20" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M5 47a11 6.5 0 0 0 22 0Z"/><path d="M73 47a11 6.5 0 0 0 22 0Z"/></svg>`;

// Languages that are actually built & live. Flip to true as each ships.
export const LANGS = [
  { code: 'es', label: 'Castellano', href: 'index.html', live: true },
  { code: 'eu', label: 'Euskara', href: 'eu/index.html', live: false },
  { code: 'en', label: 'English', href: 'en/index.html', live: false },
  { code: 'fr', label: 'Français', href: 'fr/index.html', live: false },
];

// nav model — label + href (relative to root)
export const NAV = [
  { id: 'areas', label: 'Áreas de práctica', href: 'areas.html' },
  { id: 'sobre-mi', label: 'Sobre mí', href: 'sobre-mi.html' },
  { id: 'casos', label: 'Casos & resultados', href: 'casos.html' },
  { id: 'contacto', label: 'Contacto', href: 'contacto.html' },
];

const ICON = {
  phone: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
  arrow: `<svg class="btn__arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  arrowSm: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>`,
  cookie: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z"/><circle cx="9" cy="11" r="1" fill="currentColor"/><circle cx="14" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/></svg>`,
};
export { ICON };

export function header(active) {
  const links = NAV.map((n) => `<a class="nav__link" href="${n.href}"${n.id === active ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  return `
<header class="site-header" data-scrolled="false">
  <div class="site-header__inner">
    <a class="brand" href="index.html" aria-label="${SITE.name} — inicio">
      ${MARK}
      <span class="brand__name">López&nbsp;Lera<small>Abogado · Irún</small></span>
    </a>
    <nav class="nav" aria-label="Navegación principal">${links}</nav>
    <div class="header-actions">
      <div class="lang" data-open="false">
        <button class="lang__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Cambiar idioma">${ICON.globe}<span>ES</span></button>
        <div class="lang__menu" role="menu">
          ${LANGS.map((l) => l.live
            ? `<a class="lang__opt" role="menuitem" href="${l.href}" data-lang-opt="${l.code}"${l.code === 'es' ? ' aria-current="true"' : ''}><span>${l.label}</span><span>${l.code.toUpperCase()}</span></a>`
            : `<span class="lang__opt lang__opt--soon" role="menuitem" aria-disabled="true" title="Próximamente"><span>${l.label}</span><span>Pronto</span></span>`
          ).join('\n          ')}
        </div>
      </div>
      <a class="btn" href="contacto.html" data-magnetic="0.25">Consulta tu caso ${ICON.arrow}</a>
      <button class="nav-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="drawer"><span class="nav-toggle__bar"></span></button>
    </div>
  </div>
</header>

<div class="drawer" id="drawer" data-open="false" aria-hidden="true">
  <div></div>
  <nav class="drawer__nav" aria-label="Navegación móvil">
    <a class="drawer__link" href="index.html"${active === 'home' ? ' aria-current="page"' : ''}><span>00</span>Inicio</a>
    ${NAV.map((n, i) => `<a class="drawer__link" href="${n.href}"${n.id === active ? ' aria-current="page"' : ''}><span>0${i + 1}</span>${n.label}</a>`).join('\n    ')}
  </nav>
  <div class="drawer__foot">
    <a class="btn btn--ox" href="contacto.html">Consulta tu caso ${ICON.arrow}</a>
    <a class="tlink" href="tel:${SITE.phone}">${ICON.phone}<span class="tlink__line">${SITE.phoneHuman}</span></a>
  </div>
</div>`;
}

export function loader() {
  return `
<div class="loader" role="status" aria-live="polite" aria-label="Cargando">
  <div class="loader__inner">
    <svg class="loader__mark" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><rect x="48.5" y="20" width="3" height="62" rx="1.5"/><path d="M38 84h24a2 2 0 0 1 0 4H38a2 2 0 0 1 0-4Z"/><path d="M44 79h12v3H44Z"/><circle cx="50" cy="17.5" r="3.4"/><rect x="16" y="24.4" width="68" height="3" rx="1.5"/><circle cx="16" cy="25.9" r="2.2"/><circle cx="84" cy="25.9" r="2.2"/><path d="M16 27 9 47M16 27l7 20M84 27l-7 20M84 27l7 20" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M5 47a11 6.5 0 0 0 22 0ZM73 47a11 6.5 0 0 0 22 0Z"/></svg>
    <div class="loader__name">López Lera · Abogado</div>
    <div class="loader__bar"><i></i></div>
    <div class="loader__pct">0%</div>
  </div>
</div>`;
}

export function footer() {
  const areas = [
    ['derecho-administrativo.html', 'Derecho administrativo'],
    ['funcion-publica.html', 'Función pública'],
    ['accidentes-trafico.html', 'Accidentes de tráfico'],
    ['derecho-penal.html', 'Derecho penal'],
  ];
  return `
<footer class="site-footer">
  <div class="wrap wrap--wide">
    <div class="footer-grid">
      <div class="footer-col footer-col--brand">
        <svg class="footer-brand__mark" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><rect x="48.5" y="20" width="3" height="62" rx="1.5"/><path d="M38 84h24a2 2 0 0 1 0 4H38a2 2 0 0 1 0-4Z"/><path d="M44 79h12v3H44Z"/><circle cx="50" cy="17.5" r="3.4"/><rect x="16" y="24.4" width="68" height="3" rx="1.5"/><circle cx="16" cy="25.9" r="2.2"/><circle cx="84" cy="25.9" r="2.2"/><path d="M16 27 9 47M16 27l7 20M84 27l-7 20M84 27l7 20" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M5 47a11 6.5 0 0 0 22 0ZM73 47a11 6.5 0 0 0 22 0Z"/></svg>
        <p class="muted" style="max-width:34ch;color:oklch(0.72 0 0)">Defensa jurídica frente a la Administración, función pública, tráfico y penal. Despacho en Irún, Gipuzkoa.</p>
        <div style="margin-top:1.4rem;display:grid;gap:.7rem">
          <a class="tlink" href="tel:${SITE.phone}" style="color:var(--paper)">${ICON.phone}<span class="tlink__line">${SITE.phoneHuman}</span></a>
          <a href="mailto:${SITE.email}" style="font-size:var(--fs-300)">${SITE.email}</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Áreas</h4>
        <ul role="list">${areas.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h4>Despacho</h4>
        <ul role="list">
          <li><a href="sobre-mi.html">Sobre mí</a></li>
          <li><a href="casos.html">Casos &amp; resultados</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contacto</h4>
        <ul role="list">
          <li>${SITE.city}, ${SITE.region}</li>
          <li>Lun–Vie · 9:00–19:00</li>
          <li><a href="contacto.html">Pedir cita ${ICON.arrowSm}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>2026</span> ${SITE.legalName}. Reservados todos los derechos.</p>
      <nav aria-label="Enlaces legales" style="display:flex;gap:1.2rem;flex-wrap:wrap">
        <a href="aviso-legal.html">Aviso legal</a>
        <a href="privacidad.html">Privacidad</a>
        <a href="cookies.html">Cookies</a>
      </nav>
      <p class="footer-credit">Diseñado por <a href="${SITE.designer}" target="_blank" rel="noopener"><strong>unaxaller.com</strong></a></p>
    </div>
  </div>
</footer>`;
}

export function cookie() {
  return `
<div class="cookie" role="dialog" aria-live="polite" aria-label="Aviso de cookies" data-show="false">
  <div class="cookie__title">${ICON.cookie} Cookies</div>
  <p>Utilizamos cookies propias y de terceros para fines analíticos y para mejorar tu experiencia. Puedes aceptar todas, rechazarlas o configurar tus preferencias. Más información en nuestra <a class="link" href="cookies.html">Política de cookies</a>.</p>
  <div class="cookie__actions">
    <button class="btn" type="button" data-cookie="accept">Aceptar todas</button>
    <button class="btn btn--ghost" type="button" data-cookie="reject">Rechazar</button>
    <a class="btn btn--ghost" href="cookies.html">Configurar</a>
  </div>
</div>`;
}

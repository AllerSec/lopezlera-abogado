import { media, pageHero } from '../ui.mjs';
import { ICON, SITE } from '../partials.mjs';
import { breadcrumbSchema } from '../head.mjs';

const pin = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
const clock = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
const mail = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
const wa = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.7 1.7c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.2.5.3.1.2.1.6-.1 1.1Z"/></svg>`;

export const contacto = {
  id: 'contacto',
  path: 'contacto.html',
  altPath: 'contacto.html',
  title: 'Contacto | Pide cita con López Lera Abogado en Irún',
  description: 'Contacta con López Lera Abogado en Irún (Gipuzkoa). Primera valoración de tu caso sin compromiso. Teléfono, email, WhatsApp y formulario. Lunes a viernes 9:00–19:00.',
  keywords: 'contacto abogado Irún, pedir cita abogado Gipuzkoa, consulta jurídica Irún, teléfono abogado López Lera',
  preloadImg: 'assets/img/photos/basque-02-sKjBRrt90ag.webp',
  scripts: ['assets/js/forms.js'],
  schemas: [
    breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: 'Contacto', href: 'contacto.html' }]),
    { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contacto — López Lera Abogado', url: SITE.domain + '/contacto.html' },
  ],
  body: `
<main id="main">
  ${pageHero({
    bg: 'basque-02-sKjBRrt90ag',
    crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: 'Contacto' }],
    label: 'Hablemos', title: 'Cuéntame tu caso',
    lede: 'La primera valoración es sin compromiso. Estudio personalmente tu situación y te respondo con claridad y honestidad.',
  })}

  <section class="section">
    <div class="wrap">
      <div class="split" style="align-items:start;gap:clamp(2rem,1rem+4vw,4.5rem)">

        <!-- form -->
        <div data-reveal>
          <form class="stack" style="--flow:1.3rem" id="contact-form" novalidate aria-label="Formulario de contacto">
            <div class="grid-2" style="gap:1.3rem">
              <div class="field">
                <label for="name">Nombre y apellidos <span class="req" aria-hidden="true">*</span></label>
                <input class="input" id="name" name="name" type="text" autocomplete="name" required aria-required="true">
                <span class="field__msg" data-msg-for="name" aria-live="polite"></span>
              </div>
              <div class="field">
                <label for="phone">Teléfono <span class="req" aria-hidden="true">*</span></label>
                <input class="input" id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-required="true">
                <span class="field__msg" data-msg-for="phone" aria-live="polite"></span>
              </div>
            </div>
            <div class="field">
              <label for="email">Email</label>
              <input class="input" id="email" name="email" type="email" autocomplete="email" inputmode="email">
              <span class="field__msg" data-msg-for="email" aria-live="polite"></span>
            </div>
            <div class="field">
              <label for="area">Área de tu consulta</label>
              <select class="select" id="area" name="area">
                <option value="">Selecciona un área…</option>
                <option>Derecho administrativo</option>
                <option>Función pública / oposiciones</option>
                <option>Accidentes de tráfico</option>
                <option>Derecho penal</option>
                <option>Otra / no estoy seguro</option>
              </select>
            </div>
            <div class="field">
              <label for="message">Cuéntame brevemente tu caso <span class="req" aria-hidden="true">*</span></label>
              <textarea class="textarea" id="message" name="message" required aria-required="true" placeholder="¿Qué ha ocurrido? ¿Hay algún plazo o fecha relevante?"></textarea>
              <span class="field__msg" data-msg-for="message" aria-live="polite"></span>
            </div>
            <label class="checkbox">
              <input type="checkbox" id="privacy" name="privacy" required aria-required="true">
              <span>He leído y acepto la <a class="link" href="privacidad.html">Política de privacidad</a> y el tratamiento de mis datos para gestionar mi consulta. <span class="req" aria-hidden="true">*</span></span>
            </label>
            <span class="field__msg" data-msg-for="privacy" aria-live="polite"></span>
            <button class="btn btn--lg" type="submit" data-magnetic="0.25" style="justify-self:start">Enviar consulta ${ICON.arrow}</button>
            <p class="muted" style="font-size:var(--fs-200)">Tus datos se tratan de forma confidencial y nunca se comparten con terceros. Respuesta habitual en 24–48 h laborables.</p>
            <div class="field__msg" data-form-status aria-live="assertive" style="font-size:var(--fs-300)"></div>
          </form>
        </div>

        <!-- contact details -->
        <aside class="stack" style="--flow:1.5rem" data-reveal-group>
          <div class="framed" style="border-radius:var(--r-lg);padding:1.6rem;background:var(--paper-2)">
            <h2 style="font-size:var(--fs-500);margin-bottom:1.2rem">Datos de contacto</h2>
            <ul role="list" style="display:grid;gap:1.1rem">
              <li style="display:flex;gap:.8rem;align-items:flex-start"><span class="ox" style="flex:none">${pin}</span><span>${SITE.city}, ${SITE.region}<br><span class="muted" style="font-size:var(--fs-300)">Entorno del Palacio de Justicia</span></span></li>
              <li style="display:flex;gap:.8rem;align-items:flex-start"><span class="ox" style="flex:none">${ICON.phone}</span><a class="link" href="tel:${SITE.phone}">${SITE.phoneHuman}</a></li>
              <li style="display:flex;gap:.8rem;align-items:flex-start"><span class="ox" style="flex:none">${mail}</span><a class="link" href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li style="display:flex;gap:.8rem;align-items:flex-start"><span class="ox" style="flex:none">${clock}</span><span>Lunes a viernes<br><span class="muted" style="font-size:var(--fs-300)">9:00 – 19:00</span></span></li>
            </ul>
            <a class="btn btn--ox" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" style="margin-top:1.4rem;width:100%">${wa} Escríbeme por WhatsApp</a>
          </div>
          ${media('meeting-02-NzIV4vOBA7s', 'Reunión de asesoramiento jurídico en el despacho, primer paso para defender tu caso.', { ratio: '4/3', hover: true, sizes: '(max-width:920px) 100vw, 40vw' })}
          ${media('portrait-05-JQ2D4I-2eyw', 'Francisco Ignacio López Lera, tu interlocutor directo de principio a fin.', { ratio: '3/2', hover: true, sizes: '(max-width:920px) 100vw, 40vw' })}
        </aside>
      </div>
    </div>
  </section>

  <!-- el despacho en Irún (imagery band) -->
  <section class="section--tight" style="background:var(--paper-2)">
    <div class="wrap wrap--wide">
      <div class="section-head section-head--center" style="margin-bottom:2.5rem">
        <p class="label label--center">El despacho</p>
        <h2>En el corazón de Irún</h2>
      </div>
      <div class="grid-3" data-reveal-group>
        ${media('basque-05-Oc2hK0o4Fuk', 'Paisaje del entorno de Irún, en la frontera de Gipuzkoa.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('office-01-iPheGw7_UaI', 'Espacio de trabajo del despacho, donde se estudia cada caso con calma.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('meeting-03-n95VMLxqM2I', 'Conversación de asesoramiento: el primer paso es escuchar tu caso.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
      </div>
    </div>
  </section>

  <!-- map -->
  <section class="section--tight">
    <div class="wrap wrap--wide" data-reveal>
      <div class="media" style="aspect-ratio:21/9;border-radius:var(--r-lg)">
        <iframe
          title="Mapa de la ubicación del despacho en Irún"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-1.8060%2C43.3300%2C-1.7720%2C43.3450&amp;layer=mapnik&amp;marker=43.3378%2C-1.7888"
          style="width:100%;height:100%;border:0;filter:grayscale(1) contrast(1.05)"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <p class="muted" style="font-size:var(--fs-200);margin-top:.8rem;text-align:center">Irún, Gipuzkoa · <a class="link" href="https://www.openstreetmap.org/?mlat=43.3378&mlon=-1.7888#map=15/43.3378/-1.7888" target="_blank" rel="noopener">Ver en el mapa</a></p>
    </div>
  </section>
</main>`,
};

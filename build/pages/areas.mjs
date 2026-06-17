import { media, sectionHead, pageHero, ctaBand, PRACTICE, tlinkSpan, tlink } from '../ui.mjs';
import { breadcrumbSchema } from '../head.mjs';

export const areas = {
  id: 'areas',
  path: 'areas.html',
  altPath: 'areas.html',
  title: 'Áreas de práctica | Derecho administrativo, función pública, tráfico y penal — López Lera',
  description: 'Áreas de práctica del despacho López Lera Abogado en Irún: derecho administrativo y contencioso-administrativo, función pública, accidentes de tráfico y derecho penal.',
  keywords: 'áreas de práctica abogado Irún, derecho administrativo, función pública, accidentes tráfico, derecho penal, abogado Gipuzkoa',
  preloadImg: 'assets/img/photos/columns-02-tveboMtwZ9c.webp',
  schemas: [breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: 'Áreas de práctica', href: 'areas.html' }])],
  body: `
<main id="main">
  ${pageHero({
    bg: 'columns-02-tveboMtwZ9c',
    crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: 'Áreas de práctica' }],
    label: 'Lo que hago', title: 'Áreas de práctica',
    lede: 'Especialización real en los conflictos donde más te juegas. Elige el área para conocer cómo puedo ayudarte.',
  })}

  <section class="section">
    <div class="wrap">
      <div class="practice" data-reveal-group>
        ${PRACTICE.map((p) => `
        <a class="practice__item" href="${p.id}.html" aria-label="${p.title}">
          <span class="practice__num">${p.n}</span>
          ${p.icon}
          <h3 class="practice__title">${p.title}</h3>
          <p class="practice__desc">${p.short}</p>
          <span class="practice__more">${tlinkSpan('Ver área')}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- full-bleed banner (keeps page imagery balanced) -->
  <section class="section--tight">
    <div class="wrap wrap--wide" data-reveal>
      ${media('justice-01-yCdPU73kGSc', 'Balanza de la justicia: el equilibrio entre el ciudadano y la Administración que defendemos en cada área.', { ratio: '21/9', hover: true, sizes: '92vw' })}
    </div>
  </section>

  <!-- detail rows: alternating splits, one per area (adds imagery + depth) -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap stack" style="--flow:clamp(3.5rem,2.5rem+4vw,6rem)">
      ${PRACTICE.map((p, i) => `
      <div class="split ${i % 2 ? 'split--reverse' : ''}" data-reveal>
        <div class="split__media">
          ${media(p.img, p.title + ' — ' + 'imagen representativa del área de práctica.', { ratio: '16/11', hover: true, sizes: '(max-width:920px) 100vw, 50vw' })}
        </div>
        <div class="split__body">
          <p class="label">Área ${p.n}</p>
          <h2 style="margin-bottom:1rem">${p.title}</h2>
          <p class="lead" style="margin-bottom:1.4rem">${p.short}</p>
          ${tlink(p.id + '.html', 'Ver detalle del área')}
        </div>
      </div>`).join('')}
    </div>
  </section>

  ${ctaBand({ title: '¿No sabes en qué área encaja tu caso?', text: 'No te preocupes: cuéntame tu situación y yo te oriento sobre la vía adecuada.' })}
</main>`,
};

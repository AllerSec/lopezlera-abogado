import { media, sectionHead, PRACTICE, ARROW, ARROW_SM, tlink, tlinkSpan } from '../ui.mjs';
import { ICON, SITE } from '../partials.mjs';
import { faqSchema, breadcrumbSchema } from '../head.mjs';

const FAQS = [
  { q: '¿Qué tipo de casos lleva el despacho?', a: 'Derecho administrativo y contencioso-administrativo, función pública (oposiciones, concursos y procesos de estabilización), accidentes de tráfico y daños personales, y derecho penal. Si tu conflicto es con una Administración pública, es muy probable que podamos ayudarte.' },
  { q: '¿La primera consulta tiene coste?', a: 'La primera valoración de tu caso es orientativa y sin compromiso. Estudiamos tu situación, te explicamos con claridad si hay recorrido jurídico y qué pasos seguir, antes de que tomes ninguna decisión.' },
  { q: '¿Atendéis fuera de Gipuzkoa?', a: 'El despacho está en Irún, pero trabajamos asuntos en todo el País Vasco y a nivel estatal, incluidos recursos ante el Tribunal Superior de Justicia del País Vasco y el Tribunal Supremo.' },
  { q: 'Me han exigido un perfil de euskera para un puesto que ocupo desde hace años. ¿Puedo reclamar?', a: 'En muchos casos, sí. Los tribunales han anulado convocatorias y procesos cuando la exigencia lingüística vulnera el derecho a acceder al empleo público en condiciones de igualdad. Cada caso requiere un análisis individual del puesto y de la normativa aplicable.' },
  { q: '¿Cómo funciona la reclamación por un accidente de tráfico?', a: 'Valoramos tus lesiones y secuelas conforme al baremo, reclamamos a la aseguradora la indemnización que te corresponde y, si no hay acuerdo justo, acudimos a la vía judicial. Te acompañamos en todo el proceso médico-legal.' },
  { q: '¿Cuánto puede durar un procedimiento?', a: 'Depende de la materia y de la vía. Una reclamación administrativa o de tráfico puede resolverse en meses; un contencioso-administrativo, más. En la primera consulta te damos una previsión realista, sin falsas promesas.' },
];

export const home = {
  id: 'home',
  path: 'index.html',
  altPath: '',
  title: 'López Lera Abogado | Derecho administrativo y función pública en Irún',
  description: 'Abogado en Irún (Gipuzkoa) especializado en derecho administrativo, función pública, accidentes de tráfico y penal. Defensa frente a la Administración con resultados ante el TSJPV y el Tribunal Supremo.',
  keywords: 'abogado Irún, abogado administrativo Gipuzkoa, función pública País Vasco, perfil euskera oposiciones, accidentes de tráfico Irún, abogado contencioso-administrativo, indemnización accidente',
  ogType: 'website',
  preloadImg: 'assets/img/photos/court-04-8nwM0TyXs7I.webp',
  schemas: [
    breadcrumbSchema([{ name: 'Inicio', href: '' }]),
    faqSchema(FAQS),
  ],
  body: `
<main id="main">

  <!-- ============ HERO ============ -->
  <section class="hero" aria-label="Presentación">
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__bg-media" data-parallax="6">
        <img src="assets/img/photos/court-04-8nwM0TyXs7I.webp" width="1106" height="1600" alt="" fetchpriority="high" decoding="async">
      </div>
    </div>
    <div class="hero__grid">
      <div class="hero__content">
        <p class="label hero__eyebrow">Abogado en Irún · Gipuzkoa</p>
        <h1 data-reveal-lines>
          <span style="overflow:hidden;display:block"><span class="ln" style="display:block">Cuando la balanza</span></span>
          <span style="overflow:hidden;display:block"><span class="ln" style="display:block">se inclina, la</span></span>
          <span style="overflow:hidden;display:block"><span class="ln" style="display:block"><em>nivelo</em>.</span></span>
        </h1>
        <p class="hero__lede">Defensa jurídica frente a la Administración pública, en función pública, accidentes de tráfico y derecho penal. Firme, independiente y sin miedo a llevar tu caso hasta el final.</p>
        <div class="hero__cta">
          <a class="btn btn--lg" href="contacto.html" data-magnetic="0.3">Consulta tu caso ${ARROW}</a>
          <a class="tlink" href="tel:${SITE.phone}">${ICON.phone}<span class="tlink__line">${SITE.phoneHuman}</span></a>
        </div>
      </div>
      <div class="hero__scale">
        <div class="scale-host"></div>
      </div>
    </div>
    <div class="hero__meta" aria-hidden="true"><span class="scroll-cue"></span> Desliza</div>
  </section>

  <!-- ============ MARQUEE / jurisdictions ============ -->
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <span class="marquee__item">Tribunal Supremo <span>◆</span></span>
      <span class="marquee__item">TSJ del País Vasco <span>◆</span></span>
      <span class="marquee__item">Contencioso-administrativo <span>◆</span></span>
      <span class="marquee__item">Función pública <span>◆</span></span>
      <span class="marquee__item">Daños personales <span>◆</span></span>
      <span class="marquee__item">Penal <span>◆</span></span>
    </div>
  </div>

  <!-- ============ VALUE / intro ============ -->
  <section class="section">
    <div class="wrap">
      <div class="split">
        <div class="split__media" data-reveal>
          ${media('books-01-IHQHXj3jv6E', 'Tomos de legislación y jurisprudencia en el despacho, la materia prima de cada recurso.', { ratio: '4/5', hover: true, sizes: '(max-width:920px) 100vw, 45vw' })}
          <div class="badge">
            <span class="tnum" data-count="15" data-suffix="+">15+</span>
            <small>años ejerciendo la abogacía</small>
          </div>
        </div>
        <div class="split__body" data-reveal-group>
          <p class="label">El despacho</p>
          <h2>Derecho, no promesas. Y un principio: nadie está por encima de la ley.</h2>
          <div class="prose flow-lg">
            <p>Soy <strong>Francisco Ignacio López Lera</strong>, abogado en Irún. Tras <strong>25 años como funcionario</strong> en el ámbito de la seguridad pública, conozco la Administración desde dentro: sé cómo decide, dónde falla y cómo defenderte cuando vulnera tus derechos.</p>
            <p>Mi trabajo es <strong>aplicar la ley</strong> (la Constitución, el Estatuto, la normativa de empleo público) para que ninguna persona sea discriminada al acceder a un trabajo, sancionada sin garantías o dejada sin indemnización. La balanza de la justicia exige equilibrio; cuando se rompe, la restablezco.</p>
          </div>
          <div style="margin-top:1.6rem">${tlink('sobre-mi.html', 'Conoce mi trayectoria')}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ PRACTICE AREAS ============ -->
  <section class="section" style="background:var(--paper-2)" id="areas">
    <div class="wrap">
      ${sectionHead({ label: 'Áreas de práctica', title: 'Cuatro frentes. Una misma exigencia.', lede: 'Especialización real en los conflictos donde más te juegas: tu empleo, tu patrimonio, tu salud y tu libertad.' })}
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

  <!-- ============ THE CASE / authority (dark "ruling") ============ -->
  <section class="section ruling" aria-label="Caso destacado">
    <div class="hero__bg" aria-hidden="true" style="opacity:.14">
      <div class="hero__bg-media" data-parallax="8" style="inset:0;position:absolute">
        <img src="assets/img/photos/justice-04-hEIEbVSNP8w.webp" width="1067" height="1600" alt="" loading="lazy" decoding="async" style="filter:grayscale(1)">
      </div>
    </div>
    <div class="wrap" style="position:relative;z-index:1">
      <div class="split" style="align-items:center">
        <div data-reveal-group>
          <p class="label">El caso que abrió camino</p>
          <blockquote class="ruling__quote">“No estoy en contra del euskera. <span class="mark">Solo aplico la ley</span> y los derechos fundamentales: que nadie sea discriminado al optar a un empleo público.”</blockquote>
          <div class="ruling__cite">
            <span class="rule"></span>
            <cite><strong>Francisco Ignacio López Lera</strong>Abogado · Irún</cite>
          </div>
          <div style="margin-top:2rem;display:flex;gap:1rem;flex-wrap:wrap">
            <a class="btn btn--on-night" href="funcion-publica.html" data-magnetic="0.25">Función pública y euskera ${ARROW}</a>
          </div>
        </div>
        <div data-weigh="-1" data-reveal>
          <div class="grid-2" style="gap:1rem">
            <div class="framed" style="padding:1.4rem;border-color:var(--line-paper);border-radius:var(--r-md)">
              <p class="tnum" style="font-family:var(--font-display);font-size:var(--fs-700);color:var(--paper);line-height:1">2022</p>
              <p style="color:oklch(.74 0 0);font-size:var(--fs-300);margin-top:.4rem">El Tribunal Supremo ratifica el primer fallo contra la exigencia de euskera en 12 plazas de Policía Local.</p>
            </div>
            <div class="framed" style="padding:1.4rem;border-color:var(--line-paper);border-radius:var(--r-md)">
              <p class="tnum" style="font-family:var(--font-display);font-size:var(--fs-700);color:var(--paper);line-height:1">2024</p>
              <p style="color:oklch(.74 0 0);font-size:var(--fs-300);margin-top:.4rem">El Colegio de Abogados de Gipuzkoa otorga su <strong style="color:var(--paper)">amparo</strong> por unanimidad frente al acoso recibido.</p>
            </div>
            <div class="framed" style="padding:1.4rem;border-color:var(--line-paper);border-radius:var(--r-md);grid-column:1/-1">
              <p style="color:var(--paper);font-size:var(--fs-400)">Decenas de funcionarios y opositores han logrado anular convocatorias y recuperar plazas. <span class="ox" style="color:var(--gold)">Tu caso puede ser el siguiente.</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ STATS ============ -->
  <section class="section">
    <div class="wrap">
      ${sectionHead({ title: 'La experiencia se mide en sentencias.', center: false })}
      <div class="stats" data-reveal-group>
        <div class="stat"><div class="stat__num tnum"><span data-count="15" data-suffix="">15</span><span class="u">+</span></div><p class="stat__label">años de ejercicio profesional</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="25" data-suffix="">25</span></div><p class="stat__label">años como funcionario público</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="4" data-suffix="">4</span></div><p class="stat__label">áreas de especialización</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="100" data-suffix="%">100%</span></div><p class="stat__label">compromiso con cada cliente</p></div>
      </div>
    </div>
  </section>

  <!-- ============ DESPACHO / proof imagery (3 → keeps page at 6 images) ============ -->
  <section class="section--tight">
    <div class="wrap wrap--wide">
      <div class="grid-3" data-reveal-group>
        ${media('court-01-_JEiyOfC2y8', 'Sala de vistas de un tribunal contencioso-administrativo, donde se defiende cada recurso.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('pen-02-OQMZwNd3ThU', 'Pluma estilográfica sobre un escrito jurídico: cada recurso se redacta con precisión.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('portrait-02-WMD64tMfc4k', 'El abogado en su despacho de Irún, preparando la estrategia de un asunto.', { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
      </div>
    </div>
  </section>

  <!-- ============ PROCESS ============ -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap">
      ${sectionHead({ label: 'Cómo trabajamos', title: 'Un método claro, de principio a fin.', lede: 'Sin tecnicismos innecesarios. Sabrás en todo momento dónde está tu caso y cuál es el siguiente paso.' })}
      <div class="steps" data-reveal-group>
        <div class="step"><h3 class="step__title">Escuchamos</h3><p class="step__desc">Estudiamos tu situación a fondo y te decimos con honestidad si hay recorrido jurídico.</p></div>
        <div class="step"><h3 class="step__title">Estrategia</h3><p class="step__desc">Diseñamos la vía —administrativa, civil o penal— con la mayor probabilidad de éxito.</p></div>
        <div class="step"><h3 class="step__title">Actuamos</h3><p class="step__desc">Presentamos recursos, alegaciones y demandas, y te representamos ante la Administración y los tribunales.</p></div>
        <div class="step"><h3 class="step__title">Resolvemos</h3><p class="step__desc">Defendemos tu interés hasta la última instancia que haga falta, incluido el Tribunal Supremo.</p></div>
      </div>
    </div>
  </section>

  <!-- ============ FAQ ============ -->
  <section class="section">
    <div class="wrap">
      ${sectionHead({ title: 'Lo que más nos preguntáis.', center: true })}
      <div class="faq">
        ${FAQS.map((f, i) => `
        <div class="faq__item" data-open="false">
          <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
            <span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span>
          </button>
          <div class="faq__a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
            <div class="faq__a-inner">${f.a}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- ============ CTA BAND ============ -->
  <section class="section">
    <div class="wrap">
      <div class="cta-band" data-reveal>
        <div class="cta-band__deco" aria-hidden="true">
          <svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="0.4" opacity="0.5"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="20"/></svg>
        </div>
        <div class="cta-band__inner">
          <p class="label label--center" style="color:oklch(.95 .02 24)"><span style="background:var(--paper)"></span> Primera valoración sin compromiso</p>
          <h2>¿La Administración ha vulnerado tus derechos? No lo dejes pasar.</h2>
          <p>Cuéntame tu caso. Lo estudio personalmente y te digo con claridad qué se puede hacer.</p>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
            <a class="btn btn--on-night btn--lg" href="contacto.html" data-magnetic="0.3">Pedir cita ${ARROW}</a>
            <a class="btn btn--ghost btn--lg" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" style="--btn-fg:var(--paper);border-color:oklch(1 0 0 / .4)">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>

</main>`,
};

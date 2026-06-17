import { media, sectionHead, pageHero, ctaBand, tlink } from '../ui.mjs';
import { breadcrumbSchema } from '../head.mjs';
import { SITE } from '../partials.mjs';

const TIMELINE = [
  { y: '1990', t: 'Funcionario público', d: 'Comienzo de 25 años de servicio en el ámbito de la seguridad pública en el Ayuntamiento de Irún. Conozco la Administración desde dentro.' },
  { y: '2008', t: 'Licenciado en Derecho', d: 'Licenciatura en Derecho por la Universidad del País Vasco (UPV/EHU), donde más tarde amplío formación.' },
  { y: '2010', t: 'Ejercicio de la abogacía', d: 'Inicio del ejercicio como abogado, compaginando vocación jurídica y experiencia en la función pública.' },
  { y: '—', t: 'Diploma en Criminología', d: 'Diploma Superior en Criminología por el Instituto Vasco de Criminología, base del rigor técnico en el ámbito penal.' },
  { y: '2022', t: 'Hito en el Tribunal Supremo', d: 'El Tribunal Supremo ratifica el primer fallo contra la exigencia de euskera en plazas de Policía Local, abriendo camino jurisprudencial.' },
  { y: '2024', t: 'Amparo del Colegio de Abogados', d: 'La Junta del Colegio de Abogados de Gipuzkoa otorga por unanimidad su amparo frente al acoso recibido por el ejercicio de la profesión.' },
];

const VALUES = [
  { t: 'Independencia', d: 'La abogacía es libre e independiente. Defiendo a quien confía en mí sin presiones externas.' },
  { t: 'Rigor', d: 'Cada recurso se construye sobre la ley y la jurisprudencia, cuidando plazos y prueba.' },
  { t: 'Cercanía', d: 'Te explico tu caso sin tecnicismos y estás informado en cada paso del proceso.' },
  { t: 'Valentía', d: 'No me detengo ante la Administración ni ante la presión: llevo tu caso hasta el final.' },
];

export const sobreMi = {
  id: 'sobre-mi',
  path: 'sobre-mi.html',
  altPath: 'sobre-mi.html',
  title: 'Sobre mí | Francisco Ignacio López Lera, abogado en Irún',
  description: 'Francisco Ignacio López Lera, abogado en Irún. 25 años como funcionario y más de 15 ejerciendo la abogacía en derecho administrativo, función pública, tráfico y penal. Formado en la UPV/EHU.',
  keywords: 'Francisco Ignacio López Lera, abogado Irún, trayectoria, ex funcionario, criminología, UPV EHU, abogado administrativo',
  ogType: 'profile',
  preloadImg: 'assets/img/photos/sobremi.webp',
  schemas: [
    breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: 'Sobre mí', href: 'sobre-mi.html' }]),
    {
      '@context': 'https://schema.org', '@type': 'Person',
      name: SITE.legalName, jobTitle: 'Abogado',
      worksFor: { '@id': SITE.domain + '/#legalservice' },
      alumniOf: ['Universidad del País Vasco (UPV/EHU)', 'Instituto Vasco de Criminología'],
      address: { '@type': 'PostalAddress', addressLocality: 'Irún', addressRegion: 'Gipuzkoa', addressCountry: 'ES' },
      knowsAbout: ['Derecho administrativo', 'Función pública', 'Derecho de daños', 'Derecho penal'],
    },
  ],
  body: `
<main id="main">
  ${pageHero({
    bg: 'columns-04-hnkivThmuyQ',
    crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: 'Sobre mí' }],
    label: 'El abogado', title: 'Francisco Ignacio López Lera',
    lede: 'Un abogado que conoce la Administración desde dentro y aplica la ley sin miedo para defender tus derechos.',
  })}

  <!-- intro / portrait -->
  <section class="section">
    <div class="wrap">
      <div class="split">
        <div class="split__media" data-reveal>
          ${media('sobremi', 'Retrato de Francisco Ignacio López Lera, abogado en Irún, en actitud serena y firme.', { ratio: '4/5', hover: true, sizes: '(max-width:920px) 100vw, 45vw' })}
          <div class="badge"><span class="tnum">40<span style="font-size:.5em"> años</span></span><small>al servicio de lo público y del Derecho</small></div>
        </div>
        <div class="split__body" data-reveal-group>
          <p class="label">Quién soy</p>
          <h2>Del servicio público a la defensa del ciudadano.</h2>
          <div class="prose flow-lg">
            <p>Durante <strong>25 años fui funcionario</strong> en el ámbito de la seguridad pública. Esa experiencia me dio algo que no se aprende en los libros: entender cómo piensa y cómo decide la Administración. Hoy uso ese conocimiento para defender a quienes ven vulnerados sus derechos por ella.</p>
            <p>Me licencié en Derecho por la <strong>Universidad del País Vasco</strong> y completé un Diploma Superior en Criminología. Ejerzo como abogado desde 2010, especializado en derecho administrativo y contencioso-administrativo, función pública, accidentes de tráfico y derecho penal.</p>
            <p>Mi despacho está en Irún, en un lugar con memoria: la puerta luce una placa que recuerda que allí, en un antiguo trinquete, <strong>Miguel de Unamuno</strong> pronunció su primer discurso tras seis años de destierro. Independencia y palabra: el mismo espíritu con el que trabajo.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- values -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap">
      ${sectionHead({ label: 'Principios', title: 'Cómo entiendo la abogacía.' })}
      <div class="grid-2" data-reveal-group style="gap:1.4rem 3rem">
        ${VALUES.map((v) => `
        <div style="display:grid;gap:.5rem;padding:1.6rem 0;border-top:2px solid var(--ink)">
          <span aria-hidden="true" style="width:14px;height:14px;color:var(--oxblood)"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2 22 12 12 22 2 12Z"/></svg></span>
          <h3 style="font-size:var(--fs-600);color:var(--ink)">${v.t}</h3>
          <p style="color:var(--ink-soft)">${v.d}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- timeline -->
  <section class="section">
    <div class="wrap">
      ${sectionHead({ title: 'Cuatro décadas, un mismo principio.', center: true })}
      <ol class="stack" role="list" style="--flow:0;max-width:46rem;margin-inline:auto;border-left:2px solid var(--line)">
        ${TIMELINE.map((e) => `
        <li data-reveal style="position:relative;padding:0 0 2.4rem 2rem">
          <span aria-hidden="true" style="position:absolute;left:-7px;top:.3rem;width:12px;height:12px;border-radius:50%;background:var(--oxblood);box-shadow:0 0 0 4px var(--paper)"></span>
          <span class="tnum" style="font-family:var(--font-display);font-size:var(--fs-500);color:var(--oxblood-ink);font-weight:600">${e.y}</span>
          <h3 style="font-size:var(--fs-500);color:var(--ink);margin:.2rem 0 .4rem">${e.t}</h3>
          <p style="color:var(--ink-soft);max-width:54ch">${e.d}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <!-- imagery band -->
  <section class="section--tight">
    <div class="wrap wrap--wide">
      <div class="grid-3" data-reveal-group>
        ${media('court-01-_JEiyOfC2y8', 'Sala de vistas de un tribunal, donde se defiende cada caso.', { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('books-01-IHQHXj3jv6E', 'Biblioteca jurídica del despacho con legislación y jurisprudencia.', { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media('portrait-02-WMD64tMfc4k', 'El abogado en su despacho, preparando la estrategia de un asunto.', { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
      </div>
    </div>
  </section>

  <!-- credentials strip -->
  <section class="section ruling">
    <div class="wrap">
      <div class="split" style="align-items:center">
        <div data-reveal-group>
          <p class="label">Formación y reconocimiento</p>
          <h2>Una carrera avalada por los hechos.</h2>
          <div class="prose flow-lg" style="color:oklch(.82 0 0)">
            <p style="color:oklch(.82 0 0)">Licenciatura en Derecho (UPV/EHU). Diploma Superior en Criminología (Instituto Vasco de Criminología). Más de 15 años de ejercicio y resultados ante el Tribunal Superior de Justicia del País Vasco y el Tribunal Supremo.</p>
            <p style="color:oklch(.82 0 0)">Amparo unánime del Ilustre Colegio de Abogados de Gipuzkoa frente al acoso recibido por el ejercicio independiente de la profesión.</p>
          </div>
        </div>
        <div data-reveal>
          ${media('portrait-04-h5cd51KXmRQ', 'Retrato profesional del abogado, mirada firme y serena.', { ratio: '4/5', hover: true, sizes: '(max-width:920px) 100vw, 45vw', class: '' })}
        </div>
      </div>
    </div>
  </section>

  ${ctaBand({ title: '¿Quieres que estudie tu caso personalmente?', text: 'Trabajo cada asunto de forma directa. Cuéntame qué te ocurre y te diré con honestidad cómo puedo ayudarte.' })}
</main>`,
};

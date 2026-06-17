import { media, sectionHead, pageHero, ctaBand, tlink } from '../ui.mjs';
import { breadcrumbSchema } from '../head.mjs';

const CASES = [
  {
    tag: 'Función pública · Tribunal Supremo',
    y: '2022',
    t: 'Anulada la exigencia de euskera en 12 plazas de Policía Local',
    d: 'El Tribunal Supremo ratificó el primer fallo contra el Ayuntamiento de Irún por exigir el euskera en las 12 plazas de la Policía Local de una oferta de empleo público. Un hito que avaló el criterio del TSJPV: la Constitución garantiza el acceso a la función pública en condiciones de igualdad.',
    img: 'court-05-ICXMkhRdquA',
  },
  {
    tag: 'Función pública · TSJPV',
    y: '2026',
    t: 'Confirmada la anulación de un perfil C2 de euskera',
    d: 'El Tribunal Superior de Justicia del País Vasco desestimó el recurso de apelación de una Diputación Foral y confirmó la resolución que anulaba la exigencia de un perfil C2 de euskera, con imposición de costas a la Administración.',
    img: 'court-02-gW4y6IPZV2A',
  },
  {
    tag: 'Función pública · Juzgado de Donostia',
    y: '2025',
    t: 'Anulado el requisito de euskera para 15 plazas de limpieza',
    d: 'Una sentencia de Donostia anuló el requisito de euskera para 15 plazas en una entidad pública, en línea con la doctrina que exige proporcionalidad y cobertura legal en los perfiles lingüísticos.',
    img: 'court-06-52LVSjj7voc',
  },
  {
    tag: 'Función pública · Carrera administrativa',
    y: '2026',
    t: 'Reconocida discriminación lingüística en la promoción',
    d: 'Un juzgado declaró que existió discriminación lingüística a la hora de poder ascender en la carrera administrativa, reforzando la protección del derecho a la igualdad también en la promoción interna.',
    img: 'court-03-0LUqdizULdY',
  },
];

export const casos = {
  id: 'casos',
  path: 'casos.html',
  altPath: 'casos.html',
  title: 'Casos & resultados | Sentencias y logros — López Lera Abogado',
  description: 'Casos y resultados del despacho López Lera Abogado: sentencias del Tribunal Supremo y del TSJPV en materia de función pública e igualdad, y defensa frente a la Administración en Gipuzkoa.',
  keywords: 'sentencias función pública, resultados abogado Irún, casos euskera oposiciones, Tribunal Supremo perfil lingüístico, TSJPV igualdad empleo público',
  preloadImg: 'assets/img/photos/justice-03-gYbOFTwcJx4.webp',
  schemas: [breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: 'Casos & resultados', href: 'casos.html' }])],
  body: `
<main id="main">
  ${pageHero({
    bg: 'justice-03-gYbOFTwcJx4',
    crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: 'Casos & resultados' }],
    label: 'Resultados', title: 'Casos & resultados',
    lede: 'La mejor garantía es una trayectoria de resoluciones favorables. Una selección de hitos públicos, con el rigor por bandera.',
  })}

  <!-- stat band -->
  <section class="section--tight">
    <div class="wrap">
      <div class="stats" data-reveal-group>
        <div class="stat"><div class="stat__num tnum"><span data-count="2022">2022</span></div><p class="stat__label">primer aval del Tribunal Supremo</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="15" data-suffix="+">15+</span></div><p class="stat__label">plazas recuperadas en un solo proceso</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="2" data-suffix=" tribunales">2</span></div><p class="stat__label">TSJPV y Tribunal Supremo</p></div>
        <div class="stat"><div class="stat__num tnum"><span data-count="1">1</span></div><p class="stat__label">amparo unánime del Colegio de Abogados</p></div>
      </div>
    </div>
  </section>

  <!-- case list -->
  <section class="section">
    <div class="wrap">
      ${sectionHead({ label: 'Hitos', title: 'Sentencias que abren camino.', lede: 'Resoluciones de conocimiento público que han marcado doctrina en materia de igualdad y empleo público.' })}
      <div class="stack" style="--flow:clamp(3rem,2rem+3vw,5rem)">
        ${CASES.map((c, i) => `
        <article class="split ${i % 2 ? 'split--reverse' : ''}" data-reveal>
          <div class="split__media">
            ${media(c.img, c.t + ' — imagen representativa de la resolución judicial.', { ratio: '16/11', hover: true, sizes: '(max-width:920px) 100vw, 50vw' })}
          </div>
          <div class="split__body">
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap">
              <span class="tag">${c.tag}</span>
              <span class="tnum" style="font-family:var(--font-display);font-size:var(--fs-600);color:var(--ink)">${c.y}</span>
            </div>
            <h2 style="font-size:var(--fs-600);margin-bottom:1rem">${c.t}</h2>
            <p class="prose">${c.d}</p>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- note on confidentiality + supporting image -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap">
      <div class="split" style="align-items:center">
        <div class="split__media" data-reveal>
          ${media('justice-05-pWhx6q22d_I', 'Balanza de la justicia en primer plano: el equilibrio que se restablece en cada resolución favorable.', { ratio: '4/3', hover: true, sizes: '(max-width:920px) 100vw, 45vw' })}
        </div>
        <div data-reveal>
          <p class="label">Una nota importante</p>
          <h2 style="margin:1rem 0">Discreción y rigor, siempre.</h2>
          <p class="lead">Los casos aquí recogidos son de conocimiento público y han tenido eco en medios. El resto de mi trabajo se rige por la más estricta confidencialidad: tu caso nunca será un titular sin tu consentimiento. Los resultados pasados no garantizan resultados futuros; cada asunto se valora de forma individual.</p>
        </div>
      </div>
    </div>
  </section>

  ${ctaBand({ title: '¿Tu caso puede ser el siguiente?', text: 'Si crees que la Administración ha vulnerado tus derechos, cuéntamelo. Estudiaré si tu reclamación tiene recorrido.' })}
</main>`,
};

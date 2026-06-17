import { media, sectionHead, pageHero, ctaBand, tlink, ARROW_SM } from '../ui.mjs';
import { ICON, SITE } from '../partials.mjs';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../head.mjs';

const check = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

function buildPractice(d) {
  const FAQS = d.faqs;
  return {
    id: d.id,
    path: `${d.id}.html`,
    altPath: `${d.id}.html`,
    title: d.title,
    description: d.description,
    keywords: d.keywords,
    ogType: 'website',
    preloadImg: `assets/img/photos/${d.hero}.webp`,
    schemas: [
      breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: 'Áreas', href: 'areas.html' }, { name: d.crumb, href: `${d.id}.html` }]),
      serviceSchema({ name: d.crumb, description: d.description, href: `${d.id}.html` }),
      faqSchema(FAQS),
    ],
    body: `
<main id="main">
  ${pageHero({
      bg: d.hero,
      crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: 'Áreas', href: 'areas.html' }, { name: d.crumb }],
      label: d.label, title: d.h1, lede: d.lede,
    })}

  <!-- intro split -->
  <section class="section">
    <div class="wrap">
      <div class="split">
        <div class="split__media" data-reveal>
          ${media(d.imgs[0], d.alts[0], { ratio: '4/5', hover: true, sizes: '(max-width:920px) 100vw, 45vw' })}
        </div>
        <div class="split__body" data-reveal-group>
          <p class="label">En qué consiste</p>
          <h2>${d.introTitle}</h2>
          <div class="prose flow-lg">${d.introBody}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- services list -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap">
      ${sectionHead({ label: 'Qué puedo hacer por ti', title: d.servicesTitle })}
      <div class="grid-2" data-reveal-group style="gap:1.2rem 3rem">
        ${d.services.map((s) => `
        <div style="display:flex;gap:1rem;align-items:flex-start;padding:1.2rem 0;border-bottom:1px solid var(--line)">
          <span style="color:var(--oxblood);flex:none;margin-top:.15rem">${check}</span>
          <div><h3 style="font-size:var(--fs-500);color:var(--ink);margin-bottom:.3rem">${s.t}</h3><p style="font-size:var(--fs-300);color:var(--ink-soft)">${s.d}</p></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- imagery band (keeps 6+ images/page) -->
  <section class="section--tight">
    <div class="wrap wrap--wide">
      <div class="grid-3" data-reveal-group>
        ${media(d.imgs[1], d.alts[1], { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media(d.imgs[2], d.alts[2], { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
        ${media(d.imgs[3], d.alts[3], { ratio: '3/4', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })}
      </div>
    </div>
  </section>

  <!-- approach / why -->
  <section class="section">
    <div class="wrap">
      <div class="split split--reverse">
        <div class="split__media" data-reveal>
          ${media(d.imgs[4], d.alts[4], { ratio: '4/5', hover: true, sizes: '(max-width:920px) 100vw, 45vw' })}
          <div class="badge"><span class="tnum">${d.badgeNum}</span><small>${d.badgeLabel}</small></div>
        </div>
        <div class="split__body" data-reveal-group>
          <p class="label">Mi enfoque</p>
          <h2>${d.whyTitle}</h2>
          <div class="prose flow-lg">${d.whyBody}</div>
          <div style="margin-top:1.6rem">${tlink('contacto.html', 'Plantéame tu caso')}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section" style="background:var(--paper-2)">
    <div class="wrap">
      ${sectionHead({ title: 'Dudas habituales sobre ' + d.crumb.toLowerCase(), center: true })}
      <div class="faq">
        ${FAQS.map((f, i) => `
        <div class="faq__item" data-open="false">
          <button class="faq__q" type="button" aria-expanded="false" aria-controls="fq-${d.id}-${i}" id="fb-${d.id}-${i}"><span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span></button>
          <div class="faq__a" id="fq-${d.id}-${i}" role="region" aria-labelledby="fb-${d.id}-${i}"><div class="faq__a-inner">${f.a}</div></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBand({ title: d.ctaTitle, text: d.ctaText })}
</main>`,
  };
}

/* ====================== I · ADMINISTRATIVO ====================== */
export const admin = buildPractice({
  id: 'derecho-administrativo', crumb: 'Derecho administrativo',
  title: 'Derecho administrativo en Irún | Recursos frente a la Administración — López Lera',
  description: 'Abogado de derecho administrativo y contencioso-administrativo en Irún. Recursos contra sanciones, licencias, expropiaciones, responsabilidad patrimonial y silencio administrativo en Gipuzkoa.',
  keywords: 'abogado administrativo Irún, contencioso-administrativo Gipuzkoa, recurso sanción administrativa, responsabilidad patrimonial, silencio administrativo, expropiación',
  hero: 'columns-01-qF6C1UDXyN0', label: 'Área I',
  h1: 'Derecho administrativo',
  lede: 'Cuando la Administración decide contra ti, tienes derecho a defenderte. Recurro sus actos en vía administrativa y ante los tribunales.',
  imgs: ['columns-05-ZLhiJvB8fxQ', 'court-01-_JEiyOfC2y8', 'columns-03-9jNcTRncjgM', 'court-02-gW4y6IPZV2A', 'columns-04-hnkivThmuyQ'],
  alts: [
    'Fachada de columnas de un edificio institucional, símbolo del poder administrativo que se puede recurrir.',
    'Sala de un tribunal contencioso-administrativo donde se revisan los actos de la Administración.',
    'Columnas clásicas en perspectiva, la estructura del Estado de Derecho.',
    'Detalle arquitectónico de un palacio de justicia.',
    'Escalinata de piedra de un edificio público.',
  ],
  introTitle: 'El ciudadano frente al poder, en igualdad de armas.',
  introBody: `<p>El derecho administrativo regula la relación entre tú y las Administraciones públicas —ayuntamientos, diputaciones, Gobierno Vasco, el Estado—. Cuando dictan un acto que te perjudica, la ley te da vías para combatirlo: <strong>recurso de reposición, alzada y, finalmente, el recurso contencioso-administrativo</strong> ante los tribunales.</p>
  <p>Conozco la Administración desde dentro, tras 25 años como funcionario. Eso me permite anticipar sus argumentos, detectar dónde ha vulnerado el procedimiento y construir el recurso con la jurisprudencia adecuada.</p>`,
  servicesTitle: 'Defensa integral en vía administrativa y judicial.',
  services: [
    { t: 'Sanciones administrativas', d: 'Multas de tráfico, urbanismo, actividad, medio ambiente o cualquier expediente sancionador. Alegaciones y recursos.' },
    { t: 'Responsabilidad patrimonial', d: 'Reclamación de daños causados por el funcionamiento de los servicios públicos.' },
    { t: 'Licencias y urbanismo', d: 'Denegación de licencias, órdenes de ejecución, disciplina urbanística y expedientes de legalización.' },
    { t: 'Silencio administrativo', d: 'Cuando la Administración no contesta, hacemos valer tus derechos frente a su inactividad.' },
    { t: 'Expropiación forzosa', d: 'Defensa del justiprecio y de tus garantías en procedimientos expropiatorios.' },
    { t: 'Contratación pública', d: 'Recursos en licitaciones y conflictos con las administraciones contratantes.' },
  ],
  whyTitle: 'Antiformalismo a tu favor, rigor frente a la Administración.',
  whyBody: `<p>Los tribunales han consolidado el principio de <strong>tutela administrativa efectiva</strong>: la forma no puede impedir tu derecho. Trabajo cada expediente cuidando los plazos —implacables en esta jurisdicción— y la prueba, para que tu reclamación no decaiga por un tecnicismo.</p>
  <p>Si la vía administrativa se agota sin éxito, no me detengo: llevo el asunto al contencioso-administrativo y, cuando procede, hasta el Tribunal Supremo.</p>`,
  badgeNum: 'TS · TSJPV', badgeLabel: 'recursos hasta la última instancia',
  faqs: [
    { q: '¿Qué plazo tengo para recurrir un acto administrativo?', a: 'Depende del tipo de recurso: el de reposición suele ser de un mes desde la notificación; el contencioso-administrativo, de dos meses. Los plazos son preclusivos, por lo que conviene actuar de inmediato y no dejar pasar el tiempo.' },
    { q: '¿Merece la pena recurrir una multa pequeña?', a: 'No siempre el criterio es económico: a veces lo relevante es evitar antecedentes, puntos o efectos colaterales. En la primera consulta valoramos si el recurso tiene fundamento y si compensa.' },
    { q: '¿Qué es el silencio administrativo?', a: 'Es la consecuencia jurídica de que la Administración no resuelva en plazo. Según el caso puede ser positivo o negativo, y abre la puerta a reclamar. Analizamos qué efecto tiene en tu expediente concreto.' },
    { q: '¿Puedo reclamar daños causados por la Administración?', a: 'Sí, mediante la responsabilidad patrimonial, cuando un servicio público te ha causado un daño que no tienes el deber jurídico de soportar. Hay que acreditar el daño, el nexo causal y reclamar en plazo.' },
  ],
  ctaTitle: '¿Has recibido una resolución que te perjudica?', ctaText: 'No firmes la conformidad ni dejes pasar el plazo sin asesorarte. Revisemos tu expediente juntos.',
});

/* ====================== II · FUNCIÓN PÚBLICA ====================== */
export const funcion = buildPractice({
  id: 'funcion-publica', crumb: 'Función pública',
  title: 'Función pública y oposiciones | Perfiles de euskera e igualdad — López Lera Abogado',
  description: 'Abogado de función pública en Irún: oposiciones, concursos, estabilización y defensa frente a requisitos de euskera que vulneran la igualdad en el acceso al empleo público. Resultados ante el TSJPV y el Tribunal Supremo.',
  keywords: 'perfil euskera oposiciones, función pública País Vasco, abogado empleo público, anulación convocatoria, estabilización interinos, discriminación lingüística, igualdad acceso empleo público',
  hero: 'court-03-0LUqdizULdY', label: 'Área II',
  h1: 'Función pública',
  lede: 'Tu derecho a acceder y promocionar en el empleo público en condiciones de igualdad. Defensa frente a convocatorias y requisitos que lo vulneran.',
  imgs: ['court-05-ICXMkhRdquA', 'pen-01-doplSDELX7E', 'court-06-52LVSjj7voc', 'court-02-gW4y6IPZV2A', 'pen-03-y02jEX_B0O0'],
  alts: [
    'Sala institucional donde se celebran procesos y comparecencias de empleo público.',
    'Documento oficial firmado con pluma estilográfica, como una convocatoria de oposición.',
    'Banderas y espacio público administrativo.',
    'Tribunal donde se revisan las bases de los procesos selectivos.',
    'Acta y bolígrafo sobre la mesa, el detalle que decide una oposición.',
  ],
  introTitle: 'Igualdad ante la ley en el acceso al empleo público.',
  introBody: `<p>La Constitución garantiza el derecho a acceder a un puesto en la Administración en condiciones de igualdad y según el mérito y la capacidad. Cuando una convocatoria introduce requisitos que rompen ese equilibrio —por ejemplo, exigir un perfil lingüístico desproporcionado para todas las plazas— puede ser impugnada.</p>
  <p>He defendido con éxito a funcionarios y opositores: los tribunales han anulado convocatorias y procesos de estabilización, y han reconocido que la reclamación de ser atendido en una lengua no obliga a que <strong>todas</strong> las plazas exijan ese perfil.</p>`,
  servicesTitle: 'Defensa en todo el ciclo del empleo público.',
  services: [
    { t: 'Impugnación de convocatorias', d: 'Recurso de bases y convocatorias de oposición o concurso que vulneran la igualdad, el mérito o la capacidad.' },
    { t: 'Requisitos lingüísticos', d: 'Defensa frente a perfiles de euskera exigidos de forma desproporcionada o sin la cobertura legal necesaria.' },
    { t: 'Procesos de estabilización', d: 'Asesoramiento a interinos y temporales en los procesos de consolidación y estabilización del empleo.' },
    { t: 'Concursos de traslados y méritos', d: 'Impugnación de baremos arbitrarios y de valoraciones de méritos sin motivación.' },
    { t: 'Carrera y promoción', d: 'Discriminación en el ascenso y en la carrera administrativa, incluida la lingüística.' },
    { t: 'Régimen disciplinario', d: 'Defensa en expedientes disciplinarios a empleados públicos.' },
  ],
  whyTitle: 'Aplicar la ley. Nada más, y nada menos.',
  whyBody: `<p>No se trata de estar a favor o en contra de una lengua, sino de respetar la <strong>jerarquía normativa</strong> y los derechos fundamentales: la Constitución, el Estatuto, la normativa de empleo público y los decretos que regulan los perfiles. Cuando se incumplen, lo recurro.</p>
  <p>Es un trabajo que ha tenido eco —incluso amparo unánime del Colegio de Abogados de Gipuzkoa frente al acoso recibido— pero el principio es simple: ninguna persona debe quedarse sin trabajo público por una exigencia ilegal.</p>`,
  badgeNum: 'Igualdad', badgeLabel: 'art. 14 de la Constitución',
  faqs: [
    { q: 'Soy interino desde hace años y ahora me exigen euskera para estabilizar mi plaza. ¿Qué puedo hacer?', a: 'Es uno de los casos más frecuentes. Hay que analizar si el perfil exigido tiene cobertura legal para ese puesto concreto y si rompe la igualdad. En numerosos supuestos los tribunales han dado la razón al trabajador. Conviene revisar tu situación cuanto antes por los plazos.' },
    { q: '¿Estar en contra de un requisito de euskera es estar en contra del euskera?', a: 'No. Se trata de que la exigencia se ajuste a la ley y a los derechos fundamentales. De hecho, en algún caso el análisis ha revelado que faltaban plazas perfiladas que deberían estarlo. El criterio siempre es la legalidad y la no discriminación.' },
    { q: '¿Qué probabilidades hay de anular una convocatoria?', a: 'Depende del caso, pero existe jurisprudencia consolidada del TSJPV y del Tribunal Supremo en materia de igualdad y perfiles lingüísticos. En la primera consulta valoro el fundamento real de tu reclamación, sin generar falsas expectativas.' },
    { q: '¿Puedo reclamar si me han penalizado en un concurso de méritos?', a: 'Sí, especialmente cuando la valoración de méritos no está motivada o el baremo se ha aplicado de forma arbitraria. El Tribunal Supremo exige que el mérito se razone, no que simplemente se puntúe.' },
  ],
  ctaTitle: '¿Una oposición o tu plaza están en juego por un requisito lingüístico?', ctaText: 'Cuéntame tu caso. Analizo si la convocatoria respeta tu derecho a la igualdad y qué recorrido tiene tu reclamación.',
});

/* ====================== III · TRÁFICO ====================== */
export const trafico = buildPractice({
  id: 'accidentes-trafico', crumb: 'Accidentes de tráfico',
  title: 'Accidentes de tráfico e indemnizaciones en Irún | López Lera Abogado',
  description: 'Abogado de accidentes de tráfico en Irún. Reclamación de la máxima indemnización por lesiones, secuelas e incapacidad frente a aseguradoras. Especialista en daños personales en Gipuzkoa.',
  keywords: 'abogado accidentes tráfico Irún, indemnización accidente, daños personales Gipuzkoa, reclamar aseguradora, secuelas tráfico, lesiones accidente coche',
  hero: 'road-02-s0POmq_KbSU', label: 'Área III',
  h1: 'Accidentes de tráfico',
  lede: 'Si has sufrido un accidente, mereces la indemnización íntegra que te corresponde. Me enfrento a las aseguradoras para que la cobres.',
  imgs: ['road-04-1jtExSGqIOE', 'road-03-OKkb2btf11E', 'road-01-CH48HIaiT88', 'road-05-CT_8qZeXx78', 'road-06-wG2Scmp7MBc'],
  alts: [
    'Carretera al atardecer, el escenario donde ocurren muchos accidentes de tráfico.',
    'Tráfico en una vía rápida; la reclamación empieza por reconstruir lo sucedido.',
    'Coche en carretera de montaña, símbolo de los desplazamientos cotidianos.',
    'Autovía con vehículos en movimiento.',
    'Carretera abierta que representa la recuperación tras el accidente.',
  ],
  introTitle: 'La indemnización justa, no la que ofrece la aseguradora.',
  introBody: `<p>Tras un accidente, la compañía contraria intentará cerrar el asunto cuanto antes y por el menor importe posible. Mi función es la contraria: documentar todas tus lesiones y secuelas, valorarlas conforme al <strong>baremo</strong> legal y reclamar la indemnización completa.</p>
  <p>Te acompaño durante todo el proceso médico-legal, coordinando los informes periciales que acreditan el alcance real del daño.</p>`,
  servicesTitle: 'Reclamación integral de daños personales.',
  services: [
    { t: 'Lesiones y secuelas', d: 'Valoración conforme al baremo de tráfico de todas las consecuencias físicas y psíquicas del accidente.' },
    { t: 'Incapacidad temporal y permanente', d: 'Reclamación por los días de baja y por la pérdida de capacidad, laboral o personal.' },
    { t: 'Negociación con aseguradoras', d: 'Defensa frente a ofertas insuficientes y reclamación extrajudicial cuando es posible.' },
    { t: 'Vía judicial', d: 'Si no hay acuerdo justo, demandamos para que un juez fije la indemnización correcta.' },
    { t: 'Atropellos y accidentes como peatón o ciclista', d: 'Defensa de los usuarios más vulnerables de la vía.' },
    { t: 'Fallecimiento', d: 'Reclamación de la indemnización que corresponde a los familiares y allegados.' },
  ],
  whyTitle: 'No cobras nada hasta que tú cobras.',
  whyBody: `<p>Sé que tras un accidente lo último que necesitas es preocuparte por los honorarios. Por eso trabajo estos asuntos de forma que mi interés esté alineado con el tuyo: <strong>cuanto mejor sea tu indemnización, mejor para ambos</strong>.</p>
  <p>Me ocupo de la parte jurídica y pericial para que tú puedas centrarte en lo único importante: recuperarte.</p>`,
  badgeNum: 'Baremo', badgeLabel: 'la indemnización que te corresponde',
  faqs: [
    { q: '¿Cuánto me corresponde por mi accidente?', a: 'Depende de tus lesiones, los días de curación, las secuelas resultantes y su impacto. Todo se valora conforme al baremo legal de tráfico. Tras revisar tu parte médico puedo darte una estimación realista.' },
    { q: '¿Cuánto cuesta reclamar?', a: 'Estos asuntos suelen plantearse de modo que no asumas costes por adelantado: la minuta se vincula al resultado obtenido. Lo concretamos con total transparencia en la primera consulta.' },
    { q: 'La aseguradora ya me ha hecho una oferta. ¿La acepto?', a: 'Antes de firmar nada, conviene revisarla. Las primeras ofertas suelen quedarse cortas frente a lo que marca el baremo, sobre todo cuando hay secuelas. Una vez firmas el finiquito, es muy difícil reclamar más.' },
    { q: '¿Cuánto tiempo tengo para reclamar?', a: 'El plazo general es de un año desde la estabilización de las lesiones (alta médica), aunque conviene actuar cuanto antes para preservar la prueba. No lo dejes pasar.' },
  ],
  ctaTitle: '¿Has tenido un accidente? Antes de firmar con la aseguradora, llámame.', ctaText: 'Reviso tu caso sin compromiso y te digo qué indemnización te corresponde realmente.',
});

/* ====================== IV · PENAL ====================== */
export const penal = buildPractice({
  id: 'derecho-penal', crumb: 'Derecho penal',
  title: 'Abogado penalista en Irún | Defensa penal — López Lera Abogado',
  description: 'Abogado penalista en Irún. Defensa rigurosa e independiente desde la detención hasta el juicio: delitos contra la seguridad vial, lesiones, delitos económicos y más, en Gipuzkoa.',
  keywords: 'abogado penalista Irún, defensa penal Gipuzkoa, abogado detención, juicio penal, delito seguridad vial, asistencia al detenido',
  hero: 'pen-05-wB9iWZKwljw', label: 'Área IV',
  h1: 'Derecho penal',
  lede: 'Ante un proceso penal, todo está en juego. Una defensa firme, técnica e independiente, desde el primer minuto.',
  imgs: ['pen-02-OQMZwNd3ThU', 'books-02-cJukAhcqqLE', 'pen-04-GJao3ZTX9gU', 'books-03-0tbVzqmhu1g', 'pen-03-y02jEX_B0O0'],
  alts: [
    'Pluma estilográfica sobre documentos, la preparación minuciosa de la defensa.',
    'Códigos y manuales de derecho penal en la estantería del despacho.',
    'Firma de un escrito de defensa.',
    'Tomos jurídicos abiertos durante el estudio de un caso.',
    'Acta y bolígrafo, el detalle procesal que puede cambiar un juicio.',
  ],
  introTitle: 'Tu derecho a un proceso justo, sin concesiones.',
  introBody: `<p>El proceso penal es el que más afecta a tu vida: tu libertad, tu honor y tu futuro. Cada garantía cuenta, desde la <strong>asistencia al detenido</strong> hasta la última instancia. Una defensa eficaz empieza por el control riguroso del procedimiento y de la prueba.</p>
  <p>Asumo la defensa con independencia y discreción, explicándote en cada momento qué ocurre y qué opciones tienes.</p>`,
  servicesTitle: 'Defensa penal en cada fase del proceso.',
  services: [
    { t: 'Asistencia al detenido', d: 'Presencia desde la detención, garantizando el respeto a tus derechos en sede policial y judicial.' },
    { t: 'Delitos contra la seguridad vial', d: 'Conducción bajo influencia, sin permiso, negativa a las pruebas y quebrantamiento de condena.' },
    { t: 'Lesiones y delitos contra las personas', d: 'Defensa y acusación particular en delitos de lesiones y similares.' },
    { t: 'Delitos económicos', d: 'Estafas, apropiación indebida y delitos patrimoniales.' },
    { t: 'Delitos contra la Administración', d: 'Defensa en el ámbito donde el derecho penal y el administrativo se cruzan.' },
    { t: 'Acusación particular', d: 'Representación de la víctima para que se haga justicia y se repare el daño.' },
  ],
  whyTitle: 'Garantías, prueba y control del procedimiento.',
  whyBody: `<p>Muchos casos se ganan en los detalles: una notificación defectuosa, una prueba mal practicada, un tipo penal que no encaja. Mi formación —incluido el Diploma Superior en Criminología— me permite analizar el caso con profundidad técnica.</p>
  <p>La abogacía es libre e independiente. Defiendo el interés de quien confía en mí con todos los medios que la ley pone a su alcance.</p>`,
  badgeNum: 'Criminología', badgeLabel: 'rigor técnico en la defensa',
  faqs: [
    { q: 'Me van a tomar declaración. ¿Necesito abogado desde el principio?', a: 'Sí, rotundamente. La asistencia letrada desde el primer momento —incluida la detención— es clave para preservar tus derechos y evitar errores que después condicionan todo el proceso.' },
    { q: '¿Es delito conducir sin haber hecho el curso de recuperación del permiso?', a: 'La respuesta jurídica es matizada y ha sido objeto de pronunciamientos del Tribunal Supremo. Cada caso debe analizarse con detalle, porque no toda conducta reprochable administrativamente constituye delito.' },
    { q: '¿Atiende casos urgentes de detención?', a: 'Sí. Ante una detención, el tiempo es decisivo. Contacta lo antes posible para organizar la asistencia y la estrategia de defensa.' },
    { q: '¿Puedo personarme como acusación si soy la víctima?', a: 'Sí. Como acusación particular puedes intervenir activamente en el proceso para que se depuren responsabilidades y se repare el daño sufrido.' },
  ],
  ctaTitle: '¿Te enfrentas a un proceso penal o a una detención?', ctaText: 'No declares sin asesoramiento. Contacta cuanto antes y organizamos tu defensa.',
});

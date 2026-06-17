import { pageHero, media } from '../ui.mjs';
import { SITE } from '../partials.mjs';
import { breadcrumbSchema } from '../head.mjs';

// shared small image band so legal pages aren't visually bare
function legalBand(imgs) {
  return `
  <section class="section--tight" style="background:var(--paper-2)">
    <div class="wrap wrap--wide">
      <div class="grid-3" data-reveal-group>
        ${imgs.map((im) => media(im[0], im[1], { ratio: '4/3', hover: true, sizes: '(max-width:620px) 100vw, 33vw' })).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function legalPage(id, crumb, title, desc, label, h1, bodyHtml, bandImgs) {
  return {
    id, path: `${id}.html`, altPath: `${id}.html`,
    title, description: desc,
    keywords: '',
    preloadImg: 'assets/img/photos/columns-03-9jNcTRncjgM.webp',
    schemas: [breadcrumbSchema([{ name: 'Inicio', href: '' }, { name: crumb, href: `${id}.html` }])],
    body: `
<main id="main">
  ${pageHero({
      bg: 'columns-03-9jNcTRncjgM',
      crumbs: [{ name: 'Inicio', href: 'index.html' }, { name: crumb }],
      label, title: h1,
    })}
  <section class="section">
    <div class="wrap wrap--text">
      <div class="prose flow-lg">${bodyHtml}</div>
    </div>
  </section>
  ${legalBand(bandImgs)}
</main>`,
  };
}

const updated = 'Última actualización: junio de 2026.';

/* ---------------- AVISO LEGAL ---------------- */
export const aviso = legalPage(
  'aviso-legal', 'Aviso legal',
  'Aviso legal | López Lera Abogado',
  'Aviso legal e información general del sitio web de López Lera Abogado, conforme a la LSSI-CE.',
  'Información legal', 'Aviso legal',
  `
  <p>${updated}</p>
  <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos de información general de este sitio web.</p>

  <h2>1. Titular del sitio web</h2>
  <ul>
    <li><strong>Titular:</strong> ${SITE.legalName} (en adelante, «el Titular»).</li>
    <li><strong>Actividad:</strong> ejercicio de la abogacía.</li>
    <li><strong>Domicilio profesional:</strong> ${SITE.city} (${SITE.region}), España.</li>
    <li><strong>Correo electrónico:</strong> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></li>
    <li><strong>Teléfono:</strong> <a class="link" href="tel:${SITE.phone}">${SITE.phoneHuman}</a></li>
    <li><strong>Colegiación:</strong> Ilustre Colegio de la Abogacía de Gipuzkoa.</li>
  </ul>
  <p>Los datos de colegiación y número de colegiado podrán completarse a requerimiento del usuario o conforme a la normativa aplicable.</p>

  <h2>2. Objeto</h2>
  <p>El presente sitio web tiene por finalidad ofrecer información sobre los servicios jurídicos prestados por el Titular y facilitar el contacto con personas interesadas. El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación de las condiciones recogidas en este Aviso legal.</p>

  <h2>3. Condiciones de uso</h2>
  <p>El usuario se compromete a hacer un uso adecuado de los contenidos del sitio web y a no emplearlos para incurrir en actividades ilícitas, contrarias a la buena fe o al orden público. La información de carácter jurídico contenida en este sitio tiene carácter meramente informativo y <strong>no constituye asesoramiento jurídico</strong> ni genera relación profesional alguna entre el Titular y el usuario. Para el estudio de un caso concreto es imprescindible concertar una consulta.</p>

  <h2>4. Propiedad intelectual e industrial</h2>
  <p>Todos los contenidos del sitio web (textos, imágenes, diseño gráfico, código fuente, logotipos, marcas y demás elementos) están protegidos por los derechos de propiedad intelectual e industrial, titularidad del Titular o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa. Las imágenes de carácter ilustrativo pueden proceder de bancos de imágenes con licencia.</p>

  <h2>5. Exclusión de responsabilidad</h2>
  <p>El Titular no se hace responsable de los daños que pudieran derivarse del uso de la información contenida en el sitio, ni de las interrupciones o errores en el acceso. El sitio puede contener enlaces a páginas de terceros, sobre cuyo contenido el Titular no ejerce control alguno ni asume responsabilidad.</p>

  <h2>6. Legislación aplicable y jurisdicción</h2>
  <p>El presente Aviso legal se rige por la legislación española. Para la resolución de cualquier controversia, las partes se someten a los Juzgados y Tribunales que resulten competentes conforme a Derecho.</p>

  <p>Consulta también nuestra <a class="link" href="privacidad.html">Política de privacidad</a> y nuestra <a class="link" href="cookies.html">Política de cookies</a>.</p>`,
  [
    ['books-02-cJukAhcqqLE', 'Manuales y códigos jurídicos en el despacho.'],
    ['columns-05-ZLhiJvB8fxQ', 'Columnata de un edificio institucional.'],
    ['pen-04-GJao3ZTX9gU', 'Firma de un documento jurídico.'],
  ]
);

/* ---------------- PRIVACIDAD ---------------- */
export const privacidad = legalPage(
  'privacidad', 'Política de privacidad',
  'Política de privacidad | López Lera Abogado',
  'Política de privacidad y protección de datos de López Lera Abogado, conforme al RGPD y la LOPDGDD.',
  'Protección de datos', 'Política de privacidad',
  `
  <p>${updated}</p>
  <p>De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa sobre el tratamiento de los datos personales facilitados a través de este sitio web.</p>

  <h2>1. Responsable del tratamiento</h2>
  <ul>
    <li><strong>Responsable:</strong> ${SITE.legalName}</li>
    <li><strong>Domicilio:</strong> ${SITE.city} (${SITE.region}), España</li>
    <li><strong>Correo electrónico:</strong> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></li>
  </ul>

  <h2>2. Finalidades del tratamiento</h2>
  <ul>
    <li>Atender las consultas y solicitudes de información remitidas a través del formulario de contacto, el correo electrónico o el teléfono.</li>
    <li>Gestionar la relación profesional en caso de contratación de servicios jurídicos.</li>
    <li>Dar cumplimiento a las obligaciones legales aplicables al ejercicio de la abogacía.</li>
  </ul>

  <h2>3. Legitimación</h2>
  <p>La base jurídica del tratamiento es el <strong>consentimiento</strong> del interesado (art. 6.1.a RGPD) al remitir su consulta; la <strong>ejecución de un contrato</strong> o medidas precontractuales (art. 6.1.b) cuando se contraten servicios; y el <strong>cumplimiento de obligaciones legales</strong> (art. 6.1.c) a las que está sujeto el Responsable.</p>

  <h2>4. Conservación de los datos</h2>
  <p>Los datos se conservarán durante el tiempo necesario para atender la consulta y, en su caso, durante la vigencia de la relación profesional y los plazos legales de prescripción de responsabilidades. Posteriormente serán suprimidos o bloqueados conforme a la normativa.</p>

  <h2>5. Destinatarios</h2>
  <p>No se cederán datos a terceros salvo obligación legal. Podrán acceder a los datos los proveedores de servicios necesarios para el funcionamiento del despacho (por ejemplo, alojamiento o correo), que actúan como encargados del tratamiento con las debidas garantías.</p>

  <h2>6. Derechos del interesado</h2>
  <p>Puedes ejercer tus derechos de <strong>acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad</strong>, así como retirar el consentimiento prestado, dirigiéndote por escrito a <a class="link" href="mailto:${SITE.email}">${SITE.email}</a>, acreditando tu identidad. Asimismo, tienes derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos</strong> (<a class="link" href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>) si consideras que el tratamiento no se ajusta a la normativa.</p>

  <h2>7. Seguridad</h2>
  <p>El Responsable adopta las medidas técnicas y organizativas apropiadas para garantizar la seguridad de los datos personales y evitar su alteración, pérdida, tratamiento o acceso no autorizado.</p>

  <h2>8. Veracidad de los datos</h2>
  <p>El usuario garantiza que los datos facilitados son veraces y se compromete a comunicar cualquier modificación de los mismos.</p>

  <p>Consulta también nuestro <a class="link" href="aviso-legal.html">Aviso legal</a> y la <a class="link" href="cookies.html">Política de cookies</a>.</p>`,
  [
    ['pen-03-y02jEX_B0O0', 'Documentación y firma sobre la mesa del despacho.'],
    ['court-06-52LVSjj7voc', 'Espacio institucional de la Administración pública.'],
    ['portrait-03-Mum-4dB0VsE', 'El abogado, responsable del tratamiento de tus datos.'],
  ]
);

/* ---------------- COOKIES ---------------- */
export const cookies = {
  ...legalPage(
    'cookies', 'Política de cookies',
    'Política de cookies | López Lera Abogado',
    'Política de cookies de López Lera Abogado: qué cookies utilizamos y cómo gestionar tus preferencias.',
    'Cookies', 'Política de cookies',
    `
  <p>${updated}</p>
  <p>Este sitio web utiliza cookies para garantizar su correcto funcionamiento y, previo consentimiento, para fines analíticos. A continuación se explica qué son, cuáles utilizamos y cómo gestionarlas, conforme al artículo 22.2 de la LSSI-CE y a la guía de la Agencia Española de Protección de Datos.</p>

  <h2>1. ¿Qué son las cookies?</h2>
  <p>Una cookie es un pequeño archivo de texto que un sitio web almacena en tu navegador o dispositivo cuando lo visitas. Permite recordar información sobre tu visita, como tus preferencias.</p>

  <h2>2. Cookies que utilizamos</h2>
  <p>Por defecto, este sitio solo utiliza <strong>cookies técnicas y de almacenamiento local estrictamente necesarias</strong> para recordar tu decisión sobre las cookies y para el funcionamiento básico de la web (por ejemplo, no volver a mostrarte el aviso de cookies o la pantalla de carga). Estas no requieren consentimiento.</p>
  <ul>
    <li><strong>ll_cookie_consent</strong> — almacenamiento local. Guarda tu elección sobre las cookies. Caducidad: 180 días.</li>
    <li><strong>ll_seen / ll_lang_checked</strong> — almacenamiento de sesión. Controlan la pantalla de bienvenida y la detección de idioma. Caducan al cerrar el navegador.</li>
  </ul>
  <p>En caso de incorporar en el futuro cookies analíticas o de terceros (por ejemplo, estadísticas de uso), solo se instalarán <strong>tras obtener tu consentimiento</strong> y se detallarán en esta política.</p>

  <h2>3. Gestión de tus preferencias</h2>
  <p>Puedes aceptar o rechazar las cookies no necesarias desde el aviso que aparece al acceder al sitio. También puedes cambiar tu decisión en cualquier momento:</p>
  <p><button class="btn" type="button" onclick="window.LLCookies&&window.LLCookies.reset()">Volver a abrir preferencias de cookies</button></p>
  <p>Además, puedes configurar tu navegador para bloquear o eliminar las cookies. Consulta la ayuda de tu navegador: Chrome, Firefox, Safari, Edge u Opera.</p>

  <h2>4. Actualizaciones</h2>
  <p>Esta política puede actualizarse para adaptarse a cambios normativos o técnicos. Te recomendamos revisarla periódicamente.</p>

  <p>Consulta también nuestro <a class="link" href="aviso-legal.html">Aviso legal</a> y nuestra <a class="link" href="privacidad.html">Política de privacidad</a>.</p>`,
    [
      ['books-03-0tbVzqmhu1g', 'Estantería de tomos jurídicos del despacho.'],
      ['pen-05-wB9iWZKwljw', 'Pluma y documento, símbolo del rigor documental.'],
      ['justice-02-DZpc4UY8ZtY', 'Balanza de la justicia, emblema del despacho.'],
    ]
  ),
};

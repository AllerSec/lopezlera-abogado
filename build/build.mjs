// Static site builder — assembles final HTML pages at repo root.
// No runtime dependencies; pure string templating. Run: node build/build.mjs
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { header, footer, loader, cookie } from './partials.mjs';
import { head } from './head.mjs';

import { home } from './pages/home.mjs';
import { areas } from './pages/areas.mjs';
import { sobreMi } from './pages/sobre-mi.mjs';
import { casos } from './pages/casos.mjs';
import { contacto } from './pages/contacto.mjs';
import { admin, funcion, trafico, penal } from './pages/practice.mjs';
import { aviso, privacidad, cookies } from './pages/legal.mjs';
import { notFound } from './pages/404.mjs';
import { writeSeo } from './seo.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const PAGES = [home, areas, sobreMi, casos, contacto, admin, funcion, trafico, penal, aviso, privacidad, cookies, notFound];

function render(page) {
  return [
    head(page),
    '<body>',
    '<a class="skip-link" href="#main">Saltar al contenido</a>',
    loader(),
    header(page.id),
    page.body,
    footer(),
    cookie(),
    '</body>',
    '</html>',
    '',
  ].join('\n');
}

let n = 0;
for (const page of PAGES) {
  const html = render(page);
  const out = join(ROOT, page.path);
  await writeFile(out, html, 'utf8');
  n++;
  process.stdout.write(`  ✓ ${page.path}  (${(html.length / 1024).toFixed(1)} KB)\n`);
}

await writeSeo(PAGES);
await writeFile(join(ROOT, '.nojekyll'), '', 'utf8'); // GitHub Pages: skip Jekyll

console.log(`\nBuilt ${n} pages + SEO files.`);

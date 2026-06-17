// Generates sitemap.xml + site.webmanifest from the page list. Run via build.mjs.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE } from './partials.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const PRIORITY = { 'index.html': '1.0', 'areas.html': '0.9', 'contacto.html': '0.9' };

export async function writeSeo(pages) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .filter((p) => p.id !== '404')
    .map((p) => {
      const loc = SITE.domain + '/' + p.altPath;
      const pr = PRIORITY[p.path] || (p.id.includes('-') && !p.path.startsWith('aviso') ? '0.8' : '0.6');
      const cf = p.path === 'index.html' ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${cf}</changefreq>\n    <priority>${pr}</priority>\n  </url>`;
    }).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  await writeFile(join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

  const manifest = {
    name: SITE.name,
    short_name: 'López Lera',
    description: 'Abogado en Irún: derecho administrativo, función pública, tráfico y penal.',
    lang: 'es',
    start_url: '/index.html',
    scope: '/',
    display: 'standalone',
    background_color: '#fafafa',
    theme_color: '#15161a',
    icons: [
      { src: 'assets/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: 'assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: 'assets/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  await writeFile(join(ROOT, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log('  ✓ sitemap.xml + site.webmanifest');
}

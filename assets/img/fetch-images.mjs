// Download verified Unsplash photos via the stable /download endpoint,
// validate they are real JPEGs, then hand off to a Python step for WebP.
// Run: node assets/img/fetch-images.mjs
import { writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const ROOT = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

// theme -> ordered candidate short IDs (more than needed; we keep the first that work)
const THEMES = {
  justice:  ['LO3oGuDSCns','yCdPU73kGSc','DZpc4UY8ZtY','T1BGrF77qZE','f_yedZMp0eE','gYbOFTwcJx4','hEIEbVSNP8w','pWhx6q22d_I'],
  books:    ['BehHTDB82lY','IHQHXj3jv6E','cJukAhcqqLE','0tbVzqmhu1g'],
  court:    ['82_FMh5PHfA','_JEiyOfC2y8','gW4y6IPZV2A','0LUqdizULdY','TVMKiNPHZTE','8nwM0TyXs7I','ICXMkhRdquA','glos4brEbKo','eihaeqdpN84','52LVSjj7voc'],
  pen:      ['JV7oxKXoy80','doplSDELX7E','OQMZwNd3ThU','y02jEX_B0O0','F0OaiIZLrFo','GJao3ZTX9gU','8XddFc6NkBY','kFshpy8OjPo','wB9iWZKwljw'],
  road:     ['tiTwWQ97dcA','CH48HIaiT88','s0POmq_KbSU','OKkb2btf11E','dDl-SSd2TbE','1jtExSGqIOE','dkK0sopixrA','CT_8qZeXx78','iwY4JMQGLis','wG2Scmp7MBc'],
  office:   ['K2u3eaDk4vo','iPheGw7_UaI','dPZZeIgKi1A','Jf0MbUZkLlM','lXUatG8ukOg','QU_HXG_F_z0'],
};

const RAW = `${ROOT}/_raw`;
await mkdir(RAW, { recursive: true });

function dl(id, w = 1920) {
  const url = `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
  try {
    const buf = execFileSync('curl', ['-sL', '-A', UA, '--max-time', '40', url],
      { maxBuffer: 1024 * 1024 * 64, encoding: 'buffer' });
    // JPEG magic FF D8 FF, or PNG 89 50; size sanity > 12KB
    const okJpg = buf[0] === 0xFF && buf[1] === 0xD8;
    const okPng = buf[0] === 0x89 && buf[1] === 0x50;
    if ((okJpg || okPng) && buf.length > 12000) return { buf, ext: okPng ? 'png' : 'jpg' };
  } catch (e) {}
  return null;
}

const manifest = {};
for (const [theme, ids] of Object.entries(THEMES)) {
  manifest[theme] = [];
  let i = 0;
  for (const id of ids) {
    const r = dl(id);
    if (!r) { process.stdout.write(`  ✗ ${theme}/${id}\n`); continue; }
    i++;
    const name = `${theme}-${String(i).padStart(2, '0')}-${id}.${r.ext}`;
    await writeFile(`${RAW}/${name}`, r.buf);
    manifest[theme].push(name);
    process.stdout.write(`  ✓ ${name} (${(r.buf.length/1024).toFixed(0)} KB)\n`);
  }
}
await writeFile(`${RAW}/manifest.json`, JSON.stringify(manifest, null, 2));
const total = Object.values(manifest).flat().length;
console.log(`\nDownloaded ${total} images across ${Object.keys(manifest).length} themes.`);

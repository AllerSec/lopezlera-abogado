import { writeFile, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const ROOT = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const RAW = `${ROOT}/_raw`;

const THEMES = {
  portrait: ['8ONRwVxk6h4','pAtA8xe_iVM','WMD64tMfc4k','Mum-4dB0VsE','TMTJ4L-IW0k','h5cd51KXmRQ','JQ2D4I-2eyw','qIZNyuZe638'],
  meeting:  ['FB7ex37xAow','_XeQ8XEWb4Q','NzIV4vOBA7s','n95VMLxqM2I','0obnu1Zvw6Y','qFSQFSmfZkA','4mEyvORkbN0','idDvA4jPBO8'],
  basque:   ['pQ9VX_3rEdg','_E-BX8gd6TM','sKjBRrt90ag','-pmswhkcyi8','GBsjws-Feu0','mGea3elePmI','Oc2hK0o4Fuk','keVf6lWG8-g'],
  columns:  ['pP21nPWR7Dk','qF6C1UDXyN0','tveboMtwZ9c','E3EwIetG9_A','4lB7DPweKFM','9jNcTRncjgM','hnkivThmuyQ','ZLhiJvB8fxQ'],
};
function dl(id, w = 1920) {
  const url = `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
  try {
    const buf = execFileSync('curl', ['-sL','-A',UA,'--max-time','40',url], { maxBuffer: 1<<26, encoding: 'buffer' });
    const okJpg = buf[0]===0xFF&&buf[1]===0xD8, okPng = buf[0]===0x89&&buf[1]===0x50;
    if ((okJpg||okPng)&&buf.length>12000) return { buf, ext: okPng?'png':'jpg' };
  } catch {}
  return null;
}
const manifest = JSON.parse(await readFile(`${RAW}/manifest.json`,'utf8'));
for (const [theme, ids] of Object.entries(THEMES)) {
  manifest[theme] = []; let i=0;
  for (const id of ids) {
    const r = dl(id);
    if (!r) { process.stdout.write(`  ✗ ${theme}/${id}\n`); continue; }
    i++; const name = `${theme}-${String(i).padStart(2,'0')}-${id}.${r.ext}`;
    await writeFile(`${RAW}/${name}`, r.buf); manifest[theme].push(name);
    process.stdout.write(`  ✓ ${name} (${(r.buf.length/1024).toFixed(0)} KB)\n`);
    if (i>=5) break;
  }
}
await writeFile(`${RAW}/manifest.json`, JSON.stringify(manifest,null,2));
console.log(`\nTotal now: ${Object.values(manifest).flat().length} images.`);

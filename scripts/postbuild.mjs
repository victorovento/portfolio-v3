// Runs after `ng build` on the static output in dist/portfolio/browser:
//  - copies the prerendered 404 page to /404.html (what static hosts serve
//    for unknown URLs)
//  - appends a Netlify 404 rule per language folder to _redirects, so unknown
//    URLs under /es/ get the Spanish 404 page, and so on
//  - writes sitemap.xml from the pages that were actually prerendered
import { appendFile, copyFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE = 'https://victorvento.net';
const DIST = new URL('../dist/portfolio/browser/', import.meta.url).pathname;

await copyFile(join(DIST, '404/index.html'), join(DIST, '404.html'));

const langDirs = [];
for (const entry of await readdir(DIST, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  try {
    await stat(join(DIST, entry.name, '404/index.html'));
    langDirs.push(entry.name);
  } catch {}
}
await appendFile(
  join(DIST, '_redirects'),
  langDirs.sort().map((l) => `/${l}/*  /${l}/404/index.html  404`).join('\n') + '\n',
);

// Every folder with an index.html is a page (skip the 404 page).
async function pages(dir, prefix = '') {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '404' || entry.name === 'assets' || entry.name.startsWith('.')) continue;
    const sub = join(dir, entry.name);
    try {
      await stat(join(sub, 'index.html'));
      out.push(`${prefix}/${entry.name}`);
    } catch {}
    out.push(...(await pages(sub, `${prefix}/${entry.name}`)));
  }
  return out;
}

const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...(await pages(DIST)).sort()];
await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u + "/"}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`,
);
console.log(`postbuild: 404.html, ${langDirs.length} language 404 rules, sitemap.xml (${urls.length} pages)`);

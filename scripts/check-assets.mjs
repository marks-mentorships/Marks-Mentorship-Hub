// Checks that every local file the pages point at (src, srcset, href, preview images) exists.
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const missing = [];
const root = new URL('../', import.meta.url);
const subpages = ['proof', 'projects', 'work', 'built', 'posts', 'about'].map((p) => `${p}/index.html`);
const tracks = readdirSync(new URL('for/', root)).map((t) => `for/${t}/index.html`);
for (const page of ['index.html', '404.html', 'quiz.html', ...subpages, ...tracks]) {
  const html = readFileSync(new URL('../' + page, import.meta.url), 'utf8');
  // same-site paths: relative assets/ links (from the root in 404.html), and the absolute URLs in og:image and twitter:image
  for (const [, path] of html.matchAll(/(?:(?:src|srcset|href)="(?:\/|(?:\.\.\/)*)(?=assets\/)|:image" content="https:\/\/markmentorship\.com\/)([^"\s?#]+)/g)) {
    if (!existsSync(new URL('../' + path, import.meta.url))) missing.push(page + ': ' + path);
  }
}
if (missing.length) {
  console.error('missing files:\n' + missing.join('\n'));
  process.exit(1);
}
console.log('ok: every local asset exists');

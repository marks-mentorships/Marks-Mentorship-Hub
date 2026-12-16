// Checks that every local file the site pages point at (src, srcset, href) exists.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url);
const pages = ['index.html', 'quiz.html', '404.html'];
for (const track of readdirSync(new URL('for', root))) {
  pages.push(join('for', track, 'index.html'));
}

const missing = [];
for (const page of pages) {
  const html = readFileSync(new URL(page, root), 'utf8');
  // track pages use ../../assets/...; home uses assets/...
  for (const [, path] of html.matchAll(/(?:src|srcset|href)="(?:\.\.\/)*?(assets\/[^"\s?#]+)/g)) {
    if (!existsSync(new URL(path, root))) missing.push(page + ': ' + path);
  }
}
if (missing.length) {
  console.error('missing files:\n' + missing.join('\n'));
  process.exit(1);
}
console.log('ok: every local asset exists across ' + pages.length + ' pages');

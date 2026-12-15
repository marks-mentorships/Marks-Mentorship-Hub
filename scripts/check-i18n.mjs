// Checks that every data-i18n key in the site HTML exists in assets/vi.js, and the reverse.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url);
const pages = ['index.html', 'quiz.html'];
for (const track of readdirSync(new URL('for', root))) {
  pages.push(join('for', track, 'index.html'));
}
const html = pages.map(f => readFileSync(new URL(f, root), 'utf8')).join('\n');
const viSrc = readFileSync(new URL('assets/vi.js', root), 'utf8');

const htmlKeys = new Set([...html.matchAll(/data-i18n(?:-placeholder|-aria|-prefix)?="([^"]+)"/g)].map(m => m[1]));
const viKeys = new Set([...viSrc.matchAll(/'([^']+)':/g)].map(m => m[1]));

const missing = [...htmlKeys].filter(k => !viKeys.has(k));
const orphans = [...viKeys].filter(k => !htmlKeys.has(k));

if (missing.length) console.error('missing in vi.js:', missing.join(', '));
if (orphans.length) console.error('in vi.js but not in site HTML:', orphans.join(', '));
if (missing.length || orphans.length) process.exit(1);
console.log(`ok: ${htmlKeys.size} keys match across ${pages.length} pages`);

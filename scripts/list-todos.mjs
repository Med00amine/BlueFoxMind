// Lists every TODO(amine) and placeholder left in the project: `npm run todos`
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git']);
const PATTERN = /TODO\(amine\)|PRICE_TBD|FORM_ENDPOINT_TBD|EDUCATION_TBD|DOMAIN_HERE/;
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(astro|ts|mjs|md|mdx|yml|yaml|txt|json|css|conf)$|Dockerfile$/.test(name) && !p.endsWith('list-todos.mjs')) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (PATTERN.test(line)) hits.push(`${relative(ROOT, p)}:${i + 1}  ${line.trim()}`);
      });
    }
  }
}
walk(ROOT);
console.log(hits.join('\n') || 'Nothing left to fill in.');
console.log(`\n${hits.length} item(s).`);

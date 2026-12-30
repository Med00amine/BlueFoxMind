// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Last step of the build, on the finished pages in dist/.
 *
 * 1. Notes written as HTML comments (TODO and the like) are for us: they are removed before publishing.
 * 2. French typography, in dist/fr. French puts a space before ? ! : ; and inside « ». That space must not break,
 *    or the sign lands alone on the next line. The texts in the repo keep ordinary spaces (easy to type and to
 *    edit); they are swapped here, in visible text and in the attributes that visitors see or hear, never in
 *    scripts, styles or addresses.
 * 3. Cloudflare replaces email addresses with a script that reveals them. Without that script a visitor would read
 *    "[email protected]" and the link would lead to an error page. Its own marks around each email link prevent this.
 */
const NB = '\u00a0';
const PARTS = /(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<!--[\s\S]*?-->|<[^>]+>)/;
const READ = /(\s(?:alt|aria-label|title|placeholder|data-(?:won|lost|yes|no|sent|error|idle|busy|text|say|label-play|label-pause))=")([^"]*)"/g;

/** @param {string} html */
export const withoutNotes = (html) => html.split(PARTS).filter((part) => !part.startsWith('<!--')).join('');

/** @param {string} s */
export const frenchSpaces = (s) => s
  .replace(/ ([?!:;»%])/g, `${NB}$1`)
  .replace(/« /g, `«${NB}`)
  .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NB}`);

/** @param {string} html */
export const frenchPage = (html) => html
  .split(PARTS)
  .map((part) => {
    if (!part.startsWith('<')) return frenchSpaces(part);
    if (/^<(script|style|pre|code|!)/.test(part)) return part;
    return part.replace(READ, (_, name, value) => `${name}${frenchSpaces(value)}"`);
  })
  .join('');

/** @param {string} html */
export const openEmail = (html) => html.replace(/<a\b[^>]*\bhref="mailto:[^>]*>[\s\S]*?<\/a>/g, '<!--email_off-->$&<!--/email_off-->');

/** @param {string} dir @returns {Promise<string[]>} */
async function pages(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const lists = await Promise.all(entries.map((e) => (e.isDirectory() ? pages(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [])));
  return lists.flat();
}

export default function finishPages() {
  return {
    name: 'finish-pages',
    hooks: {
      /** @param {{ dir: URL, logger: { info(message: string): void } }} options */
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await pages(root);
        let french = 0;
        await Promise.all(files.map(async (f) => {
          let html = withoutNotes(await readFile(f, 'utf8'));
          if (relative(root, f).startsWith(`fr${sep}`)) { html = frenchPage(html); french++; }
          await writeFile(f, openEmail(html));
        }));
        logger.info(`${files.length} pages without notes, ${french} with French spacing`);
      },
    },
  };
}

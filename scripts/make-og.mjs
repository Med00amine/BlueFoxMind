// Draws the pictures shown when a link to the site is shared, and the phone icon: `npm run og`
//   src/assets/share/en.png and fr.png (1200×630), and public/apple-touch-icon.png
//
// The share pictures use the site's own typeface, so they are laid out as a small web page and
// photographed with an installed Chrome or Edge. Set CHROME_PATH if neither is found.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = (f) => fileURLToPath(new URL(`../${f}`, import.meta.url));
const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('No Chrome or Edge found. Set CHROME_PATH to its full path.');

const font = readFileSync(root('node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2')).toString('base64');

const fox = (head, cut) => `
  <path d="M4 3 12.6 10.6h6.8L28 3l-1 14.2L16 29 5 17.2 4 3Z" fill="${head}"/>
  <path d="M9.4 17.6 16 29l6.6-11.4L16 21.1l-6.6-3.5Z" fill="${cut}" opacity=".92"/>
  <circle cx="11.6" cy="15.2" r="1.15" fill="${cut}"/><circle cx="20.4" cy="15.2" r="1.15" fill="${cut}"/>`;

// MedStudy AI, 26 real test questions: the right course was found 25 times and missed once.
const tests = Array.from({ length: 26 }, (_, i) => `<i${i === 25 ? ' class="miss"' : ''}></i>`).join('');

const card = ({ lang, size, title, offer, caption }) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
  @font-face { font-family: Site; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 200 800; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { font-family: Site; display: flex; flex-direction: column; background: #1f3fc4; color: #fff; }
  .top { flex: 1; display: flex; flex-direction: column; padding: 44px 72px 38px; }
  .brand { display: flex; align-items: center; gap: 14px; font-size: 38px; font-weight: 700; letter-spacing: -.02em; }
  .brand svg { width: 56px; height: 56px; }
  .brand span { margin-left: auto; font-size: 29px; font-weight: 400; letter-spacing: 0; opacity: .88; }
  h1 { margin-top: auto; font-size: ${size}px; line-height: 1.02; font-weight: 700; letter-spacing: -.035em; white-space: nowrap; }
  .offer { margin-top: 24px; font-size: 34px; line-height: 1.3; opacity: .92; }
  .proof { background: #f6f8fd; color: #0d1530; padding: 34px 72px 36px; }
  .tests { display: flex; justify-content: space-between; }
  .tests i { width: 32px; height: 32px; border-radius: 5px; background: #b9c8f8; }
  .tests .miss { background: #d3281c; }
  .proof p { margin-top: 20px; font-size: 30px; line-height: 1.2; }
</style>
<div class="top">
  <div class="brand"><svg viewBox="0 0 32 32">${fox('#fff', '#1f3fc4')}</svg>BlueFox Mind<span>bluefoxmind.com</span></div>
  <h1>${title}</h1>
  <p class="offer">${offer}</p>
</div>
<div class="proof"><div class="tests">${tests}</div><p>${caption}</p></div></html>`;

const cards = {
  'en.png': card({
    lang: 'en', size: 112,
    title: 'AI that works,<br>and proves it.',
    offer: 'AI tools for companies, with a report of what we checked.',
    caption: 'Each square is one test. The red one is our mistake, and we show it.',
  }),
  'fr.png': card({
    lang: 'fr', size: 102,
    title: 'Une IA qui fonctionne,<br>et qui le prouve.',
    offer: 'Des outils d’IA pour les entreprises, avec un rapport de contrôle.',
    caption: 'Chaque carré est un test. Le rouge est notre erreur, et nous la montrons.',
  }),
};

const work = mkdtempSync(join(tmpdir(), 'bluefox-og-'));
try {
  for (const [name, html] of Object.entries(cards)) {
    const page = join(work, `${name}.html`), shot = join(work, name);
    writeFileSync(page, html);
    execFileSync(browser, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630', `--screenshot=${shot}`, pathToFileURL(page).href,
    ], { stdio: 'ignore', timeout: 60_000 });
    await sharp(readFileSync(shot)).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ palette: true, compressionLevel: 9 }).toFile(root(`src/assets/share/${name}`));
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#1f3fc4"/><g transform="translate(26 24) scale(4)">${fox('#ffffff', '#1f3fc4')}</g>
</svg>`;
await sharp(Buffer.from(icon)).png().toFile(root('public/apple-touch-icon.png'));
console.log('Wrote src/assets/share/en.png, src/assets/share/fr.png and public/apple-touch-icon.png');

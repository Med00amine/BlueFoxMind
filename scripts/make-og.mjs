// Renders public/og.png (1200×630) and public/apple-touch-icon.png from SVG: `npm run og`
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));
const fox = (x, y, s, head = '#8ea6ff', cut = '#090c13') => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M4 3 12.6 10.6h6.8L28 3l-1 14.2L16 29 5 17.2 4 3Z" fill="${head}"/>
    <path d="M9.4 17.6 16 29l6.6-11.4L16 21.1l-6.6-3.5Z" fill="${cut}" opacity=".92"/>
    <circle cx="11.6" cy="15.2" r="1.15" fill="${cut}"/><circle cx="20.4" cy="15.2" r="1.15" fill="${cut}"/>
  </g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="18%" cy="0%" r="80%"><stop offset="0" stop-color="#1b2a66"/><stop offset="1" stop-color="#090c13"/></radialGradient>
    <pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#ffffff" stroke-opacity=".04"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#p)"/>
  ${fox(80, 72, 2.2)}
  <text x="160" y="118" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="34" font-weight="600" fill="#e8ebf1">BlueFox <tspan fill="#9aa3b4" font-weight="500">Mind</tspan></text>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#e8ebf1">AI assistants that</text>
  <text x="80" y="432" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-style="italic" fill="#8ea6ff">cite their sources.</text>
  <text x="80" y="540" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="28" fill="#9aa3b4">Private document AI · ML in production · Speech AI — bluefoxmind.com</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#1e3fb8"/>${fox(26, 24, 4, '#ffffff', '#1e3fb8')}
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('og.png'));
await sharp(Buffer.from(icon)).png().toFile(out('apple-touch-icon.png'));
console.log('Wrote public/og.png and public/apple-touch-icon.png');

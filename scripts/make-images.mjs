// Renders public/og.png and public/apple-touch-icon.png from the built page's hero scooter.
// Run after `pnpm build`: node scripts/make-images.mjs
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const match = html.match(
  /<svg[^>]*aria-label="Hum One electric scooter[^"]*"[^>]*>([\s\S]*?)<\/svg>/,
);
if (!match) throw new Error('Hero scooter SVG not found in dist/index.html');
// librsvg wants plain XML: resolve the paint variable and drop valueless data-* attributes.
const scooter = match[1]
  .replaceAll('var(--body, #2b2c30)', '#2b2c30')
  .replace(/ data-[a-z-]+(="[^"]*")?/g, '')
  .replaceAll('<text', '<text font-family="Helvetica Neue, Helvetica, sans-serif"');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fff"/>
  <rect x="520" y="90" width="760" height="450" rx="225" fill="#f3f3f1"/>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="#18181b">
    <text x="70" y="120" font-size="22" letter-spacing="5" fill="#5c5c63">HUM ONE</text>
    <text x="70" y="230" font-size="78" font-weight="300">RIDE THE</text>
    <text x="70" y="315" font-size="78" font-weight="300">CITY</text>
    <text x="70" y="400" font-size="78" font-weight="700">ON A HUM.</text>
    <rect x="70" y="450" width="90" height="4"/>
    <text x="70" y="520" font-size="26" fill="#5c5c63">Fat-tyre electric scooter, a concept</text>
  </g>
  <svg x="470" y="110" width="720" height="422" viewBox="0 0 820 480">${scooter}</svg>
</svg>`;
await sharp(Buffer.from(og))
  .png()
  .toFile(new URL('../public/og.png', import.meta.url).pathname);

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#18181b"/>
  <path d="M6 16q2.5-7 5 0t5 0 5 0 5 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;
await sharp(Buffer.from(icon))
  .png()
  .toFile(new URL('../public/apple-touch-icon.png', import.meta.url).pathname);
console.log('Wrote public/og.png and public/apple-touch-icon.png');

// Draws the app icons from the IYP monogram in public/favicon.svg (navy square, white letters, red bar).
// Run by hand when the monogram changes:  node scripts/make-icons.mjs
// It is not part of the build. Every size is drawn from the vector at its own size, so the edges are sharp and nothing is scaled up.
//
//   public/icons/icon-192.png, icon-512.png            purpose "any": the mark fills about two thirds of the width.
//   public/icons/maskable-192.png, maskable-512.png    purpose "maskable": the mark sits well inside the middle 80 percent circle
//                                                      that every phone mask keeps (circle, squircle, rounded square).
//   public/apple-touch-icon.png (180)                  for the iPhone Home Screen. Opaque, because iPhones paint transparency black.
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const src = readFileSync('public/favicon.svg', 'utf8');
const mark = [...src.matchAll(/<(path|rect x=)[^>]*\/>/g)].map((m) => m[0]).join('');
if (!mark.includes('<path') || !mark.includes('<rect x=')) throw new Error('public/favicon.svg no longer has the letters and the red bar.');

const NAVY = '#0E2240';
// The mark, measured on the 512 grid: 330 wide, 209.75 tall, centre at x 256, y 263.125.
const CENTRE_Y = 263.125;

function icon(size, scale) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">`
    + `<rect width="512" height="512" fill="${NAVY}"/>`
    + `<g transform="translate(256 256) scale(${scale}) translate(-256 -${CENTRE_Y})">${mark}</g></svg>`;
  return sharp(Buffer.from(svg), { density: 72 }).png({ compressionLevel: 9 });
}

mkdirSync('public/icons', { recursive: true });
const jobs = [
  ['public/icons/icon-192.png', 192, 1],
  ['public/icons/icon-512.png', 512, 1],
  ['public/icons/maskable-192.png', 192, 0.88],
  ['public/icons/maskable-512.png', 512, 0.88],
  ['public/apple-touch-icon.png', 180, 1],
];
for (const [file, size, scale] of jobs) {
  await icon(size, scale).toFile(file);
  console.log(`${file}  ${size}x${size}`);
}

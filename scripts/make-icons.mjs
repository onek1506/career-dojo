// Renders the app icons from one SVG definition: `node scripts/make-icons.mjs`.
// Mark: serif "C" with a small gold square (a rank stripe), on the app background.
// Uses sharp (bundled with Next) and the system font Georgia, so run it on a
// machine that has Georgia (Windows/macOS) and commit the resulting PNGs.
import sharp from 'sharp';

const BG = '#0A0A0B';
const FG = '#F5F5F0';
const GOLD = '#D4AF37';

/** @param {number} scale content scale (1 = full bleed, <1 adds safe padding for maskable icons) */
function svg(scale = 1) {
  const s = 512;
  const c = s / 2;
  const t = (v) => c + (v - c) * scale;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">` +
      `<rect width="${s}" height="${s}" fill="${BG}"/>` +
      `<text x="${t(232)}" y="${t(372)}" text-anchor="middle" font-family="Georgia, serif" font-size="${340 * scale}" fill="${FG}">C</text>` +
      `<rect x="${t(342)}" y="${t(322)}" width="${50 * scale}" height="${50 * scale}" fill="${GOLD}"/>` +
      `</svg>`,
  );
}

const targets = [
  { file: 'public/icon-512.png', size: 512, scale: 1 },
  { file: 'public/icon-192.png', size: 192, scale: 1 },
  { file: 'public/icon-maskable-512.png', size: 512, scale: 0.78 },
  { file: 'public/apple-touch-icon.png', size: 180, scale: 0.9 },
  { file: 'public/favicon-32.png', size: 32, scale: 1 },
  // App Store / native shell (Capacitor): 1024px, no transparency.
  { file: 'assets/app-store-icon-1024.png', size: 1024, scale: 0.9 },
];

import fs from 'node:fs';
fs.mkdirSync('assets', { recursive: true });

for (const { file, size, scale } of targets) {
  await sharp(svg(scale)).resize(size, size).png().toFile(file);
  console.log(`${file} (${size}px)`);
}


/**
 * One-off image optimiser for Wallpaper Sydney.
 * Resizes the original photos (repo root) to a max width and tunes JPEG
 * quality so each output lands around ~500KB, writing clean filenames into
 * assets/img/gallery/. Safe to re-run.
 *
 *   node scripts/optimize-images.cjs
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'img', 'gallery');
const TARGET = 500 * 1024;      // ~500KB
const MAX_WIDTH = 1800;

// Original file -> clean output name (kept in gallery data.js).
const MAP = [
  ['001.jpg', 'wallpaper-01.jpg'],
  ['20220227_121722.jpg', 'wallpaper-02.jpg'],
  ['20220423_082942.jpg', 'wallpaper-03.jpg'],
  ['20220915_141038.jpg', 'wallpaper-04.jpg'],
  ['20221215_074543.jpg', 'wallpaper-05.jpg'],
  ['20230306_094731.jpg', 'wallpaper-06.jpg'],
  ['202401 (113).jpg', 'wallpaper-07.jpg'],
  ['202401 (135).jpg', 'wallpaper-08.jpg'],
  ['202401 (136).jpg', 'wallpaper-09.jpg'],
  ['202401 (141).jpg', 'wallpaper-10.jpg'],
  ['202401 (142).jpg', 'wallpaper-11.jpg'],
  ['202401 (4).JPG', 'wallpaper-12.jpg'],
];

async function encodeToTarget(input, outPath) {
  // Try descending quality until at/under target; keep the last that fits.
  for (const q of [82, 76, 70, 64, 58, 52, 46, 40]) {
    const buf = await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: q, mozjpeg: true, progressive: true })
      .toBuffer();
    if (buf.length <= TARGET || q === 40) {
      fs.writeFileSync(outPath, buf);
      return { q, size: buf.length };
    }
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [src, dest] of MAP) {
    const input = path.join(ROOT, src);
    if (!fs.existsSync(input)) { console.log('SKIP missing', src); continue; }
    const outPath = path.join(OUT, dest);
    const { q, size } = await encodeToTarget(input, outPath);
    console.log(`${dest}  q=${q}  ${(size / 1024).toFixed(0)}KB`);
  }
  console.log('Done.');
})();

// Builds responsive portrait and social-share assets from Vignesh's supplied portrait.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });
const source = sharp('pic.png').rotate();
const metadata = await source.metadata();
if (!metadata.width || !metadata.height) throw new Error('Could not read pic.png');

for (const width of [1100, 720, 420]) {
  await sharp('pic1.png').rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 88 }).toFile(`${OUT}/portrait-${width}.webp`);
}

const portrait = await sharp('pic.png').rotate().resize({ height: 600, fit: 'inside' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    { input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`) },
    { input: portrait, gravity: 'southeast' },
    { input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><text x="72" y="290" font-family="Impact, 'Arial Narrow', sans-serif" font-size="112" fill="#f4f1ec" letter-spacing="3">VIGNESH</text><text x="78" y="348" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#ff3d5a" letter-spacing="12">THE SERIES</text><text x="78" y="410" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="3">JAVA BACKEND DEVELOPER • SPRING BOOT • REST APIs</text></svg>`) },
  ])
  .jpeg({ quality: 86 })
  .toFile(`${OUT}/og-image.jpeg`);
console.log('Vignesh portrait assets built');

// Builds optimized portrait assets from meenal-patro.jpeg in the project root.
// Flood-fills the solid black (#000000) backdrop from the outer edges,
// applies clean 1px alpha feathering in JS, and writes responsive WebP portraits + social share og-image.jpg.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const { data: rgb, info } = await sharp('meenal-patro.jpeg')
  .rotate()
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const total = width * height;

const visited = new Uint8Array(total);
const isBg = new Uint8Array(total);

function isBlackBackdrop(i) {
  const o = i * 3;
  const r = rgb[o], g = rgb[o + 1], b = rgb[o + 2];
  return r <= 12 && g <= 12 && b <= 12;
}

const queue = new Int32Array(total);
let head = 0, tail = 0;

function push(idx) {
  if (!visited[idx] && isBlackBackdrop(idx)) {
    visited[idx] = 1;
    isBg[idx] = 1;
    queue[tail++] = idx;
  }
}

for (let x = 0; x < width; x++) push(x);
for (let y = 0; y < height; y++) {
  push(y * width);
  push(y * width + (width - 1));
}

while (head < tail) {
  const cur = queue[head++];
  const x = cur % width;
  const y = (cur - x) / width;
  if (x > 0) push(cur - 1);
  if (x < width - 1) push(cur + 1);
  if (y > 0) push(cur - width);
  if (y < height - 1) push(cur + width);
}

// Feather 1px boundary in pure JS so channel counts can never mismatch
const alpha = new Uint8Array(total);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = y * width + x;
    if (isBg[i]) {
      alpha[i] = 0;
      continue;
    }
    let bgNeighbors = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && isBg[ny * width + nx]) {
          bgNeighbors++;
        }
      }
    }
    alpha[i] = bgNeighbors === 0 ? 255 : Math.max(40, 255 - bgNeighbors * 35);
  }
}

const rgba = Buffer.alloc(total * 4);
for (let i = 0; i < total; i++) {
  rgba[i * 4] = rgb[i * 3];
  rgba[i * 4 + 1] = rgb[i * 3 + 1];
  rgba[i * 4 + 2] = rgb[i * 3 + 2];
  rgba[i * 4 + 3] = alpha[i];
}

const cutout = await sharp(rgba, { raw: { width, height, channels: 4 } }).png().toBuffer();

for (const w of [1100, 720, 420]) {
  await sharp(cutout).resize({ width: w }).webp({ quality: 86, alphaQuality: 90 }).toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark backdrop
const portrait = await sharp(cutout).resize({ height: 600 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="128" fill="#f4f1ec" letter-spacing="4">MEENAL</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="15" fill="#a7a6ad" letter-spacing="3.5">BCA BATCH TOPPER • 9.60 CGPA • FULL-STACK DEVELOPER</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('images built', width, height);

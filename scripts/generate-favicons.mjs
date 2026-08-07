/* =========================================================
   Генерує PNG-фавікони різних розмірів із SVG,
   apple-touch-icon (180x180) та OG-зображення (1200x630).
   Запуск:  npm run favicons
   ========================================================= */
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

const faviconSvg = readFileSync(join(publicDir, "logisto-favicon.svg"));

// Google рекомендує розмір, кратний 48 (48, 96, 192...), плюс дрібні для вкладок.
const SIZES = [32, 48, 96, 192, 512];

async function makeFavicon(size) {
  const out = join(publicDir, `favicon-${size}x${size}.png`);
  await sharp(faviconSvg, { density: 512 })
    .resize(size, size)
    .png()
    .toFile(out);
  console.log(`✓ favicon-${size}x${size}.png`);
}

/** apple-touch-icon: без прозорості (iOS сам застосовує маску кутів). */
async function makeAppleTouchIcon() {
  const out = join(publicDir, "apple-touch-icon.png");
  await sharp(faviconSvg, { density: 512 })
    .resize(180, 180)
    .flatten({ background: "#0a0a0a" })
    .png()
    .toFile(out);
  console.log("✓ apple-touch-icon.png (180x180)");
}

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="Arial, sans-serif">
  <rect width="1200" height="630" fill="#0a0a0a"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <defs>
    <radialGradient id="g" cx="82%" cy="12%" r="70%">
      <stop offset="0%" stop-color="#12211f"/>
      <stop offset="60%" stop-color="#0a0a0a"/>
    </radialGradient>
  </defs>
  <!-- racing chevrons -->
  <polygon points="980,-40 1120,-40 900,670 760,670" fill="#0fd8c0" opacity="0.10"/>
  <polygon points="1080,-40 1160,-40 940,670 860,670" fill="#0fd8c0" opacity="0.16"/>
  <polygon points="90,150 150,150 96,470 36,470" fill="#0fd8c0" opacity="0.95"/>
  <polygon points="165,150 195,150 141,470 111,470" fill="#0fd8c0" opacity="0.55"/>
  <text x="230" y="360" font-size="150" font-weight="900" font-style="italic" fill="#ffffff" letter-spacing="4">ЛОГ<tspan fill="#0fd8c0">І</tspan>СТО</text>
  <text x="236" y="420" font-size="30" fill="#8a9694" letter-spacing="14">LOGISTICS &amp; FREIGHT</text>
  <text x="236" y="510" font-size="40" font-weight="700" fill="#e8eeed">Ваш вантаж. <tspan fill="#0fd8c0" font-style="italic">Наша швидкість.</tspan></text>
</svg>`;

async function makeOg() {
  const out = join(publicDir, "og-image.png");
  await sharp(Buffer.from(ogSvg)).png().toFile(out);
  console.log("✓ og-image.png");
}

await Promise.all([
  ...SIZES.map(makeFavicon),
  makeAppleTouchIcon(),
  makeOg(),
]);
console.log("Готово.");

import sharp from "sharp";
import * as fs from "fs";
import * as path from "path";

const OUTPUT_DIR = ".optimized-images";
const SIZES_MANIFEST_PATH = "src/lib/image-sizes.json";

// Images from Lighthouse report with target sizes
const IMAGES_TO_OPTIMIZE = [
  { src: "images/hero/hero-banner.webp", targetWidth: 596 }, // full size, compress more
  { src: "images/banner-background-2-mobile.png", targetWidth: 375 },
  { src: "images/banner-background-3-mobile.png", targetWidth: 375 },
  { src: "images/banner-background-mobile.png", targetWidth: 375 },
  { src: "images/starter-pack/day-1.webp", targetWidth: 340 }, // displayed at 170px, 2x = 340
  { src: "images/starter-pack/day-2.webp", targetWidth: 340 },
  { src: "images/starter-pack/day-3.webp", targetWidth: 340 },
  { src: "images/starter-pack/day-4.png", targetWidth: 340 },
  { src: "images/starter-pack/day-5.webp", targetWidth: 340 },
  { src: "images/home-categories/roullete.png", targetWidth: 280 }, // displayed at 140px, 2x = 280
];

async function optimizeImage(srcPath: string, targetWidth: number): Promise<{ width: number } | null> {
  const fullPath = path.join("public", srcPath);

  if (!fs.existsSync(fullPath)) {
    console.log(`⚠ Not found: ${srcPath}`);
    return null;
  }

  const parsed = path.parse(srcPath);
  const outDir = path.join(OUTPUT_DIR, parsed.dir);
  fs.mkdirSync(outDir, { recursive: true });

  const metadata = await sharp(fullPath).metadata();
  const originalWidth = metadata.width || targetWidth;

  // Generate at target width (for 2x displays)
  const width = Math.min(targetWidth, originalWidth);

  const avifPath = path.join(outDir, `${parsed.name}-${width}.avif`);
  const webpPath = path.join(outDir, `${parsed.name}-${width}.webp`);

  // AVIF - quality 40 for aggressive compression
  await sharp(fullPath)
    .resize(width, null, { withoutEnlargement: true })
    .avif({ quality: 40, effort: 9 })
    .toFile(avifPath);

  // WebP - quality 50
  await sharp(fullPath)
    .resize(width, null, { withoutEnlargement: true })
    .webp({ quality: 50, effort: 6 })
    .toFile(webpPath);

  const avifSize = (fs.statSync(avifPath).size / 1024).toFixed(1);
  const webpSize = (fs.statSync(webpPath).size / 1024).toFixed(1);

  console.log(`✓ ${parsed.name}: ${width}px → avif: ${avifSize}KB, webp: ${webpSize}KB`);
  return { width };
}

async function main() {
  console.log("Optimizing Lighthouse flagged images...\n");

  // Load existing sizes manifest
  const sizesManifest = fs.existsSync(SIZES_MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(SIZES_MANIFEST_PATH, "utf-8"))
    : {};

  for (const img of IMAGES_TO_OPTIMIZE) {
    const result = await optimizeImage(img.src, img.targetWidth);
    if (result) {
      // Update manifest with new width
      const key = "/" + img.src.replace(/\.[^/.]+$/, ".webp");
      const existing = sizesManifest[key] || [];
      if (!existing.includes(result.width)) {
        sizesManifest[key] = [...existing, result.width].sort((a, b) => a - b);
      }
    }
  }

  // Save updated manifest
  fs.writeFileSync(SIZES_MANIFEST_PATH, JSON.stringify(sizesManifest, null, 2));
  console.log(`\nUpdated ${SIZES_MANIFEST_PATH}`);
  console.log("Upload with: bun run upload-images");
}

main().catch(console.error);
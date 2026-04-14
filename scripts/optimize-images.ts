import sharp from "sharp";
import { glob } from "glob";
import { createHash } from "crypto";
import * as fs from "fs";
import * as path from "path";
import { cpus } from "os";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const OUTPUT_DIR = path.join(process.cwd(), ".optimized-images");
const MANIFEST_PATH = path.join(OUTPUT_DIR, "image-manifest.json");
const SIZES_MANIFEST_PATH = path.join(process.cwd(), "src", "lib", "image-sizes.json");

const IMAGE_FOLDERS = ["images", "icons", "cosmic-casino"];
const SIZES = [256, 384, 480, 640, 750, 1080, 1200, 1920];
const FORMATS = ["webp", "avif"] as const;
const SUPPORTED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

// Max file size in bytes (150KB)
const MAX_FILE_SIZE = 150 * 1024;
// Quality steps to try when compressing oversized images
const QUALITY_STEPS = [65, 55, 45, 35];
// Force reprocess all images (ignore cache)
const FORCE_REPROCESS = process.argv.includes("--force");
// Concurrency: use half the CPU cores (sharp itself uses threads internally)
const CONCURRENCY = Math.max(4, Math.floor(cpus().length / 2));
// AVIF effort: 6 is very slow on CI runners (2 cores). Use 4 for faster builds.
const AVIF_EFFORT = process.env.CI ? 4 : 6;
const WEBP_EFFORT = 6;

interface ManifestEntry {
  hash: string;
  originalPath: string;
  originalWidth: number;
  availableWidths: number[];
  processedAt: string;
}

interface Manifest {
  version: string;
  entries: Record<string, ManifestEntry>;
}

// Image sizes manifest for the loader
interface SizesManifest {
  [imagePath: string]: Record<string, string[]>; // width -> formats
}

function loadManifest(): Manifest {
  if (fs.existsSync(MANIFEST_PATH)) {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
  }
  return { version: "1.0", entries: {} };
}

function saveManifest(manifest: Manifest): void {
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
}

function saveSizesManifest(sizes: SizesManifest): void {
  const dir = path.dirname(SIZES_MANIFEST_PATH);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(SIZES_MANIFEST_PATH, JSON.stringify(sizes, null, 2));
}

function computeFileHash(filePath: string): string {
  const content = fs.readFileSync(filePath);
  return createHash("sha256").update(content).digest("hex").slice(0, 16);
}

function getOutputPath(relativePath: string, width: number, format: string): string {
  const parsed = path.parse(relativePath);
  return path.join(parsed.dir, `${parsed.name}-${width}.${format}`);
}

async function compressToTargetSize(
  inputPath: string,
  outputPath: string,
  width: number,
  format: "webp" | "avif",
  initialQuality: number
): Promise<{ finalQuality: number; finalSize: number }> {
  let quality = initialQuality;
  let finalSize = 0;

  // First attempt with initial quality
  const pipeline = sharp(inputPath).resize(width, null, { fit: "inside" });

  if (format === "avif") {
    await pipeline.avif({ quality, effort: AVIF_EFFORT }).toFile(outputPath);
  } else {
    await pipeline.webp({ quality, effort: WEBP_EFFORT }).toFile(outputPath);
  }

  finalSize = fs.statSync(outputPath).size;

  // If file is too large, try progressively lower quality
  if (finalSize > MAX_FILE_SIZE) {
    for (const lowerQuality of QUALITY_STEPS) {
      if (lowerQuality >= quality) continue;

      const retryPipeline = sharp(inputPath).resize(width, null, { fit: "inside" });

      if (format === "avif") {
        await retryPipeline.avif({ quality: lowerQuality, effort: AVIF_EFFORT }).toFile(outputPath);
      } else {
        await retryPipeline.webp({ quality: lowerQuality, effort: WEBP_EFFORT }).toFile(outputPath);
      }

      finalSize = fs.statSync(outputPath).size;
      quality = lowerQuality;

      if (finalSize <= MAX_FILE_SIZE) {
        break;
      }
    }
  }

  return { finalQuality: quality, finalSize };
}

interface ProcessResult {
  relativePath: string;
  type: "processed" | "skipped" | "svg";
  compressed: number;
  oversized: number;
  availableWidths?: number[];
  hash?: string;
  originalWidth?: number;
  logs: string[];
}

async function processImage(
  inputPath: string,
  relativePath: string,
  existingEntry?: ManifestEntry
): Promise<ProcessResult> {
  const hash = computeFileHash(inputPath);
  const logs: string[] = [];

  if (!FORCE_REPROCESS && existingEntry && existingEntry.hash === hash) {
    logs.push(`  Skipping (unchanged): ${relativePath}`);
    return {
      relativePath,
      type: "skipped",
      compressed: 0,
      oversized: 0,
      availableWidths: existingEntry.availableWidths,
      hash,
      logs,
    };
  }

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const originalWidth = metadata.width || 1920;

  // Create sizes up to original width, but always include at least 640px
  const MIN_WIDTH = 640;
  const widthsToProcess = SIZES.filter(w => w <= Math.max(originalWidth, MIN_WIDTH));
  if (!widthsToProcess.includes(originalWidth) && originalWidth > MIN_WIDTH) {
    widthsToProcess.push(originalWidth);
  }
  widthsToProcess.sort((a, b) => a - b);

  console.log(`  ⏳ ${relativePath} (${originalWidth}px) -> ${widthsToProcess.length} sizes × ${FORMATS.length} formats`);

  let compressedCount = 0;
  let oversizedCount = 0;

  for (const format of FORMATS) {
    const initialQuality = format === "avif" ? 75 : 80;

    for (const width of widthsToProcess) {
      const outputRelativePath = getOutputPath(relativePath, width, format);
      const outputFullPath = path.join(OUTPUT_DIR, outputRelativePath);

      fs.mkdirSync(path.dirname(outputFullPath), { recursive: true });

      const start = Date.now();
      const { finalQuality, finalSize } = await compressToTargetSize(
        inputPath,
        outputFullPath,
        width,
        format,
        initialQuality
      );

      const elapsed = Date.now() - start;
      const sizeKB = (finalSize / 1024).toFixed(1);
      console.log(`    ✓ ${format}@${width}px: ${sizeKB}KB (${elapsed}ms)`);

      if (finalQuality < initialQuality) {
        logs.push(`    ↳ ${format}@${width}px: compressed to q${finalQuality} (${sizeKB}KB)`);
        compressedCount++;
      }
      if (finalSize > MAX_FILE_SIZE) {
        logs.push(`    ⚠ ${format}@${width}px: still ${sizeKB}KB (min quality reached)`);
        oversizedCount++;
      }
    }
  }

  logs.unshift(`  Processed: ${relativePath} (${originalWidth}px) -> widths: ${widthsToProcess.join(", ")}`);

  return {
    relativePath,
    type: "processed",
    compressed: compressedCount,
    oversized: oversizedCount,
    availableWidths: widthsToProcess,
    hash,
    originalWidth,
    logs,
  };
}

async function copyStaticFile(inputPath: string, relativePath: string): Promise<void> {
  const outputFullPath = path.join(OUTPUT_DIR, relativePath);
  fs.mkdirSync(path.dirname(outputFullPath), { recursive: true });
  fs.copyFileSync(inputPath, outputFullPath);
}

function getImagesToProcess(): string[] {
  const args = process.argv.slice(2).filter(arg => !arg.startsWith("--"));
  if (args.length > 0) {
    return args;
  }

  const envImages = process.env.IMAGES_TO_PROCESS;
  if (envImages && envImages.trim()) {
    return envImages.split(/[,\n]/).map(s => s.trim()).filter(Boolean);
  }

  return [];
}

// Run promises with a concurrency limit
async function parallelMap<T, R>(
  items: T[],
  fn: (item: T) => Promise<R>,
  concurrency: number
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await fn(items[index]);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function main(): Promise<void> {
  const startTime = Date.now();
  console.log("Starting image optimization...\n");
  if (FORCE_REPROCESS) {
    console.log("⚡ FORCE MODE: Reprocessing all images\n");
  }
  console.log(`Output directory: ${OUTPUT_DIR}`);
  console.log(`Sizes manifest: ${SIZES_MANIFEST_PATH}`);
  console.log(`Concurrency: ${CONCURRENCY} workers\n`);

  if (!fs.existsSync(PUBLIC_DIR)) {
    console.error(`ERROR: Public directory not found: ${PUBLIC_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const manifest = loadManifest();
  const sizesManifest: SizesManifest = {};
  let totalProcessed = 0;
  let totalSkipped = 0;
  let totalSvgCopied = 0;
  let totalCompressed = 0;
  let totalOversized = 0;

  const specificImages = getImagesToProcess();
  const isSelectiveMode = specificImages.length > 0;

  // Collect all files to process
  interface FileTask {
    fullPath: string;
    relativePath: string;
    ext: string;
  }

  const fileTasks: FileTask[] = [];
  const svgTasks: FileTask[] = [];

  if (isSelectiveMode) {
    console.log(`Selective mode: processing ${specificImages.length} specific image(s)\n`);

    if (fs.existsSync(SIZES_MANIFEST_PATH)) {
      const existingSizes = JSON.parse(fs.readFileSync(SIZES_MANIFEST_PATH, "utf-8"));
      Object.assign(sizesManifest, existingSizes);
    }

    for (const imagePath of specificImages) {
      const relativePath = imagePath.replace(/^\//, "").replace(/^public\//, "");
      const fullPath = path.join(PUBLIC_DIR, relativePath);

      if (!fs.existsSync(fullPath)) {
        console.log(`  WARNING: File not found: ${relativePath}`);
        continue;
      }

      const ext = path.extname(fullPath).toLowerCase();
      if (ext === ".svg") {
        svgTasks.push({ fullPath, relativePath, ext });
      } else if (SUPPORTED_EXTENSIONS.includes(ext)) {
        fileTasks.push({ fullPath, relativePath, ext });
      }
    }
  } else {
    console.log("Full mode: processing all images\n");

    for (const folder of IMAGE_FOLDERS) {
      const folderPath = path.join(PUBLIC_DIR, folder);
      if (!fs.existsSync(folderPath)) {
        console.log(`WARNING: Folder not found: ${folder}`);
        continue;
      }

      const pattern = path.join(folderPath, "**/*").replace(/\\/g, "/");
      const files = await glob(pattern, { nodir: true });

      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        const relativePath = path.relative(PUBLIC_DIR, file);

        if (ext === ".svg") {
          svgTasks.push({ fullPath: file, relativePath, ext });
        } else if (SUPPORTED_EXTENSIONS.includes(ext)) {
          fileTasks.push({ fullPath: file, relativePath, ext });
        }
      }
    }
  }

  // Copy SVGs (fast, do them first)
  for (const task of svgTasks) {
    await copyStaticFile(task.fullPath, task.relativePath);
    console.log(`  Copied: ${task.relativePath}`);
    totalSvgCopied++;
  }

  // Process images in parallel
  console.log(`\nProcessing ${fileTasks.length} images with ${CONCURRENCY} workers...\n`);

  const results = await parallelMap(
    fileTasks,
    async (task) => {
      const existingEntry = manifest.entries[task.relativePath];
      return processImage(task.fullPath, task.relativePath, existingEntry);
    },
    CONCURRENCY
  );

  // Collect results and update manifest
  for (const result of results) {
    for (const log of result.logs) {
      console.log(log);
    }

    const key = "/" + result.relativePath.replace(/\\/g, "/");

    if (result.type === "skipped") {
      totalSkipped++;
      if (result.availableWidths) {
        const widthMap: Record<string, string[]> = {};
        for (const w of result.availableWidths) {
          widthMap[String(w)] = [...FORMATS].sort();
        }
        sizesManifest[key] = widthMap;
      }
    } else if (result.type === "processed") {
      totalProcessed++;
      totalCompressed += result.compressed;
      totalOversized += result.oversized;

      if (result.availableWidths) {
        const widthMap: Record<string, string[]> = {};
        for (const w of result.availableWidths) {
          widthMap[String(w)] = [...FORMATS].sort();
        }
        sizesManifest[key] = widthMap;
        manifest.entries[result.relativePath] = {
          hash: result.hash!,
          originalPath: result.relativePath,
          originalWidth: result.originalWidth!,
          availableWidths: result.availableWidths,
          processedAt: new Date().toISOString(),
        };
      }
    }
  }

  saveManifest(manifest);
  saveSizesManifest(sizesManifest);

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log("\n---");
  console.log(`Images processed: ${totalProcessed}`);
  console.log(`Images skipped (unchanged): ${totalSkipped}`);
  console.log(`SVGs copied: ${totalSvgCopied}`);
  if (totalCompressed > 0) {
    console.log(`Files recompressed (>150KB): ${totalCompressed}`);
  }
  if (totalOversized > 0) {
    console.log(`⚠ Files still oversized: ${totalOversized}`);
  }
  console.log(`Sizes manifest saved to: ${SIZES_MANIFEST_PATH}`);
  console.log(`Done in ${elapsed}s`);
}

main().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});

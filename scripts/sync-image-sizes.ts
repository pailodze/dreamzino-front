import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import * as fs from "fs";
import * as path from "path";

const SIZES_MANIFEST_PATH = path.join(process.cwd(), "src", "lib", "image-sizes.json");
const PREFIXES = ["images/", "icons/"];
const OPTIMIZED_EXTENSIONS = [".webp", ".avif"];

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

async function main() {
  const accessKeyId = getRequiredEnv("S3_ACCESS_KEY_ID");
  const secretAccessKey = getRequiredEnv("S3_SECRET_ACCESS_KEY");
  const bucketName = process.env.S3_BUCKET_NAME || "mybc-game";
  const endpoint = process.env.S3_ENDPOINT;
  const region = process.env.S3_REGION || "auto";
  const forcePathStyle = process.env.S3_FORCE_PATH_STYLE === "true";

  const s3 = new S3Client({
    region,
    ...(endpoint ? { endpoint } : {}),
    ...(forcePathStyle ? { forcePathStyle: true } : {}),
    credentials: { accessKeyId, secretAccessKey },
  });

  const formatsByImageWidth: Record<string, Record<number, Set<string>>> = {};

  for (const prefix of PREFIXES) {
    let continuationToken: string | undefined;

    do {
      const res = await s3.send(
        new ListObjectsV2Command({
          Bucket: bucketName,
          Prefix: prefix,
          ContinuationToken: continuationToken,
        })
      );

      for (const obj of res.Contents || []) {
        const key = obj.Key;
        if (!key) continue;

        const ext = path.extname(key);
        if (!OPTIMIZED_EXTENSIONS.includes(ext)) continue;

        // Pattern: images/hero/journey-794.webp -> base: images/hero/journey, width: 794, format: webp
        const match = key.match(/^(.+)-(\d+)\.(webp|avif)$/);
        if (!match) continue;

        const basePath = match[1];
        const width = parseInt(match[2], 10);
        const format = match[3];

        if (!formatsByImageWidth[basePath]) {
          formatsByImageWidth[basePath] = {};
        }
        if (!formatsByImageWidth[basePath][width]) {
          formatsByImageWidth[basePath][width] = new Set();
        }
        formatsByImageWidth[basePath][width].add(format);
      }

      continuationToken = res.NextContinuationToken;
    } while (continuationToken);
  }

  // Try to match base paths to actual source files in public/
  const publicDir = path.join(process.cwd(), "public");
  const sourceExtensions = [".png", ".jpg", ".jpeg", ".webp"];
  const sizesManifest: Record<string, Record<string, string[]>> = {};

  for (const [basePath, widthFormats] of Object.entries(formatsByImageWidth)) {
    // Try to find the source file
    let foundKey: string | null = null;
    for (const ext of sourceExtensions) {
      const sourcePath = path.join(publicDir, basePath + ext);
      if (fs.existsSync(sourcePath)) {
        foundKey = "/" + basePath + ext;
        break;
      }
    }

    // If source not found, use base path with common extensions
    if (!foundKey) {
      foundKey = "/" + basePath + ".png";
    }

    const widthMap: Record<string, string[]> = {};
    const sortedWidths = Object.keys(widthFormats).map(Number).sort((a, b) => a - b);
    for (const w of sortedWidths) {
      widthMap[String(w)] = Array.from(widthFormats[w]).sort();
    }

    sizesManifest[foundKey] = widthMap;
  }

  // Sort keys for consistent output
  const sorted: Record<string, Record<string, string[]>> = {};
  for (const key of Object.keys(sizesManifest).sort()) {
    sorted[key] = sizesManifest[key];
  }

  fs.writeFileSync(SIZES_MANIFEST_PATH, JSON.stringify(sorted, null, 2));
  console.log(`Synced ${Object.keys(sorted).length} images to ${SIZES_MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});

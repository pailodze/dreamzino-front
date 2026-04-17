import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { glob } from "glob";
import * as fs from "fs";
import * as path from "path";
import { createHash } from "crypto";

const OUTPUT_DIR = path.join(process.cwd(), ".optimized-images");
const MANIFEST_PATH = path.join(OUTPUT_DIR, "image-manifest.json");
const UPLOAD_CACHE_PATH = path.join(OUTPUT_DIR, "upload-cache.json");

interface UploadCache {
  version: string;
  uploaded: Record<string, { hash: string; uploadedAt: string }>;
}

const CONTENT_TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`ERROR: Missing required environment variable: ${name}`);
    console.error("Available S3 env vars:");
    console.error(`  S3_ENDPOINT: ${process.env.S3_ENDPOINT ? "SET" : "NOT SET"}`);
    console.error(`  S3_REGION: ${process.env.S3_REGION ? "SET" : "NOT SET"}`);
    console.error(`  S3_ACCESS_KEY_ID: ${process.env.S3_ACCESS_KEY_ID ? "SET" : "NOT SET"}`);
    console.error(`  S3_SECRET_ACCESS_KEY: ${process.env.S3_SECRET_ACCESS_KEY ? "SET" : "NOT SET"}`);
    console.error(`  S3_BUCKET_NAME: ${process.env.S3_BUCKET_NAME ? "SET" : "NOT SET"}`);
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function loadUploadCache(): UploadCache {
  if (fs.existsSync(UPLOAD_CACHE_PATH)) {
    const content = fs.readFileSync(UPLOAD_CACHE_PATH, "utf-8");
    return JSON.parse(content);
  }
  return { version: "1.0", uploaded: {} };
}

function saveUploadCache(cache: UploadCache): void {
  fs.writeFileSync(UPLOAD_CACHE_PATH, JSON.stringify(cache, null, 2));
}

function computeFileHash(filePath: string): string {
  const content = fs.readFileSync(filePath);
  return createHash("sha256").update(content).digest("hex").slice(0, 16);
}

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  return CONTENT_TYPES[ext] || "application/octet-stream";
}

async function uploadFile(
  client: S3Client,
  bucket: string,
  filePath: string,
  key: string
): Promise<void> {
  const fileContent = fs.readFileSync(filePath);
  const contentType = getContentType(filePath);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: fileContent,
    ContentType: contentType,
    CacheControl: "public, max-age=31536000, immutable",
  });

  await client.send(command);
}

async function checkFileExists(
  client: S3Client,
  bucket: string,
  key: string
): Promise<boolean> {
  try {
    await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return true;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  console.log("Starting R2 upload...\n");
  console.log(`Working directory: ${process.cwd()}`);
  console.log(`Output directory: ${OUTPUT_DIR}`);

  if (!fs.existsSync(OUTPUT_DIR)) {
    console.error(`ERROR: Output directory not found: ${OUTPUT_DIR}`);
    console.error('Run "bun run optimize-images" first.');
    process.exit(1);
  }

  // List contents of output directory
  console.log("\nContents of output directory:");
  const outputContents = fs.readdirSync(OUTPUT_DIR);
  outputContents.forEach((item) => console.log(`  - ${item}`));
  console.log("");

  const accessKeyId = getRequiredEnv("S3_ACCESS_KEY_ID");
  const secretAccessKey = getRequiredEnv("S3_SECRET_ACCESS_KEY");
  const bucketName = getRequiredEnv("S3_BUCKET_NAME");
  const endpoint = process.env.S3_ENDPOINT;
  const region = process.env.S3_REGION || "auto";
  const forcePathStyle = process.env.S3_FORCE_PATH_STYLE === "true";

  console.log(`Uploading to bucket: ${bucketName}`);
  console.log(`S3 endpoint: ${endpoint || "(AWS default)"}`);
  console.log(`S3 region: ${region}\n`);

  const client = new S3Client({
    region,
    ...(endpoint ? { endpoint } : {}),
    ...(forcePathStyle ? { forcePathStyle: true } : {}),
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  const uploadCache = loadUploadCache();
  const pattern = path.join(OUTPUT_DIR, "**/*").replace(/\\/g, "/");
  const files = await glob(pattern, { nodir: true });

  // Filter out manifest and cache files
  const imageFiles = files.filter(
    (f) =>
      !f.endsWith("image-manifest.json") && !f.endsWith("upload-cache.json")
  );

  let uploaded = 0;
  let skipped = 0;
  let errors = 0;
  const uploadedKeys: string[] = [];

  console.log(`Found ${imageFiles.length} files to process\n`);

  for (const filePath of imageFiles) {
    const relativePath = path.relative(OUTPUT_DIR, filePath);
    const key = relativePath.replace(/\\/g, "/");
    const hash = computeFileHash(filePath);

    const cachedEntry = uploadCache.uploaded[key];
    if (cachedEntry && cachedEntry.hash === hash) {
      console.log(`  Skipping (already uploaded): ${key}`);
      skipped++;
      continue;
    }

    try {
      await uploadFile(client, bucketName, filePath, key);
      uploadCache.uploaded[key] = {
        hash,
        uploadedAt: new Date().toISOString(),
      };
      uploadedKeys.push(key);
      console.log(`  Uploaded: ${key}`);
      uploaded++;
    } catch (error) {
      console.error(`  Error uploading ${key}:`, error);
      errors++;
    }
  }

  saveUploadCache(uploadCache);

  // Write uploaded keys for cache purge step
  const uploadedKeysPath = path.join(OUTPUT_DIR, "uploaded-keys.json");
  fs.writeFileSync(uploadedKeysPath, JSON.stringify(uploadedKeys));
  console.log(`\nUploaded keys saved to: ${uploadedKeysPath}`);

  console.log("\n---");
  console.log(`Files uploaded: ${uploaded}`);
  console.log(`Files skipped (unchanged): ${skipped}`);
  console.log(`Errors: ${errors}`);
  console.log(`Upload cache saved to: ${UPLOAD_CACHE_PATH}`);

  if (errors > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Error during R2 upload:", error);
  process.exit(1);
});

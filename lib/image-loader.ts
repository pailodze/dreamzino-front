import imageSizes from "./image-sizes.json";

const CDN_BASE = "https://cdn.mybc.game";
const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || "";

const DEFAULT_WIDTHS = [640, 750, 1080, 1200, 1920];
const FORMAT_PREFERENCE = ["avif", "webp"] as const;

type ImageEntry = Record<string, string[]>;
type ImageManifest = Record<string, ImageEntry | number[]>;

interface ImageLoaderParams {
  src: string;
  width: number;
  quality?: number;
}

function getImageEntry(src: string): ImageEntry | null {
  const normalizedPath = src.startsWith("/") ? src : `/${src}`;
  const entry = (imageSizes as ImageManifest)[normalizedPath];
  if (!entry) return null;

  // Support legacy format: number[] -> convert to { width: ["avif", "webp"] }
  if (Array.isArray(entry)) {
    const converted: ImageEntry = {};
    for (const w of entry) {
      converted[String(w)] = ["avif", "webp"];
    }
    return converted;
  }

  return entry as ImageEntry;
}

function findClosestWidth(requestedWidth: number, availableWidths: number[]): number {
  const sorted = [...availableWidths].sort((a, b) => a - b);

  for (const width of sorted) {
    if (width >= requestedWidth) {
      return width;
    }
  }

  return sorted[sorted.length - 1];
}

function pickFormat(formats: string[]): string {
  for (const preferred of FORMAT_PREFERENCE) {
    if (formats.includes(preferred)) return preferred;
  }
  return formats[0];
}

export default function cdnLoader({ src, width }: ImageLoaderParams): string {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  if (src.includes("/_next/")) {
    return src;
  }

  const cacheBuster = BUILD_ID ? `?v=${BUILD_ID}` : "";

  const ext = src.toLowerCase().split(".").pop();
  if (ext === "svg") {
    const cleanPath = src.startsWith("/") ? src.slice(1) : src;
    return `${CDN_BASE}/${cleanPath}${cacheBuster}`;
  }

  const cleanPath = src.startsWith("/") ? src.slice(1) : src;
  const parsedPath = cleanPath.replace(/\.[^/.]+$/, "");

  const entry = getImageEntry(src);
  if (entry) {
    const availableWidths = Object.keys(entry).map(Number);
    const closestWidth = findClosestWidth(width, availableWidths);
    const formats = entry[String(closestWidth)] || ["avif"];
    const format = pickFormat(formats);
    return `${CDN_BASE}/${parsedPath}-${closestWidth}.${format}${cacheBuster}`;
  }

  // Fallback: no manifest entry
  const closestWidth = findClosestWidth(width, DEFAULT_WIDTHS);
  return `${CDN_BASE}/${parsedPath}-${closestWidth}.avif${cacheBuster}`;
}

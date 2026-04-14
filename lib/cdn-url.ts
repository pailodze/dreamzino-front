import { AVAILABLE_WIDTHS, CDN_BASE } from "@/config/cdn";

/**
 * Converts a local image path to CDN URL with AVIF format
 * Use this for native <img> tags that can't use Next.js Image component
 *
 * @param src - Local image path like "/images/vip/hero.png"
 * @param width - Desired width (will use closest available: 375, 640, 750, 1080, 1200, 1920)
 * @returns CDN URL like "https://cdn.mybc.game/images/vip/hero-640.avif"
 */
export function getCdnUrl(src: string, width: number = 640): string {
  // External URLs - return as-is
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  // SVGs - serve from CDN without width suffix
  const ext = src.toLowerCase().split(".").pop();
  if (ext === "svg") {
    const cleanPath = src.startsWith("/") ? src.slice(1) : src;
    return `${CDN_BASE}/${cleanPath}`;
  }

  // Find closest available width
  let closestWidth = AVAILABLE_WIDTHS[AVAILABLE_WIDTHS.length - 1];
  for (const w of AVAILABLE_WIDTHS) {
    if (w >= width) {
      closestWidth = w;
      break;
    }
  }

  // All images served from CDN with width suffix as AVIF
  const cleanPath = src.startsWith("/") ? src.slice(1) : src;
  const parsedPath = cleanPath.replace(/\.[^/.]+$/, "");

  return `${CDN_BASE}/${parsedPath}-${closestWidth}.avif`;
}

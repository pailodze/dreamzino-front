const CDN_BASE = "https://cdn.mybc.game";

/**
 * Converts a user-uploaded image URL to optimized format (AVIF/WebP)
 * User-uploaded images have format: https://cdn.mybc.game/{hash}.{ext}
 * Optimized versions are: {hash}.avif and {hash}.webp
 *
 * @param fileUrl - Original file URL like "https://cdn.mybc.game/abc123.png"
 * @param format - Desired format: 'avif' | 'webp' | 'original'
 * @returns URL with requested format
 */
export function getUserImageUrl(
  fileUrl: string | undefined | null,
  format: "avif" | "webp" | "original" = "avif"
): string {
  if (!fileUrl) return "";

  // Not a CDN URL - return as-is
  if (!fileUrl.startsWith(CDN_BASE)) {
    return fileUrl;
  }

  // Already in requested format
  if (format === "original") {
    return fileUrl;
  }

  // SVGs don't have optimized versions
  if (fileUrl.toLowerCase().endsWith(".svg")) {
    return fileUrl;
  }

  // Replace extension with requested format
  const baseUrl = fileUrl.replace(/\.[^/.]+$/, "");
  return `${baseUrl}.${format}`;
}

/**
 * Get all format URLs for a user-uploaded image (for use with <picture> element)
 */
export function getUserImageSources(fileUrl: string | undefined | null): {
  avif: string;
  webp: string;
  original: string;
} {
  const original = fileUrl || "";
  return {
    avif: getUserImageUrl(fileUrl, "avif"),
    webp: getUserImageUrl(fileUrl, "webp"),
    original,
  };
}

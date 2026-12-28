/**
 * Returns optimized universal WebP image paths.
 */
export function getMenuImageSources(
  imagePath?: string,
  sizes = "(max-width: 767px) 92vw, 480px",
): {
  src?: string;
  webpMobile?: string;
  webpSrcSet?: string;
  sizes: string;
} {
  if (!imagePath) {
    return { sizes };
  }
  return {
    src: imagePath,
    webpMobile: imagePath,
    sizes,
  };
}

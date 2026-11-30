import type { CaseImage } from "@/data/types";

/**
 * Source of a cover image. Animated covers (GIF) fall back to their static
 * poster when the visitor asked the system for reduced motion, because an
 * animated GIF cannot be paused from code.
 */
export function coverSrc(image: CaseImage, reduceMotion: boolean | null): string {
  if (image.animated && image.poster && reduceMotion) return image.poster;
  return image.src;
}

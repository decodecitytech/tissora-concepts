/**
 * Lightweight in-memory store holding compressed WebP Blobs
 * fetched once by Preloader so HeroSection never hits disk/network while scrolling,
 * with in-flight request deduplication to prevent duplicate fetches.
 */

export const TOTAL_HERO_FRAMES = 213;

const frameBlobs: (Blob | null)[] = Array.from(
  { length: TOTAL_HERO_FRAMES },
  () => null
);

const inFlightRequests = new Map<number, Promise<Blob | null>>();

export function getHeroFrameUrl(indexZeroBased: number): string {
  const padded = String(indexZeroBased + 1).padStart(4, "0");
  return `/hero-frames/frame_${padded}.webp`;
}

export function setHeroFrameBlob(indexZeroBased: number, blob: Blob): void {
  if (indexZeroBased >= 0 && indexZeroBased < TOTAL_HERO_FRAMES) {
    frameBlobs[indexZeroBased] = blob;
  }
}

export function getHeroFrameBlob(indexZeroBased: number): Blob | null {
  if (indexZeroBased >= 0 && indexZeroBased < TOTAL_HERO_FRAMES) {
    return frameBlobs[indexZeroBased];
  }
  return null;
}

export async function fetchHeroFrameBlob(
  indexZeroBased: number
): Promise<Blob | null> {
  const cached = getHeroFrameBlob(indexZeroBased);
  if (cached) return cached;

  const existing = inFlightRequests.get(indexZeroBased);
  if (existing) return existing;

  const request = (async () => {
    try {
      const res = await fetch(getHeroFrameUrl(indexZeroBased), {
        cache: "force-cache",
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      setHeroFrameBlob(indexZeroBased, blob);
      return blob;
    } finally {
      inFlightRequests.delete(indexZeroBased);
    }
  })();

  inFlightRequests.set(indexZeroBased, request);
  return request;
}

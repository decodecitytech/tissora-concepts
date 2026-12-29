/**
 * Lightweight in-memory store holding compressed WebP Blobs
 * fetched once by Preloader so HeroSection never hits disk/network while scrolling,
 * with strict desktop/mobile isolation and in-flight request deduplication.
 *
 * Mobile viewports (< 768px) load ONLY /hero-frames-mobile/ (1080x1920 portrait).
 * Desktop viewports (>= 768px) load ONLY /hero-frames/ (1920x1080 landscape).
 */

export const DESKTOP_HERO_FRAMES = 213;
export const MOBILE_HERO_FRAMES = 216;
export const TOTAL_HERO_FRAMES = DESKTOP_HERO_FRAMES;

export interface HeroFrameConfig {
  isMobile: boolean;
  totalFrames: number;
  basePath: string;
}

export function isMobileHeroViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 768;
}

export function getHeroFrameConfig(isMobile: boolean): HeroFrameConfig {
  return isMobile
    ? {
        isMobile: true,
        totalFrames: MOBILE_HERO_FRAMES,
        basePath: "/hero-frames-mobile",
      }
    : {
        isMobile: false,
        totalFrames: DESKTOP_HERO_FRAMES,
        basePath: "/hero-frames",
      };
}

const frameBlobCache = new Map<string, Blob>();
const inFlightRequests = new Map<string, Promise<Blob | null>>();

function getCacheKey(indexZeroBased: number, isMobile: boolean): string {
  return `${isMobile ? "m" : "d"}:${indexZeroBased}`;
}

export function getHeroFrameUrl(
  indexZeroBased: number,
  isMobile = false
): string {
  const { basePath } = getHeroFrameConfig(isMobile);
  const padded = String(indexZeroBased + 1).padStart(4, "0");
  return `${basePath}/frame_${padded}.webp`;
}

export function setHeroFrameBlob(
  indexZeroBased: number,
  blob: Blob,
  isMobile = false
): void {
  const { totalFrames } = getHeroFrameConfig(isMobile);
  if (indexZeroBased >= 0 && indexZeroBased < totalFrames) {
    frameBlobCache.set(getCacheKey(indexZeroBased, isMobile), blob);
  }
}

export function getHeroFrameBlob(
  indexZeroBased: number,
  isMobile = false
): Blob | null {
  const { totalFrames } = getHeroFrameConfig(isMobile);
  if (indexZeroBased >= 0 && indexZeroBased < totalFrames) {
    return frameBlobCache.get(getCacheKey(indexZeroBased, isMobile)) ?? null;
  }
  return null;
}

export async function fetchHeroFrameBlob(
  indexZeroBased: number,
  isMobile = false
): Promise<Blob | null> {
  const { totalFrames } = getHeroFrameConfig(isMobile);
  if (indexZeroBased < 0 || indexZeroBased >= totalFrames) return null;

  const cached = getHeroFrameBlob(indexZeroBased, isMobile);
  if (cached) return cached;

  const key = getCacheKey(indexZeroBased, isMobile);
  const existing = inFlightRequests.get(key);
  if (existing) return existing;

  const request = (async () => {
    try {
      const res = await fetch(getHeroFrameUrl(indexZeroBased, isMobile), {
        cache: "force-cache",
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      setHeroFrameBlob(indexZeroBased, blob, isMobile);
      return blob;
    } finally {
      inFlightRequests.delete(key);
    }
  })();

  inFlightRequests.set(key, request);
  return request;
}

// lib/ads/track.ts
export function fireTrackingUrls(urls?: string[]) {
  if (!urls?.length || typeof window === 'undefined') return;

  for (const url of urls) {
    try {
      const img = new Image();
      img.src = url;
    } catch {
      // never break the UI
    }
  }
}
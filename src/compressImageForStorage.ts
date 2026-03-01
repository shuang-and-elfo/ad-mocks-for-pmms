/**
 * Light compression of image data URLs before saving to localStorage.
 * Preserves visual quality while reducing size (high JPEG quality, generous max width).
 */

import type { MockConfig } from './types';

const DEFAULT_MAX_WIDTH = 2560;
const DEFAULT_QUALITY = 0.92;

function isDataUrl(s: string | null): s is string {
  return typeof s === 'string' && s.startsWith('data:');
}

export function compressDataUrl(
  dataUrl: string,
  options?: { maxWidth?: number; quality?: number }
): Promise<string> {
  const maxWidth = options?.maxWidth ?? DEFAULT_MAX_WIDTH;
  const quality = options?.quality ?? DEFAULT_QUALITY;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL('image/jpeg', quality);
        resolve(out);
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = dataUrl;
  });
}

export async function compressConfigImages(config: MockConfig): Promise<MockConfig> {
  const out: MockConfig = { ...config };

  if (isDataUrl(out.brandLogo)) {
    out.brandLogo = await compressDataUrl(out.brandLogo);
  }
  if (isDataUrl(out.creativeImage)) {
    out.creativeImage = await compressDataUrl(out.creativeImage);
  }
  if (isDataUrl(out.dominoBackground)) {
    out.dominoBackground = await compressDataUrl(out.dominoBackground);
  }
  if (isDataUrl(out.appIcon)) {
    out.appIcon = await compressDataUrl(out.appIcon);
  }

  out.dominoTiles = await Promise.all(
    config.dominoTiles.map(async (tile) => {
      if (!isDataUrl(tile.image)) return tile;
      return { ...tile, image: await compressDataUrl(tile.image) };
    })
  );

  return out;
}

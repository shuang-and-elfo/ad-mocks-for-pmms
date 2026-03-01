/**
 * Vite base URL (e.g. '' or '/snap-ad-mock-generator') with no trailing slash.
 * Used so image paths work when the app is served from a subpath (e.g. GitHub Pages).
 */
const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

/**
 * Resolves an image URL so it works with the current Vite base path.
 * Root-absolute paths (e.g. /examples/nike/logo.png) get the base prefix so they
 * don't 404 when the app is served from e.g. /snap-ad-mock-generator/.
 */
export function getImageUrl(url: string | null | undefined): string | null {
  if (url == null || url === '') return null;
  // Data URLs and full URLs are left as-is
  if (url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://'))
    return url;
  if (url.startsWith('/')) return BASE + url;
  return url;
}

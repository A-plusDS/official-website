/**
 * Resolves the canonical public base URL across:
 * 1. Custom domain via NEXT_PUBLIC_SITE_URL (recommended on Vercel when Namecheap domain is attached)
 * 2. Vercel production domain (automatically populated by Vercel once custom domain is primary)
 * 3. Vercel preview deployment URL
 * 4. Fallback default URL
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    return withProtocol.replace(/\/+$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "https://www.otherkindtechnologies.com";
}

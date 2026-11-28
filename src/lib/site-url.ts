/**
 * Public base URL of the site. Set NEXT_PUBLIC_SITE_URL to the custom
 * domain once it is connected; on Vercel it otherwise falls back to the
 * project's production URL, locally to localhost.
 */
export const SITE_URL: string =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

import type { NextConfig } from "next";
import createBundleAnalyzer from "@next/bundle-analyzer";

// Next.js 16 — heads-up for anyone reading this file:
//   • `swcMinify` was removed in v15; minification is always on.
//   • `images.domains` is deprecated in v16 → use `remotePatterns`.
//   • `experimental.optimizeCss` was renamed to `experimental.inlineCss`.
//   • `lucide-react` is already on Next's default `optimizePackageImports` list.

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // Inline critical CSS into <head> to eliminate a render-blocking round-trip.
  // Works on production builds only. Tailwind's atomic output keeps this cheap.
  experimental: {
    inlineCss: true,
    // Tree-shake named imports from these packages. `lucide-react` is already
    // on Next's default list, so we only extend with extras we actually use.
    optimizePackageImports: ["framer-motion"],
  },

  // Strip `console.log/info/debug` from production bundles; keep warn/error so
  // real runtime issues are still visible.
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  // Cache headers live in vercel.json. Security headers live here so they
  // apply in every environment (including `next dev`) and can be tested
  // locally. No CSP yet: it needs nonces for Next's inline scripts and
  // would break pages if added carelessly.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          // Directives that cannot break the app: no framing, no plugins, no
          // <base> hijacking, forms only to this origin. A full script-src policy
          // needs nonces for the inline head scripts (see docs/review-2026-12.md).
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);

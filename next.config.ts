import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const pages = process.env.PAGES_LOCALE;
const basePath = pages ? '/arenapass-3d' + (pages === 'bn' ? '/bn' : '') : '';

// Security headers for every response. No script CSP: a strict CSP without nonces would break
// hydration, so only frame-ancestors is restricted.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // The gate scanner needs the camera on our own origin; nothing else needs device APIs.
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: 'export' as const,
    experimental: { cpus: 4 },
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  reactStrictMode: true,
  poweredByHeader: false,
  // The dev-mode indicator would cover UI in E2E screenshots.
  devIndicators: process.env.NEXT_PUBLIC_E2E === '1' ? false : undefined,
  // Lets the E2E web server build into its own folder, so it can run next to `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  ...(!pages && {
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders }];
    },
  }),
};

export default withNextIntl(nextConfig);

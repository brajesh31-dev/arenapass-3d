import type { MetadataRoute } from 'next';
import { basePath, siteUrl } from '@/lib/site-url';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: basePath + '/',
      disallow: ['/checkout/', '/orders/', '/tickets/'].map((path) => basePath + path),
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}

export const dynamic = 'force-static';

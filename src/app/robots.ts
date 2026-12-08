import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';
import { absoluteUrl } from '@/lib/utils';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/dashboard/',
          '/api/',
          '/login',
          '/register',
          '/search',
          '/cart',
          '/checkout',
          '/invoice/',
        ],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml', siteConfig.url),
    host: siteConfig.url,
  };
}

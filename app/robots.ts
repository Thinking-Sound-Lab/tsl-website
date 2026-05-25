import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/checkout',
        '/download',
        '/explore',
        '/film-competition',
        '/pricing',
        '/sign-in',
        '/sign-up',
      ],
    },
    sitemap: 'https://invook.ai/sitemap.xml',
  };
}

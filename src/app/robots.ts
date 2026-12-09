import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    sitemap: 'https://www.xuanpinglobal.com/sitemap.xml',
    host: 'https://www.xuanpinglobal.com',
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/static/'],
    },
  };
}

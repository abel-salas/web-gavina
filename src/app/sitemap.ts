import type { MetadataRoute } from 'next';
import { LOCALE_CODES, DEFAULT_LOCALE } from '@/app/lib/languages';
import { SITE_ROUTES } from '@/config/routes';
import { SEO_CONFIG } from '@/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SEO_CONFIG.site.url;
  const now = new Date();

  return SITE_ROUTES.flatMap((route) =>
    LOCALE_CODES.map((locale) => {
      const languages = Object.fromEntries(
        LOCALE_CODES.map((lang) => [lang, `${baseUrl}/${lang}${route.path}`])
      );
      languages['x-default'] = `${baseUrl}/${DEFAULT_LOCALE}${route.path}`;

      return {
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      };
    })
  );
}

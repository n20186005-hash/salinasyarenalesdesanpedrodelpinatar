import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { nearbyPlaces } from '@/data/places';
import { TOPICS } from '@/data/topics';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['es', 'en', 'zh'] as const;

  const entries: MetadataRoute.Sitemap = [];

  // Home + legal pages for each locale
  const legalSlugs = ['privacy-policy', 'terms-of-service', 'cookie-settings'];
  for (const locale of locales) {
    const homeUrl = `${SITE_URL}/${locale}`;
    entries.push({
      url: homeUrl,
      alternates: {
        languages: {
          es: `${SITE_URL}/es`,
          en: `${SITE_URL}/en`,
          zh: `${SITE_URL}/zh`,
          'x-default': `${SITE_URL}/es`,
        },
      },
    });
    for (const slug of legalSlugs) {
      const url = `${SITE_URL}/${locale}/${slug}`;
      entries.push({
        url,
        alternates: {
          languages: {
            es: `${SITE_URL}/es/${slug}`,
            en: `${SITE_URL}/en/${slug}`,
            zh: `${SITE_URL}/zh/${slug}`,
            'x-default': `${SITE_URL}/es/${slug}`,
          },
        },
      });
    }
  }

  // Topic pages (only for locales that have content)
  for (const topic of TOPICS) {
    const available = Object.keys(topic.content);
    for (const locale of available) {
      const slug = topic.slug;
      const url = `${SITE_URL}/${locale}/${slug}`;
      const languages: Record<string, string> = {};
      for (const loc of available) languages[loc] = `${SITE_URL}/${loc}/${slug}`;
      languages['x-default'] = `${SITE_URL}/es/${slug}`;
      entries.push({ url, alternates: { languages } });
    }
  }

  for (const slug of ['cerca', ...nearbyPlaces.map((place) => place.slug)]) {
    const languages = Object.fromEntries(locales.map((locale) => [locale, `${SITE_URL}/${locale}/${slug}`]));
    languages['x-default'] = languages.es;
    for (const locale of locales) {
      entries.push({ url: languages[locale], alternates: { languages } });
    }
  }

  return entries;
}

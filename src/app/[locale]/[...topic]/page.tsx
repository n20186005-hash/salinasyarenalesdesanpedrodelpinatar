import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { SITE_URL } from '@/config/site';
import { TOPICS, getTopic, topicLocales } from '@/data/topics';
import { nearbyPlaces, topicPlaces } from '@/data/places';
import { placeLabels } from '@/data/place-labels';
import TopicPage from '@/components/TopicPage';
import { NearbyDetail, NearbyIndex } from '@/components/NearbyPage';

type Params = { locale: Locale; topic: string[] };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...TOPICS.flatMap(({ slug, content }) =>
      Object.keys(content).map((locale) => ({ locale, topic: slug.split('/') })),
    ),
    ...routing.locales.flatMap((locale) =>
      ['cerca', ...nearbyPlaces.map(({ slug }) => slug)].map((slug) => ({ locale, topic: slug.split('/') })),
    ),
  ];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, topic } = await params;
  const slug = topic.join('/');
  const place = nearbyPlaces.find((item) => item.slug === slug);
  const legacy = getTopic(slug)?.content[locale];
  const copy = place?.copy[locale];
  const labels = placeLabels[locale];
  const title = slug === 'cerca' ? labels.nearby : copy?.title ?? legacy?.metaTitle;
  const description = slug === 'cerca' ? labels.description : copy?.intro ?? legacy?.metaDescription;
  if (!title || !description) return {};

  const locales = place || slug === 'cerca' ? routing.locales : topicLocales(slug);
  const languages = Object.fromEntries(locales.map((loc) => [loc, `${SITE_URL}/${loc}/${slug}`]));
  const url = `${SITE_URL}/${locale}/${slug}`;
  const image = place?.image ?? topicPlaces.find((item) => item.slug === slug)?.image;

  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...languages, 'x-default': languages.es } },
    openGraph: { title, description, url, type: 'website', ...(image && { images: [image] }) },
    robots: { index: true, follow: true },
  };
}

export default async function TopicPageRoute({ params }: { params: Promise<Params> }) {
  const { locale, topic } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);

  const slug = topic.join('/');
  if (slug === 'cerca') return <NearbyIndex locale={locale} />;

  const place = nearbyPlaces.find((item) => item.slug === slug);
  if (place) return <NearbyDetail place={place} locale={locale} />;

  const entry = getTopic(slug);
  const content = entry?.content[locale];
  if (!entry || !content) notFound();
  return <TopicPage locale={locale} topic={entry} content={content} />;
}

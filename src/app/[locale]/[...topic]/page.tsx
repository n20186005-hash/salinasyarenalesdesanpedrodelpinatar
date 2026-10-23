import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { SITE_URL } from '@/config/site';
import { TOPICS, getTopic, topicLocales } from '@/data/topics';
import TopicPage from '@/components/TopicPage';

type Params = { locale: string; topic: string[] };

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; topic: string[] }[] = [];
  for (const topic of TOPICS) {
    for (const loc of Object.keys(topic.content)) {
      params.push({ locale: loc, topic: topic.slug.split('/') });
    }
  }
  return params;
}

function absolutize(locale: string, slug: string) {
  return `${SITE_URL}/${locale}/${slug}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  const slug = topic.join('/');
  const t = getTopic(slug);
  if (!t) return {};
  const content = t.content[locale as Locale] ?? t.content.es;
  if (!content) return {};

  const languages: Record<string, string> = {};
  for (const loc of topicLocales(slug)) {
    languages[loc] = absolutize(loc, slug);
  }
  languages['x-default'] = absolutize('es', slug);

  const url = absolutize(locale, slug);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: url,
      languages,
    },
    robots: { index: true, follow: true },
  };
}

export default async function TopicPageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, topic } = await params;
  const slug = topic.join('/');
  const t = getTopic(slug);
  if (!t) notFound();

  const content = t.content[locale as Locale] ?? t.content.es;
  if (!content) notFound();

  if (routing.locales.includes(locale as Locale)) {
    setRequestLocale(locale as Locale);
  }

  return <TopicPage locale={locale as Locale} topic={t} content={content} />;
}

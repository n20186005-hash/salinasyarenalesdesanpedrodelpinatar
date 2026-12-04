import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { nearbyPlaces } from '@/data/places';
import { placeLabels } from '@/data/place-labels';
import type { Locale } from '@/i18n/routing';
import {
  TOPIC_CATEGORIES,
  topicsByCategory,
  type Topic,
} from '@/data/topics';

const featuredPlaces = nearbyPlaces.filter(({ slug }) =>
  ['cerca/playa-el-mojon', 'cerca/balneario-de-los-viudes', 'cerca/museo-historia-local-san-javier',
    'cerca/playa-de-la-concha', 'cerca/playa-la-veneziola'].includes(slug),
);

function hrefFor(topic: Topic, locale: Locale) {
  return `/${locale}/${topic.slug}`;
}

export default async function TopicLinks({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const grouped = topicsByCategory();

  return (
    <section id="guias" className="section-padding bg-muted/30">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-2 text-center text-3xl font-bold">
          {t('topicLinksTitle')}
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
          {t('topicLinksSubtitle')}
        </p>

        <section className="mb-10" aria-labelledby="nearby-guides-title">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h3 id="nearby-guides-title" className="text-xl font-semibold">{placeLabels[locale].nearby}</h3>
            <Link href={`/${locale}/cerca`} className="font-semibold underline">
              {{ es: 'Ver todos los lugares', en: 'See all nearby places', zh: '查看全部周边景点' }[locale]}
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPlaces.map(({ slug, copy }) => (
              <li key={slug} className="rounded-lg border bg-card p-4">
                <Link href={`/${locale}/${slug}`} className="font-semibold hover:underline">{copy[locale].title}</Link>
                <p className="mt-1 text-sm text-muted-foreground">{copy[locale].intro}</p>
              </li>
            ))}
          </ul>
        </section>
        <div className="space-y-10">
          {TOPIC_CATEGORIES.map((cat) => {
            const topics = grouped[cat.id];
            if (!topics.length) return null;
            return (
              <div key={cat.id}>
                <h3 className="mb-4 text-xl font-semibold">
                  {cat.label[locale] ?? cat.label.es}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {topics.map((topic) => {
                    const language = topic.content[locale] ? locale : 'es';
                    const c = topic.content[language]!;
                    return (
                      <Link
                        key={topic.slug}
                        href={hrefFor(topic, language)}
                        lang={language}
                        className="group block rounded-lg border bg-card p-4 transition hover:shadow-md"
                      >
                        <h4 className="font-semibold group-hover:text-primary">
                          {c.h1}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {language === 'es' ? topic.summary : c.metaDescription}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

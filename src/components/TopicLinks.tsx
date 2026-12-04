import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { placeLabels } from '@/data/place-labels';
import type { Locale } from '@/i18n/routing';
import {
  TOPIC_CATEGORIES,
  topicsByCategory,
  type Topic,
} from '@/data/topics';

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

        <p className="mb-8 text-center">
          <Link href={`/${locale}/cerca`} className="inline-block rounded-full border px-5 py-2 font-semibold hover:underline">{placeLabels[locale].nearby}</Link>
        </p>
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

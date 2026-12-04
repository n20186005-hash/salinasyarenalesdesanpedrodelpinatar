import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { TOPICS, topicLocales, type Topic, type TopicContent } from '@/data/topics';
import { SITE_URL } from '@/config/site';
import { placeLabels } from '@/data/place-labels';
import { topicPlaces } from '@/data/places';
import Header from './Header';
import Footer from './Footer';
import { PlaceFacts, PlaceLinks, PlacePhoto } from './PlaceDetails';

type Props = {
  locale: Locale;
  topic: Topic;
  content: TopicContent;
};

export default async function TopicPage({ locale, topic, content }: Props) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const homeLabel = t('home');

  const labels = placeLabels[locale];
  const place = topicPlaces.find((item) => item.slug === topic.slug);
  const base = `/${locale}`;
  const selfHref = `${base}/${topic.slug}`;

  // Internal related links: same category, excluding self (max 6).
  const related = TOPICS.filter(
    (x) => x.category === topic.category && x.slug !== topic.slug
  ).slice(0, 6);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${SITE_URL}${base}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: content.h1,
        item: `${SITE_URL}${selfHref}`,
      },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Header solid locales={topicLocales(topic.slug)} />
      <main className="pt-12">
      <article className="section-padding">
          <div className="mx-auto max-w-5xl px-4">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link href={base} className="hover:text-foreground">
                {homeLabel}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">{content.h1}</span>
            </nav>

            {/* Hero */}
            <header className="mb-8">
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{content.h1}</h1>
              <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{content.intro}</p>
            </header>

            {place && <>
              <PlaceFacts place={place} locale={locale} />
              <PlacePhoto place={place} locale={locale} title={content.h1} />
              <div className="mt-8"><PlaceLinks place={place} locale={locale} /></div>
            </>}

            {/* Sections */}
            <div className="mt-8 space-y-8">
              {content.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="mb-2 text-2xl font-semibold">{s.heading}</h2>
                  <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
                    {s.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* FAQ */}
            {content.faq.length > 0 && (
              <section className="mt-10">
                <h2 className="mb-3 text-2xl font-semibold">{labels.faq}</h2>
                <div className="divide-y rounded-lg border">
                  {content.faq.map((f) => (
                    <details key={f.q} className="group p-4">
                      <summary className="cursor-pointer font-medium">{f.q}</summary>
                      <p className="mt-2 text-muted-foreground">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Related internal links */}
            {related.length > 0 && (
              <section className="mt-10">
                <h2 className="mb-3 text-xl font-semibold">{labels.related}</h2>
                <ul className="flex flex-wrap gap-2">
                  {related.map((r) => {
                    const rc = r.content[locale] ?? r.content.es!;
                    return (
                      <li key={r.slug}>
                        <Link
                          href={`/${r.content[locale] ? locale : 'es'}/${r.slug}`}
                          lang={r.content[locale] ? locale : 'es'}
                          className="inline-block rounded-full border px-3 py-1 text-sm hover:bg-muted"
                        >
                          {rc.h1}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <p className="mt-8"><Link href={`${base}/cerca`} className="underline">{labels.nearby}</Link></p>
            <p className="mt-4 text-xs">{labels.siteDisclaimer}</p>
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
          />
      </article>
      </main>
      <Footer />
    </>
  );
}

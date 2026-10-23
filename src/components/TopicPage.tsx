import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { TOPICS, type Topic, type TopicContent } from '@/data/topics';
import { SITE_URL } from '@/config/site';

type Props = {
  locale: Locale;
  topic: Topic;
  content: TopicContent;
};

export default async function TopicPage({ locale, topic, content }: Props) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const homeLabel = t('home');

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

        {/* Sections */}
        <div className="space-y-8">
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
            <h2 className="mb-3 text-2xl font-semibold">Preguntas frecuentes</h2>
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
            <h2 className="mb-3 text-xl font-semibold">Otras guías relacionadas</h2>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => {
                const rc = r.content[locale] ?? r.content.es!;
                return (
                  <li key={r.slug}>
                    <Link
                      href={`${base}/${r.slug}`}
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

        <p className="mt-10 text-xs text-muted-foreground">
          Guía independiente y sin ánimo de lucro. La información se basa en fuentes públicas
          (Turismo de la Región de Murcia, Ayuntamiento de San Pedro del Pinatar y convenios
          Ramsar/Natura 2000). Horarios, cartas y servicios pueden cambiar: confírmalos antes de
          la visita.
        </p>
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
  );
}

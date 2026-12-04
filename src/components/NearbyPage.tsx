import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { placeLabels } from '@/data/place-labels';
import { nearbyPlaces, placeLocation, type NearbyPlace } from '@/data/places';
import { placeManagement } from '@/data/place-management';
import { placeTravel, placeVisit } from '@/data/place-visit';
import { SITE_URL } from '@/config/site';
import Header from './Header';
import Footer from './Footer';
import { PlaceFacts, PlaceLinks, PlacePhoto } from './PlaceDetails';

const groupNames = {
  pedro: 'San Pedro del Pinatar',
  ribera: 'Santiago de la Ribera',
  javier: 'San Javier',
  alcazares: 'Los Alcázares',
  manga: 'La Manga del Mar Menor',
} as const;

const paired: Record<string, string> = {
  'playa-de-colon': 'balneario-de-los-viudes',
  'playa-barnuevo': 'monumento-al-peregrino',
  'playa-la-hita': 'playa-las-salinas-los-alcazares',
  'playa-carrion': 'monumento-jose-sazatornil',
  'playa-manzanares': 'balneario-la-encarnacion',
  'playa-de-los-narejos': 'balsas-romanas-de-los-diegos',
  'playa-la-veneziola': 'playa-el-pudrimel',
  'monumento-al-cadete': 'playa-barnuevo',
  'monumento-al-peregrino': 'iglesia-santiago-apostol',
};

export function NearbyIndex({ locale }: { locale: Locale }) {
  const labels = placeLabels[locale];
  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-6xl space-y-10 px-4 pb-16 pt-28">
        <header>
          <h1 className="font-display text-4xl font-bold">{labels.nearby}</h1>
          <p className="mt-3 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>{labels.description}</p>
        </header>
        {Object.entries(groupNames).map(([area, label]) => (
          <section key={area}>
            <h2 className="mb-4 font-display text-2xl font-semibold">{label}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {nearbyPlaces.filter((place) => place.area === area).map((place) => (
                <li key={place.slug} className="rounded-lg border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                  <Link href={`/${locale}/${place.slug}`} className="font-semibold hover:underline">{place.copy[locale].title}</Link>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{place.copy[locale].intro}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}

export function NearbyDetail({ place, locale }: { place: NearbyPlace; locale: Locale }) {
  const labels = placeLabels[locale];
  const copy = place.copy[locale];
  const { address, map, municipality } = placeLocation(place);
  const { access, advice, photo } = placeVisit(place, locale);
  const { directions, stay } = placeTravel(place, locale);
  const management = placeManagement(place, locale);
  const text = {
    es: { about: `Sobre ${copy.title}`, detail: 'Qué observar', contact: 'Información sobre la gestión', map: `Mapa de ${copy.title}`, location: 'Punto en el mapa' },
    en: { about: `About ${copy.title}`, detail: 'What to look for', contact: 'Management information', map: `Map of ${copy.title}`, location: 'Map coordinates' },
    zh: { about: `关于${copy.title}`, detail: '景观与观察重点', contact: '查看管理与参观信息', map: `在地图上查看${copy.title}`, location: '位置坐标' },
  }[locale];
  const others = nearbyPlaces.filter((other) => other.area === place.area && other.slug !== place.slug);
  const next = nearbyPlaces.find((other) => other.slug === `cerca/${paired[place.slug.split('/')[1]]}`) ?? others[0];
  const faq = [
    [labels.accessQ, access],
    [labels.transportQ, directions],
    [labels.seeQ, copy.walk],
    [labels.combineQ, next.copy[locale].title],
    [labels.photoQ, photo],
    [copy.question, copy.answer],
  ];
  const path = `/${locale}/${place.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        '@id': `${SITE_URL}${path}#place`,
        name: copy.title,
        alternateName: place.name,
        description: copy.intro,
        image: [place.image, place.additionalImage].filter(Boolean).map((image) => `${SITE_URL}${image}`),
        url: `${SITE_URL}${path}`,
        hasMap: map,
        ...(place.geo && { geo: { '@type': 'GeoCoordinates', ...place.geo } }),
        address: {
          '@type': 'PostalAddress',
          ...(place.address ? { streetAddress: place.address } : {}),
          addressLocality: municipality,
          addressRegion: 'Murcia',
          addressCountry: 'ES',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: labels.nearby, item: `${SITE_URL}/${locale}/cerca` },
          { '@type': 'ListItem', position: 2, name: copy.title, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-24">
        <nav className="mb-5 text-sm">
          <Link href={`/${locale}/cerca`} className="underline">{labels.nearby}</Link>
        </nav>
        <article>
          <header>
            <h1 className="font-display text-4xl font-bold leading-tight">{copy.title}</h1>
            <p className="mt-3 max-w-3xl text-lg" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              <a className="underline" href={map}>{text.map}</a>
              <a className="underline" href="#visitor-reviews">{labels.reviews}</a>
              <a className="underline" href="#practical">{labels.access}</a>
            </div>
          </header>
          <section id="about-place" className="mt-8 scroll-mt-20 rounded-xl border p-5 sm:p-6" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            <h2 className="mb-3 font-display text-2xl font-semibold">{text.about}</h2>
            <p>{management.text}</p>
            <p className="mt-3">{copy.history}</p>
            <a className="mt-3 inline-block text-sm underline" href={management.url}>{text.contact}</a>
          </section>
          <div id="practical" className="scroll-mt-20"><PlaceFacts place={place} locale={locale} withContact={false} /></div>
          <PlacePhoto place={place} locale={locale} title={copy.title} />
          <div className="mt-8 space-y-7">
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{text.detail}</h2>
              <p>{copy.observation}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{labels.route}</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>{directions} <a className="underline" href={map}>{text.map}</a></li>
                <li>{copy.walk}</li>
              </ol>
              <p className="mt-3">{labels.next} · <Link className="underline" href={`/${locale}/${next.slug}`}>{next.copy[locale].title}</Link></p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{labels.advice}</h2>
              <p>{advice}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{labels.photo}</h2>
              <p>{photo}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{labels.stay}</h2>
              <p>{stay}</p>
            </section>
          </div>
          <div id="visitor-reviews" className="scroll-mt-20">
            <PlaceLinks place={place} locale={locale} mapLabel={text.map} />
            {place.geo && <p className="mt-3 text-sm">{text.location} · {place.geo.latitude}, {place.geo.longitude}</p>}
          </div>
          <section className="mt-10">
            <h2 className="mb-3 text-2xl font-semibold">{labels.faq}</h2>
            <div className="divide-y rounded-lg border" style={{ borderColor: 'var(--border-color)' }}>
              {faq.map(([q, a]) => (
                <details key={q} className="p-4">
                  <summary className="cursor-pointer font-medium">{q}</summary>
                  <p className="mt-2">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="mt-8">
            <h2 className="text-xl font-semibold">{labels.related}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {others.slice(0, 4).map((other) => (
                <li key={other.slug}><Link className="inline-block rounded-full border px-3 py-1 text-sm hover:underline" href={`/${locale}/${other.slug}`}>{other.copy[locale].title}</Link></li>
              ))}
            </ul>
          </section>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </main>
      <Footer />
    </>
  );
}

import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { placeLabels } from '@/data/place-labels';
import { nearbyPlaces, placeLocation, type NearbyPlace } from '@/data/places';
import { guideSections, nearbyAdmission } from '@/data/nearby-practical';
import { placeManagement } from '@/data/place-management';
import { placeTravel, placeVisit } from '@/data/place-visit';
import { SITE_URL } from '@/config/site';
import Header from './Header';
import Footer from './Footer';
import { PlacePhoto } from './PlaceDetails';

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-b" style={{ borderColor: 'var(--border-color)' }}>
      <th scope="row" className="w-1/3 px-2 py-3 align-top font-semibold sm:px-4">{label}</th>
      <td className="px-2 py-3 align-top sm:px-4">{children}</td>
    </tr>
  );
}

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
  const sections = guideSections[locale];
  const { hours, fee, source } = nearbyAdmission(place, locale);
  const text = {
    es: { about: `Sobre ${copy.title}`, contact: 'Información sobre la gestión', map: `Mapa de ${copy.title}`, location: 'Punto en el mapa' },
    en: { about: `About ${copy.title}`, contact: 'Management information', map: `Map of ${copy.title}`, location: 'Map coordinates' },
    zh: { about: `关于${copy.title}`, contact: '查看管理与参观信息', map: `在地图上查看${copy.title}`, location: '位置坐标' },
  }[locale];
  const others = nearbyPlaces.filter((other) => other.area === place.area && other.slug !== place.slug);
  const next = nearbyPlaces.find((other) => other.slug === `cerca/${paired[place.slug.split('/')[1]]}`) ?? others[0];
  const faq = [
    [labels.accessQ, hours],
    [sections.feeQ, fee],
    [sections.approachQ, copy.approach],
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
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a className="underline" href={map}>{text.map}</a>
              <a className="underline" href="#visitor-reviews">{sections.ratings}</a>
              <a className="underline" href="#opening-hours">{sections.hours}</a>
            </div>
            <p className="mt-3 text-sm">{hours}</p>
          </header>

          <div className="mt-8 space-y-7">
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{sections.explore}</h2>
              <p>{copy.experience}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{sections.tips}</h2>
              <p>{access}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{sections.highlights}</h2>
              <p>{copy.walk}</p>
            </section>
          </div>

          <section id="about-place" className="mt-8 scroll-mt-20 rounded-xl border p-5 sm:p-6" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            <h2 className="mb-3 font-display text-2xl font-semibold">{text.about}</h2>
            <p>{management.text}</p>
            <p className="mt-3">{copy.history}</p>
            <a className="mt-3 inline-block text-sm underline" href={management.url}>{text.contact}</a>
          </section>

          <section id="practical" className="mt-8 scroll-mt-20 overflow-x-auto">
            <h2 id="place-facts" className="mb-3 text-2xl font-semibold">{labels.basics}</h2>
            <table aria-labelledby="place-facts" className="w-full border-collapse text-left">
              <tbody>
                <Fact label={sections.name}>{place.name}</Fact>
                <Fact label={sections.type}>{sections.kinds[place.kind]}</Fact>
                <Fact label={sections.country}>{sections.countryName}</Fact>
                <Fact label={labels.address}><a className="underline" href={map}>{address}</a></Fact>
                <Fact label={sections.arrival}>{place.arrival}</Fact>
                {place.length && <Fact label={labels.length}>{new Intl.NumberFormat(locale, { style: 'unit', unit: 'meter' }).format(place.length)}</Fact>}
                {place.geo && <Fact label={text.location}>{place.geo.latitude}, {place.geo.longitude}</Fact>}
              </tbody>
            </table>
            <p className="mt-3 text-sm"><a className="underline" href={source}>{labels.source}</a></p>
          </section>
          <PlacePhoto place={place} locale={locale} title={copy.title} />

          <div className="mt-8 space-y-8">
            <section id="opening-hours" className="scroll-mt-20">
              <h2 className="mb-2 text-2xl font-semibold">{sections.hours}</h2>
              <p>{hours}</p>
              <a className="mt-2 inline-block text-sm underline" href={source}>{labels.source}</a>
            </section>
            <section id="admission-fees">
              <h2 className="mb-2 text-2xl font-semibold">{sections.fee}</h2>
              <p>{fee}</p>
            </section>
            <section id="getting-there">
              <h2 className="mb-2 text-2xl font-semibold">{sections.gettingThere}</h2>
              <p>{directions}</p>
              <p className="mt-2">{copy.approach}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{sections.details}</h2>
              <p>{copy.observation}</p>
            </section>
            <section>
              <h2 className="mb-2 text-2xl font-semibold">{labels.route}</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li><a className="underline" href={map}>{place.arrival}</a></li>
                <li>{copy.walk}</li>
                <li>{labels.next} · <Link className="underline" href={`/${locale}/${next.slug}`}>{next.copy[locale].title}</Link></li>
              </ol>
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
            <section id="visitor-reviews" className="scroll-mt-20">
              <h2 className="mb-2 text-2xl font-semibold">{labels.reviews}</h2>
              <a className="underline" href={map}>{labels.readReviews}</a>
            </section>
            <section aria-label={sections.navigation}>
              <h2 className="mb-2 text-2xl font-semibold">{sections.navigation}</h2>
              <p>{address}</p>
              <p className="mt-2"><a className="underline" href={map}>{text.map}</a></p>
            </section>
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

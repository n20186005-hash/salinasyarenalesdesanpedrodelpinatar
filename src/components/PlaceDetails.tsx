import type { Locale } from '@/i18n/routing';
import { placeLabels } from '@/data/place-labels';
import { placeLocation, type Place } from '@/data/places';
import { placeTravel, placeVisit } from '@/data/place-visit';

const councils: Record<string, string> = {
  'San Pedro del Pinatar': 'https://www.sanpedrodelpinatar.es/concejalias/turismo/',
  'San Javier': 'https://turismo.sanjavier.es/',
  'Los Alcázares': 'https://turismo.losalcazares.es/',
};
const park = 'https://murcianatural.carm.es/arenales-y-salinas-de-san-pedro-del-pinatar';

function visitorContact(place: Place, locale: Locale) {
  const { municipality } = placeLocation(place);
  if (place.area === 'park') {
    return {
      label: { es: 'Región de Murcia · Espacios Naturales', en: 'Region of Murcia · Protected Natural Areas', zh: '穆尔西亚自治区自然保护地管理部门' }[locale],
      href: park,
    };
  }
  if (place.slug === 'marina-de-las-salinas') {
    return { label: 'Puerto Deportivo Marina de las Salinas, S. L.', href: 'https://www.marinadelassalinas.es/' };
  }
  if (place.slug === 'cerca/museo-del-mar') {
    return {
      label: { es: 'Cofradía de Pescadores de San Pedro del Pinatar', en: 'San Pedro del Pinatar Fishing Guild', zh: '圣佩德罗德尔皮纳塔尔渔民行会' }[locale],
      href: place.source,
    };
  }
  if (place.kind === 'church' || place.kind === 'hotel' || place.kind === 'closed') {
    return { label: placeLabels[locale].source, href: place.source };
  }
  return {
    label: locale === 'es' ? `Ayuntamiento de ${municipality}` : `${placeLabels[locale].info} · ${municipality}`,
    href: councils[municipality],
  };
}

export function PlaceFacts({ place, locale, withContact = true }: { place: Place; locale: Locale; withContact?: boolean }) {
  const labels = placeLabels[locale];
  const { address, map } = placeLocation(place);
  const { access } = placeVisit(place, locale);
  const contact = visitorContact(place, locale);
  return (
    <section className="my-8 rounded-xl border p-5 sm:p-6" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
      <h2 className="mb-4 text-2xl font-semibold">{labels.basics}</h2>
      <dl className="grid gap-4 sm:grid-cols-2">
        {withContact && <div>
          <dt className="font-semibold">{labels.management}</dt>
          <dd><a className="underline" href={contact.href}>{contact.label}</a></dd>
        </div>}
        <div>
          <dt className="font-semibold">{labels.address}</dt>
          <dd><a className="underline" href={map}>{address}</a></dd>
        </div>
        <div>
          <dt className="font-semibold">{labels.access}</dt>
          <dd>{access}</dd>
        </div>
        {place.length && (
          <div>
            <dt className="font-semibold">{labels.length}</dt>
            <dd>{new Intl.NumberFormat(locale, { style: 'unit', unit: 'meter' }).format(place.length)}</dd>
          </div>
        )}
      </dl>
      <p className="mt-4 text-sm"><a className="underline" href={place.source}>{labels.source}</a></p>
    </section>
  );
}

export function PlacePhoto({ place, locale, title }: { place: Place; locale: Locale; title: string }) {
  const secondView = { es: 'Otra vista de', en: 'Another view of', zh: '另一角度' }[locale];
  const secondAlt = locale === 'zh' ? `${title} · ${secondView}` : `${secondView} ${title}`;
  return (
    <figure className="mt-6">
      <div className={place.additionalImage ? 'grid gap-3 sm:grid-cols-2' : undefined}>
      {/* These are locally stored, pre-sized JPEGs from the individual tourism listings. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="aspect-[16/9] w-full rounded-xl object-cover" src={place.image} alt={title} />
      {place.additionalImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="aspect-[16/9] w-full rounded-xl object-cover" src={place.additionalImage} alt={secondAlt} loading="lazy" />
      )}
      </div>
      <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
        <a href={place.source} className="underline">{placeLabels[locale].gallery}</a>
      </figcaption>
    </figure>
  );
}

export function PlaceLinks({ place, locale, mapLabel }: { place: Place; locale: Locale; mapLabel?: string }) {
  const labels = placeLabels[locale];
  const { address, map } = placeLocation(place);
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2">
      <section>
        <h2 className="text-xl font-semibold">{labels.travel}</h2>
        <p className="my-2">{address}</p>
        <p className="my-2">{placeTravel(place, locale).directions}</p>
        <a href={map} className="underline">{mapLabel ?? labels.map}</a>
      </section>
      <section>
        <h2 className="text-xl font-semibold">{labels.reviews}</h2>
        <p className="my-2"><a href={map} className="underline">{labels.readReviews}</a></p>
      </section>
    </div>
  );
}

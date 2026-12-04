import { getMessages, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import HistorySection from '@/components/HistorySection';
import SaltMakingSection from '@/components/SaltMakingSection';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import BestTimeSection from '@/components/BestTimeSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import BirdingSection from '@/components/BirdingSection';
import RouteSection from '@/components/RouteSection';
import TrailsSection from '@/components/TrailsSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MythsSection from '@/components/MythsSection';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import TopicLinks from '@/components/TopicLinks';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const { baseUrl, attraction, location, mapsUrl, govtTourismUrl, heroImage } = siteConfig;

  // 1) 结构化数据：TouristAttraction（含 @id 与 image）
  const attractionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${baseUrl}/#attraction`,
    name: attraction.fullName,
    alternateName: [attraction.shortName, `${location.city} ${attraction.fullName}`],
    description: messages.meta.description,
    url: baseUrl,
    image: [`${baseUrl}${heroImage}`],
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: attraction.fullName,
      addressLocality: location.city,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: location.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude,
    },
    hasMap: mapsUrl,
    sameAs: [mapsUrl, govtTourismUrl],
  };

  // 2) 结构化数据：FAQPage（与正文 FAQ 区块一一对应）
  const faqItems = ((messages.faq as { items?: unknown })?.items || []) as Array<{ q: string; a: string }>;
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <HistorySection />
        <SaltMakingSection />
        <BasicInfo />
        <HoursSection />
        <BestTimeSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <BirdingSection />
        <RouteSection />
        <TrailsSection />
        <PhotoSpotsSection />
        <FacilitiesSection />
        <Gallery />
        <Reviews />
        <MythsSection />
        <FaqSection />
        <SourcesSection />
        <TopicLinks locale={locale as Locale} />
        <MapEmbed />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}

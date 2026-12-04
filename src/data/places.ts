import type { Locale } from '@/i18n/routing';
import nearby from './nearby-places.json';
import legacy from './topic-places.json';

const areas = {
  park: ['Parque Regional de las Salinas', 'San Pedro del Pinatar'],
  pedro: ['San Pedro del Pinatar', 'San Pedro del Pinatar'],
  ribera: ['Santiago de la Ribera', 'San Javier'],
  javier: ['San Javier', 'San Javier'],
  alcazares: ['Los Alcázares', 'Los Alcázares'],
  manga: ['La Manga del Mar Menor', 'San Javier'],
} as const;

type Kind = 'sea' | 'lagoon' | 'nature' | 'museum' | 'church' | 'outdoor' | 'hotel' | 'closed';
type Copy = {
  title: string;
  intro: string;
  walk: string;
  history: string;
  observation: string;
  question: string;
  answer: string;
  approach: string;
  experience: string;
};
export type Place = {
  slug: string;
  name: string;
  area: keyof typeof areas;
  kind: Kind;
  address?: string;
  length?: number;
  geo?: { latitude: number; longitude: number };
  source: string;
  image: string;
  additionalImage?: string;
};
export type NearbyPlace = Place & { arrival: string; copy: Record<Locale, Copy> };

export const nearbyPlaces = nearby as NearbyPlace[];
export const topicPlaces = legacy as Place[];

export function placeLocation(place: Place) {
  const [locality, municipality] = areas[place.area];
  const location = [locality, locality === municipality ? null : municipality, 'Murcia']
    .filter(Boolean).join(', ');
  const address = [place.address, location].filter(Boolean).join(', ');
  const query = [place.name, address, 'España'].join(', ');
  return {
    address,
    municipality,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  };
}

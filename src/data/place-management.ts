import type { Locale } from '@/i18n/routing';
import type { NearbyPlace } from './places';

type Management = { url: string; text: Record<Locale, string> };

const losAlcazares = 'https://turismo.losalcazares.es/';
const sanJavier = 'https://www.sanjavier.es/';
const diocese = 'https://transparencia.diocesisdecartagena.org/wp-content/uploads/2024/10/INVENTARIO2024.pdf#page=113';

const beachManagement = {
  pedro: {
    url: 'https://www.sanpedrodelpinatar.es/san-pedro-del-pinatar-impulsa-la-recuperacion-ambiental-de-las-playas-del-mediterraneo/',
    text: {
      es: 'El Ayuntamiento de San Pedro del Pinatar interviene en el mantenimiento del entorno de El Mojón y en la recuperación de su ecosistema dunar.',
      en: 'San Pedro del Pinatar Town Council carries out maintenance around El Mojón and works to restore its dune habitat.',
      zh: '圣佩德罗德尔皮纳塔尔市政府负责莫洪海滩周边的市政维护，并开展沙丘生态修复。',
    },
  },
  ribera: {
    url: 'https://www.caminodecaravacadelacruz.es/webs/murciaturistica/documentos/1/IYADOC35442025.pdf',
    text: {
      es: 'El Ayuntamiento de San Javier coordina los servicios de playa en el litoral de Santiago de la Ribera.',
      en: 'San Javier Town Council coordinates beach services on the Santiago de la Ribera waterfront.',
      zh: '圣哈维尔市政府协调圣地亚哥德拉里韦拉沿岸的海滩服务。',
    },
  },
  manga: {
    url: 'https://www.caminodecaravacadelacruz.es/webs/murciaturistica/documentos/1/IYADOC35442025.pdf',
    text: {
      es: 'El Ayuntamiento de San Javier coordina los servicios municipales de playa en este sector de La Manga del Mar Menor.',
      en: 'San Javier Town Council coordinates municipal beach services in this part of La Manga del Mar Menor.',
      zh: '拉曼加小海沙洲这一段的市政海滩服务由圣哈维尔市政府协调。',
    },
  },
  alcazares: {
    url: 'https://losalcazares.es/el-ayuntamiento-de-los-alcazares-continua-trabajando-para-recuperar-el-estado-de-las-playas-tras-las-lluvias-de-mayo/',
    text: {
      es: 'La Concejalía de Playas del Ayuntamiento de Los Alcázares coordina el mantenimiento municipal del arenal.',
      en: 'The beaches department of Los Alcázares Town Council coordinates municipal maintenance of the beach.',
      zh: '洛斯阿尔卡萨雷斯市政府的海滩主管部门协调这段沙滩的市政维护。',
    },
  },
} satisfies Record<string, Management>;

const santiagoParish = {
  url: diocese,
  text: {
    es: 'Este lugar de culto figura en el inventario de la Diócesis de Cartagena bajo la parroquia de Santiago Apóstol, que orienta sobre el acceso y el culto.',
    en: 'The Diocese of Cartagena lists this place of worship under Santiago Apóstol Parish, the contact for access and services.',
    zh: '卡塔赫纳教区将这处礼拜场所列在圣雅各堂区名下，入内参观及礼拜事宜可向堂区咨询。',
  },
} satisfies Management;

const named: Record<string, Management> = {
  'cerca/museo-del-mar': {
    url: 'https://www.turismoregiondemurcia.es/es/museo/coleccion-museo-del-mar-19/',
    text: {
      es: 'La colección del Hogar del Pescador pertenece a la Cofradía de Pescadores de San Pedro del Pinatar.',
      en: 'The collection in the Fishermen’s Hall belongs to the San Pedro del Pinatar Fishing Guild.',
      zh: '渔民之家的海洋博物馆藏品归圣佩德罗德尔皮纳塔尔渔民行会所有。',
    },
  },
  'cerca/iglesia-san-francisco-javier': {
    url: 'https://diocesisdecartagena.org/parroquias-y-organizacion-territorial/',
    text: {
      es: 'Es el templo de la parroquia de San Francisco Javier, de la Diócesis de Cartagena. La parroquia es el contacto para culto y visitas al interior.',
      en: 'This is the church of San Francisco Javier Parish in the Diocese of Cartagena. Contact the parish for services and interior visits.',
      zh: '这里是卡塔赫纳教区圣方济各·沙勿略堂区的教堂，礼拜及入内参观由堂区安排。',
    },
  },
  'cerca/iglesia-santiago-apostol': santiagoParish,
  'cerca/capilla-del-carmen': santiagoParish,
  'cerca/ermita-y-pinada-san-blas': santiagoParish,
  'cerca/museo-historia-local-san-javier': {
    url: 'https://www.turismoregiondemurcia.es/es/museo/museo-municipal-47/',
    text: {
      es: 'Es un museo municipal de San Javier. El Ayuntamiento ofrece la visita a la colección local en el antiguo cuartel.',
      en: 'This is San Javier’s municipal museum. The town council provides public access to the local collection in the former barracks.',
      zh: '这是由圣哈维尔市政府运营的地方历史博物馆，利用旧营房向公众展示地方藏品。',
    },
  },
  'cerca/museo-aeronautico-los-alcazares': {
    url: 'https://turismo.losalcazares.es/puntos-de-interes/museo-aeronautico-municipal/',
    text: {
      es: 'El museo es municipal y su atención al visitante corresponde al área de Cultura del Ayuntamiento de Los Alcázares.',
      en: 'The museum is municipal, with visitor enquiries handled by the culture department of Los Alcázares Town Council.',
      zh: '这是洛斯阿尔卡萨雷斯的市立航空博物馆，游客咨询由市政府文化部门受理。',
    },
  },
  'cerca/balneario-la-encarnacion': {
    url: 'https://www.turismoregiondemurcia.es/es/lugar_de_interes/balneario-de-la-encarnacion-6878/',
    text: {
      es: 'El Hotel Balneario La Encarnación opera el establecimiento y organiza el acceso a sus espacios comunes.',
      en: 'Hotel Balneario La Encarnación operates the property and arranges access to its common areas.',
      zh: '恩卡纳西翁浴场酒店负责经营，并安排访客进入酒店公共区域。',
    },
  },
  'cerca/balneario-de-los-viudes': {
    url: 'https://www.turismoregiondemurcia.es/es/monumento/balenario-viudes-16158/',
    text: {
      es: 'El Ayuntamiento de San Javier recuperó la concesión del balneario de los Viudes y reconstruyó la plataforma para el uso público.',
      en: 'San Javier Town Council took back the Los Viudes concession and rebuilt the pavilion for public use.',
      zh: '圣哈维尔市政府收回比乌德斯浴场的特许经营权，并重建平台供公众使用。',
    },
  },
  'cerca/monumento-al-cadete': {
    url: 'https://www.turismoregiondemurcia.es/es/monumento/monumento-al-cadete-10301/',
    text: {
      es: 'El monumento es un homenaje promovido por el Ayuntamiento de San Javier en el paseo público de Santiago de la Ribera.',
      en: 'San Javier Town Council sponsored this tribute on the public promenade in Santiago de la Ribera.',
      zh: '这座纪念像由圣哈维尔市政府推动设立，位于圣地亚哥德拉里韦拉的公共海滨步道。',
    },
  },
  'cerca/monumento-patrulla-aguila': {
    url: 'https://www.turismoregiondemurcia.es/es/monumento/monumento-piloto-patrulla-aguila-14135/',
    text: {
      es: 'El Ayuntamiento de San Javier encargó esta escultura para un espacio público al inicio de la avenida Aviación Española.',
      en: 'San Javier Town Council commissioned the sculpture for public space at the start of Avenida Aviación Española.',
      zh: '圣哈维尔市政府委托创作了这座雕像，并将其设在西班牙航空大道入口的公共空间。',
    },
  },
};

export function placeManagement(place: NearbyPlace, locale: Locale) {
  const documented = named[place.slug] ?? beachManagement[place.area as keyof typeof beachManagement];
  if (documented && (named[place.slug] || ['sea', 'lagoon', 'nature'].includes(place.kind))) {
    return { url: documented.url, text: documented.text[locale] };
  }

  const inLosAlcazares = place.area === 'alcazares';
  const council = inLosAlcazares ? 'Los Alcázares' : 'San Javier';
  return {
    url: inLosAlcazares ? losAlcazares : sanJavier,
    text: {
      es: `Para consultar el acceso y las actividades en este lugar, dirígete al Ayuntamiento de ${council}.`,
      en: `Contact ${council} Town Council for public access and activities at this site.`,
      zh: `游览这处地标时，场地通行及相关活动可向${inLosAlcazares ? '洛斯阿尔卡萨雷斯' : '圣哈维尔'}市政府咨询。`,
    }[locale],
  };
}

import type { Locale } from '@/i18n/routing';
import type { NearbyPlace } from './places';

type Localized = Record<Locale, string>;
type Admission = { hours: Localized; fee: Localized; source?: string };

const free = { es: 'Entrada gratuita.', en: 'Free admission.', zh: '免费入场。' };
const publicHours = {
  es: 'Visita exterior desde el espacio público. Para ver los detalles y el entorno, ve de día.',
  en: 'View the exterior from public space. Go in daylight to see the details and surroundings.',
  zh: '从公共空间看外观。建议白天到访，方便观察细节和周边地形。',
};
const freeExterior = {
  es: 'La vista exterior desde el espacio público es gratuita.',
  en: 'Viewing the exterior from public space is free.',
  zh: '从公共空间观看外观免费。',
};
const beach: Admission = {
  hours: {
    es: 'Arenal al aire libre. Distingue el acceso al paseo y la playa del horario estacional de socorrismo.',
    en: 'Open-air beach. Access to the promenade and sand is separate from seasonal lifeguard hours.',
    zh: '露天海滩。步道和沙地的游览与季节性救生值守时间分开安排。',
  },
  fee: {
    es: 'Acceso libre al arenal. Las concesiones, como alquileres y servicios náuticos, se pagan por separado.',
    en: 'Beach access is free. Concession services such as rentals and watersports are charged separately.',
    zh: '进入沙滩免费。租赁和水上活动等经营服务另计。',
  },
};

const outdoors: Admission = { hours: publicHours, fee: freeExterior };
const worship: Admission = {
  hours: {
    es: 'El exterior se visita desde la calle o plaza. Para el interior, usa el horario de la parroquia y evita interrumpir el culto.',
    en: 'View the exterior from the street or square. For the interior, follow the parish timetable and avoid interrupting services.',
    zh: '外观可从街道或广场观看。入内按堂区安排，避开礼拜进行时。',
  },
  fee: {
    es: 'Exterior gratuito. La parroquia informa sobre visitas organizadas al interior.',
    en: 'Free exterior visit. Ask the parish about organised visits inside.',
    zh: '外观免费参观。室内导览安排可向堂区查询。',
  },
};
const coastalWalk: Admission = {
  hours: {
    es: 'Recorrido exterior por los accesos habilitados. Visita de día para distinguir los caminos y el borde del agua.',
    en: 'An outdoor visit along designated public access points. Go by daylight to follow paths and see the water’s edge.',
    zh: '沿指定公共通道进行室外游览。白天更便于看清路径与水边界线。',
  },
  fee: {
    es: 'Sin entrada para recorrer el acceso público.',
    en: 'There is no admission charge for the public approach.',
    zh: '沿公共通道步行游览无需购票。',
  },
};

const specific: Record<string, Admission> = {
  'cerca/museo-del-mar': {
    hours: {
      es: 'Martes a sábado, 09:30–13:30. Lunes, domingos y festivos cerrado en horario ordinario. Semana Santa tiene horario propio; teléfono 606 120 842.',
      en: 'Tuesday to Saturday, 09:30–13:30. Normally closed Mondays, Sundays and public holidays. Holy Week has a separate timetable; call +34 606 120 842.',
      zh: '周二至周六 09:30–13:30。常规安排下周一、周日和公共假日闭馆。圣周另设时段，可致电 +34 606 120 842。',
    },
    fee: free,
  },
  'cerca/museo-historia-local-san-javier': {
    hours: {
      es: 'Martes a sábado, 09:30–13:30. Martes a viernes también abre 18:00–20:30 de abril a septiembre y 16:00–18:30 de octubre a marzo. Lunes y domingos cerrado.',
      en: 'Tuesday to Saturday, 09:30–13:30. Tuesday to Friday also opens 18:00–20:30 April–September and 16:00–18:30 October–March. Closed Mondays and Sundays.',
      zh: '周二至周六 09:30–13:30。周二至周五另开下午场，4–9 月 18:00–20:30，10 月至翌年 3 月 16:00–18:30。周一和周日闭馆。',
    },
    fee: free,
  },
  'cerca/museo-aeronautico-los-alcazares': {
    hours: {
      es: 'Lunes a viernes, 09:00–14:00. En verano, 10:00–13:00. Los grupos conciertan la visita.',
      en: 'Monday to Friday, 09:00–14:00. Summer hours are 10:00–13:00. Groups arrange visits in advance.',
      zh: '周一至周五 09:00–14:00，夏季 10:00–13:00。团体需提前预约。',
    },
    fee: {
      es: 'Para tarifas y condiciones de visita de grupos, contacta con Cultura: cultura@losalcazares.es.',
      en: 'For admission charges and group arrangements, contact the culture department at cultura@losalcazares.es.',
      zh: '票价及团体安排可向文化部门查询：cultura@losalcazares.es。',
    },
  },
  'cerca/balneario-la-encarnacion': {
    hours: {
      es: 'El alojamiento funciona todo el año. Consulta en recepción el acceso a las zonas comunes y concierta previamente las visitas de grupo.',
      en: 'The hotel operates year-round. Ask reception about access to common areas and arrange group visits in advance.',
      zh: '酒店全年营业。公共区域参观请先问前台，团体参观须提前联系。',
    },
    fee: {
      es: 'Alojamiento y restauración se cobran según la reserva o el consumo. Para una visita de grupo, consulta las condiciones del establecimiento.',
      en: 'Accommodation and dining are charged according to your booking or order. Ask the hotel about conditions for group visits.',
      zh: '住宿、餐饮按预订或消费结算。团体参观的安排和费用以酒店答复为准。',
    },
  },
  'cerca/playa-la-hita': coastalWalk,
  'cerca/playa-las-salinas-los-alcazares': coastalWalk,
};

export function nearbyAdmission(place: NearbyPlace, locale: Locale) {
  const entry = specific[place.slug] ?? {
    sea: beach,
    lagoon: beach,
    nature: coastalWalk,
    outdoor: outdoors,
    closed: outdoors,
    church: worship,
    museum: undefined,
    hotel: undefined,
  }[place.kind];
  if (!entry) throw new Error(`Missing visitor hours and admission for ${place.slug}`);
  return { hours: entry.hours[locale], fee: entry.fee[locale], source: entry.source ?? place.source };
}

export const guideSections = {
  es: {
    explore: 'Descubre el lugar', tips: 'Consejos para la visita', highlights: 'Qué destaca', details: 'Historia, paisaje y experiencia',
    hours: 'Horario', fee: 'Entradas y tarifas', gettingThere: 'Cómo llegar', navigation: 'Dirección y mapa',
    name: 'Nombre local', type: 'Tipo de lugar', arrival: 'Referencia de llegada', country: 'País', countryName: 'España',
    operation: 'Espacio de visita', feeQ: '¿Tengo que comprar entrada?', approachQ: '¿Qué referencia uso al llegar?',
    ratings: 'Ver valoraciones en Google Maps',
    kinds: { sea: 'Playa del Mediterráneo', lagoon: 'Playa del Mar Menor', nature: 'Playa y humedal', museum: 'Museo', church: 'Edificio religioso', outdoor: 'Patrimonio al aire libre', hotel: 'Balneario y alojamiento histórico', closed: 'Patrimonio arquitectónico' },
  },
  en: {
    explore: 'Explore the site', tips: 'Visit tips', highlights: 'Highlights', details: 'History, setting and what to see',
    hours: 'Opening hours', fee: 'Admission and fees', gettingThere: 'Getting there', navigation: 'Address and map',
    name: 'Local name', type: 'Attraction type', arrival: 'Arrival landmark', country: 'Country', countryName: 'Spain',
    operation: 'Visitor access', feeQ: 'Do I need an admission ticket?', approachQ: 'What landmark should I look for on arrival?',
    ratings: 'See ratings on Google Maps',
    kinds: { sea: 'Mediterranean beach', lagoon: 'Mar Menor beach', nature: 'Beach and wetland', museum: 'Museum', church: 'Religious building', outdoor: 'Outdoor heritage site', hotel: 'Historic bathing hotel', closed: 'Architectural heritage' },
  },
  zh: {
    explore: '探索景点', tips: '游览建议', highlights: '景区特色', details: '发现魅力',
    hours: '开放时间', fee: '门票与费用', gettingThere: '交通方式', navigation: '交通指南',
    name: '当地名称', type: '景点类型', arrival: '到达地标', country: '国家', countryName: '西班牙',
    operation: '参观方式', feeQ: '到访前需要购票吗？', approachQ: '抵达后用什么地标辨认入口？',
    ratings: '查看 Google 地图评分',
    kinds: { sea: '地中海海滩', lagoon: '小海潟湖海滩', nature: '海滩与湿地', museum: '博物馆', church: '宗教建筑', outdoor: '室外文化地标', hotel: '历史浴场酒店', closed: '建筑文化遗产' },
  },
} as const;

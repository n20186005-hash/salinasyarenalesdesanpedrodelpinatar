import type { Locale } from '@/i18n/routing';
import type { Place } from './places';

type Visit = { access: string; advice: string; photo: string };
const beachAccess = {
  es: 'Acceso libre al arenal. Consulta los carteles de acceso y el calendario local de socorrismo y servicios.',
  en: 'The beach is free to access. Check the entrance signs and local schedule for lifeguards and facilities.',
  zh: '沙滩免费开放。救生值守和服务设施请看入口公告及当地安排。',
};
const outdoor = {
  es: { access: 'La visita descrita se realiza desde el espacio público exterior.', advice: 'Respeta cierres, recintos y caminos privados. Utiliza los cruces al pasar de una acera a otra.', photo: 'Empieza con una vista amplia para mostrar el entorno y acércate después a los detalles desde el espacio público.' },
  en: { access: 'This visit takes in the exterior from public space.', advice: 'Respect closures, enclosures and private paths. Use marked crossings between pavements.', photo: 'Start with a wide view showing the setting, then photograph details from public space.' },
  zh: { access: '从公共空间参观外观。', advice: '遵守封闭告示，不进入围栏或私人路段。过街走人行横道。', photo: '先拍能交代地点环境的全景，再从公共区域找细节。' },
} satisfies Record<Locale, Visit>;

const museum = {
  es: { access: 'Consulta el horario, tarifas y condiciones de visita en la ficha enlazada antes de salir.', advice: 'Si viajas en grupo, pregunta por las condiciones de visita. Comprueba el horario de festivos.', photo: 'Fotografía la fachada desde la entrada y pregunta en recepción por las normas de fotografía en las salas.' },
  en: { access: 'Check the linked listing for opening times, admission and visit arrangements before leaving.', advice: 'Ask about group arrangements if needed and check holiday opening times.', photo: 'Photograph the façade from the entrance and ask reception about photography inside.' },
  zh: { access: '出发前通过景点链接查看开放时间、票价与参观方式。', advice: '团体参观可先联系场馆，逢节假日留意开放公告。', photo: '可从入口拍外立面。入馆后向前台询问展厅拍摄规则。' },
} satisfies Record<Locale, Visit>;

const church = {
  es: { access: 'La vista exterior se hace desde el espacio público. Consulta con la parroquia antes de planificar el interior.', advice: 'Deja paso a quienes asisten a los oficios y mantén el silencio en el interior.', photo: 'Busca un ángulo abierto desde la calle o la plaza. Consulta las normas antes de fotografiar dentro.' },
  en: { access: 'View the exterior from public space. Ask the parish before planning an interior visit.', advice: 'Give worshippers space and keep your voice low inside.', photo: 'Find an open angle from the street or square. Check the rules before photographing indoors.' },
  zh: { access: '可从公共空间看外观。计划入内时先联系堂区。', advice: '礼拜时给信众留出通道，进入室内后放低声音。', photo: '从街道或广场找开阔角度。室内拍摄先看场所规定。' },
} satisfies Record<Locale, Visit>;

const sea = {
  es: { access: beachAccess.es, advice: 'Consulta las banderas y el oleaje. Usa los accesos señalizados y deja libres las dunas y la vegetación.', photo: 'Desde el acceso público, toma una vista oblicua para que la línea de rompiente marque la curva de la playa.' },
  en: { access: beachAccess.en, advice: 'Check flags and waves. Use marked approaches and stay clear of dunes and vegetation.', photo: 'From the public approach, shoot along the shoreline so the breaking waves show the curve of the beach.' },
  zh: { access: beachAccess.zh, advice: '留意警示旗和浪况，走有标识的入口，绕开沙丘与植被。', photo: '从公共入口斜向沿岸取景，用浪线勾出海滩的弧线。' },
} satisfies Record<Locale, Visit>;

const lagoon = {
  es: { access: beachAccess.es, advice: 'Consulta las banderas y avisos de baño; separa el paseo a pie de las zonas reservadas para deportes o embarcaciones.', photo: 'Busca un encuadre bajo desde un acceso público y usa la orilla de la laguna como línea de fuga.' },
  en: { access: beachAccess.en, advice: 'Read the bathing flags and notices, and keep your walk clear of designated watersport or boating areas.', photo: 'Try a low angle from a public access point with the lagoon shore as a leading line.' },
  zh: { access: beachAccess.zh, advice: '查看警示旗和水域公告，步行时避开水上运动与船只专用区。', photo: '从公共入口降低机位，用潟湖岸线把视线带向远处。' },
} satisfies Record<Locale, Visit>;

const nature = {
  es: { ...sea.es, access: 'Usa los accesos y pasos habilitados para observar la costa.', advice: 'Mantén distancia con las aves y la vegetación. Lleva prismáticos y permanece en el recorrido habilitado.', photo: 'Usa un teleobjetivo desde el camino para registrar las aves sin acercarte a ellas.' },
  en: { ...sea.en, access: 'Use designated approaches and paths to see the coast.', advice: 'Keep away from birds and vegetation. Bring binoculars and stay on designated paths.', photo: 'Use a long lens from the path to photograph birds without approaching them.' },
  zh: { ...sea.zh, access: '沿指定入口和步道观赏海岸。', advice: '带望远镜，在指定路线内与鸟类和植被保持距离。', photo: '在步道上用长焦拍鸟，避免走近。' },
} satisfies Record<Locale, Visit>;

const hotel = {
  es: { ...museum.es, access: 'Consulta en recepción el acceso a las zonas comunes. Las reservas y el alojamiento tienen sus propias tarifas.' },
  en: { ...museum.en, access: 'Ask reception about access to common areas. Bookings and accommodation have separate rates.' },
  zh: { ...museum.zh, access: '公共空间请向前台咨询。预订和住宿按旅馆收费。' },
} satisfies Record<Locale, Visit>;

const closed = {
  es: { ...outdoor.es, access: 'Turismo Región de Murcia indica cierre temporal. La visita propuesta se limita al exterior.' },
  en: { ...outdoor.en, access: 'The regional tourism office lists a temporary closure. Plan to see the exterior only.' },
  zh: { ...outdoor.zh, access: '穆尔西亚旅游局标示暂时关闭。行程可安排外观。' },
} satisfies Record<Locale, Visit>;

const templates = { sea, lagoon, nature, museum, church, outdoor, hotel, closed };

const specificAccess: Record<string, Record<Locale, string>> = {
  'cerca/banos-de-lodo': {
    es: 'Acceso libre y gratuito desde el paseo de la Mota, junto al Molino de Quintín.',
    en: 'Free public access from Paseo de la Mota, beside the Quintín windmill.',
    zh: '从金廷风车旁的莫塔步道免费进入。',
  },
  'cerca/museo-del-mar': {
    es: 'Entrada gratuita. De martes a sábado, 9:30–13:30. Confirma festivos en el 606 120 842.',
    en: 'Free admission. Tuesday to Saturday, 09:30–13:30. For holidays, call +34 606 120 842.',
    zh: '免费入场。周二至周六 09:30–13:30。节假日可致电 +34 606 120 842 查询。',
  },
  'cerca/museo-historia-local-san-javier': {
    es: 'Entrada gratuita. De martes a sábado por la mañana, 9:30–13:30. De martes a viernes también abre por la tarde: 18:00–20:30 de abril a septiembre y 16:00–18:30 de octubre a marzo.',
    en: 'Free admission. Tuesday to Saturday, 09:30–13:30. On Tuesday to Friday the museum also opens 18:00–20:30 from April to September and 16:00–18:30 from October to March.',
    zh: '免费入场。周二至周六 09:30–13:30。周二至周五另设下午场，4–9 月为 18:00–20:30，10 月至次年 3 月为 16:00–18:30。',
  },
  'cerca/museo-aeronautico-los-alcazares': {
    es: 'De lunes a viernes, 9:00–14:00, y en verano 10:00–13:00. Los grupos deben concertar la visita.',
    en: 'Monday to Friday, 09:00–14:00, and 10:00–13:00 in summer. Groups must arrange their visit in advance.',
    zh: '周一至周五 09:00–14:00，夏季为 10:00–13:00。团体需要预约。',
  },
  'centro-de-visitantes': {
    es: 'Entrada gratuita. Cierra los lunes. Consulta el horario de verano e invierno con el centro: 968 178 139.',
    en: 'Free admission. Closed Mondays. Check summer and winter hours with the centre at +34 968 178 139.',
    zh: '免费入场，周一关闭。分夏季和冬季时段，可致电 +34 968 178 139 咨询。',
  },
  'cerca/museo-baron-de-benifayo': {
    es: 'De martes a sábado, 10:00–14:00. Los martes y jueves hay horario de tarde, con horarios distintos en verano e invierno.',
    en: 'Tuesday to Saturday, 10:00–14:00. The museum also opens on Tuesday and Thursday afternoons, with different summer and winter hours.',
    zh: '周二至周六 10:00–14:00。周二和周四下午也开放，夏季和冬季时间不同。',
  },
};

export function placeVisit(place: Place, locale: Locale): Visit {
  const visit = templates[place.kind][locale];
  return { ...visit, access: specificAccess[place.slug]?.[locale] ?? visit.access };
}

const transport = {
  park: {
    es: 'Desde San Pedro sigue la avenida del Puerto hacia el parque y elige el acceso específico del mapa. Las pasarelas y senderos conectan los puntos públicos.',
    en: 'From San Pedro follow Avenida del Puerto toward the park and use the specific approach on the map. Boardwalks and trails connect the public points.',
    zh: '从圣佩德罗沿港口大道前往公园，再按地图进入对应景点。各公共游览点之间设有步道或栈道。',
  },
  pedro: {
    es: 'Desde la AP-7 o la N-332 toma el acceso a San Pedro del Pinatar. Sigue el destino de esta página: el casco urbano, Lo Pagán y El Mojón tienen accesos distintos.',
    en: 'Use the San Pedro del Pinatar exit from the AP-7 or N-332. Follow this page’s destination: the town centre, Lo Pagán and El Mojón are reached by different approaches.',
    zh: '从 AP-7 或 N-332 驶向圣佩德罗德尔皮纳塔尔。镇中心、洛帕甘和莫洪走不同入口，按本页地点导航。',
  },
  ribera: {
    es: 'Dirígete a Santiago de la Ribera desde San Javier y usa la dirección indicada. Para las paradas de costa, enlaza a pie por los tramos públicos de la ribera.',
    en: 'Head for Santiago de la Ribera from San Javier and use the address shown. For waterfront stops, continue on foot along the public shoreline.',
    zh: '从圣哈维尔驶向圣地亚哥德拉里韦拉，再按地址定位。滨水景点之间可沿公共岸线步行。',
  },
  javier: {
    es: 'El destino está en el núcleo de San Javier. Usa la dirección indicada para orientarte desde la red de calles del centro.',
    en: 'The destination is in San Javier proper. Use the address shown to find it from the town centre streets.',
    zh: '景点在圣哈维尔城区，进入中心街区后按本页地址定位。',
  },
  alcazares: {
    es: 'Entra en Los Alcázares y selecciona el punto del mapa antes de bajar al paseo o dirigirte a las afueras. Las paradas costeras se pueden combinar a pie desde el paseo público.',
    en: 'Head for Los Alcázares and select the mapped point before turning toward the promenade or town outskirts. Combine waterfront stops on foot via the public promenade.',
    zh: '前往洛斯阿尔卡萨雷斯后，先按本页定位确认走海滨还是往城郊。海滨景点可沿公共步道串联。',
  },
  manga: {
    es: 'Por tierra, entra en La Manga desde el sur y sigue la Gran Vía hasta el acceso indicado. Ten en cuenta el recorrido por carretera si vienes desde las salinas.',
    en: 'By road, enter La Manga from the south and follow Gran Vía to the mapped approach. Allow for the road journey if coming from the salt flats.',
    zh: '陆路从南端进入拉曼加，沿主干道开到地图所示入口。从盐田出发时，把绕行的车程算进行程。',
  },
} satisfies Record<Place['area'], Record<Locale, string>>;

const stay = {
  park: 'pedro',
  pedro: 'pedro',
  ribera: 'ribera',
  javier: 'ribera',
  alcazares: 'alcazares',
  manga: 'manga',
} as const;

const bases = {
  pedro: {
    es: 'Elige Lo Pagán para salir a pie hacia la laguna o el centro de San Pedro para combinar la costa con los museos.',
    en: 'Stay in Lo Pagán for walks to the lagoon, or in central San Pedro to combine the coast and museums.',
    zh: '想步行到潟湖，可住洛帕甘。打算把海滨与博物馆一起游览，可住圣佩德罗镇中心。',
  },
  ribera: {
    es: 'Santiago de la Ribera es una base práctica si quieres terminar el día en el paseo y reservar otro tramo de la jornada para el casco de San Javier.',
    en: 'Santiago de la Ribera works well if you want to end the day by the waterfront and set aside part of it for San Javier town centre.',
    zh: '想白天逛圣哈维尔镇中心、晚间沿海滨散步，可住圣地亚哥德拉里韦拉。',
  },
  alcazares: {
    es: 'Busca alojamiento en el centro para visitar el frente histórico a pie, o en Los Narejos si tu plan se concentra al norte del municipio.',
    en: 'Stay in the centre to walk the historic waterfront, or choose Los Narejos for a trip focused on the north of town.',
    zh: '想步行逛老海滨，可住市中心。行程集中在镇北一带，可选洛斯纳雷霍斯。',
  },
  manga: {
    es: 'Para visitar varias playas de La Manga, busca alojamiento en el mismo sector de la franja y deja el recorrido de las salinas para otro día.',
    en: 'To visit several La Manga beaches, stay in the same stretch of the strip and visit the salt flats on a separate day.',
    zh: '想连游拉曼加的几处海滩，可住同一段狭长沙洲，把盐田公园另排一天。',
  },
} satisfies Record<string, Record<Locale, string>>;

export function placeTravel(place: Place, locale: Locale) {
  return { directions: transport[place.area][locale], stay: bases[stay[place.area]][locale] };
}

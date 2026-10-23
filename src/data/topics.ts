/**
 * 主题页内容注册表 —— Salinas y Arenales de San Pedro del Pinatar
 * ---------------------------------------------------------------
 * 40 个独立主题页面（西语优先，重点页提供英语版）。
 * 内容均基于公开资料（穆尔西亚大区旅游局、圣佩德罗德尔皮纳塔尔市政府、
 * 拉姆萨尔/欧盟 Natura 2000 资料）整理，并避免无来源的承诺性表述。
 *
 * 每个主题：slug（可与 URL 段一致，含斜杠表示多级路径）、category、
 * summary（卡片用）、content（按 locale 提供）。
 */
import type { Locale } from '@/i18n/routing';

export type TopicSection = { heading: string; body: string[] };
export type TopicFaq = { q: string; a: string };
export type TopicContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
};
export type TopicCategory =
  | 'visitor'
  | 'nature'
  | 'routes'
  | 'beaches'
  | 'food'
  | 'around'
  | 'itinerary';
export type Topic = {
  slug: string;
  category: TopicCategory;
  summary: string;
  content: Partial<Record<Locale, TopicContent>>;
};

export const TOPICS: Topic[] = [
  /* ===================== 1. 游客中心 ===================== */
  {
    slug: 'centro-de-visitantes',
    category: 'visitor',
    summary:
      'El Centro de Visitantes Las Salinas explica el funcionamiento de las salinas, la flora y la observación de aves con paneles y maquetas.',
    content: {
      es: {
        metaTitle:
          'Centro de Visitantes Las Salinas (San Pedro del Pinatar): qué ver y horarios',
        metaDescription:
          'Guía del Centro de Visitantes Las Salinas en San Pedro del Pinatar: exposiciones, ubicación junto a las salinas, horarios y cómo preparar la visita.',
        h1: 'Centro de Visitantes Las Salinas',
        intro:
          'El Centro de Visitantes Las Salinas es el punto de acogida del Parque Regional. Reúne la información básica sobre cómo funcionan las salinas, la fauna que las habita y las rutas disponibles, y suele ser el mejor sitio para orientarse antes de salir a los senderos.',
        sections: [
          {
            heading: 'Qué encontrarás dentro',
            body: [
              'El edificio suele contar con paneles explicativos sobre el ciclo de producción de la sal, maquetas del sistema de balsas y vitrinas con ejemplares de la fauna y la flora del parque.',
              'También se exponen mapas de las rutas señalizadas y, en muchos casos, una zona de observación o telescopio para aproximarse a las aves sin molestarlas.',
            ],
          },
          {
            heading: 'Dónde está y cómo llegar',
            body: [
              'Se sitúa en la zona de acceso principal al parque, junto a una de las áreas de aparcamiento gratuito, a pocos kilómetros del centro de San Pedro del Pinatar.',
              'Desde el pueblo se puede llegar en coche o en bicicleta; la zona está señalizada como "Parque Regional" o "Salinas".',
            ],
          },
          {
            heading: 'Horarios y contacto',
            body: [
              'El centro suele abrir en horario de mañana, con cierre los lunes o en fechas festivas. Los horarios cambian a lo largo del año y en periodos de mayor afluencia.',
              'Antes de venir, consulta los horarios vigentes en el Portal de Turismo de la Región de Murcia o en el Ayuntamiento de San Pedro del Pinatar; no publicamos teléfono propio para no dar datos que puedan quedar desactualizados.',
            ],
          },
        ],
        faq: [
          {
            q: '¿El Centro de Visitantes es gratuito?',
            a: 'Sí, la entrada al centro y al parque es gratuita. Algunas actividades guiadas organizadas por las autoridades pueden tener su propia organización, pero la visita libre no cuesta nada.',
          },
          {
            q: '¿Merece la pena entrar antes de recorrer el parque?',
            a: 'Sí. Una parada breve en el centro ayuda a entender qué estás viendo, dónde están los observatorios y qué rutas son mejores según la hora y la temporada.',
          },
          {
            q: '¿Hay atención en otros idiomas?',
            a: 'La señalización y el material suelen estar en español; el personal puede orientarte sobre rutas y aves. Si viajas con información descargada de antemano, será más fácil seguir la visita.',
          },
        ],
      },
      en: {
        metaTitle:
          'Las Salinas Visitor Centre (San Pedro del Pinatar): what to see & opening hours',
        metaDescription:
          'Guide to the Las Salinas Visitor Centre in San Pedro del Pinatar: exhibitions, location by the salt flats, opening hours and how to plan your visit.',
        h1: 'Las Salinas Visitor Centre',
        intro:
          'The Las Salinas Visitor Centre is the welcome point for the Regional Park. It brings together the basics on how the salt pans work, the wildlife that lives there and the trails available, and is usually the best place to get oriented before heading out onto the paths.',
        sections: [
          {
            heading: 'What you will find inside',
            body: [
              'The building usually has explanatory panels on the salt-production cycle, models of the pond system and display cases with examples of the park’s fauna and flora.',
              'There are also route maps and, in many cases, a viewing area or telescope to get close to the birds without disturbing them.',
            ],
          },
          {
            heading: 'Where it is and how to get there',
            body: [
              'It sits in the park’s main access area, next to one of the free car parks, a few kilometres from the centre of San Pedro del Pinatar.',
              'From town you can arrive by car or by bike; the area is signposted as "Parque Regional" or "Salinas".',
            ],
          },
          {
            heading: 'Opening hours and contact',
            body: [
              'The centre typically opens in the morning and may be closed on Mondays or public holidays. Hours change through the year and at busier times.',
              'Before you come, check current hours on the Region of Murcia Tourism Portal or the San Pedro del Pinatar Town Council; we do not publish our own phone number to avoid sharing details that may go out of date.',
            ],
          },
        ],
        faq: [
          {
            q: 'Is the Visitor Centre free?',
            a: 'Yes, entry to the centre and the park is free. Some guided activities run by the authorities may be organised separately, but free self-guided visiting costs nothing.',
          },
          {
            q: 'Is it worth going in before walking the park?',
            a: 'Yes. A short stop helps you understand what you are looking at, where the hides are and which routes suit the time of day and season.',
          },
          {
            q: 'Is information available in other languages?',
            a: 'Signage and material are usually in Spanish; staff can point you to routes and birds. Downloading information in advance makes the visit easier to follow.',
          },
        ],
      },
    },
  },

  /* ===================== 2. 如何到达 ===================== */
  {
    slug: 'como-llegar',
    category: 'visitor',
    summary:
      'Cómo llegar a las Salinas de San Pedro del Pinatar desde Murcia, Cartagena, Alicante o en transporte público, con las entradas principales.',
    content: {
      es: {
        metaTitle:
          'Cómo llegar a las Salinas de San Pedro del Pinatar: desde Murcia, Cartagena y Alicante',
        metaDescription:
          'Guía de acceso a las Salinas de San Pedro del Pinatar: coche desde Murcia y Cartagena, autobús, aeropuertos más cercanos y las entradas al parque.',
        h1: 'Cómo llegar a las Salinas de San Pedro del Pinatar',
        intro:
          'El parque se encuentra en el municipio de San Pedro del Pinatar, en el lado norte del Mar Menor, entre la laguna y el Mediterráneo. Se puede visitar en coche, en autobús o, para quien se aloje en el pueblo, a incluso a pie o en bicicleta.',
        sections: [
          {
            heading: 'En coche',
            body: [
              'Desde Murcia capital toma la autovía del Mediterráneo (AP-7) hacia Cartagena y sal por San Pedro del Pinatar; son unos 45 km.',
              'Desde Cartagena son aproximadamente 20 km por la RM-3 y la AP-7. Sigue los letreros de "Salinas" o "Parque Regional".',
            ],
          },
          {
            heading: 'Transporte público',
            body: [
              'Los autobuses interurbanos conectan San Pedro del Pinatar con Murcia y Cartagena; dentro del pueblo hay líneas de autobús local.',
              'Desde la parada más cercana al núcleo urbano hasta la entrada principal del parque hay algo más de 2 km, caminables o en bici.',
            ],
          },
          {
            heading: 'En avión',
            body: [
              'El aeropuerto más cercano es el Aeropuerto Internacional de Murcia (RMU), a unos 15 km.',
              'El Aeropuerto de Alicante-Elche (ALC) queda al norte, a unos 75 km, y suele tener más conexiones internacionales.',
            ],
          },
          {
            heading: 'Entradas y dónde aparcar',
            body: [
              'El parque tiene varias bocacalles y áreas de aparcamiento gratuito señalizadas. La principal, junto al Centro de Visitantes, es la más usada como punto de inicio.',
              'En fin de semana y en temporada alta las plazas se llenan pronto; conviene llegar a primera hora. Más detalle en la página de aparcamiento.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede ir en transporte público since Murcia?',
            a: 'Sí, hay autobuses interurbanos que llegan a San Pedro del Pinatar; desde el centro del pueblo hasta el parque quedan unos 2 km que se hacen a pie o en bici.',
          },
          {
            q: '¿Cuál es el aeropuerto más cercano?',
            a: 'El Aeropuerto Internacional de Murcia (RMU) está a unos 15 km; el de Alicante (ALC) a unos 75 km y suele tener más vuelos internacionales.',
          },
          {
            q: '¿Hay peaje en la autovía?',
            a: 'La AP-7 en esta zona es de peaje; la autovía A-7 es una alternativa sin peaje más lenta. Consulta el trayecto según tu punto de salida.',
          },
        ],
      },
      en: {
        metaTitle:
          'How to get to the Salinas de San Pedro del Pinatar: from Murcia, Cartagena and Alicante',
        metaDescription:
          'Access guide to the Salinas de San Pedro del Pinatar: by car from Murcia and Cartagena, by bus, nearest airports and the park entrances.',
        h1: 'How to get to the Salinas de San Pedro del Pinatar',
        intro:
          'The park lies in the municipality of San Pedro del Pinatar, on the northern side of the Mar Menor, between the lagoon and the Mediterranean. You can visit by car, by bus, or — for those staying in town — even on foot or by bike.',
        sections: [
          {
            heading: 'By car',
            body: [
              'From Murcia city take the Mediterranean motorway (AP-7) towards Cartagena and exit at San Pedro del Pinatar; it is about 45 km.',
              'From Cartagena it is roughly 20 km via the RM-3 and AP-7. Follow the signs for "Salinas" or "Parque Regional".',
            ],
          },
          {
            heading: 'Public transport',
            body: [
              'Interurban buses connect San Pedro del Pinatar with Murcia and Cartagena; there are also local town bus lines.',
              'From the nearest stop in the town centre to the park’s main entrance is a little over 2 km, walkable or by bike.',
            ],
          },
          {
            heading: 'By air',
            body: [
              'The nearest airport is Murcia International Airport (RMU), about 15 km away.',
              'Alicante–Elche Airport (ALC) is to the north, about 75 km away, and usually has more international connections.',
            ],
          },
          {
            heading: 'Entrances and where to park',
            body: [
              'The park has several signed access points and free car parks. The main one, next to the Visitor Centre, is the most used as a starting point.',
              'At weekends and in high season the spaces fill early; arrive first thing. More detail is on the parking page.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can I get there by public transport from Murcia?',
            a: 'Yes, interurban buses reach San Pedro del Pinatar; from the town centre to the park is about 2 km, on foot or by bike.',
          },
          {
            q: 'Which is the nearest airport?',
            a: 'Murcia International Airport (RMU) is about 15 km away; Alicante (ALC) is about 75 km north and usually has more international flights.',
          },
          {
            q: 'Is the motorway tolled?',
            a: 'The AP-7 here is a toll road; the A-7 is a slower toll-free alternative. Check the route from your starting point.',
          },
        ],
      },
    },
  },

  /* ===================== 3. 停车 ===================== */
  {
    slug: 'aparcamiento',
    category: 'visitor',
    summary:
      'Dónde aparcar para visitar las Salinas: áreas gratuitas junto al Centro de Visitantes, en la playa y en la Marina de las Salinas.',
    content: {
      es: {
        metaTitle:
          'Dónde aparcar para visitar las Salinas de San Pedro del Pinatar',
        metaDescription:
          'Mapa de aparcamientos gratuitos para las Salinas: zona del Centro de Visitantes, Playa de la Llana y Marina de las Salinas, y cómo enlazan con los senderos.',
        h1: 'Dónde aparcar para visitar las Salinas',
        intro:
          'El parque y su entorno cuentan con varias zonas de aparcamiento gratuito, casi todas sin barrera. Elegir bien el punto de partida hace la visita más cómoda, porque cada aparcamiento enlaza con un tipo distinto de ruta o de playa.',
        sections: [
          {
            heading: 'Aparcamiento del Centro de Visitantes',
            body: [
              'Es el más usado como base. Está junto a la zona de acogida y a los primeros observatorios de aves, y suele tener más plazas y servicios.',
              'Se llena pronto en fin de semana y en temporada alta; conviene llegar a primera hora de la mañana.',
            ],
          },
          {
            heading: 'Aparcamiento de la Playa de la Llana',
            body: [
              'Da acceso directo a la playa mediterránea y a la senda costera de dunas. Ideal si tu plan es playa y paseo por la orilla.',
              'En verano es de los más demandados; la arena junto a la calzada invita a no aparcar fuera de las zonas señalizadas.',
            ],
          },
          {
            heading: 'Marina de las Salinas y Lo Pagán',
            body: [
              'La zona portuaria y el frente marítimo de Lo Pagán tienen aparcamiento para quien combina el paseo de la marina con la gastronomía o los baños de lodo.',
              'Desde aquí se camina o se va en bici hacia las pasarelas del Mar Menor y los accesos sur del parque.',
            ],
          },
        ],
        faq: [
          {
            q: '¿El aparcamiento es gratuito?',
            a: 'Sí, las áreas habilitadas junto al parque y en el entorno son gratuitas y sin barrera. No hay que pagar por entrar ni por aparcar en los puntos señalizados.',
          },
          {
            q: '¿Se puede aparcar en la arena?',
            a: 'No se recomienda ni en la arena ni fuera de las zonas señalizadas: se puede quedar el coche atascado y se daña la duna, que es frágil.',
          },
          {
            q: '¿Hay aparcamiento para autocaravanas?',
            a: 'El entorno admite vehículos grandes en las zonas habilitadas, pero conviene verificar las restricciones locales y no pernoctar donde esté prohibido.',
          },
        ],
      },
      en: {
        metaTitle: 'Where to park to visit the Salinas de San Pedro del Pinatar',
        metaDescription:
          'Free parking map for the Salinas: Visitor Centre area, Playa de la Llana and Marina de las Salinas, and how they link to the trails.',
        h1: 'Where to park to visit the Salinas',
        intro:
          'The park and its surroundings have several free, barrier-free car parks. Picking the right starting point makes the visit easier, because each car park links to a different type of trail or beach.',
        sections: [
          {
            heading: 'Visitor Centre car park',
            body: [
              'This is the most used base. It is next to the welcome area and the first bird hides, and usually has more spaces and facilities.',
              'It fills early at weekends and in high season; arrive first thing in the morning.',
            ],
          },
          {
            heading: 'Playa de la Llana car park',
            body: [
              'It gives direct access to the Mediterranean beach and the coastal dune path. Ideal if your plan is beach and shore walking.',
              'In summer it is among the most sought-after; the sand by the road tempts people not to park outside the marked areas.',
            ],
          },
          {
            heading: 'Marina de las Salinas and Lo Pagán',
            body: [
              'The harbour area and the Lo Pagán seafront have parking for those who combine the marina walk with food or the mud baths.',
              'From here you walk or cycle to the Mar Menor boardwalks and the southern accesses to the park.',
            ],
          },
        ],
        faq: [
          {
            q: 'Is parking free?',
            a: 'Yes, the areas prepared by the park and its surroundings are free and barrier-free. You do not pay to enter or to park in the signed spots.',
          },
          {
            q: 'Can I park on the sand?',
            a: 'It is not recommended on the sand or outside marked areas: the car can get stuck and the fragile dune is damaged.',
          },
          {
            q: 'Is there parking for motorhomes?',
            a: 'The area takes larger vehicles in the prepared zones, but check local restrictions and do not overnight where it is forbidden.',
          },
        ],
      },
    },
  },

  /* ===================== 4. 开放与费用 ===================== */
  {
    slug: 'horarios-y-entrada',
    category: 'visitor',
    summary:
      'Diferencia entre el espacio natural abierto, el Centro de Visitantes y las actividades; la entrada al parque es gratuita.',
    content: {
      es: {
        metaTitle:
          'Horarios y entrada a las Salinas de San Pedro del Pinatar: ¿se paga?',
        metaDescription:
          'Distinción entre el acceso libre al espacio natural, el horario del Centro de Visitantes y las actividades guiadas en las Salinas de San Pedro.',
        h1: 'Horarios y acceso a las Salinas',
        intro:
          'Una misma visita puede combinar tres cosas distintas: el espacio natural al aire libre, el Centro de Visitantes y las actividades organizadas. Conviene no confundirlas: el acceso al parque es libre, pero el centro y las visitas guiadas siguen sus propios horarios.',
        sections: [
          {
            heading: 'El espacio natural',
            body: [
              'Las zonas de paso señalizadas (senderos, pasarelas y observatorios) son de uso público y gratuito.',
              'No hay taquilla ni control de acceso en los caminos; la visita se autogestiona respetando las normas del parque.',
            ],
          },
          {
            heading: 'El Centro de Visitantes',
            body: [
              'Abre en horario de mañana y suele cerrar uno o dos días a la semana; los horarios varían según la época del año.',
              'Consulta los horarios vigentes en las fuentes oficiales antes de venir para no encontrártelo cerrado.',
            ],
          },
          {
            heading: 'Actividades y visitas guiadas',
            body: [
              'Las autoridades y entidades locales organizan rutas guiadas, talleres y observaciones en fechas concretas.',
              'Estas actividades tienen su propia convocatoria y aforo; la entrada general al parque no incluye automáticamente una plaza en ellas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Cuánto cuesta entrar al parque?',
            a: 'Nada. El Parque Regional es un espacio natural público de acceso gratuito y libre durante todo el año.',
          },
          {
            q: '¿Se puede entrar en cualquier momento?',
            a: 'Los caminos señalizados son de uso público, pero la luz, el calor y la observación de aves hacen que la mañana y el atardecer sean los mejores momentos. El Centro de Visitantes, en cambio, sigue horario de apertura.',
          },
          {
            q: '¿Hay que reservar para visitar las salinas?',
            a: 'No para la visita libre. Solo las actividades guiadas pueden requerir inscripción según la organización que las convoque.',
          },
        ],
      },
    },
  },

  /* ===================== 5. 火烈鸟 ===================== */
  {
    slug: 'flamencos',
    category: 'nature',
    summary:
      'Dónde ver flamencos en San Pedro del Pinatar casi todo el año, desde qué puntos observarlos y por qué cambian de número según la temporada.',
    content: {
      es: {
        metaTitle: 'Dónde ver flamencos en San Pedro del Pinatar (guía de observación)',
        metaDescription:
          'Cómo y dónde ver flamencos en las Salinas de San Pedro del Pinatar: observatorios, mejor momento, equipo y límites de la observación.',
        h1: 'Dónde ver flamencos en San Pedro del Pinatar',
        intro:
          'El flamenco común (Phoenicopterus roseus) es uno de los reclamos del parque, pero no es un ave de una sola estación: se puede ver a lo largo de todo el año, con más o menos ejemplares según los meses. La clave es saber dónde mirar y no esperar una "fecha garantizada".',
        sections: [
          {
            heading: 'Dónde observarlos',
            body: [
              'Los observatorios y pasarelas señalizados son los puntos habilitados para acercarse sin entrar en las balsas. Desde ellos se ven bandadas alimentándose en las lagunas.',
              'Evita acercarte a la orilla de las balsas o usar drones: el menor disturbio hace que las aves se alejen y se pierda la oportunidad para quien viene detrás.',
            ],
          },
          {
            heading: 'Mejor momento del día',
            body: [
              'Al amanecer y al atardecer los flamencos están más activos y la luz es mejor para verlos y fotografiarlos.',
              'En pleno mediodía suelen descansar o alejarse de las zonas visibles, sobre todo en verano.',
            ],
          },
          {
            heading: 'Equipo recomendado',
            body: [
              'Unos prismáticos o un telescopio já son suficientes para disfrutarlos; un teleobjetivo largo ayuda a la fotografía sin molestar.',
              'Lleva agua, sombrero y ropa clara: gran parte de la observación se hace a pleno sol y sin apenas sombra.',
            ],
          },
          {
            heading: 'Por qué cambian de número',
            body: [
              'Los flamencos se mueven según el nivel del agua, la salinidad y la disponibilidad de alimento; por eso un mismo punto puede tener muchos ejemplares un mes y pocos al siguiente.',
              'No prometemos avistamientos concretos: la observación depende siempre de las condiciones del momento.',
            ],
          },
        ],
        faq: [
          {
            q: '¿En qué meses hay más flamencos?',
            a: 'Se ven durante todo el año. Las cifras suelen crecer en otoño e invierno con las aves invernantes y las migraciones, pero no hay un mes "garantizado": depende del agua y el alimento.',
          },
          {
            q: '¿Se pueden ver flamencos en verano?',
            a: 'Sí, aunque en menor número que en otoño e invierno. La mejor hora sigue siendo la mañana temprano o el atardecer.',
          },
          {
            q: '¿Puedo entrar en la balsa para acercarme?',
            a: 'No. Las balsas son zonas de producción y ecológicas, en su mayoría cerradas al público. Usa los observatorios y mantente en los senderos.',
          },
        ],
      },
      en: {
        metaTitle: 'Where to see flamingos in San Pedro del Pinatar (birdwatching guide)',
        metaDescription:
          'How and where to see flamingos in the Salinas de San Pedro del Pinatar: hides, best time, equipment and observation limits.',
        h1: 'Where to see flamingos in San Pedro del Pinatar',
        intro:
          'The Greater Flamingo (Phoenicopterus roseus) is one of the park’s headline birds, but it is not a one-season bird: it can be seen through the whole year, in greater or smaller numbers depending on the month. The key is knowing where to look and not expecting a "guaranteed date".',
        sections: [
          {
            heading: 'Where to watch them',
            body: [
              'The signed hides and boardwalks are the prepared spots to get close without entering the ponds. From there you can see flocks feeding in the lagoons.',
              'Avoid approaching the pond edges or using drones: the slightest disturbance makes the birds leave and spoils it for whoever comes next.',
            ],
          },
          {
            heading: 'Best time of day',
            body: [
              'At sunrise and sunset flamingos are most active and the light is best to see and photograph them.',
              'At midday they often rest or move away from visible areas, especially in summer.',
            ],
          },
          {
            heading: 'Recommended equipment',
            body: [
              'Binoculars or a spotting scope are enough to enjoy them; a long telephoto helps photography without disturbing.',
              'Bring water, a hat and light clothing: much of the watching is in full sun with little shade.',
            ],
          },
          {
            heading: 'Why numbers change',
            body: [
              'Flamingos move with water level, salinity and food availability; so the same spot can hold many birds one month and few the next.',
              'We do not promise specific sightings: observation always depends on the conditions at the time.',
            ],
          },
        ],
        faq: [
          {
            q: 'In which months are there most flamingos?',
            a: 'They are seen all year. Numbers usually grow in autumn and winter with wintering and migrating birds, but no month is "guaranteed": it depends on water and food.',
          },
          {
            q: 'Can you see flamingos in summer?',
            a: 'Yes, though in smaller numbers than in autumn and winter. Early morning or sunset remains the best time.',
          },
          {
            q: 'Can I go into the pond to get closer?',
            a: 'No. The ponds are working and ecological areas, mostly closed to the public. Use the hides and stay on the trails.',
          },
        ],
      },
    },
  },

  /* ===================== 6. 观鸟 ===================== */
  {
    slug: 'observacion-de-aves',
    category: 'nature',
    summary:
      'Guía de observación de aves en las Salinas: más de 130 especies, aves comunes, observatorios y buenas prácticas.',
    content: {
      es: {
        metaTitle: 'Observación de aves en las Salinas de San Pedro del Pinatar: guía',
        metaDescription:
          'Guía de aves de las Salinas: especies comunes (flamencos, avocetas, cigüeñuelas), observatorios, cuándo ir y buenas prácticas.',
        h1: 'Guía de observación de aves en las Salinas',
        intro:
          'El parque es uno de los humedales ornitológicos más importantes del Mediterráneo occidental, con más de 130 especies registradas a lo largo del año. No solo hay flamencos: las balsas y las dunas albergan una comunidad de aves muy variada.',
        sections: [
          {
            heading: 'Aves que puedes ver',
            body: [
              'Además del flamenco común, destacan la avoceta común, la cigüeñuela común, el charrancito, la garceta común y varias gaviotas.',
              'Aves rapaces como el águila pescadora aparecen en paso; las anátidas y limícolas cambian según la estación.',
            ],
          },
          {
            heading: 'Observatorios y pasarelas',
            body: [
              'El parque dispone de observatorios y pasarelas de madera que permiten acercarse sin entrar en las zonas de producción.',
              'Lleva siempre el mismo sentido de la marcha por los senderos señalizados para no invadir zonas sensibles.',
            ],
          },
          {
            heading: 'Buenas prácticas',
            body: [
              'Guarda silencio, no alimentes a las aves y no uses flash ni drones cerca de los observatorios.',
              'La mejor luz y actividad están al amanecer y al atardecer; lleva prismáticos y agua.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Cuántas especies hay en el parque?',
            a: 'Se han registrado más de 130 especies a lo largo del año, incluyendo flamencos, avocetas, cigüeñuelas, charranes, garcetas y diversas gaviotas.',
          },
          {
            q: '¿Qué ave es más fácil de ver?',
            a: 'La garceta común y la gaviota reidora están presentes casi todo el año; los flamencos y las avocetas dependen más de la temporada y el nivel del agua.',
          },
          {
            q: '¿Hace falta guía para observar aves?',
            a: 'No. Los senderos y observatorios son de libre acceso. Una visita guiada puede aportar contexto, pero la observación básica se hace por cuenta propia.',
          },
        ],
      },
    },
  },

  /* ===================== 7. 日落摄影 ===================== */
  {
    slug: 'atardecer-y-fotografia',
    category: 'nature',
    summary:
      'Los mejores puntos para fotografiar el atardecer en las Salinas: miradores, orientación, reflejos en las balsas y cómo volver.',
    content: {
      es: {
        metaTitle:
          'Atardecer y fotografía en las Salinas de San Pedro del Pinatar: dónde y cuándo',
        metaDescription:
          'Guía de fotografía de las Salinas: puntos de atardecer, reflejos en las balsas rosadas, equipo y ruta de vuelta con luz baja.',
        h1: 'Atardecer y fotografía en las Salinas',
        intro:
          'El parque ofrece algunos de los atardeceres más limpios de la costa murciana. La combinación de balsas, salinas y, en su fase de evaporación, aguas rosadas, da reflejos muy fotografiables, sobre todo con luz rasante.',
        sections: [
          {
            heading: 'Dónde disparar el atardecer',
            body: [
              'Los miradores y observatorios señalizados son los puntos autorizados para encuadrar las balsas y el cielo sin entrar en las zonas de producción.',
              'Las zonas más abiertas hacia poniente permiten captar el reflejo del sol en el agua; evita adentrarte en la duna para no dañarla.',
            ],
          },
          {
            heading: 'Cuándo y con qué luz',
            body: [
              'La "hora dorada" justo antes de la puesta es la más valorada; en las salinas el contraste entre el agua y el cielo es mayor con nubes ligeras.',
              'Una cámara con cierto rango dinámico o el modo HDR del móvil ayudan con el contraste entre balsas oscuras y cielo brillante.',
            ],
          },
          {
            heading: 'Equipo mínimo',
            body: [
              'Prismáticos o un teleobjetivo para aves; un gran angular para los paisajes de balsas y dunas.',
              'Lleva luz propia (linterna o móvil) para la vuelta: tras la puesta se hace de noche rápido y los caminos tienen poca iluminación.',
            ],
          },
          {
            heading: 'Volver con seguridad',
            body: [
              'Planifica la salida antes de que se vaya la luz; vuelve por el mismo sendero señalizado.',
              'No aparques fuera de las zonas habilitadas: la arena y la duna dificultan maniobrar de noche.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Las balsas son siempre rosas para la foto?',
            a: 'No. El rosa se aprecia sobre todo en la fase de evaporación (generalmente de verano a principios de otoño) y depende del nivel y la temperatura del agua. El resto del año las balsas tienen otros tonos.',
          },
          {
            q: '¿Se puede usar drone?',
            a: 'No se recomienda ni está permitido molestar la fauna con drones. La zona es hábitat protegido y el ruido aleja las aves.',
          },
          {
            q: '¿Es seguro volver de noche?',
            a: ' Los senderos son seguros pero están poco iluminados; lleva luz propia y vuelve antes de que sea totalmente de noche o justo al anochecer.',
          },
        ],
      },
      en: {
        metaTitle:
          'Sunset and photography at the Salinas de San Pedro del Pinatar: where and when',
        metaDescription:
          'Salinas photography guide: sunset spots, reflections in the pink ponds, equipment and the return route in low light.',
        h1: 'Sunset and photography at the Salinas',
        intro:
          'The park offers some of the cleanest sunsets on the Murcian coast. The mix of ponds, salt flats and — in the evaporation phase — pinkish water gives very photogenic reflections, especially with low raking light.',
        sections: [
          {
            heading: 'Where to shoot the sunset',
            body: [
              'The signed viewpoints and hides are the authorised spots to frame the ponds and sky without entering the production areas.',
              'The most open areas toward the west capture the sun’s reflection on the water; avoid going into the dune so as not to damage it.',
            ],
          },
          {
            heading: 'When and with what light',
            body: [
              'The "golden hour" just before sunset is the most valued; on the salt flats the contrast between water and sky is greater with light clouds.',
              'A camera with some dynamic range or the phone’s HDR mode helps with the contrast between dark ponds and bright sky.',
            ],
          },
          {
            heading: 'Minimum equipment',
            body: [
              'Binoculars or a telephoto for birds; a wide angle for landscapes of ponds and dunes.',
              'Take your own light (torch or phone) for the way back: after sunset it gets dark fast and the paths have little lighting.',
            ],
          },
          {
            heading: 'Returning safely',
            body: [
              'Plan your exit before the light goes; return by the same signed trail.',
              'Do not park outside the prepared areas: sand and dune make night manoeuvring difficult.',
            ],
          },
        ],
        faq: [
          {
            q: 'Are the ponds always pink for the photo?',
            a: 'No. The pink shows mainly in the evaporation phase (usually summer to early autumn) and depends on water level and temperature. The rest of the year the ponds have other tones.',
          },
          {
            q: 'Can I use a drone?',
            a: 'Drones are not recommended nor permitted to disturb wildlife. The area is protected habitat and the noise drives the birds away.',
          },
          {
            q: 'Is it safe to return at night?',
            a: 'The trails are safe but poorly lit; take your own light and return before full dark or just at dusk.',
          },
        ],
      },
    },
  },

  /* ===================== 8. 粉色盐田 ===================== */
  {
    slug: 'salinas-rosas',
    category: 'nature',
    summary:
      'Por qué algunas charcas son rosas: las algas halófilas, la salinidad y cómo se diferencian de la laguna rosa de Torrevieja.',
    content: {
      es: {
        metaTitle: '¿Por qué algunas salinas son rosas en San Pedro del Pinatar?',
        metaDescription:
          'El color rosa de algunas charcas de las Salinas: Dunaliella salina, salinidad y por qué no siempre se ve, comparado con Torrevieja.',
        h1: '¿Por qué algunas charcas son rosas?',
        intro:
          'El rosa de ciertas balsas no es colorante ni pintura: es un fenómeno natural ligado a la vida microbiana de las aguas muy salinas. Entenderlo evita expectativas equivocadas y ayuda a disfrutarlo cuando aparece.',
        sections: [
          {
            heading: 'El origen del color',
            body: [
              'En aguas con mucha sal vive Dunaliella salina, una microalga halófila cuyos pigmentos (carotenoides) tiñen el agua de rosa o rojo anaranjado.',
              'A mayor salinidad y concentración, más intenso suele ser el tono. Por eso el rosa aparece sobre todo en la fase de evaporación.',
            ],
          },
          {
            heading: 'Cuándo se ve',
            body: [
              'No es constante: depende del nivel del agua, la temperatura y cuánto se ha concentrado la sal en cada balsa.',
              'En general es más frecuente de la segunda mitad del verano a principios de otoño, pero no hay una fecha fija ni garantizada.',
            ],
          },
          {
            heading: 'Salinas de San Pedro vs. Torrevieja',
            body: [
              'La laguna rosa de Torrevieja es un cuerpo de agua distinto, más masivo y conocido por su color estable; aquí, en San Pedro, el rosa aparece en balsas de producción repartidas por el parque.',
              'No confundas ambos lugares: están a decenas de kilómetros y son gestión y ecosistemas diferentes.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Echan colorante a las balsas?',
            a: 'No. El color lo producen microorganismos y algas naturales en agua muy salina; es un proceso biológico, no una adición humana.',
          },
          {
            q: '¿Siempre están rosas?',
            a: 'No. Solo en ciertas condiciones de concentración salina y temperatura; el resto del año las balsas tienen tonos verdes, ocres o claros.',
          },
          {
            q: '¿Se puede bañar en la balsa rosa?',
            a: 'No. Las balsas son instalaciones de producción y están cerradas al baño. Para bañarte usa las playas habilitadas.',
          },
        ],
      },
    },
  },

  /* ===================== 9. 制盐历史 ===================== */
  {
    slug: 'historia-de-las-salinas',
    category: 'nature',
    summary:
      'De la sal romana a la sal moderna: historia de las salinas de San Pedro, el funcionamiento tradicional y qué se puede visitar.',
    content: {
      es: {
        metaTitle: 'Historia de las salinas de San Pedro del Pinatar: de Roma a hoy',
        metaDescription:
          'Historia de las Salinas de San Pedro del Pinatar: época romana, monopolio real, industria moderna y la declaración de Parque Regional.',
        h1: 'Historia y producción de sal',
        intro:
          'La sal ha sido el hilo conductor de San Pedro del Pinatar durante siglos. Lo que hoy es un parque protegido nació como un sistema de explotación salinera que moldeó el paisaje, el pueblo y su economía.',
        sections: [
          {
            heading: 'Orígenes antiguos',
            body: [
              'Hay evidencias de aprovechamiento de la sal desde época romana en estas costas. El nombre "Salinas" refleja esa larga tradición local inseparable de la producción de sal.',
              'En la Edad Media, las técnicas de evaporación se organizaron en redes de balsas que aún se reconocen en el trazado actual.',
            ],
          },
          {
            heading: 'Monopolio y desarrollo',
            body: [
              'Durante siglos la sal fue un recurso estratégico y, en etapas, monopolio real, lo que dio importancia económica a estas salinas.',
              'En los siglos XIX y XX la producción se industrializó y creció, favoreciendo el paso de aldea pesquera a pueblo costero.',
            ],
          },
          {
            heading: 'Protección y Parque Regional',
            body: [
              'El interés por conservar este mosaico de salinas, dunas y humedales condujo a su declaración como Parque Regional por la normativa de la Región de Murcia a principios de los años 90.',
              'En 1994 se integró en la Convención de Ramsar como Humedal de Importancia Internacional, y forma parte de la red Natura 2000 (ZEPA y LIC).',
            ],
          },
          {
            heading: 'La sal hoy',
            body: [
              'El método sigue siendo la evaporación solar: el agua circula por balsas, se concentra y cristaliza la sal casi solo con sol y viento.',
              'Una parte del recorrido se puede entender desde los paneles del Centro de Visitantes; las balsas de producción, en su mayoría, no están abiertas al público.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Desde cuándo se hace sal aquí?',
            a: 'Hay indicios de uso salinero desde la época romana; la organización en balsas se consolidó en la Edad Media y se industrializó a partir del siglo XIX.',
          },
          {
            q: '¿Cuándo se declaró Parque Regional?',
            a: 'La declaración como Parque Regional se hizo conforme a la normativa regional de principios de los años 90 del siglo XX, tras décadas de reconocimiento de su valor natural.',
          },
          {
            q: '¿Se puede visitar el interior de las salinas?',
            a: 'Las balsas de producción están mayormente cerradas al público. La explicación y la vista se hacen desde el Centro de Visitantes y los observatorios señalizados.',
          },
        ],
      },
    },
  },

  /* ===================== 10. 游览规则 ===================== */
  {
    slug: 'normas-de-visita',
    category: 'visitor',
    summary:
      'Normas para visitar el Parque Regional: senderos, dunas, mascotas, bicicleta y limitaciones temporales.',
    content: {
      es: {
        metaTitle: 'Normas para visitar las Salinas de San Pedro del Pinatar',
        metaDescription:
          'Normas de visita del Parque Regional: permanecer en los senderos, cuidar las dunas, mascotas, bicicleta y limitaciones temporales.',
        h1: 'Normas para visitar el parque',
        intro:
          'El parque es un espacio protegido además de un lugar de producción salinera. Unas pocas normas sencillas permiten que la fauna siga ahí y que tú disfrutes la visita sin dañar el hábitat.',
        sections: [
          {
            heading: 'Quedarse en los senderos',
            body: [
              'Camina por los caminos, pasarelas y observatorios señalizados. Las balsas son zonas de producción y ecológicas, en su mayoría cerradas al público.',
              'La vegetación dunar es frágil; pisarla fuera de los trazados la degrada y ahuyenta a las aves.',
            ],
          },
          {
            heading: 'Mascotas y ruido',
            body: [
              'Mantén a las mascotas siempre sujetas y, preferiblemente, fuera de las zonas más sensibles de observación.',
              'Evita ruidos fuertes y el uso de drones: el menor estrés hace que las aves abandonen la zona.',
            ],
          },
          {
            heading: 'Bicicleta y accesos',
            body: [
              'En algunos caminos llanos se permite la bicicleta; respeta siempre a los peatones y no salgas de los trazados.',
              'No aparques sobre la arena ni fuera de las zonas habilitadas para no quedarte atascado ni dañar la duna.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede nadar en las balsas?',
            a: 'No. Las balsas son instalaciones de producción y está prohibido el baño. Para nadar, usa las playas habilitadas como la Playa de la Llana o el Mar Menor.',
          },
          {
            q: '¿Se permiten perros?',
            a: 'Se recomienda llevarlos sujetos y evitar las zonas de observación de aves para no molestar la fauna.',
          },
          {
            q: '¿Hay limitaciones temporales?',
            a: 'En épocas de cría o por condiciones del humedal pueden activarse avisos especiales; conviene revisar la información oficial antes de la visita.',
          },
        ],
      },
    },
  },

  /* ===================== 11. 徒步总指南 ===================== */
  {
    slug: 'rutas',
    category: 'routes',
    summary:
      'Rutas por las Salinas de San Pedro: longitud, dificultad y tipo de cada sendero para comparar y elegir.',
    content: {
      es: {
        metaTitle: 'Rutas por las Salinas de San Pedro del Pinatar: guía de senderos',
        metaDescription:
          'Comparativa de rutas de las Salinas: longitud, dificultad y superficie de cada sendero para elegir según tiempo y forma física.',
        h1: 'Rutas por las Salinas de San Pedro',
        intro:
          'El parque es mayormente llano, entre salinas y dunas, por lo que la mayoría de los caminos son fáciles. Aquí tienes una comparativa para elegir según tu tiempo, tu forma física y lo que quieres ver.',
        sections: [
          {
            heading: 'Ruta salinera (junto al Centro de Visitantes)',
            body: [
              'Una vuelta corta de unos 2 km que rodea las balsas y pasa por varios observatorios. Es la más popular como iniciación.',
              'Superficie llana y sombras escasas; ideal para familias y para quien quiere ver aves sin alejarse.',
            ],
          },
          {
            heading: 'Senda costera de la Llana',
            body: [
              'Unos 3 km (ida) por las dunas hasta la Playa de la Llana, frente al Mediterráneo. La arena cuesta algo más, pero las vistas y los atardeceres son magníficos.',
              'Enlaza con el aparcamiento de la playa, útil si combinas paseo y baño.',
            ],
          },
          {
            heading: 'Sendero de Coterillo (SL-MU 9)',
            body: [
              'Recorre el pinar y los bordes de las salinas con puntos de observación. Plaza para quien busca algo más de sombra y vegetación.',
              'Más detalle en la página específica del sendero de Coterillo.',
            ],
          },
          {
            heading: 'Ruta de las Encañizadas (PR-MU 65)',
            body: [
              'Discurre por la zona de La Torre y las antiguas pesquerías, combinando salinas y paisaje tradicional de pesca.',
              'Es más larga y expuesta al sol; llévate agua y planning de tiempo.',
            ],
          },
          {
            heading: 'Senda de los Tarays y ruta de los molinos',
            body: [
              'La Senda de los Tarays es un paseo corto entre vegetación de ribera; la ruta de los molinos une el molino salinero tradicional con el litoral del Mar Menor.',
              'Ambas son llanas y aptas para bicicleta en sus tramos habilitados.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Cuál es la ruta más fácil?',
            a: 'La ruta salinera junto al Centro de Visitantes: unos 2 km llanos con observatorios. Perfecta para empezar.',
          },
          {
            q: '¿Se puede hacer en bicicleta?',
            a: 'Sí en los tramos llanos y habilitados. Respeta a los peatones y no salgas de los caminos señalizados.',
          },
          {
            q: '¿Hay sombra en los senderos?',
            a: 'Poca. Lleva sombrero, protector y agua, y sal temprano en verano para evitar el calor fuerte.',
          },
        ],
      },
      en: {
        metaTitle: 'Trails in the Salinas de San Pedro del Pinatar: route guide',
        metaDescription:
          'Salinas trail comparison: length, difficulty and surface of each path to choose by time and fitness.',
        h1: 'Trails in the Salinas de San Pedro',
        intro:
          'The park is mostly flat, between salt pans and dunes, so most paths are easy. Here is a comparison to choose by your time, fitness and what you want to see.',
        sections: [
          {
            heading: 'Salt-pan loop (by the Visitor Centre)',
            body: [
              'A short loop of about 2 km circling the ponds and passing several hides. It is the most popular as an introduction.',
              'Flat surface and little shade; ideal for families and for seeing birds without going far.',
            ],
          },
          {
            heading: 'Llana coastal path',
            body: [
              'About 3 km (one way) through the dunes to Playa de la Llana, facing the Mediterranean. Sand takes a bit more effort, but the views and sunsets are superb.',
              'It links to the beach car park, useful if you combine walking and swimming.',
            ],
          },
          {
            heading: 'Coterillo trail (SL-MU 9)',
            body: [
              'Runs through the pine grove and the edges of the salt pans with viewing points. Good for those wanting more shade and vegetation.',
              'More detail on the dedicated Coterillo trail page.',
            ],
          },
          {
            heading: 'Encañizadas route (PR-MU 65)',
            body: [
              'Passes the La Torre area and the old fisheries, mixing salt pans and traditional fishing scenery.',
              'It is longer and more exposed to the sun; bring water and plan your time.',
            ],
          },
          {
            heading: 'Tarays path and windmill route',
            body: [
              'The Tarays path is a short walk among riverside vegetation; the windmill route links the traditional salt windmill with the Mar Menor shore.',
              'Both are flat and suitable for cycling on their prepared sections.',
            ],
          },
        ],
        faq: [
          {
            q: 'Which is the easiest trail?',
            a: 'The salt-pan loop by the Visitor Centre: about 2 km flat with hides. Perfect to start.',
          },
          {
            q: 'Can it be done by bike?',
            a: 'Yes on the flat, prepared sections. Respect pedestrians and do not leave the signed paths.',
          },
          {
            q: 'Is there shade on the trails?',
            a: 'Little. Take a hat, sunscreen and water, and start early in summer to avoid the strong heat.',
          },
        ],
      },
    },
  },

  /* ===================== 12. Coterillo ===================== */
  {
    slug: 'rutas/coterillo',
    category: 'routes',
    summary:
      'Sendero de Coterillo (SL-MU 9): pinar, bordes de las salinas y puntos de observación de aves.',
    content: {
      es: {
        metaTitle: 'Sendero de Coterillo (SL-MU 9) en las Salinas de San Pedro',
        metaDescription:
          'Ruta del sendero de Coterillo en San Pedro del Pinatar: trazado, pinar, observatorios y dificultad.',
        h1: 'Sendero de Coterillo (SL-MU 9)',
        intro:
          'El sendero de Coterillo es una de las rutas señalizadas del parque que combina el pinar con los bordes de las salinas, ofreciendo algo más de sombra y vegetación que los caminos abiertos.',
        sections: [
          {
            heading: 'Qué recorre',
            body: [
              'El trazado discurre por la masa de pinos y se acerca a varios puntos de observación de aves sobre las balsas.',
              'Es una ruta llana en su mayor parte, con tramos de sombra agradables en los meses cálidos.',
            ],
          },
          {
            heading: 'Puntos de interés',
            body: [
              'Los observatorios a lo largo del recorrido permiten ver flamingos y avocetas sin entrar en las zonas de producción.',
              'La transición entre pinar y salina es buen ejemplo del mosaico de hábitats del parque.',
            ],
          },
          {
            heading: 'Antes de salir',
            body: [
              'Lleva agua y calzado cómodo; la sombra ayuda pero el sol sigue presente en los tramos abiertos.',
              'Consulta la señalización in situ, ya que el trazado y los puntos de inicio pueden ajustarse por trabajos o por la gestión del humedal.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es apto para niños?',
            a: 'Sí, al ser llano y tener tramos de sombra es cómodo para familias, siempre que se lleve agua y se respeten los senderos.',
          },
          {
            q: '¿Cuánto dura?',
            a: 'Depende del punto de inicio, pero suele ser una ruta corta o media; calcula entre 45 min y 1,5 h según el ritmo.',
          },
          {
            q: '¿Se pueden ver aves todo el año?',
            a: 'Sí, aunque las especies y los números cambian con la estación y el nivel del agua. Los observatorios funcionan en cualquier época.',
          },
        ],
      },
    },
  },

  /* ===================== 13. Encañizadas ===================== */
  {
    slug: 'rutas/encanizadas',
    category: 'routes',
    summary:
      'Sendero de las Encañizadas (PR-MU 65): pesca tradicional, La Torre y el límite del parque con el Mar Menor.',
    content: {
      es: {
        metaTitle: 'Sendero de las Encañizadas (PR-MU 65) en las Salinas',
        metaDescription:
          'Ruta de las Encañizadas en San Pedro del Pinatar: pesca tradicional, La Torre, mapa y límites del parque.',
        h1: 'Sendero de las Encañizadas (PR-MU 65)',
        intro:
          'La ruta de las Encañizadas recorre uno de los paisajes más singulares del entorno: la zona de La Torre y las antiguas pesquerías tradicionales, donde las salinas se mezclan con el Mar Menor.',
        sections: [
          {
            heading: 'El paisaje de las encañizadas',
            body: [
              'Las "encañizadas" son laberintos de cañas usados tradicionalmente para la pesca en la zona del Mar Menor. El sendero explica ese patrimonio vivo.',
              'El contraste entre las balsas de sal y el agua de la laguna es uno de los puntos fuertes del recorrido.',
            ],
          },
          {
            heading: 'La Torre y el límite',
            body: [
              'El trazado bordea la zona de La Torre, un hito del paisaje local, y muestra dónde el parque se abre al Mar Menor.',
              'Respeta siempre los límites señalizados: parte de la zona es de producción y otra de uso público.',
            ],
          },
          {
            heading: 'Preparación',
            body: [
              'Es una ruta más larga y expuesta al sol que la salinera; llévate agua y protégete.',
              'Verifica el punto de inicio y el estado del camino en la señalización in situ antes de emprenderla.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Qué son las encañizadas?',
            a: 'Son estructuras tradicionales de cañas para la pesca en el Mar Menor, parte del patrimonio cultural de la zona que el sendero ayuda a entender.',
          },
          {
            q: '¿Es la ruta más larga?',
            a: 'Suele ser de las más largas del parque y con menos sombra; conviene planearla con tiempo y agua suficiente.',
          },
          {
            q: '¿Se puede pescar en el recorrido?',
            a: 'La pesca en la zona tiene su propia regulación y no forma parte de la visita libre; el sendero es para caminar y observar, no para extraer recursos.',
          },
        ],
      },
    },
  },

  /* ===================== 14. Tarays ===================== */
  {
    slug: 'rutas/senda-de-los-tarays',
    category: 'routes',
    summary:
      'Senda de los Tarays: paseo corto entre vegetación de ribera, sombra y puntos para descansar.',
    content: {
      es: {
        metaTitle: 'Senda de los Tarays en las Salinas de San Pedro del Pinatar',
        metaDescription:
          'La Senda de los Tarays: paseo corto entre vegetación de ribera, sombra y descanso en las Salinas.',
        h1: 'Senda de los Tarays',
        intro:
          'La Senda de los Tarays es un paseo corto y llano que destaca por su vegetación de ribera, un respiro de sombra frente a los caminos abiertos de las salinas.',
        sections: [
          {
            heading: 'El recorrido',
            body: [
              'Discurre entre tarayes y otra vegetación de ambientes húmedos, con un trazado sencillo y accesible.',
              'Es buena opción para quien busca un paseo tranquilo o para combinar con otra ruta más larga.',
            ],
          },
          {
            heading: 'Sombra y descanso',
            body: [
              'Al tener más arbolado que otras rutas, es cómoda en las horas centrales, aunque el sol sigue presente al salir de la zona arbolada.',
              'Lleva agua igualmente: la sombra no evita la deshidratación en los meses cálidos.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es apta para sillas de ruedas?',
            a: 'Al ser llana y corta suele ser accesible, pero conviene confirmar el estado del firme in situ, porque la arena puede dificultar el paso.',
          },
          {
            q: '¿Cuánto tiempo lleva?',
            a: 'Es un paseo corto, de menos de una hora a ritmo tranquilo.',
          },
          {
            q: '¿Se puede unir a otra ruta?',
            a: 'Sí, se puede combinar con la ruta salinera o la de los molinos según el punto de inicio.',
          },
        ],
      },
    },
  },

  /* ===================== 15. 风车步道 ===================== */
  {
    slug: 'rutas/entre-molinos',
    category: 'routes',
    summary:
      'Camino entre los molinos salineros: el molino de Quintín, historia y enlace con el litoral del Mar Menor.',
    content: {
      es: {
        metaTitle: 'Ruta entre los molinos salineros de San Pedro del Pinatar',
        metaDescription:
          'Camino entre los molinos de las Salinas: molino de Quintín, historia salinera y enlace con el Mar Menor.',
        h1: 'Camino entre los molinos salineros',
        intro:
          'Los molinos forman parte del paisaje y de la historia de las salinas: servían para mover el agua entre las balsas. Esta ruta une el molino tradicional con el litoral del Mar Menor.',
        sections: [
          {
            heading: 'El molino de Quintín',
            body: [
              'El molino de Quintín es uno de los hitos que recuerda la tecnología salinera tradicional basada en el viento.',
              'Desde su entorno se entiende cómo el agua se movía por el sistema de balsas antes de la mecanización.',
            ],
          },
          {
            heading: 'Hacia el litoral del Mar Menor',
            body: [
              'El camino enlaza con la orilla del Mar Menor, donde las pasarelas permiten pasear sobre el agua de la laguna.',
              'Es una ruta llana, cómoda para familias y para bicicleta en los tramos habilitados.',
            ],
          },
          {
            heading: 'Historia viva',
            body: [
              'A lo largo del recorrido hay paneles que explican el oficio de salinero y el papel de los molinos.',
              'Es una forma sencilla de unir patrimonio industrial y naturaleza en una misma salida.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede entrar al molino?',
            a: 'El molino se visita desde el exterior y los paneles explicativos; el interior no siempre está abierto al público.',
          },
          {
            q: '¿Se llega al Mar Menor andando?',
            a: 'Sí, el camino conecta con las pasarelas y la orilla de la laguna, apto para un paseo tranquilo.',
          },
          {
            q: '¿Es buena para niños?',
            a: 'Sí, al ser llana y tener interés histórico y natural a la vez; lleva agua y usa sombrero en verano.',
          },
        ],
      },
    },
  },

  /* ===================== 16. 海滩总指南 La Llana ===================== */
  {
    slug: 'playas/la-llana',
    category: 'beaches',
    summary:
      'Playas de la Llana: la playa mediterránea del parque, accesos, dunas protegidas y cómo combinarla con las salinas.',
    content: {
      es: {
        metaTitle: 'Playas de la Llana (San Pedro del Pinatar): acceso y dunas',
        metaDescription:
          'Guía de la Playa de la Llana: acceso, aparcamiento, dunas protegidas y cómo combinarla con la visita a las salinas.',
        h1: 'Playas de la Llana',
        intro:
          'La Playa de la Llana es la franja mediterránea del parque: una extensión de arena y dunas frente al mar, al sur de las salinas. Es el punto donde la visita de naturaleza se une al baño y al paseo costero.',
        sections: [
          {
            heading: 'Acceso y aparcamiento',
            body: [
              'Se llega por la carretera que bordea el parque; hay aparcamiento habilitado cerca de la arena.',
              "Desde el aparcamiento se camina unos metros hasta la playa; en temporada alta las plazas se llenan pronto.",
            ],
          },
          {
            heading: 'Dunas protegidas',
            body: [
              'Las dunas de la Llana están protegidas por su fragilidad. Camina por los pasos habilitados y no circule vehículos por la arena.',
              "Mantener la duna intacta es lo que permite que la playa siga teniendo ese aspecto natural.",
            ],
          },
          {
            heading: 'Combinar salinas y playa',
            body: [
              'Muchos visitantes hacen la ruta salinera por la mañana y bajan a la Playa de la Llana al atardecer para el baño o el paseo.',
              'Lleva agua, sombrilla y protección: la zona tiene poca sombra natural salvo en la franja de dunas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es apta para bañarse?',
            a: 'Sí, es una playa de baño del Mediterráneo. Como cualquier playa, conviene seguir la señalización y el estado del mar.',
          },
          {
            q: '¿Tiene servicios?',
            a: 'Los servicios dependen de la temporada; en verano suele haber más presencia de socorrismo y limpieza. No des por hecho todos los servicios fuera de la época estival.',
          },
          {
            q: '¿Se puede ir andando desde las salinas?',
            a: 'Sí, la senda costera de la Llana une el interior del parque con la playa en unos 3 km (ida) por las dunas.',
          },
        ],
      },
      en: {
        metaTitle: 'Playa de la Llana (San Pedro del Pinatar): access and dunes',
        metaDescription:
          'Guide to Playa de la Llana: access, parking, protected dunes and how to combine it with the salt flats visit.',
        h1: 'Playa de la Llana',
        intro:
          'Playa de la Llana is the Mediterranean shore of the park: a stretch of sand and dunes facing the sea, south of the salt flats. It is where the nature visit meets swimming and the coastal walk.',
        sections: [
          {
            heading: 'Access and parking',
            body: [
              'It is reached by the road skirting the park; there is a prepared car park near the sand.',
              'From the car park it is a short walk to the beach; in high season the spaces fill early.',
            ],
          },
          {
            heading: 'Protected dunes',
            body: [
              'The Llana dunes are protected because they are fragile. Walk on the prepared paths and do not drive on the sand.',
              'Keeping the dune intact is what lets the beach keep its natural look.',
            ],
          },
          {
            heading: 'Combine salt flats and beach',
            body: [
              'Many visitors do the salt-pan trail in the morning and come down to Playa de la Llana at sunset for a swim or a walk.',
              'Bring water, shade and protection: the area has little natural shade except the dune strip.',
            ],
          },
        ],
        faq: [
          {
            q: 'Is it suitable for swimming?',
            a: 'Yes, it is a Mediterranean bathing beach. Like any beach, follow the signage and the sea conditions.',
          },
          {
            q: 'Does it have services?',
            a: 'Services depend on the season; in summer there is usually more lifeguarding and cleaning. Do not assume all services outside the summer period.',
          },
          {
            q: 'Can you walk from the salt flats?',
            a: 'Yes, the Llana coastal path links the inside of the park with the beach in about 3 km (one way) through the dunes.',
          },
        ],
      },
    },
  },

  /* ===================== 17. Torre Derribada ===================== */
  {
    slug: 'playas/torre-derribada',
    category: 'beaches',
    summary:
      'Playa Torre Derribada: acceso, aparcamiento y pasarela de madera en la costa de Lo Pagán.',
    content: {
      es: {
        metaTitle: 'Playa Torre Derribada (Lo Pagán): acceso y aparcamiento',
        metaDescription:
          'Guía de la Playa Torre Derribada en San Pedro del Pinatar: cómo llegar, aparcar y la pasarela de madera.',
        h1: 'Playa Torre Derribada',
        intro:
          'La Playa Torre Derribada es una de las playas del frente costero de Lo Pagán, junto al parque. Destaca por su pasarela de madera que facilita el acceso y las vistas sobre el Mediterráneo.',
        sections: [
          {
            heading: 'Cómo llegar',
            body: [
              'Se accede por la carretera costera de Lo Pagán; hay aparcamiento en la zona habilitada cercana a la playa.',
              'Desde el aparcamiento se llega a la arena por la pasarela de madera, cómoda para familias y carritos.',
            ],
          },
          {
            heading: 'La pasarela y el entorno',
            body: [
              'La pasarela permite recorrer el borde sin dañar la duna y ofrece buenos puntos para fotos y observación.',
              'El entorno combina playa mediterránea con vistas hacia las salinas y el Mar Menor.',
            ],
          },
          {
            heading: 'Servicios según temporada',
            body: [
              "En verano suele haber más servicios y presencia de socorrismo; fuera de la época estival la playa es más desprovista.",
              'Lleva lo necesario (agua, sombra, protección) y no des por hecho chiringuitos abiertos todo el año.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Tiene pasarela de madera?',
            a: 'Sí, es una de sus señas de identidad: facilita el acceso desde el aparcamiento y protege la duna.',
          },
          {
            q: '¿Es familiar?',
            a: 'Sí, la pasarela y el acceso sencillo la hacen cómoda con niños y carritos.',
          },
          {
            q: '¿Dónde aparcar?',
            a: 'En la zona habilitada junto a la playa; en temporada alta conviene llegar pronto porque las plazas son limitadas.',
          },
        ],
      },
    },
  },

  /* ===================== 18. Barraca Quemada ===================== */
  {
    slug: 'playas/barraca-quemada',
    category: 'beaches',
    summary:
      'Playa Barraca Quemada: ubicación, acceso a pie y ambiente más tranquilo en la costa de Lo Pagán.',
    content: {
      es: {
        metaTitle: 'Playa Barraca Quemada (Lo Pagán): ubicación y acceso',
        metaDescription:
          'Guía de la Playa Barraca Quemada en San Pedro del Pinatar: dónde está, cómo llegar a pie y su entorno.',
        h1: 'Playa Barraca Quemada',
        intro:
          'La Playa Barraca Quemada es uno de los tramos de costa de Lo Pagán, algo más apartado que las playas principales, lo que la hace atractiva para quien busca un paseo más tranquilo.',
        sections: [
          {
            heading: 'Dónde está',
            body: [
              'Se sitúa en el frente litoral de Lo Pagán, entre otras playas mediterráneas del municipio.',
              'Su acceso suele hacerse a pie desde las playas o aparcamientos cercanos, por lo que conviene calzar cómodo.',
            ],
          },
          {
            heading: 'Cómo acercarse',
            body: [
              'No es una playa con gran aparcamiento propio; lo habitual es dejar el coche en la zona habilitada más próxima y caminar hasta ella.',
              'El paseo por la costa permite encadenar varias playas en una misma salida.',
            ],
          },
          {
            heading: 'Qué esperar',
            body: [
              'Es un entorno natural, con poca infraestructura, ideal para pasear y desconectar más que para servicios.',
              'Lleva agua y protección; la sombra es escasa fuera de primeras o últimas horas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Tiene aparcamiento propio?',
            a: 'No destaca por un gran aparcamiento; lo normal es aparcar en la zona habilitada cercana y continuar a pie.',
          },
          {
            q: '¿Es buena para pasear?',
            a: 'Sí, su posición permite caminar por la costa y unirla con otras playas de Lo Pagán.',
          },
          {
            q: '¿Es apta para niños?',
            a: 'El acceso a pie la hace menos inmediata; con calzado cómodo y precaución en la orilla es disfrutable en familia.',
          },
        ],
      },
    },
  },

  /* ===================== 19. Punta de Algas ===================== */
  {
    slug: 'playas/punta-de-algas',
    category: 'beaches',
    summary:
      'Playa Punta de Algas: posición en la costa, acceso y relación con las rutas del parque.',
    content: {
      es: {
        metaTitle: 'Playa Punta de Algas (San Pedro del Pinatar): acceso',
        metaDescription:
          'Guía de la Playa Punta de Algas: dónde está, cómo llegar y su relación con las rutas del parque.',
        h1: 'Playa Punta de Algas',
        intro:
          'La Playa Punta de Algas es otro de los tramos del litoral de San Pedro del Pinatar, en el entorno de las salinas y el Mar Menor, adecuada para quien quiere playa y, a la vez, estar cerca de las rutas del parque.',
        sections: [
          {
            heading: 'Ubicación',
            body: [
              'Está en el frente costero del municipio, próxima a las zonas de paso entre las salinas y el mar.',
              'Su posición la hace cómoda para combinar un paseo de playa con la observación de aves en los observatorios cercanos.',
            ],
          },
          {
            heading: 'Acceso',
            body: [
              'Se llega por la red de caminos y aparcamientos habilitados de la zona; el último tramo suele hacerse a pie.',
              'Consulta la señalización in situ, ya que los accesos pueden ajustarse por la gestión del humedal.',
            ],
          },
          {
            heading: 'Qué llevar',
            body: [
              'Como en el resto de la costa, la sombra es escasa y el sol fuerte en verano; lleva agua, sombrero y protector.',
              'Respeta la duna y los pasos habilitados para no degradar el entorno.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Está dentro del parque?',
            a: 'Está en el entorno del Parque Regional, junto a las salinas y el Mar Menor; el acceso y la playa se gestionan de forma compatible con la protección del humedal.',
          },
          {
            q: '¿Se puede ver aves desde aquí?',
            a: 'Sí, al estar próxima a las zonas húmedas, es posible combinar playa y observación desde los puntos señalizados.',
          },
          {
            q: '¿Hay servicios?',
            a: 'Depende de la temporada; en verano suele haber más servicios que en el resto del año. Lleva lo básico por precaución.',
          },
        ],
      },
    },
  },

  /* ===================== 20. 码头指南 ===================== */
  {
    slug: 'marina-de-las-salinas',
    category: 'beaches',
    summary:
      'Marina de las Salinas: paseo portuario, restauración, aparcamiento y enlace con la playa y los baños de lodo.',
    content: {
      es: {
        metaTitle: 'Marina de las Salinas (Lo Pagán): paseo, restaurante y playa',
        metaDescription:
          'Guía de la Marina de las Salinas: paseo marítimo, restauración, aparcamiento y cómo enlaza con la playa y los baños de lodo.',
        h1: 'Marina de las Salinas',
        intro:
          'La Marina de las Salinas es el frente portuario y de ocio de Lo Pagán, junto al parque. Reúne paseo, restauración y acceso al Mar Menor, y es un punto cómodo para combinar naturaleza y gastronomía en la misma mañana.',
        sections: [
          {
            heading: 'El paseo y el puerto',
            body: [
              "El paseo de la marina bordea las aguas del Mar Menor con vistas a las barcas y a las salinas al fondo.",
              'Es una zona llana y agradable para caminar, con accesos que enlazan a pie o en bici con el resto del entorno.',
            ],
          },
          {
            heading: 'Restauración',
            body: [
              'A lo largo del paseo hay restaurantes, cafeterías, heladerías y bares; la oferta es variada y cambia según la temporada.',
              'Para orientarte, puedes ver la página de dónde comer cerca de las Salinas, donde agrupamos las zonas (marina, Lo Pagán y centro).',
            ],
          },
          {
            heading: 'Playa y baños de lodo',
            body: [
              "Desde la marina se camina a las playas del Mar Menor y a la zona de baños de lodo de Lo Pagán.",
              'Es buena base si quieres alternar el paseo de la marina con un baño en la laguna o una caminata por las pasarelas.',
            ],
          },
          {
            heading: 'Aparcamiento',
            body: [
              "La zona cuenta con aparcamiento habilitado; en temporada alta se llena, así que llega pronto si vienes en coche.",
              'Desde el aparcamiento todo queda a corta distancia a pie.',
            ],
          },
        ],
        faq: [
          {
            q: '¿La Marina de las Salinas es el mismo pueblo que Lo Pagán?',
            a: 'Están en el mismo frente costero de Lo Pagán; la marina es la parte portuaria y de ocio, junto al parque.',
          },
          {
            q: '¿Se puede comer bien en la marina?',
            a: 'Sí, hay variedad de locales, sobre todo en temporada. Revisa nuestra guía de dónde comer para elegir por zona.',
          },
          {
            q: '¿Desde aquí se llega a los baños de lodo?',
            a: 'Sí, a pie o en bici por el frente marítimo; la zona de lodo está en la orilla del Mar Menor de Lo Pagán.',
          },
        ],
      },
      en: {
        metaTitle: 'Marina de las Salinas (Lo Pagán): promenade, dining and beach',
        metaDescription:
          'Guide to the Marina de las Salinas: seafront walk, dining, parking and how it links to the beach and mud baths.',
        h1: 'Marina de las Salinas',
        intro:
          'The Marina de las Salinas is the harbour and leisure front of Lo Pagán, next to the park. It brings together a promenade, dining and access to the Mar Menor, and is a handy spot to mix nature and food in the same morning.',
        sections: [
          {
            heading: 'The promenade and harbour',
            body: [
              'The marina walk skirts the Mar Menor waters with views of the boats and the salt flats in the background.',
              'It is a flat, pleasant area to walk, with paths linking on foot or by bike to the rest of the surroundings.',
            ],
          },
          {
            heading: 'Dining',
            body: [
              'Along the promenade there are restaurants, cafés, ice-cream parlours and bars; the offer is varied and changes by season.',
              'To orient yourself, see the page on where to eat near the Salinas, where we group the areas (marina, Lo Pagán and town centre).',
            ],
          },
          {
            heading: 'Beach and mud baths',
            body: [
              'From the marina you walk to the Mar Menor beaches and to the Lo Pagán mud-bath area.',
              'It is a good base if you want to alternate the marina walk with a lagoon swim or a boardwalk stroll.',
            ],
          },
          {
            heading: 'Parking',
            body: [
              'The area has prepared parking; in high season it fills, so arrive early if you come by car.',
              'From the car park everything is a short walk away.',
            ],
          },
        ],
        faq: [
          {
            q: 'Is the Marina de las Salinas the same as Lo Pagán?',
            a: 'They are on the same seafront of Lo Pagán; the marina is the harbour and leisure part, next to the park.',
          },
          {
            q: 'Can you eat well at the marina?',
            a: 'Yes, there is a variety of places, especially in season. Check our where-to-eat guide to choose by area.',
          },
          {
            q: 'From here do you reach the mud baths?',
            a: 'Yes, on foot or by bike along the seafront; the mud area is on the Lo Pagán Mar Menor shore.',
          },
        ],
      },
    },
  },

  /* ===================== 21. 周边吃什么 ===================== */
  {
    slug: 'donde-comer',
    category: 'food',
    summary:
      'Dónde comer cerca de las Salinas: zonas de la marina, Lo Pagán y el centro del pueblo, con opciones por tipo de comida.',
    content: {
      es: {
        metaTitle: 'Dónde comer cerca de las Salinas de San Pedro del Pinatar',
        metaDescription:
          'Guía de dónde comer cerca de las Salinas: marina, Lo Pagán y centro del pueblo, por tipo de comida y presupuesto.',
        h1: 'Dónde comer cerca de las Salinas',
        intro:
          'La zona ofrece opciones para todos los gustos repartidas en tres núcleos: la marina de Lo Pagán, el propio Lo Pagán y el centro de San Pedro del Pinatar. Aquí tienes cómo elegir según dónde estés.',
        sections: [
          {
            heading: 'En la marina de las Salinas',
            body: [
              'El paseo portuario concentra restaurantes, cafeterías, heladerías y bares con terraza sobre el Mar Menor.',
              "Es cómodo si vienes de la playa o de los baños de lodo y quieres comer sin mover el coche.",
            ],
          },
          {
            heading: 'En Lo Pagán',
            body: [
              'El núcleo de Lo Pagán tiene locales de comida mediterránea y marinera, además de opciones para picar y tomar algo.',
              'Muy práctico para combinar con el baño en la laguna.',
            ],
          },
          {
            heading: 'En el centro del pueblo',
            body: [
              'El casco urbano de San Pedro del Pinatar amplía la oferta con restaurantes, supermercados y comercios para aprovisionarse.',
              "Aquí encontrarás también el caldero y otros platos típicos del Mar Menor en varios establecimientos.",
            ],
          },
          {
            heading: 'Cómo elegir',
            body: [
              'Si buscas un plato tradicional, pregunta por el caldero; si prefieres algo rápido, cafeterías y heladerías están en la marina.',
              'Los horarios y las cartas cambian; confirma siempre la disponibilidad antes de sentarte, sobre todo fuera de temporada.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Hay restaurantes dentro del parque?',
            a: 'No. Dentro del Parque Regional no hay restauración; la oferta está en la marina, Lo Pagán y el centro del pueblo.',
          },
          {
            q: '¿Qué plato típico pedir?',
            a: 'El caldero del Mar Menor, un arroz con pescado y alioli, es la especialidad local más conocida.',
          },
          {
            q: '¿Se puede comprar comida para llevar?',
            a: 'Sí, en el centro del pueblo hay supermercados y comercios; recuerda no hacer grandes comidas ni fuego dentro del parque y retirar la basura.',
          },
        ],
      },
      en: {
        metaTitle: 'Where to eat near the Salinas de San Pedro del Pinatar',
        metaDescription:
          'Guide to where to eat near the Salinas: marina, Lo Pagán and town centre, by type of food and budget.',
        h1: 'Where to eat near the Salinas',
        intro:
          'The area offers options for all tastes spread over three hubs: the Lo Pagán marina, Lo Pagán itself and the centre of San Pedro del Pinatar. Here is how to choose by where you are.',
        sections: [
          {
            heading: 'At the Marina de las Salinas',
            body: [
              'The harbour promenade gathers restaurants, cafés, ice-cream parlours and bars with a terrace over the Mar Menor.',
              'It is handy if you come from the beach or the mud baths and want to eat without moving the car.',
            ],
          },
          {
            heading: 'In Lo Pagán',
            body: [
              'The Lo Pagán core has Mediterranean and seafood eateries, plus options for a snack and a drink.',
              'Very practical to combine with a swim in the lagoon.',
            ],
          },
          {
            heading: 'In the town centre',
            body: [
              'The urban centre of San Pedro del Pinatar widens the offer with restaurants, supermarkets and shops to stock up.',
              'Here you also find caldero and other Mar Menor dishes in several establishments.',
            ],
          },
          {
            heading: 'How to choose',
            body: [
              'If you want a traditional dish, ask for the caldero; if you prefer something quick, cafés and ice-cream parlours are at the marina.',
              'Hours and menus change; always confirm availability before sitting down, especially out of season.',
            ],
          },
        ],
        faq: [
          {
            q: 'Are there restaurants inside the park?',
            a: 'No. There is no dining inside the Regional Park; the offer is at the marina, Lo Pagán and the town centre.',
          },
          {
            q: 'What typical dish should I order?',
            a: 'The Mar Menor caldero, a rice with fish and alioli, is the best-known local speciality.',
          },
          {
            q: 'Can I buy takeaway food?',
            a: 'Yes, in the town centre there are supermarkets and shops; remember not to have big meals or fires inside the park and to take your rubbish away.',
          },
        ],
      },
    },
  },

  /* ===================== 22. 本地锅饭 ===================== */
  {
    slug: 'gastronomia/caldero',
    category: 'food',
    summary:
      'El caldero del Mar Menor: qué es, cómo se diferencia de la paella y cómo pedirlo.',
    content: {
      es: {
        metaTitle: 'Caldero del Mar Menor: qué es y dónde probarlo cerca de las Salinas',
        metaDescription:
          'El caldero murciano: arroz con pescado y alioli, diferencia con la paella y dónde probarlo en San Pedro del Pinatar.',
        h1: 'Caldero y gastronomía de San Pedro',
        intro:
          'El caldero es el plato bandera del Mar Menor: un arroz caldoso con pescado de la laguna, servido con alioli. Es distinto de la paella y merece probarse en su tierra.',
        sections: [
          {
            heading: 'Qué es el caldero',
            body: [
              'Se prepara con arroz, caldo de pescado del Mar Menor y un pescado propio de la laguna (la "falsa anguila" o el mújol, según temporada).',
              'Se sirve con alioli aparte y suele pedirse para compartir, porque es un plato contundente.',
            ],
          },
          {
            heading: 'Caldero vs. paella',
            body: [
              "A diferencia de la paella, el caldero es caldoso y se come más bien como un arroz guisado, no seco.",
              "El acompañamiento de alioli es característico y no suele aparecer en una paella tradicional.",
            ],
          },
          {
            heading: 'Cómo pedirlo',
            body: [
              "Al ser un plato elaborado, muchos restaurantes lo piden con cierta antelación o lo tienen en raciones para varias personas.",
              "Pregunta en el local por la disponibilidad y si lo sirven también en porciones individuales.",
            ],
          },
        ],
        faq: [
          {
            q: '¿El caldero lleva marisco?',
            a: 'El caldero tradicional del Mar Menor se hace con pescado de la laguna, no con marisco; el toque característico es el alioli.',
          },
          {
            q: '¿Es picante?',
            a: 'No suele ser picante; el sabor es del caldo de pescado y el alioli aporta el punto de ajo y aceite.',
          },
          {
            q: '¿Se puede comer fuera de temporada?',
            a: 'Sí, muchos restaurantes lo tienen todo el año, aunque la disponibilidad del pescado depende de cada local.',
          },
        ],
      },
    },
  },

  /* ===================== 23. 咖啡与冰淇淋 ===================== */
  {
    slug: 'cafeterias-y-heladerias',
    category: 'food',
    summary:
      'Cafeterías y heladerías cerca del parque: dónde parar antes o después de la visita en la marina y Lo Pagán.',
    content: {
      es: {
        metaTitle: 'Cafeterías y heladerías cerca de las Salinas de San Pedro',
        metaDescription:
          'Dónde tomar algo y helados cerca del parque: cafeterías y heladerías en la marina y Lo Pagán.',
        h1: 'Cafeterías y heladerías cerca del parque',
        intro:
          'Para un descanso antes o después de la visita, la zona de la marina y Lo Pagán reúne cafeterías y heladerías ideales, sobre todo en los meses cálidos.',
        sections: [
          {
            heading: 'En la marina',
            body: [
              "El paseo portuario tiene locales para un café, un batido o un helado con terraza sobre el agua.",
              'Es el punto más cómodo si vienes de la playa o de los baños de lodo.',
            ],
          },
          {
            heading: 'En Lo Pagán y el centro',
            body: [
              'El núcleo de Lo Pagán y el casco urbano del pueblo amplían las opciones, con cafeterías para el desayuno o la merienda.',
              'En verano las heladerías son especialmente demandadas tras una mañana de playa.',
            ],
          },
          {
            heading: 'Horarios',
            body: [
              "Los horarios varían mucho según la temporada; en invierno algunos locales reducen su apertura.",
              'Confirma siempre antes de desplazarte si buscas un sitio concreto.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Hay heladerías en la marina?',
            a: 'Sí, el frente de la marina concentra varias heladerías y cafeterías con terraza.',
          },
          {
            q: '¿Abren todo el año?',
            a: 'No todas; la apertura depende de la temporada y del local. En verano hay mucha más oferta que en invierno.',
          },
          {
            q: '¿Se puede desayunar cerca del parque?',
            a: 'Sí, tanto en Lo Pagán como en el centro del pueblo hay cafeterías para empezar el día antes de la visita.',
          },
        ],
      },
    },
  },

  /* ===================== 24. 露台与夜间休闲 ===================== */
  {
    slug: 'terrazas-y-bares',
    category: 'food',
    summary:
      'Terrazas y bares en la Marina de las Salinas: ambiente, tipo de cocina y cómo volver por la noche.',
    content: {
      es: {
        metaTitle: 'Terrazas y bares en la Marina de las Salinas (Lo Pagán)',
        metaDescription:
          'Guía de terrazas y bares de la marina: ambiente, tipo de cocina y transporte nocturno.',
        h1: 'Terrazas y bares en la Marina de las Salinas',
        intro:
          'Al anochecer, la marina se llena de terrazas y bares donde tomar una copa o picar algo frente al Mar Menor. Es una forma sencilla de cerrar la jornada de playa o naturaleza.',
        sections: [
          {
            heading: 'Ambiente',
            body: [
              'La zona es familiar y relajada, con terrazas que aprovechan la brisa del Mar Menor.',
              'En temporada alta hay más ambiente y música suave en algunos locales; fuera de verano es más tranquila.',
            ],
          },
          {
            heading: 'Tipo de cocina',
            body: [
              'Predominan las tapas, los cócteles y los aperitivos, con algunos locales que también sirven platos completos.',
              'La oferta cambia de un año a otro; revisa carta y precios antes de pedir.',
            ],
          },
          {
            heading: 'Volver por la noche',
            body: [
              'Si vienes en coche, el aparcamiento de la marina queda cerca; en transporte público, los horarios nocturnos son más limitados que de día.',
              'Planifica la vuelta con antelación si no tienes coche, especialmente fuera de temporada.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es una zona ruidosa?',
            a: 'Por lo general es tranquila y familiar; en plena temporada algunos bares pueden tener más bullicio, pero no es una zona de ocio intensivo.',
          },
          {
            q: '¿Hay taxis o transporte nocturno?',
            a: 'El transporte público nocturno es limitado; si no vienes en coche, conviene consultar horarios o reservar taxi con antelación.',
          },
          {
            q: '¿Se puede ir con niños?',
            a: 'Sí, la marina es apta para familias y las terrazas suelen ser espacios abiertos y cómodos.',
          },
        ],
      },
    },
  },

  /* ===================== 25. MardeSal ===================== */
  {
    slug: 'restaurantes/mardesal',
    category: 'food',
    summary:
      'Restaurante MardeSal en la marina: ubicación, tipo de cocina y cómo confirmar mesa y carta.',
    content: {
      es: {
        metaTitle: 'Restaurante MardeSal (Marina de las Salinas): guía',
        metaDescription:
          'Información del restaurante MardeSal en la marina de San Pedro del Pinatar: ubicación, cocina y cómo reservar.',
        h1: 'Restaurante MardeSal',
        intro:
          'MardeSal es uno de los restaurantes situados en la Marina de las Salinas, en el frente de Lo Pagán. Aparece en los directorios de hostelería locales de la zona portuaria.',
        sections: [
          {
            heading: 'Dónde está',
            body: [
              'Se encuentra en el entorno de la marina, junto al paseo del Mar Menor, a corta distancia del aparcamiento habilitado.',
              'Es cómodo si combinas la visita a las salinas con una comida en el frente marítimo.',
            ],
          },
          {
            heading: 'Tipo de cocina',
            body: [
              'Como otros locales de la marina, suele ofrecer cocina mediterránea y marinera, aunque la carta concreta depende de cada temporada.',
              'No evaluamos ni recomendamos la calidad del local; lo citamos como opción geográfica dentro de la marina.',
            ],
          },
          {
            heading: 'Antes de ir',
            body: [
              'Horarios, carta y precios pueden cambiar; conviene confirmar por los canales oficiales del restaurante o reservar si lo deseas.',
              'En temporada alta la demanda es mayor, por lo que una reserva previa evita esperas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Está en la marina o en el pueblo?',
            a: 'Está en el entorno de la Marina de las Salinas, en Lo Pagán, no en el casco urbano del pueblo.',
          },
          {
            q: '¿Se puede reservar?',
            a: 'Los locales de la marina suelen aceptar reserva, pero confírmalo directamente con el restaurante porque la disponibilidad cambia.',
          },
          {
            q: '¿Es caro?',
            a: 'No podemos confirmar precios; consulta la carta o pregunta antes de sentarte.',
          },
        ],
      },
    },
  },

  /* ===================== 26. La Isla ===================== */
  {
    slug: 'restaurantes/la-isla',
    category: 'food',
    summary:
      'La Isla Restaurante en la marina: posición en el puerto, propuesta de comida y cómo encaja en la visita.',
    content: {
      es: {
        metaTitle: 'La Isla Restaurante (Marina de las Salinas): guía',
        metaDescription:
          'Información de La Isla Restaurante en la marina de San Pedro del Pinatar: ubicación, propuesta y reserva.',
        h1: 'La Isla Restaurante',
        intro:
          'La Isla es un restaurante ubicado en el frente de la Marina de las Salinas, en Lo Pagán. Lo incluimos como referencia geográfica de la oferta hostelera del puerto.',
        sections: [
          {
            heading: 'Ubicación en el puerto',
            body: [
              'Está en la zona de la marina, con acceso a pie desde el paseo y el aparcamiento habilitado.',
              'Su posición lo hace cómodo para una comida tras el paseo por el Mar Menor.',
            ],
          },
          {
            heading: 'Propuesta',
            body: [
              'Al igual que otros locales del puerto, suele girar en torno a la cocina mediterránea y los pescados; la carta exacta conviene confirmarla in situ.',
              'No valoramos su calidad: lo presentamos como opción dentro de la marina.',
            ],
          },
          {
            heading: 'Cómo encaja en tu visita',
            body: [
              'Si tu plan es salinas por la mañana y Mar Menor por la tarde, comer aquí evita desplazamientos.',
              'Reserva con antelación en temporada alta para asegurar mesa.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Aceptan reservas?',
            a: 'Los restaurantes de la marina suelen aceptarlas; confírmalo directamente con el local.',
          },
          {
            q: '¿Es para familias?',
            a: 'La marina es un entorno familiar y accesible; el local comparte ese carácter general de la zona.',
          },
          {
            q: '¿Tienen terraza?',
            a: 'Depende del local y la temporada; pregunta al restaurante para confirmar terraza o comedor.',
          },
        ],
      },
    },
  },

  /* ===================== 27. Nanami ===================== */
  {
    slug: 'restaurantes/nanami',
    category: 'food',
    summary:
      'Nanami Gastro Sushi en la marina: opción de cocina japonesa, ubicación y cómo confirmar carta.',
    content: {
      es: {
        metaTitle: 'Nanami Gastro Sushi (Marina de las Salinas): guía',
        metaDescription:
          'Información de Nanami Gastro Sushi en la marina de San Pedro del Pinatar: cocina japonesa, ubicación y carta.',
        h1: 'Nanami Gastro Sushi',
        intro:
          'Nanami Gastro Sushi es una opción de cocina japonesa en el entorno de la Marina de las Salinas. Lo citamos como alternativa a la cocina mediterránea del puerto.',
        sections: [
          {
            heading: 'Dónde está',
            body: [
              'Se ubica en el frente de la marina de Lo Pagán, accesible a pie desde el paseo y el aparcamiento.',
              'Es una opción distinta si buscas sushi o cocina japonesa frente a los platos de pescado local.',
            ],
          },
          {
            heading: 'Carta y horarios',
            body: [
              'La carta concreta (sushi, ramen, otros platos) y los horarios pueden cambiar; confírmalos con el local.',
              'No evaluamos la calidad: lo presentamos como referencia de la oferta del puerto.',
            ],
          },
          {
            heading: 'Antes de ir',
            body: [
              'Si tienes alergias o preferencias, avisa al local directamente; la cocina japonesa usa ingredientes que conviene confirmar.',
              'En temporada alta, una reserva previa ayuda a evitar esperas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Tienen cocina sin gluten o alérgenos?',
            a: 'No podemos confirmarlo; pregunta al restaurante, que es quien debe informar sobre alérgenos.',
          },
          {
            q: '¿Aceptan reservas?',
            a: 'Suele ser habitual en la marina; confírmalo directamente con Nanami.',
          },
          {
            q: '¿Está en la playa?',
            a: 'No, está en el frente de la marina, no sobre la arena; la playa queda a corto paseo.',
          },
        ],
      },
    },
  },

  /* ===================== 28. Heladería Venecia ===================== */
  {
    slug: 'heladerias/venecia',
    category: 'food',
    summary:
      'Heladería Venecia en la marina: ubicación, tipo de producto y dónde descansar cerca.',
    content: {
      es: {
        metaTitle: 'Heladería Venecia (Marina de las Salinas): guía',
        metaDescription:
          'Información de la Heladería Venecia en la marina de San Pedro del Pinatar: ubicación y productos.',
        h1: 'Heladería Venecia',
        intro:
          'La Heladería Venecia es uno de los locales de helados del frente de la Marina de las Salinas, en Lo Pagán. Ideal para un respiro dulce tras la playa.',
        sections: [
          {
            heading: 'Dónde está',
            body: [
              'Está en el paseo de la marina, a corto paseo del aparcamiento y de las playas del Mar Menor.',
              'Su posición la hace cómoda para un helado entre baño y paseo.',
            ],
          },
          {
            heading: 'Qué ofrece',
            body: [
              'Como heladería, suele tener variedad de sabores; la carta concreta depende de la temporada y del local.',
              'No valoramos la calidad: lo citamos como opción de la zona portuaria.',
            ],
          },
          {
            heading: 'Descanso cercano',
            body: [
              'En la marina hay bancos y terraza desde donde tomar el helado mirando el agua.',
              'En verano es uno de los sitios más demandados tras una mañana de playa.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Tienen opciones sin lácteos?',
            a: 'No podemos confirmarlo; pregunta en el local, que es quien debe informar sobre ingredientes.',
          },
          {
            q: '¿Abren en invierno?',
            a: 'La apertura depende de la temporada; en invierno es probable que reduzcan horario. Confírmalo antes de ir.',
          },
          {
            q: '¿Está en la playa?',
            a: 'No sobre la arena, sino en el frente de la marina, a corto paseo de la playa.',
          },
        ],
      },
    },
  },

  /* ===================== 29. Maï Briza ===================== */
  {
    slug: 'bares/mai-briza',
    category: 'food',
    summary:
      'Maï Briza en la marina: ambiente de tapas y terraza, ubicación y horarios a confirmar.',
    content: {
      es: {
        metaTitle: 'Maï Briza (Marina de las Salinas): guía de bares',
        metaDescription:
          'Información de Maï Briza en la marina de San Pedro del Pinatar: tapas, terraza y ubicación.',
        h1: 'Maï Briza',
        intro:
          'Maï Briza es un local de la zona de la Marina de las Salinas, en Lo Pagán, dentro de la oferta de bares y terrazas del puerto. Lo incluimos como referencia de la zona.',
        sections: [
          {
            heading: 'Ubicación',
            body: [
              'Está en el frente de la marina, accesible a pie desde el paseo y el aparcamiento habilitado.',
              'Su posición lo hace cómodo para una copa o un aperitivo tras el paseo.',
            ],
          },
          {
            heading: 'Propuesta',
            body: [
              'Como otros bares del puerto, suele girar en torno a tapas y bebidas con terraza; la oferta exacta conviene confirmarla in situ.',
              'No valoramos su calidad: lo presentamos como opción dentro de la marina.',
            ],
          },
          {
            heading: 'Horarios',
            body: [
              'Los horarios de bar pueden variar mucho según temporada; confírmalos antes de desplazarte si buscas un local concreto.',
              'En temporada alta suele haber más ambiente por la tarde-noche.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Tienen terraza?',
            a: 'Sí, al estar en la marina suele tener terraza sobre el paseo; confírmalo con el local.',
          },
          {
            q: '¿Es para cenar?',
            a: 'Depende de la carta del local; muchos bares del puerto sirven también tapas para cenar. Pregunta por la disponibilidad.',
          },
          {
            q: '¿Aceptan reservas?',
            a: 'En bares pequeños no siempre; consulta directamente con Maï Briza.',
          },
        ],
      },
    },
  },

  /* ===================== 30. 游览补给 ===================== */
  {
    slug: 'comida-agua-y-descanso',
    category: 'food',
    summary:
      'Agua, comida y áreas de descanso en la visita: dónde aprovisionarse, cómo hidratarse y gestionar la basura.',
    content: {
      es: {
        metaTitle: 'Agua, comida y áreas de descanso en las Salinas',
        metaDescription:
          'Cómo aprovisionarse y descansar en la visita a las Salinas: hidratación, picnic y gestión de residuos.',
        h1: 'Agua, comida y áreas de descanso',
        intro:
          'Gran parte de la visita transcurre a pleno sol y con poca sombra, por lo que llevar agua y planificar el descanso no es un lujo, sino lo básico para disfrutarla sin contratiempos.',
        sections: [
          {
            heading: 'Hidrátate',
            body: [
              "Lleva agua suficiente, sobre todo de mayo a septiembre. El calor y el reflejo del agua y la sal acrecientan la sensación de sed.",
              'No hay fuentes garantizadas en los senderos; rellena tu botella en el Centro de Visitantes o en el pueblo antes de entrar.',
            ],
          },
          {
            heading: 'Comida y picnic',
            body: [
              "Se recomienda no hacer grandes comidas ni fuego dentro del parque. Un picnic ligero en los puntos habilitados está mejor que invadir la duna.",
              'Llévate la basura: el parque es hábitat protegido y no hay recogida continua en los caminos.',
            ],
          },
          {
            heading: 'Dónde descansar',
            body: [
              'Los observatorios y áreas de aparcamiento suelen tener zonas de sombra o bancos; aprovéchalos a las horas centrales.',
              'Si necesitas un descanso más cómodo, el centro del pueblo y la marina tienen comercios y terrazas cercanas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Hay fuentes de agua en el parque?',
            a: 'No hay fuentes garantizadas en los senderos; lleva agua o rellena antes en el Centro de Visitantes o el pueblo.',
          },
          {
            q: '¿Se puede hacer un picnic?',
            a: 'Sí, un picnic ligero en los puntos habilitados, pero sin fuego ni grandes comidas, y retirando siempre la basura.',
          },
          {
            q: '¿Venden comida dentro del parque?',
            a: 'No. La restauración está fuera, en la marina, Lo Pagán y el centro del pueblo.',
          },
        ],
      },
    },
  },

  /* ===================== 31. Lo Pagán ===================== */
  {
    slug: 'cerca/lo-pagan',
    category: 'around',
    summary:
      'Qué ver en Lo Pagán: frente marítimo, playas del Mar Menor, baños de lodo y enlace con las salinas.',
    content: {
      es: {
        metaTitle: 'Qué ver en Lo Pagán (San Pedro del Pinatar): guía',
        metaDescription:
          'Guía de Lo Pagán: frente marítimo, playas del Mar Menor, baños de lodo y cómo unirlo a la visita de las salinas.',
        h1: 'Qué ver en Lo Pagán',
        intro:
          'Lo Pagán es el barrio costero de San Pedro del Pinatar que da al Mar Menor. Es la base natural para combinar las salinas con la laguna: playa, paseo y baños de lodo en pocos minutos.',
        sections: [
          {
            heading: 'Frente marítimo y marina',
            body: [
              'El paseo de Lo Pagán reúne la marina, restaurantes y heladerías junto al agua de la laguna.',
              'Es el punto de partida cómodo para quien quiere playa y, luego, acercarse a las salinas.',
            ],
          },
          {
            heading: 'Playas del Mar Menor',
            body: [
              "Las playas de Lo Pagán (Villananitos, La Puntica y otras) son de aguas calmadas, distintas a las mediterráneas de la Llana.",
              'Más detalle en las páginas de cada playa del entorno.',
            ],
          },
          {
            heading: 'Baños de lodo',
            body: [
              'La zona de baños de lodo de Lo Pagán está en la orilla de la laguna y es uno de los reclamos del pueblo.',
              "No prometemos beneficios médicos; es una experiencia popular de barro natural, con normas de uso que conviene respetar.",
            ],
          },
          {
            heading: 'Enlace con las salinas',
            body: [
              'A pie o en bici por el frente marítimo se llega a los accesos sur del parque y a los observatorios.',
              'Muchos visitantes reparten el día: salinas por la mañana, Lo Pagán y Mar Menor por la tarde.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Lo Pagán es un pueblo distinto?',
            a: 'Es un barrio costero de San Pedro del Pinatar, sobre el Mar Menor, no un municipio independiente.',
          },
          {
            q: '¿Se puede ir andando a las salinas desde Lo Pagán?',
            a: 'Sí, por el frente marítimo y los caminos habilitados se conecta con los accesos del parque.',
          },
          {
            q: '¿El agua del Mar Menor es distinta a la del Mediterráneo?',
            a: 'Sí, el Mar Menor es una laguna de aguas más tranquilas y bajas que el Mediterráneo abierto; eso define sus playas.',
          },
        ],
      },
    },
  },

  /* ===================== 32. 泥浴区 ===================== */
  {
    slug: 'cerca/banos-de-lodo',
    category: 'around',
    summary:
      'Baños de lodo de Lo Pagán: dónde están, cómo usarlos y precauciones (sin prometer beneficios médicos).',
    content: {
      es: {
        metaTitle: 'Baños de lodo de Lo Pagán (San Pedro del Pinatar): guía',
        metaDescription:
          'Los baños de lodo de Lo Pagán: ubicación, cómo usar el barro y precauciones, sin promesas médicas.',
        h1: 'Baños de lodo de Lo Pagán',
        intro:
          'La zona de baños de lodo de Lo Pagán es una de las experiencias más conocidas del municipio, en la orilla del Mar Menor. Es un uso popular de barro natural, pero conviene hacerlo con sentido común y respeto.',
        sections: [
          {
            heading: 'Dónde están',
            body: [
              "Se encuentran en la ribera del Mar Menor, en el entorno de Lo Pagán, señalizados como zona de lodo.",
              'Desde la marina y el paseo se llega a pie o en bici en pocos minutos.',
            ],
          },
          {
            heading: 'Cómo usarlos',
            body: [
              'Lo habitual es aplicarse el barro, dejarlo secar y aclararlo después en el agua de la laguna.',
              'Mantén la zona limpia y no arrojes basura; es un espacio compartido y sensible.',
            ],
          },
          {
            heading: 'Precauciones',
            body: [
              'No afirmamos beneficios médicos ni terapéuticos: es una tradición de uso popular, no un tratamiento.',
              'Si tienes problemas de piel, heridas abiertas o cualquier duda de salud, consulta a un profesional antes de usar el barro.',
            ],
          },
        ],
        faq: [
          {
            q: '¿El barro cura enfermedades de piel?',
            a: 'No afirmamos eso. Es un uso popular tradicional; si tienes alguna afección, consulta a un profesional antes de usar el lodo.',
          },
          {
            q: '¿Es gratuito?',
            a: 'El acceso a la zona de lodo en la orilla es de uso público; no hay que pagar por aplicarse el barro, pero tampoco hay servicios garantizados.',
          },
          {
            q: '¿Se puede ir con niños?',
            a: 'Muchas familias lo hacen, pero vigila la piel sensible y la exposición al sol; lleva agua y protección.',
          },
        ],
      },
    },
  },

  /* ===================== 33. Villananitos ===================== */
  {
    slug: 'cerca/playa-villananitos',
    category: 'around',
    summary:
      'Playa Villananitos: servicios, acceso y cómo combinarla con la gastronomía de Lo Pagán.',
    content: {
      es: {
        metaTitle: 'Playa Villananitos (Lo Pagán): servicios y acceso',
        metaDescription:
          'Guía de la Playa Villananitos en San Pedro del Pinatar: servicios, acceso y combinación con gastronomía.',
        h1: 'Playa Villananitos',
        intro:
          'La Playa Villananitos es una de las playas del Mar Menor en Lo Pagán, conocida por sus aguas tranquilas y por estar cerca de la oferta de restauración del pueblo.',
        sections: [
          {
            heading: 'Servicios y acceso',
            body: [
              "Cuenta con los servicios propios de una playa del Mar Menor; en temporada alta suele haber más presencia de socorrismo y limpieza.",
              'Se llega por la red de caminos y aparcamientos habilitados del frente de Lo Pagán.',
            ],
          },
          {
            heading: 'Aguas tranquilas',
            body: [
              "Al ser del Mar Menor, el agua es más baja y calmada que en el Mediterráneo, lo que la hace cómoda para familias.",
              'Como cualquier playa, sigue la señalización y el estado del mar.',
            ],
          },
          {
            heading: 'Comer cerca',
            body: [
              "La zona de Lo Pagán y la marina ofrecen restaurantes y bares a corta distancia para tras la playa.",
              'Es fácil combinar baño y comida sin mover el coche.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es del Mediterráneo o del Mar Menor?',
            a: 'Es del Mar Menor: aguas más tranquilas y bajas que el Mediterráneo abierto.',
          },
          {
            q: '¿Tiene aparcamiento?',
            a: 'Sí, en la zona habilitada de Lo Pagán; en temporada alta conviene llegar pronto.',
          },
          {
            q: '¿Hay restaurantes cerca?',
            a: 'Sí, el entorno de Lo Pagán y la marina tienen buena oferta a corta distancia.',
          },
        ],
      },
    },
  },

  /* ===================== 34. La Puntica ===================== */
  {
    slug: 'cerca/playa-la-puntica',
    category: 'around',
    summary:
      'Playa La Puntica: posición en Lo Pagán y cómo diferenciarla de otras playas de la zona.',
    content: {
      es: {
        metaTitle: 'Playa La Puntica (Lo Pagán): ubicación',
        metaDescription:
          'Guía de la Playa La Puntica en San Pedro del Pinatar: ubicación y diferencias con otras playas.',
        h1: 'Playa La Puntica',
        intro:
          'La Playa La Puntica es otro de los tramos del frente del Mar Menor en Lo Pagán. Pequeña y cercana a los servicios del pueblo, es una opción más de la costa lagunar.',
        sections: [
          {
            heading: 'Dónde está',
            body: [
              "Se sitúa en el frente de Lo Pagán, junto a otras playas de la laguna y cerca de la zona de lodo.",
              'Su acceso es a pie o en coche hasta la zona habilitada más próxima.',
            ],
          },
          {
            heading: 'Cómo diferenciarla',
            body: [
              "Frente a la Playa de la Llana (mediterránea, con dunas), La Puntica es del Mar Menor, con aguas más tranquilas.",
              'Elegir una u otra depende de si buscas oleaje mediterráneo o la calma de la laguna.',
            ],
          },
          {
            heading: 'Qué llevar',
            body: [
              "Como en toda la costa, lleva agua y protección; la sombra es escasa fuera de primeras y últimas horas.",
              'Respeta la zona y retira la basura.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es del Mar Menor?',
            a: 'Sí, al igual que Villananitos, es una playa de la laguna, no del Mediterráneo abierto.',
          },
          {
            q: '¿Tiene servicios?',
            a: 'Depende de la temporada; en verano suele haber más servicios que en el resto del año.',
          },
          {
            q: '¿Está cerca de los baños de lodo?',
            a: 'Sí, la zona de lodo de Lo Pagán está en la misma ribera de la laguna, a corta distancia.',
          },
        ],
      },
    },
  },

  /* ===================== 35. 市立博物馆 ===================== */
  {
    slug: 'cerca/museo-baron-de-benifayo',
    category: 'around',
    summary:
      'Museo Palacio Barón de Benifayó: exposiciones, horarios y por qué es buena opción de lluvia.',
    content: {
      es: {
        metaTitle: 'Museo Palacio Barón de Benifayó (San Pedro del Pinatar)',
        metaDescription:
          'Guía del Museo Palacio Barón de Benifayó: exposiciones, horarios y visita en día de lluvia.',
        h1: 'Museo Palacio Barón de Benifayó',
        intro:
          'El Museo Palacio Barón de Benifayó es un equipamiento cultural en el casco urbano de San Pedro del Pinatar, alojado en un edificio histórico. Es una buena alternativa de interior cuando el tiempo no acompaña.',
        sections: [
          {
            heading: 'Qué alberga',
            body: [
              "El palacio acoge exposiciones sobre la historia, la cultura y el patrimonio local, en un edificio con interés arquitectónico propio.",
              'La programación cambia, por lo que conviene revisar qué hay en cartel en la fecha de la visita.',
            ],
          },
          {
            heading: 'Horarios',
            body: [
              "Suele tener horario de mañana, con cierres parciales según la época del año y festivos.",
              'Consulta los horarios vigentes en el Ayuntamiento de San Pedro del Pinatar antes de ir para no encontrártelo cerrado.',
            ],
          },
          {
            heading: 'Plan de lluvia',
            body: [
              'Si tu día de salinas se tuerce por el tiempo, el museo es una opción de interior a pocos minutos en coche del parque.',
              'Combínalo con un paseo por el centro del pueblo y su restauración.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es gratuito?',
            a: 'La política de precios puede variar según la exposición; consulta en el propio museo o en el Ayuntamiento.',
          },
          {
            q: '¿Está en el parque?',
            a: 'No, está en el casco urbano del pueblo, fuera del Parque Regional; se visita de forma independiente.',
          },
          {
            q: '¿Vale la pena si llueve?',
            a: 'Sí, es una de las opciones de interior más cercanas y con interés cultural e histórico.',
          },
        ],
      },
    },
  },

  /* ===================== 36. Casa del Reloj ===================== */
  {
    slug: 'cerca/casa-del-reloj',
    category: 'around',
    summary:
      'Casa del Reloj en San Pedro del Pinatar: historia del edificio, uso actual y visita.',
    content: {
      es: {
        metaTitle: 'Casa del Reloj (San Pedro del Pinatar): guía',
        metaDescription:
          'Información de la Casa del Reloj en San Pedro del Pinatar: historia, uso actual y cómo visitarla.',
        h1: 'Casa del Reloj',
        intro:
          'La Casa del Reloj es un edificio con interés histórico en San Pedro del Pinatar, ligado a la memoria del pueblo pesquero y salinero. Su nombre evoca el reloj que presidía la vida local.',
        sections: [
          {
            heading: 'Historia del edificio',
            body: [
              'Forma parte del patrimonio civil del municipio y recuerda la época en que la vida giraba en torno a la sal y a la pesca.',
              'Los detalles concretos de su construcción y uso convienen confirmarlos en las fuentes locales del Ayuntamiento.',
            ],
          },
          {
            heading: 'Uso actual',
            body: [
              "Según la época, el edificio ha albergado distintos usos culturales o administrativos del pueblo.",
              'No damos por hecho un acceso interior abierto; infórmate antes si tu interés es entrar.',
            ],
          },
          {
            heading: 'Cómo incluirla',
            body: [
              'Es un hito para una visita cultural por el centro del pueblo, combinable con el museo y la restauración local.',
              'Úsala como parada de contexto antes o después de las salinas.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede visitar por dentro?',
            a: 'Depende del uso actual y de la programación; confírmalo con el Ayuntamiento antes de ir.',
          },
          {
            q: '¿Está en el parque?',
            a: 'No, está en el núcleo urbano de San Pedro del Pinatar, fuera del Parque Regional.',
          },
          {
            q: '¿Vale la pena parar?',
            a: 'Si te interesa el patrimonio local y la historia salinera, es un hito rápido y central del pueblo.',
          },
        ],
      },
    },
  },

  /* ===================== 37. 亲子游 ===================== */
  {
    slug: 'con-ninos',
    category: 'around',
    summary:
      'Visitar las Salinas con niños: rutas llanas, sombra, aseos y qué llevar para una salida en familia.',
    content: {
      es: {
        metaTitle: 'Visitar las Salinas de San Pedro con niños: guía familiar',
        metaDescription:
          'Cómo visitar las Salinas con niños: rutas llanas, sombra, aseos y consejos para una salida en familia.',
        h1: 'Salinas de San Pedro con niños',
        intro:
          'El parque es apto para familias: los caminos son mayormente llanos y los observatorios convierten la observación de aves en un juego para los más pequeños. Con un poco de planificación, es una salida cómoda.',
        sections: [
          {
            heading: 'Rutas adecuadas',
            body: [
              "La ruta salinera junto al Centro de Visitantes es la más corta y llana, ideal para piernas pequeñas.",
              'La Senda de los Tarays aporta sombra; evita las rutas más largas y expuestas al sol en verano.',
            ],
          },
          {
            heading: 'Sombra y aseos',
            body: [
              "Planifica paradas en los observatorios y en el Centro de Visitantes, donde suele haber aseos.",
              'Lleva gorra y protección; la sombra natural es escasa en los caminos abiertos.',
            ],
          },
          {
            heading: 'Qué llevar',
            body: [
              "Agua, fruta o un snack ligero, y prismáticos de juguete o telescopio para que los niños observen aves.",
              "Evita fuego y grandes comidas dentro del parque; un picnic ligero en los puntos habilitados es mejor.",
            ],
          },
        ],
        faq: [
          {
            q: '¿Es accesible con carritos?',
            a: 'Las rutas llanas y los observatorios suelen ser accesibles, aunque la arena puede dificultar el paso en tramos sueltos.',
          },
          {
            q: '¿Hay peligro con las balsas?',
            a: 'Las balsas están cerradas al público; mantén a los niños en los senderos y observatorios señalizados.',
          },
          {
            q: '¿Cuánto tiempo dedicar?',
            a: 'Con niños, una mañana de 2 a 3 horas es suficiente para ver aves y dar un paseo sin agotarlos.',
          },
        ],
      },
    },
  },

  /* ===================== 38. 半日游 ===================== */
  {
    slug: 'itinerarios/medio-dia',
    category: 'itinerary',
    summary:
      'Visitar las Salinas en medio día: orden de la visita, tiempos y qué descartar si vas justo de horas.',
    content: {
      es: {
        metaTitle: 'Visitar las Salinas de San Pedro en medio día: itinerario',
        metaDescription:
          'Itinerario de medio día por las Salinas: Centro de Visitantes, ruta salinera, aves y atardecer, con tiempos.',
        h1: 'Visitar las Salinas en medio día',
        intro:
          'Si tienes solo una mañana o una tarde, este recorrido prioriza lo esencial: entender las salinas, ver aves y disfrutar la luz, sin correr.',
        sections: [
          {
            heading: 'Punto de inicio',
            body: [
              "Empieza en el aparcamiento del Centro de Visitantes. Dedica 20–30 min a los paneles y al observatorio cercano.",
              'Es el mejor sitio para orientarte y decidir la ruta según la hora.',
            ],
          },
          {
            heading: 'Ruta salinera',
            body: [
              "Haz la vuelta corta de unos 2 km por los observatorios (40–60 min). Lleva prismáticos para las aves.",
              "Si el tiempo aprieta, acorta y quédate en los dos primeros observatorios.",
            ],
          },
          {
            heading: 'Cierre según la luz',
            body: [
              "Si vas por la mañana, termina con el paseo y, si hace calor, retrocede antes de la hora central.",
              "Si vienes por la tarde, guarda los últimos 30 min para el atardecer en un mirador autorizado.",
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede hacer en 3 horas?',
            a: 'Sí, con el Centro de Visitantes y la ruta salinera corta tienes una visita completa en unas 3 horas.',
          },
          {
            q: '¿Merece la pena la playa en medio día?',
            a: 'Si el tiempo lo permite, bajar a la Playa de la Llana tras la ruta es factible; pero resta tiempo a las salinas.',
          },
          {
            q: '¿Mejor mañana o tarde?',
            a: 'La mañana temprano y el atardecer son los mejores momentos para aves y fotografía; evita el centro del día en verano.',
          },
        ],
      },
      en: {
        metaTitle: 'Visit the Salinas de San Pedro in half a day: itinerary',
        metaDescription:
          'Half-day itinerary for the Salinas: Visitor Centre, salt-pan trail, birds and sunset, with timings.',
        h1: 'Visit the Salinas in half a day',
        intro:
          'If you only have a morning or an afternoon, this route prioritises the essentials: understand the salt pans, see birds and enjoy the light, without rushing.',
        sections: [
          {
            heading: 'Starting point',
            body: [
              'Start at the Visitor Centre car park. Spend 20–30 min on the panels and the nearby hide.',
              'It is the best place to get oriented and decide the route by the hour.',
            ],
          },
          {
            heading: 'Salt-pan trail',
            body: [
              'Do the short ~2 km loop past the hides (40–60 min). Take binoculars for the birds.',
              'If time is tight, shorten and stay at the first two hides.',
            ],
          },
          {
            heading: 'Closing by the light',
            body: [
              'If you go in the morning, finish the walk and, if it is hot, head back before the midday hours.',
              'If you come in the afternoon, save the last 30 min for sunset at an authorised viewpoint.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can it be done in 3 hours?',
            a: 'Yes, with the Visitor Centre and the short salt-pan trail you have a full visit in about 3 hours.',
          },
          {
            q: 'Is the beach worth it in half a day?',
            a: 'If time allows, going down to Playa de la Llana after the trail is feasible, but it takes time from the salt flats.',
          },
          {
            q: 'Better morning or afternoon?',
            a: 'Early morning and sunset are the best moments for birds and photography; avoid the midday in summer.',
          },
        ],
      },
    },
  },

  /* ===================== 39. 一日游 ===================== */
  {
    slug: 'itinerarios/un-dia',
    category: 'itinerary',
    summary:
      'Un día en San Pedro del Pinatar: salinas, playa del Mar Menor, comida y atardecer en una sola jornada.',
    content: {
      es: {
        metaTitle: 'Un día en San Pedro del Pinatar: salinas, playa y gastronomía',
        metaDescription:
          'Itinerario de un día: salinas por la mañana, playa y comida en Lo Pagán, y atardecer en las balsas.',
        h1: 'Salinas, playa y gastronomía en un día',
        intro:
          'Con un día completo puedes unir lo mejor del entorno: la naturaleza de las salinas, el baño en el Mar Menor y la cocina local, sin prisas.',
        sections: [
          {
            heading: 'Mañana en las salinas',
            body: [
              "Llega a primera hora al Centro de Visitantes y haz la ruta salinera y la de Coterillo si quieres más sombra.",
              "Dedica 2–3 h a observar aves y entender el ecosistema.",
            ],
          },
          {
            heading: 'Mediodía en Lo Pagán',
            body: [
              "Baja a la marina o al centro para comer; prueba el caldero si quieres un plato típico.",
              "Tras comer, da un baño en el Mar Menor o un paseo por la playa de Lo Pagán.",
            ],
          },
          {
            heading: 'Tarde y atardecer',
            body: [
              'Vuelve a las salinas o a la Playa de la Llana para el atardecer y la foto de las balsas.',
              'Cierra el día con una heladería o terraza en la marina.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Cabe todo en un día?',
            a: 'Sí, con un ritmo relajado: salinas por la mañana, comida y baño al mediodía, y atardecer de vuelta en la naturaleza.',
          },
          {
            q: '¿Dónde comer sin mover mucho el coche?',
            a: 'La marina y Lo Pagán concentran la oferta cerca de la playa; el centro del pueblo amplía opciones.',
          },
          {
            q: '¿Hace falta reservar mesa?',
            a: 'En temporada alta sí se recomienda, sobre todo para grupos o platos como el caldero.',
          },
        ],
      },
    },
  },

  /* ===================== 40. 周末游 ===================== */
  {
    slug: 'itinerarios/fin-de-semana',
    category: 'itinerary',
    summary:
      'Fin de semana en San Pedro del Pinatar: dos días repartiendo salinas, playa, cultura y gastronomía.',
    content: {
      es: {
        metaTitle: 'Fin de semana en San Pedro del Pinatar: plan de 2 días',
        metaDescription:
          'Plan de fin de semana: salinas y rutas el sábado, playa, cultura y gastronomía el domingo, con dónde alojarse.',
        h1: 'Fin de semana en San Pedro del Pinatar',
        intro:
          'Si puedes quedarte dos días, reparte la carga: un día para la naturaleza y las rutas, otro para la playa, la cultura y la gastronomía. Así evitas hacer todo con prisa.',
        sections: [
          {
            heading: 'Día 1 · Naturaleza',
            body: [
              "Sábado dedicado a las salinas: Centro de Visitantes, ruta salinera, Coterillo y, al atardecer, fotografía en un mirador.",
              'Cena en la marina o en el centro para probar el caldero.',
            ],
          },
          {
            heading: 'Día 2 · Mar y cultura',
            body: [
              "Domingo de playa en el Mar Menor (Lo Pagán o Villananitos) y, si el tiempo falla, Museo Barón de Benifayó en el pueblo.",
              "Incluye los baños de lodo de Lo Pagán si te apetece la experiencia.",
            ],
          },
          {
            heading: 'Dónde alojarse',
            body: [
              "San Pedro del Pinatar y Lo Pagán tienen alojamiento variado: hoteles, apartamentos y casas, según presupuesto.",
              "En temporada alta conviene reservar con antelación; el verano es la época de mayor demanda.",
            ],
          },
        ],
        faq: [
          {
            q: '¿Vale la pena quedarse dos días?',
            a: 'Sí, el entorno combina naturaleza, playa y pueblo; dos días permiten verlo sin agobios.',
          },
          {
            q: '¿Dónde alojarse mejor?',
            a: 'Depende de tu plan: Lo Pagán si quieres playa y marina cerca; el centro del pueblo si prefieres servicios y restaurantes.',
          },
          {
            q: '¿Se llena mucho el fin de semana?',
            a: 'En temporada alta sí; aparca pronto y reserva mesa y alojamiento con antelación.',
          },
        ],
      },
    },
  },
];

/* ---------- Helpers ---------- */

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function topicLocales(slug: string): Locale[] {
  const t = getTopic(slug);
  if (!t) return [];
  return Object.keys(t.content) as Locale[];
}

export function topicSlugsForLocale(locale: Locale): string[] {
  return TOPICS.filter((t) => t.content[locale]).map((t) => t.slug);
}

export const TOPIC_CATEGORIES: { id: TopicCategory; label: Record<Locale, string> }[] = [
  { id: 'visitor', label: { es: 'Planifica tu visita', en: 'Plan your visit', zh: '规划行程' } },
  { id: 'nature', label: { es: 'Naturaleza y aves', en: 'Nature & birds', zh: '自然与鸟类' } },
  { id: 'routes', label: { es: 'Rutas y senderos', en: 'Trails & routes', zh: '步道与路线' } },
  { id: 'beaches', label: { es: 'Playas y marina', en: 'Beaches & marina', zh: '海滩与码头' } },
  { id: 'food', label: { es: 'Comer cerca', en: 'Eating nearby', zh: '周边美食' } },
  { id: 'around', label: { es: 'Alrededores', en: 'Surroundings', zh: '周边景点' } },
  { id: 'itinerary', label: { es: 'Itinerarios', en: 'Itineraries', zh: '行程建议' } },
];

export function topicsByCategory(): Record<TopicCategory, Topic[]> {
  const out = {} as Record<TopicCategory, Topic[]>;
  for (const c of TOPIC_CATEGORIES) out[c.id] = [];
  for (const t of TOPICS) out[t.category].push(t);
  return out;
}

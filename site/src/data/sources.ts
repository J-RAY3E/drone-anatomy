import type { Lang } from './types';

export interface SourceRef {
  id: string;
  title: string;
  org: string;
  url: string;
  kind: 'docs' | 'hardware' | 'safety' | 'legal';
  /** Which parts / chapters rely on this source (displayed as chips). */
  tags: string[];
  note: Record<Lang, string>;
}

export const SOURCE_KINDS: Record<SourceRef['kind'], Record<Lang, string>> = {
  docs: { ru: 'Документация', es: 'Documentación' },
  hardware: { ru: 'Железо', es: 'Hardware' },
  safety: { ru: 'Безопасность', es: 'Seguridad' },
  legal: { ru: 'Нормативка', es: 'Normativa' },
};

/** Synced with docs/FUENTES.md (link check: 18.12.2026). */
export const SOURCES: SourceRef[] = [
  {
    id: 'betaflight',
    title: 'Betaflight Wiki & Docs',
    org: 'Betaflight',
    url: 'https://betaflight.com/docs/wiki',
    kind: 'docs',
    tags: ['FC', 'ESC', 'приёмник', 'VTX', 'failsafe'],
    note: {
      ru: 'Прошивка полётного контроллера: режимы полёта, DShot, failsafe, OSD, настройка приёмника и телеметрия.',
      es: 'Firmware de la controladora de vuelo: modos de vuelo, DShot, failsafe, OSD, configuración del receptor y telemetría.',
    },
  },
  {
    id: 'ardupilot',
    title: 'ArduPilot Copter Documentation',
    org: 'ArduPilot',
    url: 'https://ardupilot.org/copter/',
    kind: 'docs',
    tags: ['FC', 'GNSS', 'навигация', 'логи'],
    note: {
      ru: 'Справочник по автопилотам и мультикоптерам: контуры управления, GNSS-навигация, режимы полёта и логи.',
      es: 'Referencia de autopilotos y multicópteros: lazos de control, navegación GNSS, modos de vuelo y registros.',
    },
  },
  {
    id: 'px4',
    title: 'PX4 User Guide',
    org: 'PX4 / Dronecode',
    url: 'https://docs.px4.io/main/en/',
    kind: 'docs',
    tags: ['FC', 'ESC', 'актуаторы', 'компоновка'],
    note: {
      ru: 'Руководство по полётному стеку: базовая архитектура, исполнительные механизмы и ESC, привязка моторов, обзор платформ.',
      es: 'Guía del stack de vuelo: arquitectura básica, actuadores y ESC, asignación de motores y referencia de plataformas.',
    },
  },
  {
    id: 'elrs',
    title: 'ExpressLRS Documentation',
    org: 'ExpressLRS',
    url: 'https://www.expresslrs.org/',
    kind: 'hardware',
    tags: ['приёмник', 'радиосвязь', 'телеметрия'],
    note: {
      ru: 'Открытая радиосистема управления: диапазоны 2,4 ГГц и 868/915 МГц, частота обновления, телеметрия и дальность.',
      es: 'Sistema abierto de radiocontrol: bandas de 2,4 GHz y 868/915 MHz, frecuencia de refresco, telemetría y alcance.',
    },
  },
  {
    id: 'u-blox',
    title: 'u-blox MAX-M10S GNSS module (M10 series)',
    org: 'u-blox',
    url: 'https://www.u-blox.com/en/product/max-m10s-module',
    kind: 'hardware',
    tags: ['GNSS', 'навигация'],
    note: {
      ru: 'GNSS-приёмник семейства M10: одновременный приём основных созвездий, низкое энергопотребление, обнаружение помех.',
      es: 'Receptor GNSS de la familia M10: recepción concurrente de las principales constelaciones, bajo consumo y detección de interferencias.',
    },
  },
  {
    id: 'ti-foc',
    title: 'Sensored FOC of 3-Phase PMSMs (SPRABQ2)',
    org: 'Texas Instruments',
    url: 'https://www.ti.com/lit/an/sprabq2/sprabq2.pdf',
    kind: 'hardware',
    tags: ['мотор', 'ESC', 'коммутация'],
    note: {
      ru: 'Принцип электронной коммутации и векторного управления (FOC) для двигателей с постоянными магнитами: ШИМ, обмотки, датчики. Применимо как объяснение принципа, а не спецификация конкретного ESC.',
      es: 'Principio de conmutación electrónica y control vectorial (FOC) de motores de imán permanente: PWM, bobinados y sensores. Explica el principio, no es la hoja de datos de un ESC concreto.',
    },
  },
  {
    id: 'faa-reg',
    title: 'Register Your Drone',
    org: 'FAA (США)',
    url: 'https://www.faa.gov/uas/getting_started/register_drone',
    kind: 'safety',
    tags: ['регистрация', '250 г', 'Remote ID'],
    note: {
      ru: 'Международный контекст: регистрация дронов в США, исключение для аппаратов до 250 г (0,55 фунта) в ограниченной рекреационной эксплуатации, Remote ID.',
      es: 'Contexto internacional: registro de drones en EE. UU., excepción para aparatos de hasta 250 g (0,55 lb) en operación recreativa limitada y Remote ID.',
    },
  },
  {
    id: 'faa-remote-id',
    title: 'Remote Identification',
    org: 'FAA (США)',
    url: 'https://www.faa.gov/uas/getting_started/remote_id',
    kind: 'safety',
    tags: ['Remote ID', 'безопасность'],
    note: {
      ru: 'Дистанционная идентификация БВС как современное регуляторное требование; используется только как зарубежный пример.',
      es: 'Identificación remota de UAS como requisito regulatorio contemporáneo; se usa solo como ejemplo extranjero.',
    },
  },
  {
    id: 'lipo',
    title: 'PackSafe: Lithium batteries',
    org: 'FAA (США)',
    url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries',
    kind: 'safety',
    tags: ['LiPo', 'безопасность', 'перевозка'],
    note: {
      ru: 'Риски литиевых аккумуляторов: тепловой разгон, повреждения, перезаряд и правила перевозки.',
      es: 'Riesgos de las baterías de litio: fuga térmica, daños, sobrecarga y normas de transporte.',
    },
  },
  {
    id: 'easa',
    title: 'Easy Access Rules for Unmanned Aircraft Systems',
    org: 'EASA (ЕС)',
    url: 'https://www.easa.europa.eu/en/document-library/regulations/easy-access-rules-unmanned-aircraft-systems',
    kind: 'legal',
    tags: ['категории UAS', 'Open/Specific', 'классы C0…C6'],
    note: {
      ru: 'Европейский свод правил эксплуатации БВС: категории Open / Specific / Certified, классы C0…C6 и ограничения.',
      es: 'Normativa europea de UAS: categorías Open / Specific / Certified, clases C0…C6 y limitaciones.',
    },
  },
  {
    id: 'easa-open',
    title: 'Open category: drone operations',
    org: 'EASA (ЕС)',
    url: 'https://www.easa.europa.eu/en/domains/drones-air-mobility/drones-air-mobility-landscape/open-category-drone-operations',
    kind: 'legal',
    tags: ['Open category', 'A1…A3'],
    note: {
      ru: 'Категория Open: подкатегории A1…A3, ограничения по массе и дистанции до людей.',
      es: 'Categoría abierta: subcategorías A1…A3, límites de masa y distancia a personas.',
    },
  },
  {
    id: 'air-code',
    title: 'Воздушный кодекс РФ, ст. 33 (ред. от 25.05.2026)',
    org: 'КонсультантПлюс / РФ',
    url: 'https://www.consultant.ru/document/cons_doc_LAW_13744/009711b4b9730b8597cfd79d7160a30bcae04d60/',
    kind: 'legal',
    tags: ['учёт БВС', 'от 0,15 до 30 кг', 'Россия'],
    note: {
      ru: 'Государственная регистрация и государственный учёт воздушных судов: гражданские БВС массой от 0,15 до 30 кг подлежат государственному учёту. Порядок и правила полётов проверяйте по актуальным НПА.',
      es: 'Registro estatal y «учёт» de aeronaves: los UAS civiles de 0,15 a 30 kg están sujetos a учёт estatal. El procedimiento y las reglas de vuelo deben consultarse en la normativa vigente.',
    },
  },
  {
    id: 'itmo',
    title: 'Творческое задание 2026/27 · Трек 02 «Беспилотники и БПЛА»',
    org: 'ИТМО',
    url: 'https://actions.itmo.ru/',
    kind: 'legal',
    tags: ['структура проекта', 'рубрика', 'ИТМО'],
    note: {
      ru: 'Онлайн-задание: тема «Анатомия беспилотной системы», формат 3D / Web / motion, состав команды от 1 до 4 человек, структура презентации и критерии оценки. Текст сверен с PDF `tb_dz_2026-2027.pdf`.',
      es: 'Encargo en línea: tema «Anatomía de un sistema no tripulado», formato 3D / Web / motion, equipo de 1 a 4 personas, estructura de la presentación y criterios de evaluación. Texto verificado con el PDF `tb_dz_2026-2027.pdf`.',
    },
  },
];

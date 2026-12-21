import type { Lang } from './types';

export interface SourceRef {
  id: string;
  title: Record<Lang, string>;
  org: Record<Lang, string>;
  url: string;
  kind: 'docs' | 'hardware' | 'safety' | 'legal';
  /** Which parts / chapters rely on this source (displayed as chips). */
  tags: Record<Lang, string[]>;
  note: Record<Lang, string>;
}

export const SOURCE_KINDS: Record<SourceRef['kind'], Record<Lang, string>> = {
  docs: { ru: 'Документация', en: 'Documentation' },
  hardware: { ru: 'Железо', en: 'Hardware' },
  safety: { ru: 'Безопасность', en: 'Safety' },
  legal: { ru: 'Нормативка', en: 'Regulations' },
};

/** Synced with docs/istochniki.md (link check: 19.12.2026). */
export const SOURCES: SourceRef[] = [
  {
    id: 'betaflight',
    title: { ru: 'Betaflight Wiki & Docs', en: 'Betaflight Wiki & Docs' },
    org: { ru: 'Betaflight', en: 'Betaflight' },
    url: 'https://betaflight.com/docs/wiki',
    kind: 'docs',
    tags: {
      ru: ['FC', 'ESC', 'приёмник', 'VTX', 'failsafe'],
      en: ['FC', 'ESC', 'receiver', 'VTX', 'failsafe'],
    },
    note: {
      ru: 'Прошивка полётного контроллера: режимы полёта, DShot, failsafe, OSD, настройка приёмника и телеметрия.',
      en: 'Flight controller firmware: flight modes, DShot, failsafe, OSD, receiver setup and telemetry.',
    },
  },
  {
    id: 'ardupilot',
    title: { ru: 'ArduPilot Copter Documentation', en: 'ArduPilot Copter Documentation' },
    org: { ru: 'ArduPilot', en: 'ArduPilot' },
    url: 'https://ardupilot.org/copter/',
    kind: 'docs',
    tags: {
      ru: ['FC', 'GNSS', 'навигация', 'логи'],
      en: ['FC', 'GNSS', 'navigation', 'logs'],
    },
    note: {
      ru: 'Справочник по автопилотам и мультикоптерам: контуры управления, GNSS-навигация, режимы полёта и логи.',
      en: 'Reference for autopilots and multicopters: control loops, GNSS navigation, flight modes and logs.',
    },
  },
  {
    id: 'px4',
    title: { ru: 'PX4 User Guide', en: 'PX4 User Guide' },
    org: { ru: 'PX4 / Dronecode', en: 'PX4 / Dronecode' },
    url: 'https://docs.px4.io/main/en/',
    kind: 'docs',
    tags: {
      ru: ['FC', 'ESC', 'актуаторы', 'компоновка'],
      en: ['FC', 'ESC', 'actuators', 'layout'],
    },
    note: {
      ru: 'Руководство по полётному стеку: базовая архитектура, исполнительные механизмы и ESC, привязка моторов, обзор платформ.',
      en: 'Guide to the flight stack: basic architecture, actuators and ESC, motor mapping and platform overview.',
    },
  },
  {
    id: 'elrs',
    title: { ru: 'ExpressLRS Documentation', en: 'ExpressLRS Documentation' },
    org: { ru: 'ExpressLRS', en: 'ExpressLRS' },
    url: 'https://www.expresslrs.org/',
    kind: 'hardware',
    tags: {
      ru: ['приёмник', 'радиосвязь', 'телеметрия'],
      en: ['receiver', 'radio link', 'telemetry'],
    },
    note: {
      ru: 'Открытая радиосистема управления: диапазоны 2,4 ГГц и 868/915 МГц, частота обновления, телеметрия и дальность.',
      en: 'Open radio control system: 2.4 GHz and 868/915 MHz bands, refresh rate, telemetry and range.',
    },
  },
  {
    id: 'u-blox',
    title: {
      ru: 'u-blox MAX-M10S GNSS module (M10 series)',
      en: 'u-blox MAX-M10S GNSS module (M10 series)',
    },
    org: { ru: 'u-blox', en: 'u-blox' },
    url: 'https://www.u-blox.com/en/product/max-m10s-module',
    kind: 'hardware',
    tags: { ru: ['GNSS', 'навигация'], en: ['GNSS', 'navigation'] },
    note: {
      ru: 'GNSS-приёмник семейства M10: одновременный приём основных созвездий, низкое энергопотребление, обнаружение помех.',
      en: 'GNSS receiver of the M10 family: concurrent reception of major constellations, low power draw and interference detection.',
    },
  },
  {
    id: 'ti-foc',
    title: {
      ru: 'Sensored FOC of 3-Phase PMSMs (SPRABQ2)',
      en: 'Sensored FOC of 3-Phase PMSMs (SPRABQ2)',
    },
    org: { ru: 'Texas Instruments', en: 'Texas Instruments' },
    url: 'https://www.ti.com/lit/an/sprabq2/sprabq2.pdf',
    kind: 'hardware',
    tags: {
      ru: ['мотор', 'ESC', 'коммутация'],
      en: ['motor', 'ESC', 'commutation'],
    },
    note: {
      ru: 'Принцип электронной коммутации и векторного управления (FOC) для двигателей с постоянными магнитами: ШИМ, обмотки, датчики. Применимо как объяснение принципа, а не спецификация конкретного ESC.',
      en: 'Principles of electronic commutation and field-oriented control (FOC) for permanent-magnet motors: PWM, windings and sensors. Used to explain the principle, not as a specific ESC datasheet.',
    },
  },
  {
    id: 'faa-reg',
    title: { ru: 'Register Your Drone', en: 'Register Your Drone' },
    org: { ru: 'FAA (США)', en: 'FAA (USA)' },
    url: 'https://www.faa.gov/uas/getting_started/register_drone',
    kind: 'safety',
    tags: {
      ru: ['регистрация', '250 г', 'Remote ID'],
      en: ['registration', '250 g', 'Remote ID'],
    },
    note: {
      ru: 'Международный контекст: регистрация дронов в США, исключение для аппаратов до 250 г (0,55 фунта) в ограниченной рекреационной эксплуатации, Remote ID.',
      en: 'International context: drone registration in the USA, exemption for craft up to 250 g (0.55 lb) in limited recreational operation, Remote ID.',
    },
  },
  {
    id: 'faa-remote-id',
    title: { ru: 'Remote Identification', en: 'Remote Identification' },
    org: { ru: 'FAA (США)', en: 'FAA (USA)' },
    url: 'https://www.faa.gov/uas/getting_started/remote_id',
    kind: 'safety',
    tags: { ru: ['Remote ID', 'безопасность'], en: ['Remote ID', 'safety'] },
    note: {
      ru: 'Дистанционная идентификация БВС как современное регуляторное требование; используется только как зарубежный пример.',
      en: 'Remote identification of UAS as a current regulatory requirement; included only as an international example.',
    },
  },
  {
    id: 'lipo',
    title: { ru: 'PackSafe: Lithium batteries', en: 'PackSafe: Lithium batteries' },
    org: { ru: 'FAA (США)', en: 'FAA (USA)' },
    url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries',
    kind: 'safety',
    tags: {
      ru: ['LiPo', 'безопасность', 'перевозка'],
      en: ['LiPo', 'safety', 'transport'],
    },
    note: {
      ru: 'Риски литиевых аккумуляторов: тепловой разгон, повреждения, перезаряд и правила перевозки.',
      en: 'Lithium battery risks: thermal runaway, damage, overcharge and transport rules.',
    },
  },
  {
    id: 'easa',
    title: {
      ru: 'Easy Access Rules for Unmanned Aircraft Systems',
      en: 'Easy Access Rules for Unmanned Aircraft Systems',
    },
    org: { ru: 'EASA (ЕС)', en: 'EASA (EU)' },
    url: 'https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-unmanned-aircraft-systems',
    kind: 'legal',
    tags: {
      ru: ['категории UAS', 'Open/Specific', 'классы C0…C6'],
      en: ['UAS categories', 'Open/Specific', 'C0…C6 classes'],
    },
    note: {
      ru: 'Европейский свод правил эксплуатации БВС: категории Open / Specific / Certified, классы C0…C6 и ограничения.',
      en: 'European UAS operating rules: Open / Specific / Certified categories, C0…C6 classes and limits.',
    },
  },
  {
    id: 'easa-open',
    title: {
      ru: 'Open category: drone operations',
      en: 'Open category: drone operations',
    },
    org: { ru: 'EASA (ЕС)', en: 'EASA (EU)' },
    url: 'https://www.easa.europa.eu/en/domains/drones-air-mobility/operating-drone/open-category-low-risk-civil-drones',
    kind: 'legal',
    tags: { ru: ['Open category', 'A1…A3'], en: ['Open category', 'A1…A3'] },
    note: {
      ru: 'Категория Open: подкатегории A1…A3, ограничения по массе и дистанции до людей.',
      en: 'Open category: A1…A3 subcategories, mass limits and distance from people.',
    },
  },
  {
    id: 'air-code',
    title: {
      ru: 'Воздушный кодекс РФ, ст. 33 (ред. от 25.05.2026)',
      en: 'Air Code of the Russian Federation, Art. 33 (rev. 25.05.2026)',
    },
    org: { ru: 'КонсультантПлюс / РФ', en: 'ConsultantPlus / Russia' },
    url: 'https://www.consultant.ru/document/cons_doc_LAW_13744/009711b4b9730b8597cfd79d7160a30bcae04d60/',
    kind: 'legal',
    tags: {
      ru: ['учёт БВС', 'от 0,15 до 30 кг', 'Россия'],
      en: ['UAS state accounting', '0.15 to 30 kg', 'Russia'],
    },
    note: {
      ru: 'Государственная регистрация и государственный учёт воздушных судов: гражданские БВС массой от 0,15 до 30 кг подлежат государственному учёту. Порядок и правила полётов проверяйте по актуальным НПА.',
      en: 'State registration and state accounting of aircraft: civil UAS weighing from 0.15 to 30 kg are subject to state accounting. Check current regulations for the procedure and flight rules.',
    },
  },
  {
    id: 'itmo',
    title: {
      ru: 'Творческое задание 2026/27 · Трек 02 «Беспилотники и БПЛА»',
      en: 'Creative assignment 2026/27 · Track 02 «Drones and UAVs»',
    },
    org: { ru: 'ИТМО', en: 'ITMO' },
    url: 'https://actions.itmo.ru/',
    kind: 'legal',
    tags: {
      ru: ['структура проекта', 'рубрика', 'ИТМО'],
      en: ['project structure', 'rubric', 'ITMO'],
    },
    note: {
      ru: 'Онлайн-задание: тема «Анатомия беспилотной системы», формат 3D / Web / motion, требования к составу команды, структура презентации и критерии оценки. Текст сверен с PDF `tb_dz_2026-2027.pdf`.',
      en: 'Online assignment: theme «Anatomy of an unmanned system», 3D / Web / motion format, team composition requirements, presentation structure and assessment criteria. Checked against `tb_dz_2026-2027.pdf`.',
    },
  },
];

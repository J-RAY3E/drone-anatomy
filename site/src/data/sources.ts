import type { Lang } from './types';

export interface SourceRef {
  id: string;
  title: string;
  org: string;
  url: string;
  kind: 'docs' | 'hardware' | 'safety' | 'legal';
  /**Which parts / chapters rely on this source (displayed as chips) */
  tags: string[];
  note: Record<Lang, string>;
}

export const SOURCE_KINDS: Record<SourceRef['kind'], Record<Lang, string>> = {
  docs: { ru: 'Документация', es: 'Documentación' },
  hardware: { ru: 'Железо', es: 'Hardware' },
  safety: { ru: 'Безопасность', es: 'Seguridad' },
  legal: { ru: 'Правила', es: 'Normativa' },
};

/** Draft list — synced with docs/FUENTES.md after the research pass. */
export const SOURCES: SourceRef[] = [
  {
    id: 'betaflight',
    title: 'Betaflight Wiki & Docs',
    org: 'Betaflight',
    url: 'https://betaflight.com/docs/wiki',
    kind: 'docs',
    tags: ['FC', 'ESC', 'RX', 'VTX', 'симулятор'],
    note: {
      ru: 'Прошивка полётного контроллера: режимы полёта, DShot, failsafe, OSD и настройка приёмника.',
      es: 'Firmware de la controladora de vuelo: modos, DShot, failsafe, OSD y configuración del receptor.',
    },
  },
  {
    id: 'ardupilot',
    title: 'ArduPilot Copter Documentation',
    org: 'ArduPilot',
    url: 'https://ardupilot.org/copter/',
    kind: 'docs',
    tags: ['FC', 'GNSS', 'навигация'],
    note: {
      ru: 'Справочник по автопилотам и мультикоптерам: контуры управления, GNSS-навигация, режимы и логи.',
      es: 'Referencia de autopilotos y multicópteros: lazos de control, navegación GNSS, modos y registros.',
    },
  },
  {
    id: 'px4',
    title: 'PX4 User Guide',
    org: 'PX4 / Dronecode',
    url: 'https://docs.px4.io/main/en/',
    kind: 'docs',
    tags: ['FC', 'ESC', 'оценка тяги'],
    note: {
      ru: 'Руководство по полётному стеку: архитектура, ESC, оценка тяговооружённости и подбор компонентов.',
      es: 'Guía del stack de vuelo: arquitectura, ESC, relación empuje/peso y selección de componentes.',
    },
  },
  {
    id: 'elrs',
    title: 'ExpressLRS Documentation',
    org: 'ExpressLRS',
    url: 'https://www.expresslrs.org/',
    kind: 'hardware',
    tags: ['приёмник', 'радиосвязь'],
    note: {
      ru: 'Открытая радиосистема управления: диапазоны 2,4 ГГц и 868/915 МГц, частота обновления, телеметрия и дальность.',
      es: 'Sistema abierto de radiocontrol: bandas de 2,4 GHz y 868/915 MHz, frecuencia de refresco, telemetría y alcance.',
    },
  },
  {
    id: 'u-blox',
    title: 'u-blox M10 GNSS Receiver Datasheet',
    org: 'u-blox',
    url: 'https://www.u-blox.com/en/product/m10-series',
    kind: 'hardware',
    tags: ['GNSS'],
    note: {
      ru: 'Параметры GNSS-приёмников: одновременный приём нескольких созвездий, время холодного старта и частота обновления.',
      es: 'Prestaciones de receptores GNSS: constelaciones simultáneas, tiempo de arranque en frío y tasa de actualización.',
    },
  },
  {
    id: 'ti-foc',
    title: 'Field Oriented Control (FOC) for BLDC motors',
    org: 'Texas Instruments',
    url: 'https://www.ti.com/lit/an/sprabq2/sprabq2.pdf',
    kind: 'hardware',
    tags: ['мотор', 'ESC', 'винт'],
    note: {
      ru: 'Принцип векторного управления бесколлекторным двигателем: датчики Холла, ШИМ и электронная коммутация.',
      es: 'Control vectorial de motores brushless: sensores Hall, PWM y conmutación electrónica.',
    },
  },
  {
    id: 'lipo',
    title: 'Lithium-Ion & LiPo Battery Safety Guidance',
    org: 'FAA / EASA',
    url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries',
    kind: 'safety',
    tags: ['LiPo', 'безопасность', 'зарядка'],
    note: {
      ru: 'Правила перевозки и обращения с литиевыми аккумуляторами: перезаряд, повреждения, тепловой разгон.',
      es: 'Normas de manejo y transporte de baterías de litio: sobrecarga, daños y fuga térmica.',
    },
  },
  {
    id: 'easa',
    title: 'Easy Access Rules for Unmanned Aircraft Systems',
    org: 'EASA',
    url: 'https://www.easa.europa.eu/en/document-library/regulations/easy-access-rules-unmanned-aircraft-systems',
    kind: 'legal',
    tags: ['безопасность', 'правила полётов'],
    note: {
      ru: 'Европейские правила эксплуатации БВС: категории Open/Specific/Certified, классы C0–C6 и ограничения.',
      es: 'Normativa europea de UAS: categorías Open/Specific/Certified, clases C0–C6 y limitaciones.',
    },
  },
  {
    id: 'itmo',
    title: 'Творческое задание 2026/27 · Трек 02 «Беспилотники и БПЛА»',
    org: 'ИТМО',
    url: 'https://actions.itmo.ru/',
    kind: 'legal',
    tags: ['структура проекта', 'рубрика оценивания'],
    note: {
      ru: 'Онлайн-задание: тема «Анатомия беспилотной системы», требования к формату и критерии оценки.',
      es: 'Encargo en línea: tema «Anatomía de un sistema no tripulado», requisitos de formato y criterios de evaluación.',
    },
  },
];

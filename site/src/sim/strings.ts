import type { Lang } from '../data/types';
import {
  CELL_CRIT,
  CELL_LOW,
  CG_SAFE,
  CG_TIP,
  SIM_LIMITS,
  TWR_LOW,
  TWR_MIN,
  type Issue,
  type IssueCode,
  type Phase,
  type PresetId,
  type SimConfig,
  type Telemetry,
} from './model';

function fmt(n: number, digits = 1, lang: Lang = 'ru'): string {
  return n.toLocaleString(lang === 'ru' ? 'ru-RU' : 'es-ES', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export interface IssueCopy {
  title: string;
  detail: string;
  fix?: string;
}

export interface SimCopy {
  title: string;
  badge: string;
  params: string;
  hideParams: string;
  arm: string;
  disarm: string;
  throttle: string;
  presetHint: string;
  presets: Record<PresetId, string>;
  cells: string;
  capacity: string;
  maxThrust: string;
  mass: string;
  cg: string;
  pitch: string;
  cgFwd: string;
  cgBack: string;
  cgOk: string;
  cgZone: string;
  cgUnitNote: string;
  ratedNote: string;
  voltage: string;
  current: string;
  thrust: string;
  rpm: string;
  altitude: string;
  flightTime: string;
  perCell: string;
  weight: string;
  hoverAt: string;
  power: string;
  altUnit: string;
  timeUnit: string;
  uV: string;
  uA: string;
  uG: string;
  uRpm: string;
  uMah: string;
  uW: string;
  uIn: string;
  phases: Record<Phase, string>;
  issues: Record<IssueCode, (c: SimConfig, t: Telemetry) => IssueCopy>;
  note: string;
}

const RU: SimCopy = {
  title: 'Проверь в действии',
  badge: 'упрощённая модель',
  params: 'Параметры',
  hideParams: 'Скрыть',
  arm: 'ARM',
  disarm: 'DISARM',
  throttle: 'Газ',
  presetHint: 'Пресеты сразу включают моторы',
  presets: {
    normal: 'Норма',
    cgForward: 'ЦТ вперёд',
    cgBackward: 'ЦТ назад',
    weakMotor: 'Слабый мотор',
    overweight: 'Перегруз',
    cells4: 'Батарея 4S',
  },
  cells: 'Батарея',
  capacity: 'Ёмкость',
  maxThrust: 'Тяга мотора',
  mass: 'Масса',
  cg: 'Центровка (ЦТ)',
  pitch: 'Шаг винта',
  cgFwd: 'вперёд',
  cgBack: 'назад',
  cgOk: 'норма',
  cgZone: 'безопасно ±6 %',
  cgUnitNote: '0 означает баланс; минус означает груз спереди',
  ratedNote: 'Тяга указана для 6S и винта 4,3″',
  voltage: 'Напряжение',
  current: 'Ток',
  thrust: 'Тяга',
  rpm: 'Обороты',
  altitude: 'Высота',
  flightTime: 'Время полёта',
  perCell: 'В/банка',
  weight: 'вес',
  hoverAt: 'висение',
  power: 'Мощность',
  altUnit: 'м',
  timeUnit: 'мин',
  uV: 'В',
  uA: 'А',
  uG: 'г',
  uRpm: 'об/мин',
  uMah: 'мА·ч',
  uW: 'Вт',
  uIn: '″',
  phases: {
    safe: 'SAFE',
    ground: 'НА ЗЕМЛЕ',
    fly: 'В ВОЗДУХЕ',
    low_voltage: 'ПРОСАДКА',
    underpowered: 'НЕ ВЗЛЕТАЕТ',
    tipping: 'ОПРОКИДЫВАЕТСЯ',
    crashed: 'УПАЛ',
  },
  issues: {
    cg_tip_forward: () => ({
      title: 'ЦТ впереди: дрон клюёт и падает на нос',
      detail:
        'Центр масс ушёл вперёд дальше предела: при газе дрон наклоняется носом вниз, вертикальная тяга падает, и он опрокидывается вперёд (видно в 3D).',
      fix: 'Передвинь аккумулятор назад или облегчи нос: держи центровку в зоне ±6 %.',
    }),
    cg_tip_backward: () => ({
      title: 'ЦТ сзади: дрон клюёт и падает на хвост',
      detail:
        'Центр масс ушёл назад дальше предела: при газе дрон запрокидывается, теряет подъёмную силу и падает на хвост (видно в 3D).',
      fix: 'Передвинь аккумулятор вперёд или облегчи корму, центровка должна быть в пределах ±6 %.',
    }),
    cg_warn_forward: (c) => ({
      title: 'Центровка смещена вперёд',
      detail: `ЦТ на ${fmt(Math.abs(c.cgPct), 0)} % впереди нормы: дрон летит с наклоном на нос и слегка уводит вперёд, запас управления меньше.`,
      fix: 'Сдвинь аккумулятор назад на пару сантиметров.',
    }),
    cg_warn_backward: (c) => ({
      title: 'Центровка смещена назад',
      detail: `ЦТ на ${fmt(Math.abs(c.cgPct), 0)} % позади нормы: дрон идёт с задранным носом и уводит назад.`,
      fix: 'Сдвинь аккумулятор вперёд.',
    }),
    crashed_forward: () => ({
      title: 'Авария: дрон упал на нос',
      detail:
        'Центр масс был слишком далеко впереди: при газе дрон опрокинулся вперёд и лёг на нос. Винты остановились.',
      fix: 'Верни центровку в ±6 % (пресет «Норма» или сдвинь батарею назад) и снова взлетай.',
    }),
    crashed_backward: () => ({
      title: 'Авария: дрон упал на хвост',
      detail:
        'Центр масс был слишком далеко сзади: при газе дрон запрокинулся назад и лёг на хвост.',
      fix: 'Верни центровку в ±6 % (пресет «Норма» или сдвинь батарею вперёд) и снова взлетай.',
    }),
    no_lift: (c, t) => ({
      title: 'Не взлетит: тяга меньше веса',
      detail: `Даже на 100 % газа четыре мотора дают ${fmt(t.maxThrustG, 0)} г при массе ${fmt(c.massG, 0)} г (TWR ${fmt(t.twrMax, 2)}).`,
      fix: 'Увеличь тягу моторов, поставь батарею 6S или снизь массу.',
    }),
    underpowered: (c, t) => ({
      title: 'Мало тяги: на грани взлёта',
      detail: `Максимальная тяга ${fmt(t.maxThrustG, 0)} г против массы ${fmt(c.massG, 0)} г (TWR ${fmt(t.twrMax, 2)}). Висеть придётся почти на полном газу, запас управления почти исчерпан.`,
      fix: 'Подними TWR хотя бы до 1,8: мощнее моторы, больше банок или меньше масса.',
    }),
    low_margin: (c, t) => ({
      title: 'Небольшой запас тяги',
      detail: `TWR ${fmt(t.twrMax, 2)} (тяга ${fmt(t.maxThrustG, 0)} г / масса ${fmt(c.massG, 0)} г): дрон взлетит, но вяло разгоняется и хуже выходит из пикирования.`,
      fix: 'Для 5″ FPV комфортен запас TWR около 3 или 4; облегчи аппарат или добавь тяги.',
    }),
    overweight: (c, t) => ({
      title: 'Тяжёлая сборка',
      detail: `Масса ${fmt(c.massG, 0)} г при TWR ${fmt(t.twrMax, 2)}: больше инерция, моторы и аккумулятор греются, а висение на ${fmt(t.hoverThrottle * 100, 0)} % газа съедает запас хода.`,
      fix: 'Облегчи сборку или поставь более мощные моторы.',
    }),
    voltage_critical: (c, t) => ({
      title: 'Критическая просадка напряжения',
      detail: `Под нагрузкой напряжение падает до ${fmt(t.vCell, 2)} В/банка, это ниже ${fmt(CELL_CRIT, 2)} В. Аккумулятор разряжен или не отдаёт такой ток: тяга падает, контроллер может отключиться.`,
      fix: 'Сбрось газ, поставь батарею большей ёмкости или уменьши шаг винта.',
    }),
    voltage_low: (c, t) => ({
      title: 'Напряжение просело',
      detail: `Под током ${fmt(t.current, 1)} А напряжение упало до ${fmt(t.vCell, 2)} В/банка (ниже ${fmt(CELL_LOW, 2)} В). Пора снижать газ и садиться.`,
      fix: 'Увеличь ёмкость (сейчас {cap} мА·ч) или перейди на 6S: ток при той же тяге будет меньше.',
    }),
    cells4: (c, t) => ({
      title: '4S: меньше тяга, больше ток',
      detail: `На 4S моторы дают около 62 % тяги от 6S при том же винте: максимум ${fmt(t.maxThrustG, 0)} г, TWR ${fmt(t.twrMax, 2)}, а ток для висения выше, поэтому время полёта меньше.`,
    }),
    ok_idle: () => ({
      title: 'Готово к проверке',
      detail: 'Нажми ARM и подними газ: дрон отрывается от земли, когда тяга становится больше веса.',
    }),
    ok_ground: (c, t) => ({
      title: 'Моторы работают, дрон на земле',
      detail: `Тяги пока меньше веса: чтобы взлететь, подними газ выше ${fmt(t.hoverThrottle * 100, 0)} % (сейчас ${fmt(c.throttle * 100, 0)} %).`,
    }),
    ok_fly: (c, t) => ({
      title: 'Полёт нормальный',
      detail: `Тяга ${fmt(t.thrustG, 0)} г против веса ${fmt(c.massG, 0)} г (TWR ${fmt(t.twr, 2)}). Центровка и напряжение в норме.`,
    }),
  },
  note: 'Упрощённая учебная модель: тяга растёт как квадрат газа, а просадка зависит от тока и ёмкости. Числа условные, не для расчёта реального полёта.',
};

const ES: SimCopy = {
  title: 'Pruébalo en marcha',
  badge: 'modelo simplificado',
  params: 'Parámetros',
  hideParams: 'Ocultar',
  arm: 'ARM',
  disarm: 'DISARM',
  throttle: 'Gás',
  presetHint: 'Los preajustes arrancan los motores',
  presets: {
    normal: 'Normal',
    cgForward: 'CG adelante',
    cgBackward: 'CG atrás',
    weakMotor: 'Motor débil',
    overweight: 'Sobrecarga',
    cells4: 'Batería 4S',
  },
  cells: 'Batería',
  capacity: 'Capacidad',
  maxThrust: 'Empuje motor',
  mass: 'Masa',
  cg: 'Centrado (CG)',
  pitch: 'Paso de hélice',
  cgFwd: 'adelante',
  cgBack: 'atrás',
  cgOk: 'correcto',
  cgZone: 'seguro ±6 %',
  cgUnitNote: '0 = equilibrado; negativo = peso delante',
  ratedNote: 'Empuje indicado para 6S y hélice de 4,3″',
  voltage: 'Tensión',
  current: 'Corriente',
  thrust: 'Empuje',
  rpm: 'RPM',
  altitude: 'Altura',
  flightTime: 'Autonomía',
  perCell: 'V/celda',
  weight: 'peso',
  hoverAt: 'flotar',
  power: 'Potencia',
  altUnit: 'm',
  timeUnit: 'min',
  uV: 'V',
  uA: 'A',
  uG: 'g',
  uRpm: 'RPM',
  uMah: 'mAh',
  uW: 'W',
  uIn: '″',
  phases: {
    safe: 'SAFE',
    ground: 'EN SUELO',
    fly: 'EN VUELO',
    low_voltage: 'CAÍDA DE TENSIÓN',
    underpowered: 'NO DESPEGA',
    tipping: 'SE VUELCA',
    crashed: 'ACCIDENTE',
  },
  issues: {
    cg_tip_forward: () => ({
      title: 'CG adelantado: cabecea y cae de morro',
      detail:
        'El centro de masas está demasiado adelante: al dar gas el dron se inclina de morro, pierde sustentación y vuelca hacia delante (se ve en 3D).',
      fix: 'Mueve la batería hacia atrás o aligera el morro: mantén el CG dentro de ±6 %.',
    }),
    cg_tip_backward: () => ({
      title: 'CG atrasado: cabecea y cae de cola',
      detail:
        'El centro de masas está demasiado atrás: al dar gas el dron se empina, pierde sustentación y cae sobre la cola (se ve en 3D).',
      fix: 'Mueve la batería hacia delante o aligera la cola: el CG debe quedar dentro de ±6 %.',
    }),
    cg_warn_forward: (c) => ({
      title: 'Centrado desplazado hacia delante',
      detail: `El CG está un ${fmt(Math.abs(c.cgPct), 0)} % por delante de lo normal: el dron vuela con el morro bajo y se va hacia delante; sobra menos margen de control.`,
      fix: 'Desplaza la batería unos centímetros hacia atrás.',
    }),
    cg_warn_backward: (c) => ({
      title: 'Centrado desplazado hacia atrás',
      detail: `El CG está un ${fmt(Math.abs(c.cgPct), 0)} % por detrás de lo normal: el dron vuela con el morro alto y se va hacia atrás.`,
      fix: 'Desplaza la batería hacia delante.',
    }),
    crashed_forward: () => ({
      title: 'Accidente: el dron cayó de morro',
      detail:
        'El centro de masas estaba demasiado adelante: al dar gas volcó hacia delante y quedó apoyado sobre el morro. Las hélices se detuvieron.',
      fix: 'Devuelve el CG a ±6 % (preajuste «Normal» o mueve la batería atrás) y vuelve a despegar.',
    }),
    crashed_backward: () => ({
      title: 'Accidente: el dron cayó de cola',
      detail:
        'El centro de masas estaba demasiado atrás: al dar gas volcó hacia atrás y quedó apoyado sobre la cola.',
      fix: 'Devuelve el CG a ±6 % (preajuste «Normal» o mueve la batería adelante) y vuelve a despegar.',
    }),
    no_lift: (c, t) => ({
      title: 'No despega: el empuje es menor que el peso',
      detail: `Ni al 100 % de gas los cuatro motores dan más de ${fmt(t.maxThrustG, 0)} g frente a ${fmt(c.massG, 0)} g de masa (TWR ${fmt(t.twrMax, 2)}).`,
      fix: 'Aumenta el empuje de los motores, pasa a batería 6S o reduce la masa.',
    }),
    underpowered: (c, t) => ({
      title: 'Poco empuje: al límite del despegue',
      detail: `Empuje máximo ${fmt(t.maxThrustG, 0)} g frente a ${fmt(c.massG, 0)} g de masa (TWR ${fmt(t.twrMax, 2)}). Flotar exigiría casi el 100 % de gas, sin margen de control.`,
      fix: 'Sube el TWR al menos a 1,8: motores más potentes, más celdas o menos masa.',
    }),
    low_margin: (c, t) => ({
      title: 'Margen de empuje escaso',
      detail: `TWR ${fmt(t.twrMax, 2)} (empuje ${fmt(t.maxThrustG, 0)} g / masa ${fmt(c.massG, 0)} g): despega, pero acelera con pereza y cuesta recuperar de una picada.`,
      fix: 'Para un 5″ FPV lo cómodo es un TWR de 3 a 4; aligera el conjunto o añade empuje.',
    }),
    overweight: (c, t) => ({
      title: 'Montaje pesado',
      detail: `Masa de ${fmt(c.massG, 0)} g con TWR ${fmt(t.twrMax, 2)}: más inercia, motores y batería se calientan, y flotar al ${fmt(t.hoverThrottle * 100, 0)} % de gas acorta la autonomía.`,
      fix: 'Aligera el conjunto o monta motores más potentes.',
    }),
    voltage_critical: (c, t) => ({
      title: 'Caída crítica de tensión',
      detail: `Bajo carga ${fmt(t.vCell, 2)} V/celda, por debajo de ${fmt(CELL_CRIT, 2)} V. La batería está agotada o no soporta esa corriente: cae el empuje y el controlador puede apagarse.`,
      fix: 'Baja el gas, usa una batería de mayor capacidad o reduce el paso de hélice.',
    }),
    voltage_low: (c, t) => ({
      title: 'La tensión ha caído',
      detail: `Con ${fmt(t.current, 1)} A la tensión baja a ${fmt(t.vCell, 2)} V/celda (por debajo de ${fmt(CELL_LOW, 2)} V). Toca reducir gas y aterrizar.`,
      fix: 'Aumenta la capacidad (ahora {cap} mAh) o pasa a 6S: para el mismo empuje la corriente será menor.',
    }),
    cells4: (c, t) => ({
      title: '4S: menos empuje y más corriente',
      detail: `Con 4S los motores dan cerca del 62 % del empuje de 6S con la misma hélice: máximo ${fmt(t.maxThrustG, 0)} g, TWR ${fmt(t.twrMax, 2)}; además la corriente para flotar es mayor y la autonomía baja.`,
    }),
    ok_idle: () => ({
      title: 'Listo para probar',
      detail: 'Pulsa ARM y sube el gas: el dron se separa del suelo cuando el empuje supera su peso.',
    }),
    ok_ground: (c, t) => ({
      title: 'Motores en marcha, dron en el suelo',
      detail: `Aún hay menos empuje que peso: para despegar sube el gas por encima del ${fmt(t.hoverThrottle * 100, 0)} % (ahora ${fmt(c.throttle * 100, 0)} %).`,
    }),
    ok_fly: (c, t) => ({
      title: 'Vuelo normal',
      detail: `Empuje ${fmt(t.thrustG, 0)} g frente a un peso de ${fmt(c.massG, 0)} g (TWR ${fmt(t.twr, 2)}). Centrado y tensión correctos.`,
    }),
  },
  note: 'Modelo didáctico simplificado: el empuje crece con el cuadrado del gas y la caída de tensión depende de la corriente y la capacidad. Cifras cualitativas, no para planificar un vuelo real.',
};

export const SIM_COPY: Record<Lang, SimCopy> = { ru: RU, es: ES };

export interface DescribedIssue extends IssueCopy {
  code: IssueCode;
  severity: Issue['severity'];
}

/** Build the localized title / detail / fix for a diagnostic. */
export function describeIssue(lang: Lang, issue: Issue, config: SimConfig, tele: Telemetry): DescribedIssue {
  const copy = SIM_COPY[lang];
  const base = copy.issues[issue.code](config, tele);
  const fix = base.fix?.replace('{cap}', String(config.capacityMah));
  return { code: issue.code, severity: issue.severity, title: base.title, detail: base.detail, fix };
}

export function formatSimNumber(n: number | null, digits: number, lang: Lang): string {
  if (n == null || !Number.isFinite(n)) return lang === 'ru' ? 'н/д' : 'n/d';
  return fmt(n, digits, lang);
}

export function cgLabel(copy: SimCopy, cgPct: number): string {
  if (Math.abs(cgPct) < 0.5) return copy.cgOk;
  return cgPct < 0 ? copy.cgFwd : copy.cgBack;
}

export const SIM_STATIC = {
  cgSafe: CG_SAFE,
  cgTip: CG_TIP,
  twrMin: TWR_MIN,
  twrLow: TWR_LOW,
  limits: SIM_LIMITS,
};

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
  return n.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', {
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

const EN: SimCopy = {
  title: 'Test it in action',
  badge: 'simplified model',
  params: 'Parameters',
  hideParams: 'Hide',
  arm: 'ARM',
  disarm: 'DISARM',
  throttle: 'Throttle',
  presetHint: 'Presets start the motors right away',
  presets: {
    normal: 'Normal',
    cgForward: 'CG forward',
    cgBackward: 'CG backward',
    weakMotor: 'Weak motor',
    overweight: 'Overweight',
    cells4: '4S battery',
  },
  cells: 'Battery',
  capacity: 'Capacity',
  maxThrust: 'Motor thrust',
  mass: 'Mass',
  cg: 'Center of gravity (CG)',
  pitch: 'Propeller pitch',
  cgFwd: 'forward',
  cgBack: 'backward',
  cgOk: 'normal',
  cgZone: 'safe within ±6 %',
  cgUnitNote: '0 means balanced; negative means weight at the front',
  ratedNote: 'Thrust is rated for 6S and a 4.3″ propeller',
  voltage: 'Voltage',
  current: 'Current',
  thrust: 'Thrust',
  rpm: 'RPM',
  altitude: 'Altitude',
  flightTime: 'Flight time',
  perCell: 'V/cell',
  weight: 'weight',
  hoverAt: 'hover',
  power: 'Power',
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
    ground: 'ON THE GROUND',
    fly: 'IN FLIGHT',
    low_voltage: 'VOLTAGE SAG',
    underpowered: 'WILL NOT LIFT',
    tipping: 'TIPPING OVER',
    crashed: 'CRASHED',
  },
  issues: {
    cg_tip_forward: () => ({
      title: 'CG forward: the drone pitches nose-down and falls on its nose',
      detail:
        'The center of mass has moved too far forward: under throttle the drone tilts nose-down, loses vertical thrust and tips over forward, visible in 3D.',
      fix: 'Move the battery backward or lighten the nose: keep CG within ±6 %.',
    }),
    cg_tip_backward: () => ({
      title: 'CG backward: the drone pitches tail-down and falls on its tail',
      detail:
        'The center of mass has moved too far back: under throttle the drone tips backward, loses lift and falls on its tail, visible in 3D.',
      fix: 'Move the battery forward or lighten the tail: CG must stay within ±6 %.',
    }),
    cg_warn_forward: (c) => ({
      title: 'CG shifted forward',
      detail: `The CG is ${fmt(Math.abs(c.cgPct), 0)} % forward of normal: the drone flies nose-low and drifts forward, with less control margin.`,
      fix: 'Move the battery a couple of centimetres backward.',
    }),
    cg_warn_backward: (c) => ({
      title: 'CG shifted backward',
      detail: `The CG is ${fmt(Math.abs(c.cgPct), 0)} % behind normal: the drone flies nose-high and drifts backward.`,
      fix: 'Move the battery forward.',
    }),
    crashed_forward: () => ({
      title: 'Crash: the drone fell on its nose',
      detail:
        'The center of mass was too far forward: under throttle the drone tipped forward and came to rest on its nose. The propellers stopped.',
      fix: 'Return CG to ±6 % using the Normal preset or move the battery backward, then take off again.',
    }),
    crashed_backward: () => ({
      title: 'Crash: the drone fell on its tail',
      detail:
        'The center of mass was too far back: under throttle the drone tipped backward and came to rest on its tail.',
      fix: 'Return CG to ±6 % using the Normal preset or move the battery forward, then take off again.',
    }),
    no_lift: (c, t) => ({
      title: 'Will not lift: thrust is lower than weight',
      detail: `Even at 100 % throttle the four motors produce ${fmt(t.maxThrustG, 0)} g against a mass of ${fmt(c.massG, 0)} g (TWR ${fmt(t.twrMax, 2)}).`,
      fix: 'Increase motor thrust, switch to a 6S battery or reduce mass.',
    }),
    underpowered: (c, t) => ({
      title: 'Low thrust: barely enough to lift',
      detail: `Maximum thrust ${fmt(t.maxThrustG, 0)} g against a mass of ${fmt(c.massG, 0)} g (TWR ${fmt(t.twrMax, 2)}). Hovering would need almost full throttle, leaving little control margin.`,
      fix: 'Raise TWR to at least 1.8: stronger motors, more cells or less mass.',
    }),
    low_margin: (c, t) => ({
      title: 'Small thrust margin',
      detail: `TWR ${fmt(t.twrMax, 2)} with ${fmt(t.maxThrustG, 0)} g of thrust and ${fmt(c.massG, 0)} g of mass: the drone lifts but accelerates slowly and struggles to recover from a dive.`,
      fix: 'For a 5″ FPV build a TWR of about 3 or 4 is comfortable; lighten the craft or add thrust.',
    }),
    overweight: (c, t) => ({
      title: 'Heavy build',
      detail: `Mass ${fmt(c.massG, 0)} g at TWR ${fmt(t.twrMax, 2)}: more inertia, the motors and battery run hot, and hovering at ${fmt(t.hoverThrottle * 100, 0)} % throttle shortens flight time.`,
      fix: 'Lighten the build or fit more powerful motors.',
    }),
    voltage_critical: (c, t) => ({
      title: 'Critical voltage sag',
      detail: `Under load the voltage drops to ${fmt(t.vCell, 2)} V/cell, below ${fmt(CELL_CRIT, 2)} V. The battery is flat or cannot supply that current: thrust falls and the controller may shut down.`,
      fix: 'Reduce throttle, use a higher capacity battery or a lower propeller pitch.',
    }),
    voltage_low: (c, t) => ({
      title: 'Voltage has sagged',
      detail: `At ${fmt(t.current, 1)} A the voltage falls to ${fmt(t.vCell, 2)} V/cell, below ${fmt(CELL_LOW, 2)} V. Time to reduce throttle and land.`,
      fix: 'Increase capacity, currently {cap} mAh, or move to 6S: the current for the same thrust will be lower.',
    }),
    cells4: (c, t) => ({
      title: '4S: less thrust and more current',
      detail: `On 4S the motors produce about 62 % of their 6S thrust with the same propeller: ${fmt(t.maxThrustG, 0)} g maximum and TWR ${fmt(t.twrMax, 2)}. Hover current is also higher, so flight time is shorter.`,
    }),
    ok_idle: () => ({
      title: 'Ready to test',
      detail: 'Press ARM and raise the throttle: the drone leaves the ground once thrust exceeds its weight.',
    }),
    ok_ground: (c, t) => ({
      title: 'Motors running, drone on the ground',
      detail: `Thrust is still lower than weight: to lift off, raise the throttle above ${fmt(t.hoverThrottle * 100, 0)} %, currently ${fmt(c.throttle * 100, 0)} %.`,
    }),
    ok_fly: (c, t) => ({
      title: 'Normal flight',
      detail: `Thrust ${fmt(t.thrustG, 0)} g against a weight of ${fmt(c.massG, 0)} g with TWR ${fmt(t.twr, 2)}. CG and voltage are normal.`,
    }),
  },
  note: 'Simplified teaching model: thrust grows with the square of throttle and voltage sag depends on current and capacity. Figures are qualitative and not for planning a real flight.',
};

export const SIM_COPY: Record<Lang, SimCopy> = { ru: RU, en: EN };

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

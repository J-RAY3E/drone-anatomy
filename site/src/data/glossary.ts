import type { Lang } from './types';

export type GlossaryGroup = 'frame' | 'power' | 'control' | 'radio' | 'payload';

export interface GlossaryEntry {
  id: string;
  group: GlossaryGroup;
  term: Record<Lang, string>;
  definition: Record<Lang, string>;
}

export const GLOSSARY_GROUP_ORDER: GlossaryGroup[] = ['frame', 'power', 'control', 'radio', 'payload'];

export const GLOSSARY_GROUPS: Record<GlossaryGroup, Record<Lang, string>> = {
  frame: {
    ru: 'Рама и компоновка',
    en: 'Frame and layout',
  },
  power: {
    ru: 'Силовая установка',
    en: 'Power system',
  },
  control: {
    ru: 'Управление и стабилизация',
    en: 'Control and stabilisation',
  },
  radio: {
    ru: 'Связь и навигация',
    en: 'Radio and navigation',
  },
  payload: {
    ru: 'Съёмка и нагрузка',
    en: 'Camera and payload',
  },
};

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: 'layout',
    group: 'frame',
    term: { ru: 'Компоновка', en: 'Layout' },
    definition: {
      ru: 'Взаимное расположение моторов, электроники и аккумулятора на раме. Компоновка задаёт геометрию аппарата и то, как распределяется масса.',
      en: 'How motors, electronics and battery are arranged on the frame. The layout sets the craft’s geometry and how its mass is distributed.',
    },
  },
  {
    id: 'xframe',
    group: 'frame',
    term: { ru: 'X-рама', en: 'X frame' },
    definition: {
      ru: 'Компоновка, в которой четыре луча расходятся от центра по диагоналям, а моторы стоят в углах квадрата. Винты при этом не мешают друг другу.',
      en: 'A layout with four arms radiating diagonally from the centre and motors at the corners of a square, keeping the propellers clear of one another.',
    },
  },
  {
    id: 'material',
    group: 'frame',
    term: { ru: 'Материал', en: 'Material' },
    definition: {
      ru: 'Вещество или композит, из которого сделана деталь. У учебной рамы это углеволокно: материал выбирают по соотношению жёсткости, массы и прочности.',
      en: 'The substance or composite a part is made from. In the teaching frame it is carbon fibre, chosen for its balance of stiffness, low weight and strength.',
    },
  },
  {
    id: 'carbon',
    group: 'frame',
    term: { ru: 'Углеволокно', en: 'Carbon fibre' },
    definition: {
      ru: 'Композит из углеволокон в полимерной матрице. Даёт высокую жёсткость при малом весе и гасит часть вибраций, но трескается при ударе и требует осмотра у моторов и стоек.',
      en: 'A composite of carbon fibres in a polymer matrix. It is stiff and light and damps part of the vibrations, but it can crack on impact and needs checking near motors and standoffs.',
    },
  },
  {
    id: 'basis',
    group: 'frame',
    term: { ru: 'Основа', en: 'Basis' },
    definition: {
      ru: 'Несущая основа аппарата: рама держит остальные узлы, задаёт их взаимное положение и принимает нагрузку при манёврах и падении.',
      en: 'The load-bearing base of the craft: the frame holds the other components, fixes their relative position and takes the loads of manoeuvres and impacts.',
    },
  },
  {
    id: 'stiffness',
    group: 'frame',
    term: { ru: 'Жёсткость', en: 'Stiffness' },
    definition: {
      ru: 'Способность конструкции сопротивляться изгибу и кручению под нагрузкой. Жёсткая рама сохраняет геометрию и точнее передаёт движение гироскопу.',
      en: 'A structure’s resistance to bending and twisting under load. A stiff frame keeps its geometry and gives the gyroscope a cleaner signal.',
    },
  },
  {
    id: 'lightness',
    group: 'frame',
    term: { ru: 'Лёгкость', en: 'Low weight' },
    definition: {
      ru: 'Малая масса конструкции. Лёгкая рама оставляет больше запаса тяги для полезной нагрузки и делает отклик дрона быстрее.',
      en: 'Low mass of a structure. A light frame leaves more thrust margin for payload and makes the drone respond faster.',
    },
  },
  {
    id: 'balance',
    group: 'frame',
    term: { ru: 'Баланс', en: 'Balance' },
    definition: {
      ru: 'Такое распределение масс, при котором аппарат не заваливается на бок без команды. Достигается совмещением центра масс с геометрическим центром.',
      en: 'The distribution of mass that keeps the craft from tipping on its own. It is achieved by aligning the centre of mass with the geometric centre.',
    },
  },
  {
    id: 'com',
    group: 'frame',
    term: { ru: 'Центр масс', en: 'Centre of mass' },
    definition: {
      ru: 'Точка, через которую проходит равнодействующая сил тяжести; в быту её также называют центром тяжести. Для ровного висения она должна быть в геометрическом центре.',
      en: 'The point through which the total force of gravity acts, often called the centre of gravity. For a level hover it should sit at the geometric centre.',
    },
  },
  {
    id: 'stack',
    group: 'frame',
    term: { ru: 'Стек', en: 'Stack' },
    definition: {
      ru: 'Стопка плат между нижней и верхней пластинами рамы на стойках. Обычно включает ESC 4-в-1 и полётный контроллер.',
      en: 'The stack of boards mounted on standoffs between the bottom and top frame plates. Usually it holds the 4-in-1 ESC and the flight controller.',
    },
  },
  {
    id: 'lipo',
    group: 'power',
    term: { ru: 'LiPo-аккумулятор', en: 'LiPo battery' },
    definition: {
      ru: 'Литий-полимерный аккумулятор. Даёт много энергии при небольшой массе, но требует заряда под присмотром, хранения при напряжении хранения и осторожности с повреждёнными банками.',
      en: 'Lithium polymer battery. It stores a lot of energy at low mass, but needs supervised charging, storage voltage and careful handling of damaged cells.',
    },
  },
  {
    id: 'esc',
    group: 'power',
    term: { ru: 'Регулятор скорости (ESC)', en: 'Speed controller (ESC)' },
    definition: {
      ru: 'Электронный регулятор оборотов. По команде полётного контроллера коммутирует ток в обмотках мотора и меняет его обороты.',
      en: 'Electronic speed controller. On command from the flight controller it switches current through the motor windings and changes motor speed.',
    },
  },
  {
    id: 'motor',
    group: 'power',
    term: { ru: 'Мотор', en: 'Motor' },
    definition: {
      ru: 'Бесколлекторный двигатель, который вращает винт. Его маркировка KV показывает примерные обороты на вольт без нагрузки.',
      en: 'Brushless motor that spins the propeller. Its KV rating gives the approximate no-load rpm per volt.',
    },
  },
  {
    id: 'propeller',
    group: 'power',
    term: { ru: 'Винт', en: 'Propeller' },
    definition: {
      ru: 'Винт отбрасывает воздух вниз и создаёт тягу. Диаметр, шаг и число лопастей подбирают под мотор и режим полёта.',
      en: 'The propeller pushes air down and creates thrust. Diameter, pitch and blade count are matched to the motor and flight style.',
    },
  },
  {
    id: 'thrust',
    group: 'power',
    term: { ru: 'Тяга', en: 'Thrust' },
    definition: {
      ru: 'Сила, с которой винты толкают дрон вверх. Суммарная тяга должна превышать вес аппарата, чтобы оставался запас для манёвров.',
      en: 'The force with which propellers push the drone upward. Total thrust must exceed the craft’s weight to leave margin for manoeuvres.',
    },
  },
  {
    id: 'kv',
    group: 'power',
    term: { ru: 'KV', en: 'KV rating' },
    definition: {
      ru: 'Примерное число оборотов мотора в минуту на один вольт без установленного винта. С винтом обороты и ток зависят от всей силовой установки.',
      en: 'Approximate motor revolutions per minute per volt with no propeller fitted. With a propeller, rpm and current depend on the whole power system.',
    },
  },
  {
    id: 'fc',
    group: 'control',
    term: { ru: 'Полётный контроллер', en: 'Flight controller' },
    definition: {
      ru: 'Полётный контроллер (FC) читает команды приёмника и данные датчиков, стабилизирует аппарат и распределяет команды между моторами.',
      en: 'The flight controller (FC) reads receiver commands and sensor data, stabilises the craft and shares commands among the motors.',
    },
  },
  {
    id: 'imu',
    group: 'control',
    term: { ru: 'IMU', en: 'IMU' },
    definition: {
      ru: 'Инерциальный измерительный модуль: гироскоп измеряет угловую скорость, а акселерометр — ускорение. По этим данным контроллер понимает, как движется аппарат.',
      en: 'Inertial measurement unit: a gyroscope measures angular rate and an accelerometer measures acceleration. The controller uses them to track motion.',
    },
  },
  {
    id: 'pid',
    group: 'control',
    term: { ru: 'ПИД-регулятор', en: 'PID loop' },
    definition: {
      ru: 'Пропорционально-интегрально-дифференциальный регулятор. Сравнивает заданное и измеренное положение и рассчитывает коррекцию для моторов.',
      en: 'Proportional–integral–derivative loop. It compares the desired and measured attitude and calculates the correction sent to the motors.',
    },
  },
  {
    id: 'failsafe',
    group: 'control',
    term: { ru: 'Failsafe', en: 'Failsafe' },
    definition: {
      ru: 'Заранее настроенное действие при потере радиосигнала: например, остановить моторы или начать возврат домой. Настраивается и проверяется до полёта без винтов.',
      en: 'A preconfigured response to losing the radio link, such as stopping the motors or returning home. It is set up and tested on the ground without propellers.',
    },
  },
  {
    id: 'gnss',
    group: 'radio',
    term: { ru: 'GNSS', en: 'GNSS' },
    definition: {
      ru: 'Глобальная навигационная спутниковая система (GPS, ГЛОНАСС, Galileo, BeiDou). Модуль даёт координаты, скорость и курс, но не стабилизирует дрон.',
      en: 'Global navigation satellite system (GPS, GLONASS, Galileo, BeiDou). The module provides position, speed and heading, but does not stabilise the drone.',
    },
  },
  {
    id: 'telemetry',
    group: 'radio',
    term: { ru: 'Телеметрия', en: 'Telemetry' },
    definition: {
      ru: 'Данные, которые борт передаёт на пульт или очки: напряжение, ток, уровень сигнала, координаты. Помогает следить за состоянием дрона в полёте.',
      en: 'Data sent from the craft back to the transmitter or goggles: voltage, current, signal level, coordinates. It keeps the pilot informed in flight.',
    },
  },
  {
    id: 'gimbal',
    group: 'payload',
    term: { ru: 'Гимбал', en: 'Gimbal' },
    definition: {
      ru: 'Стабилизированный подвес камеры. Удерживает объектив ровно при наклонах корпуса, но добавляет массу и расход энергии.',
      en: 'A stabilised camera mount. It keeps the lens steady when the body tilts, but adds mass and power draw.',
    },
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY.map((entry) => [entry.id, entry]),
);

/** Every valid glossary term id used in a rich-text string, in order of appearance. */
export function collectGlossaryIds(text: string): string[] {
  const ids: string[] = [];
  const re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const id = match[1].trim();
    if (GLOSSARY_MAP[id] && !ids.includes(id)) ids.push(id);
  }
  return ids;
}

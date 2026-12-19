import type { Chapter, ChapterText } from './types';

const kicker = (n: string, ru: string, en: string) => ({
  ru: `Раздел ${n} · ${ru}`,
  en: `Section ${n} · ${en}`,
});

function chapter(
  id: string,
  num: string,
  icon: string,
  color: string,
  parts: Chapter['parts'],
  preset: Chapter['preset'],
  kick: [string, string],
  text: Record<'ru' | 'en', Omit<ChapterText, 'kicker'>>,
): Chapter {
  return {
    id,
    num,
    icon,
    color,
    parts,
    preset,
    text: {
      ru: { ...text.ru, kicker: kicker(num, kick[0], kick[1]).ru },
      en: { ...text.en, kicker: kicker(num, kick[0], kick[1]).en },
    },
  };
}

export const CHAPTERS: Chapter[] = [
  chapter(
    'intro',
    '01',
    'drone',
    '#157f7d',
    [],
    { explode: 0, flow: 'off', camera: { pos: [4.6, 3.6, 5.2], target: [0, 0.35, 0] } },
    ['Обзор', 'Overview'],
    {
      ru: {
        title: 'Знакомство с дроном',
        lead:
          'За *восемь разделов* вы поймёте, откуда берётся [[thrust|тяга]] и как дрон получает команды. Сначала познакомимся с рамой и моторами, затем разберём датчики и связь. В конце соберём знания в **предполётную проверку**.',
        body: [
          'Перед вами **FPV квадрокоптер**. Пилот видит изображение с бортовой камеры. Обозначение *5 дюймов* указывает примерный размер винтов. [[xframe|Лучи X]] образуют крест. На концах лучей находятся моторы, а электроника размещена в центре.',
          'Каждая пара мотора и винта создаёт силу, которая поднимает дрон. Все четыре винта вместе дают **запас тяги** для манёвров. Когда корпус наклоняется, часть этой силы перемещает дрон вперёд или в сторону.',
          'Энергия поступает из [[lipo|аккумулятора]] к [[esc|регулятору скорости]], затем к моторам и винтам. Команда проходит от пульта к бортовому приёмнику и [[fc|контроллеру полёта]]. В следующих разделах вы разберёте эти связи по очереди и увидите их на модели.',
        ],
        points: [
          '**Четыре** мотора и четыре винта в конфигурации [[xframe|X]]',
          '*Запас тяги* в несколько раз больше веса',
          'Две цепочки: **энергия** и управление',
        ],
        facts: [
          { label: 'Класс', value: '5″ FPV' },
          { label: 'Компоновка', value: 'X' },
          { label: 'Моторы', value: '4 бесколлекторных' },
          { label: 'Питание', value: 'LiPo 6S' },
        ],
      },
      en: {
        title: 'Getting to know the drone',
        lead:
          'Across *eight chapters*, you will learn where a quadcopter gets [[thrust|lift]] and how it receives commands. We begin with the frame and motors, then explore sensors and radio links. At the end, we will bring everything together in a **pre-flight check**.',
        body: [
          'This is an **FPV quadcopter**. The pilot sees an image from the onboard camera. The *5 inch* label gives the approximate propeller size. The [[xframe|X layout]] has four arms arranged like a cross. Motors sit at the arm ends and electronics in the centre.',
          'Each motor and propeller pair creates an upward force. Together, the four propellers provide enough [[thrust|lift]] for manoeuvres. When the body tilts, some of that force moves the drone forward or sideways.',
          'Power travels from the [[lipo|battery]] to the [[esc|speed controller]], then to the motors and propellers. Commands travel from the transmitter to the onboard receiver and [[fc|flight controller]]. The next chapters explain each connection and show it on the model.',
        ],
        points: [
          '**Four** motors and four propellers in [[xframe|X configuration]]',
          '*Thrust margin* several times greater than weight',
          'Two chains: **energy** and control',
        ],
        facts: [
          { label: 'Class', value: '5″ FPV' },
          { label: 'Layout', value: 'X' },
          { label: 'Motors', value: '4 brushless' },
          { label: 'Power', value: 'LiPo 6S' },
        ],
      },
    },
  ),

  chapter(
    'frame',
    '02',
    'frame',
    '#157f7d',
    ['frame', 'battery', 'payload'],
    { explode: 0.35, flow: 'off', camera: { pos: [4.4, 2.6, 4.8], target: [0, 0.3, 0] } },
    ['Рама', 'Frame'],
    {
      ru: {
        title: 'Рама и компоновка',
        lead:
          '**Рама** задаёт *геометрию* аппарата: от неё зависит, где окажется [[com|центр масс]], как дрон поведёт себя в манёвре и где разместятся электроника с аккумулятором.',
        body: [
          'Лучи из [[carbon|углеволокна]] расходятся от центра, и моторы оказываются в углах квадрата. [[layout|Компоновка]] **X** симметрична и компактна, а винты при ней не мешают друг другу.',
          'Между нижней и верхней пластинами на стойках стоит «[[stack|стек]]»: ESC 4-в-1 и полётный контроллер. Сверху на ремнях закреплён аккумулятор, спереди в защитной клетке стоит FPV-камера, сзади вынесена мачта GNSS.',
          '[[com|Центр масс]] должен совпадать с геометрическим центром, иначе нарушается [[balance|баланс]]: [[fc|контроллеру]] приходится постоянно компенсировать *перекос*, а моторы нагружаются неравномерно. Раскройте сцену ползунком «Разнести» на панели видов или включите **разнесённый вид**.',
        ],
        points: [
          '[[carbon|Углеволокно]]: [[stiffness|жёсткость]], *малый вес*, гашение вибраций',
          '[[xframe|X-схема]]: моторы в углах квадрата',
          'Аккумулятор и полезная нагрузка смещают [[com|центр масс]]',
        ],
        facts: [
          { label: '[[layout|Компоновка]]', value: '[[xframe|X-рама]]' },
          { label: '[[material|Материал]]', value: '[[carbon|углеволокно]]' },
          { label: '[[basis|Основа]]', value: '[[stiffness|жёсткость]] и [[lightness|лёгкость]]' },
          { label: '[[balance|Баланс]]', value: '[[com|центр масс]] по центру' },
        ],
      },
      en: {
        title: 'Frame and layout',
        lead:
          'The **frame** defines the *geometry* of the craft: where the [[com|centre of mass]] sits, how the drone behaves in a manoeuvre and where the electronics and battery fit all depend on it.',
        body: [
          'The [[carbon|carbon fibre]] arms radiate from the centre and place the motors at the corners of a square. The [[layout|X layout]] is symmetrical and compact, and keeps the propellers from interfering with each other.',
          'Between the bottom and top plates, on standoffs, sits the «[[stack|stack]]»: 4-in-1 ESC and flight controller. On top, the battery is held by straps; at the front, the FPV camera sits in its cage; at the rear, the GNSS mast.',
          'The [[com|centre of mass]] must coincide with the geometric centre, or [[balance|balance]] is lost: the [[fc|flight controller]] constantly compensates for the *imbalance* and the motors work unevenly. Open the scene with the «Explode» control or switch on the **exploded view**.',
        ],
        points: [
          '[[carbon|Carbon fibre]]: [[stiffness|rigidity]], *low weight*, vibration damping',
          '[[xframe|X frame]]: motors at the corners',
          'Battery and payload shift the [[com|centre of mass]]',
        ],
        facts: [
          { label: '[[layout|Layout]]', value: '[[xframe|X frame]]' },
          { label: '[[material|Material]]', value: '[[carbon|carbon fibre]]' },
          { label: '[[basis|Basis]]', value: '[[stiffness|rigidity]] and [[lightness|low weight]]' },
          { label: '[[balance|Balance]]', value: 'centred [[com|centre of mass]]' },
        ],
      },
    },
  ),

  chapter(
    'power',
    '03',
    'motor',
    '#d98b20',
    ['battery', 'esc', 'motor', 'prop'],
    { explode: 0.5, flow: 'power', camera: { pos: [4.9, 3.2, 5.4], target: [0, 0.4, 0] } },
    ['Силовая установка', 'Power system'],
    {
      ru: {
        title: 'Силовая установка',
        lead:
          '**Аккумулятор** даёт энергию, а моторы и винты создают [[thrust|тягу]]. Посмотрите, как энергия проходит через четыре основных узла.',
        body: [
          'Аккумулятор передаёт энергию [[esc|регулятору скорости]]. [[fc|Контроллер полёта]] сообщает ему, насколько быстро нужно вращать мотор. Регулятор управляет током, который поступает в мотор. В этой модели четыре регулятора скорости размещены на одной плате.',
          'Маркировка [[kv|KV]] показывает примерное число оборотов мотора на один вольт, когда винт не установлен. С винтом мотор вращается медленнее. Винт отбрасывает воздух вниз. Воздух толкает дрон вверх, и так возникает [[thrust|тяга]].',
          'Если смотреть сверху, часть винтов вращается по часовой стрелке, а остальные в обратную сторону. Такое *чередование* помогает уравновесить силы от вращения и не даёт корпусу раскручиваться.',
        ],
        points: [
          '**Аккумулятор** передаёт энергию регулятору, а тот управляет мотором',
          'Маркировка [[kv|KV]] помогает сравнивать скорость моторов без установленного винта',
          'Винты вращаются в *разные стороны*, чтобы корпус не раскручивался',
        ],
        facts: [
          { label: 'Путь энергии', value: 'от аккумулятора через регулятор и мотор к винту' },
          { label: 'Питание', value: 'LiPo 6S' },
          { label: 'Регулятор', value: 'управляет скоростью мотора' },
          { label: 'Направление винтов', value: 'чередуется по часовой стрелке и против неё' },
        ],
      },
      en: {
        title: 'Power system',
        lead:
          'The **battery** supplies energy, and the motors and propellers create [[thrust|thrust]]. See how power passes through four main components.',
        body: [
          'The battery sends power to the [[esc|speed controller]]. The [[fc|flight controller]] tells it how fast the motor should spin. The speed controller manages the current that reaches the motor. In this model, four speed controllers share one board.',
          'The [[kv|KV rating]] gives the approximate number of motor revolutions per volt when no propeller is attached. With a propeller, the motor spins more slowly. The propeller pushes air down. The air pushes the drone up and creates [[thrust|thrust]].',
          'Viewed from above, some propellers spin clockwise and the others spin in the opposite direction. *Alternating* the directions balances the turning forces and keeps the body from spinning.',
        ],
        points: [
          'The **battery** supplies power to the speed controller, which manages the motor',
          'The [[kv|KV rating]] compares motor speed without a propeller attached',
          'Propellers spin in *different directions* to keep the body from turning',
        ],
        facts: [
          { label: 'Power path', value: 'from the battery through the controller and motor to the propeller' },
          { label: 'Power', value: 'LiPo 6S' },
          { label: 'Controller', value: 'manages motor speed' },
          { label: 'Propeller direction', value: 'alternates clockwise and counter-clockwise' },
        ],
      },
    },
  ),

  chapter(
    'brain',
    '04',
    'fc',
    '#157f7d',
    ['fc', 'receiver', 'esc'],
    { explode: 0.55, flow: 'signal', camera: { pos: [3.4, 3.0, 3.9], target: [0, 0.38, 0] } },
    ['Полётный контроллер', 'Flight controller'],
    {
      ru: {
        title: 'Мозг: полётный контроллер',
        lead: '**Контроллер** превращает платформу с четырьмя винтами в управляемый дрон: он держит *равновесие* много раз в секунду.',
        body: [
          'Гироскоп в [[imu|IMU]] измеряет скорость вращения, а акселерометр — ускорение. Контроллер сравнивает измеренное положение с желаемым, применяет [[pid|ПИД-регулятор]] и через *мод-микс* увеличивает газ на одних моторах и уменьшает на других.',
          'Хотите подняться, и контроллер одновременно добавляет газ всем моторам. Хотите наклониться вперёд, и передние моторы замедляются, задние ускоряются, аппарат наклоняется, а часть [[thrust|тяги]] уходит вперёд.',
          'Прошивки **Betaflight**, *INAV*, **ArduPilot** и **PX4** обрабатывают сигнал приёмника, считают контур стабилизации с высокой частотой, управляют [[failsafe|failsafe]] и [[telemetry|телеметрией]].',
        ],
        points: [
          '[[imu|IMU]]: гироскоп и акселерометр',
          '[[pid|ПИД]] и мод-микс распределяют тягу по моторам',
          'Прошивка задаёт частоту контура и режимы',
        ],
        facts: [
          { label: 'Основа', value: 'микроконтроллер и IMU' },
          { label: 'Контур', value: 'PID и мод-микс' },
          { label: 'Прошивки', value: 'Betaflight, INAV, ArduPilot, PX4' },
          { label: 'Задачи', value: 'стабилизация, failsafe, телеметрия' },
        ],
      },
      en: {
        title: 'The brain: flight controller',
        lead: 'The **flight controller** turns a platform with four propellers into a controllable drone: it keeps *balance* many times per second.',
        body: [
          'The gyroscope in the [[imu|IMU]] measures angular rate and the accelerometer measures acceleration. The flight controller compares actual attitude with the desired one, applies a [[pid|PID loop]] and, through *motor mixing*, raises some motors and lowers others.',
          'To climb, it adds throttle to all four motors at once. To tilt forward, it slows the front motors and speeds up the rear ones: the craft tilts and part of the [[thrust|thrust]] becomes forward motion.',
          'Firmware such as **Betaflight**, *INAV*, **ArduPilot** and **PX4** translates the receiver signal into commands, runs the stabilisation loop at high frequency and handles [[failsafe|failsafe]] and [[telemetry|telemetry]].',
        ],
        points: [
          '[[imu|IMU]]: gyroscope and accelerometer',
          '[[pid|PID]] and mixing share thrust among the motors',
          'Firmware sets the loop and the flight modes',
        ],
        facts: [
          { label: 'Core', value: 'microcontroller and IMU' },
          { label: 'Loop', value: 'PID and motor mixing' },
          { label: 'Firmware', value: 'Betaflight, INAV, ArduPilot, PX4' },
          { label: 'Functions', value: 'stabilisation, failsafe, telemetry' },
        ],
      },
    },
  ),

  chapter(
    'senses',
    '05',
    'gps',
    '#157f7d',
    ['gps', 'camera', 'fc', 'receiver'],
    { explode: 0.4, flow: 'off', camera: { pos: [4.6, 4.0, 5.8], target: [0, 0.45, 0] } },
    ['Датчики', 'Sensors'],
    {
      ru: {
        title: 'Как дрон видит мир',
        lead: 'Одни датчики помогают дрону держать *равновесие*, другие сообщают его положение, а камера показывает окружающий мир пилоту.',
        body: [
          'В полётном контроллере находятся [[imu|гироскоп и акселерометр]]. Они измеряют вращение и ускорение. Барометр оценивает высоту по давлению воздуха, а компас помогает определить направление. Эти датчики работают **даже без внешней связи**.',
          'Спутниковый модуль [[gnss|GNSS]] сообщает дрону координаты и направление движения. Камера передаёт изображение пилоту, но *не отвечает за равновесие*. Дрон может стабильно лететь и без камеры.',
          'Антенна видеопередатчика отправляет изображение пилоту. Приёмная антенна принимает команды с пульта. Если связь пропадёт, заранее настроенный [[failsafe|failsafe]] поможет безопасно остановить полёт.',
        ],
        points: [
          '[[imu|IMU]] и барометр отвечают за равновесие и высоту',
          '[[gnss|GNSS]] даёт координаты, курс и возврат домой',
          'Камера нужна пилоту и для съёмки, *не для баланса*',
        ],
        facts: [
          { label: 'Равновесие', value: 'IMU' },
          { label: 'Высота', value: 'барометр' },
          { label: 'Навигация', value: 'GNSS и компас' },
          { label: 'Видео', value: '5,8 ГГц' },
        ],
      },
      en: {
        title: 'How the drone senses',
        lead: 'Some sensors help the drone stay *balanced*, others report its position, and the camera shows the pilot the world around it.',
        body: [
          'The flight controller contains a gyroscope and accelerometer — the [[imu|IMU]]. They measure rotation and acceleration. A barometer estimates height from air pressure, while a compass can help determine direction. These sensors work **without any external link**.',
          'A satellite navigation module ([[gnss|GNSS]]) reports the drone’s position and direction of travel. The camera sends an image to the pilot, but it *does not keep the drone balanced*. The drone can fly steadily without a camera.',
          'The video antenna sends the camera image to the pilot. The receiver antenna picks up commands from the transmitter. If the link is lost, a preconfigured [[failsafe|failsafe]] response helps end the flight safely.',
        ],
        points: [
          '[[imu|IMU]] and barometer: balance and altitude',
          '[[gnss|GNSS]]: position, heading and return to home',
          'The camera is for the pilot and recording, *not for balance*',
        ],
        facts: [
          { label: 'Balance', value: 'IMU' },
          { label: 'Altitude', value: 'barometer' },
          { label: 'Navigation', value: 'GNSS and compass' },
          { label: 'Video', value: '5.8 GHz' },
        ],
      },
    },
  ),

  chapter(
    'radio',
    '06',
    'vtx',
    '#157f7d',
    ['receiver', 'vtx', 'camera', 'fc'],
    { explode: 0.45, flow: 'signal', camera: { pos: [-4.6, 3.4, 4.8], target: [0, 0.45, -0.1] } },
    ['Радиоканал', 'Radio link'],
    {
      ru: {
        title: 'Радиоканал: управление и видео',
        lead: 'Дрон связывается с пилотом по **двум независимым** радиоканалам. Один передаёт команды на борт, другой отправляет видео с камеры пилоту.',
        body: [
          'Пилот задаёт направление стиками пульта. Передатчик отправляет команды на бортовой приёмник, а тот передаёт их полётному контроллеру. **ExpressLRS** служит одним из примеров цифровой радиосвязи. Она также может возвращать [[telemetry|телеметрию]] на пульт.',
          'Камера передаёт изображение видеопередатчику, а тот отправляет его через антенну на очки пилота. *Аналоговое видео* обычно приходит с меньшей задержкой. *Цифровое видео* часто даёт более чёткое изображение.',
          'Если связь пропадёт, приёмник перестанет отправлять команды. Полётный контроллер выполнит заранее заданное действие — [[failsafe|failsafe]]. Например, он может остановить моторы или начать возврат домой. Перед полётом эту функцию нужно **настроить и проверить**.',
        ],
        points: [
          '**2,4 ГГц**: управление и [[telemetry|телеметрия]]',
          '**5,8 ГГц**: видеоканал',
          '[[failsafe|Failsafe]] определяет поведение дрона при потере связи',
        ],
        facts: [
          { label: 'Управление', value: '2,4 ГГц, ExpressLRS' },
          { label: 'Видео', value: '5,8 ГГц' },
          { label: 'Антенны', value: 'круговая поляризация' },
          { label: 'Защита', value: 'настроенный failsafe' },
        ],
      },
      en: {
        title: 'Radio link: control and video',
        lead: 'The drone connects to the pilot over **two independent** radio channels. One sends commands to the craft, and the other sends camera video to the pilot.',
        body: [
          'The pilot sets a direction with the transmitter sticks. The transmitter sends commands to the onboard receiver, which passes them to the flight controller. **ExpressLRS** is one example of a digital radio system. It can also send [[telemetry|telemetry]] back to the transmitter.',
          'The camera sends video to the transmitter on the craft, which forwards it through an antenna to the pilot’s goggles. *Analogue video* usually has lower latency. *Digital video* often gives a sharper image.',
          'If the link is lost, the receiver stops sending commands. The flight controller performs its configured response — [[failsafe|failsafe]]. For example, it may stop the motors or begin a return home. This function must be **configured and checked** before flying.',
        ],
        points: [
          '**2.4 GHz**: control and [[telemetry|telemetry]]',
          '**5.8 GHz**: video channel',
          '[[failsafe|Failsafe]]: what the drone does when the signal is lost',
        ],
        facts: [
          { label: 'Control', value: '2.4 GHz, ExpressLRS' },
          { label: 'Video', value: '5.8 GHz' },
          { label: 'Antennas', value: 'circular polarisation' },
          { label: 'Protection', value: 'tested failsafe' },
        ],
      },
    },
  ),

  chapter(
    'payload',
    '07',
    'payload',
    '#d98b20',
    ['payload', 'battery', 'frame'],
    { explode: 0.42, flow: 'off', camera: { pos: [3.2, 3.6, 5.6], target: [0, 0.72, 0.35] } },
    ['Полезная нагрузка', 'Payload'],
    {
      ru: {
        title: 'Полезная нагрузка',
        lead: 'Зачем дрон летит: камера, датчик или груз. Полезная нагрузка меняет *массу*, [[balance|баланс]] и время полёта.',
        body: [
          'На FPV-дроне полезная нагрузка обычно представляет собой **экшн-камеру** на верхней пластине. Она добавляет массу и требует немного больше газа для висения.',
          'Для плавной картинки камеру ставят на стабилизированный подвес — [[gimbal|гимбал]]. Он удерживает камеру ровно, даже если корпус наклоняется. При этом дрон становится тяжелее и расходует больше энергии.',
          'Любая нагрузка означает *компромисс*: масса против времени полёта, разрешение против задержки, дальность против мощности. Перед установкой проверяют, что она не задевает винты и не экранирует антенны.',
        ],
        points: [
          'Нагрузка смещает [[com|центр масс]]',
          '[[gimbal|Гимбал]] стабилизирует камеру, а не дрон',
          '**Больше нагрузки** — меньше времени полёта',
        ],
        facts: [
          { label: 'Тип', value: 'экшн-камера или датчик' },
          { label: 'Крепление', value: 'TPU или винты' },
          { label: 'Питание', value: 'автономное' },
          { label: 'Влияние', value: 'масса и баланс' },
        ],
      },
      en: {
        title: 'Payload',
        lead: 'What the drone flies for: camera, sensor or cargo. Payload changes *mass*, [[balance|balance]] and flight time.',
        body: [
          'On an FPV drone the payload is usually an **action camera** on the top plate. It adds mass and demands slightly more throttle to hold a hover.',
          'For smooth footage it is mounted on a stabilised [[gimbal|gimbal]]. Weight and current draw increase, but the image stays steady even when the body tilts.',
          'A payload creates a *compromise* between competing needs. More weight reduces flight time, higher image quality can increase delay, and longer range needs more power. Before mounting a payload, check that it cannot touch the propellers or block the antennas.',
        ],
        points: [
          'Payload shifts the [[com|centre of mass]]',
          'The [[gimbal|gimbal]] stabilises the camera, not the drone',
          '**More payload**, less flight time',
        ],
        facts: [
          { label: 'Type', value: 'action camera or sensor' },
          { label: 'Mount', value: 'TPU or screws' },
          { label: 'Power', value: 'self-contained' },
          { label: 'Effect', value: 'mass and balance' },
        ],
      },
    },
  ),

  chapter(
    'safety',
    '08',
    'shield',
    '#d98b20',
    ['battery', 'prop'],
    { explode: 0.15, flow: 'off', camera: { pos: [4.6, 3.6, 5.2], target: [0, 0.35, 0] } },
    ['Безопасность', 'Safety'],
    {
      ru: {
        title: 'Безопасность и предполётная проверка',
        lead: 'В последнем разделе вы примените знания и решите, готов ли дрон к **безопасному запуску**. Проверьте основные узлы и объясните, как они помогают аппарату лететь.',
        body: [
          '[[lipo|LiPo]] требует дисциплины: заряжайте батарею только под присмотром и в огнестойком мешке, храните при напряжении хранения, не разряжайте ниже безопасного порога и утилизируйте вздутые или повреждённые банки. Если батарея нагрелась или появился запах, зарядку **сразу прекращают**.',
          'Винты: перед включением моторов убедитесь, что они установлены правильно и рядом нет людей. При настройке на столе винты **снимают**.',
          'Перед вылетом проверьте заряд батареи и пульта, прочность рамы, крепление винтов и связь. Убедитесь, что настроена система аварийной реакции на потерю сигнала — [[failsafe|failsafe]]. Также проверьте погоду, место полёта и местные правила.',
          'Попробуйте объяснить две вещи. Как энергия доходит от аккумулятора до винтов? Как команда проходит от пульта к моторам? Ответ поможет понять, как основные части работают *вместе*.',
        ],
        points: [
          'Заряжать [[lipo|аккумулятор]] под присмотром и не допускать перегрева',
          'Снимать винты, когда настраиваете дрон на столе',
          'Перед полётом проверить дрон, связь с пультом и место запуска',
          'Объяснить, как **энергия и команды** проходят через детали',
        ],
        facts: [
          { label: 'Аккумулятор', value: 'заряжать и хранить по инструкции' },
          { label: 'Винты', value: 'снимать при настройке' },
          { label: 'Проверка', value: 'аппарат, связь, место полёта и правила' },
          { label: 'Цель курса', value: 'объяснить две цепочки системы' },
        ],
      },
      en: {
        title: 'Safety and pre-flight checks',
        lead: 'In the final chapter, you will apply what you learned and decide whether the drone is ready for a **safe start**. Check the main components and explain how they help the craft fly.',
        body: [
          '[[lipo|LiPo]] needs discipline: always charge under supervision and in a fireproof bag, store the battery at storage voltage, do not discharge below the safe limit, and recycle swollen or damaged cells. If it gets hot or smells odd, stop charging **at once**.',
          'Propellers: before applying power, check that they are properly fitted and that nobody is nearby. When configuring on the bench, **remove the propellers**.',
          'Before takeoff, check the battery and transmitter charge, frame strength, propeller mounts and radio link. Make sure a response to signal loss is configured — [[failsafe|failsafe]]. Also check the weather, flying area and local rules.',
          'Try explaining two things. How does power get from the battery to the propellers? How does a command get from the transmitter to the motors? Your answers show how well you understand the system *as a whole*.',
        ],
        points: [
          'Charge the [[lipo|battery]] under supervision and keep it cool',
          'Remove the propellers when setting up the drone on a bench',
          'Before takeoff, check the craft, radio link and flying area',
          'Explain how **power and commands** travel through the components',
        ],
        facts: [
          { label: 'Battery', value: 'charge and store as instructed' },
          { label: 'Propellers', value: 'remove when configuring' },
          { label: 'Pre-flight', value: 'craft, link, flying area and local rules' },
          { label: 'Course goal', value: 'explain both system paths' },
        ],
      },
    },
  ),
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
);

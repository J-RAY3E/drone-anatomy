import type { Part, PartId } from './types';

export const PART_ORDER: PartId[] = [
  'frame',
  'motor',
  'prop',
  'battery',
  'esc',
  'fc',
  'camera',
  'vtx',
  'receiver',
  'gps',
  'payload',
  'buzzer',
];

export const PARTS: Record<PartId, Part> = {
  frame: {
    id: 'frame',
    icon: 'frame',
    color: '#157f7d',
    tag: { ru: 'X-рама', en: 'X frame' },
    anchor: [0.62, 0.2, 0.62],
    callout: { x: 61, y: 81, w: 196, from: 'top' },
    text: {
      ru: {
        name: 'Рама',
        nameFull: 'Силовая рама',
        short: 'Несущая конструкция: держит всё и задаёт геометрию',
        overview:
          '**Рама** служит *скелетом* квадрокоптера. Её **[[material|материал]]** — [[carbon|углеволокно]]: он [[stiffness|жёсткий]], *лёгкий* и хорошо гасит вибрации. [[layout|Компоновка]] **X** означает, что четыре луча расходятся по диагоналям, а моторы оказываются в углах квадрата.',
        role:
          '**Рама** удерживает моторы, электронику и аккумулятор, сохраняя их взаимное положение под нагрузкой. От её [[stiffness|жёсткости]] зависит, насколько точно [[imu|гироскоп]] чувствует движение дрона. *Вибрации* от моторов и винтов сильнее всего мешают стабильности.',
        connections:
          'К лучам крепятся [[motor|моторы]], а между нижней и верхней пластинами **на стойках** стоит «[[stack|стек]]» из [[esc|ESC]] и [[fc|полётного контроллера]]. Сверху **на ремнях** закреплён [[lipo|аккумулятор]], спереди **в защитной клетке** стоит FPV-камера.',
        specs: [
          { label: 'База класса 5″', value: '220-240 мм' },
          { label: 'Толщина лучей', value: '5-6 мм' },
          { label: 'Масса рамы', value: '80-130 г' },
          { label: 'Материал', value: 'углеволокно' },
        ],
        note:
          'Трещины в [[carbon|углеволокне]] появляются у моторов и стоек. Осматривайте лучи и крепёж **перед каждым полётом**: треснувший луч может сломаться в воздухе.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              '**Рама** служит *шасси и страховкой*: она задаёт взаимное расположение моторов, разносит винты, чтобы они не цепляли друг друга, и принимает удар при падении. От её [[layout|компоновки]] зависит, хватит ли места для электроники, аккумулятора и камеры.',
          },
          {
            title: 'Как это работает',
            text:
              '[[stiffness|Жёсткая]] рама помогает сохранять *геометрию*, а уровень вибраций зависит также от винтов, моторов и способа крепления контроллера.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Чаще всего трескаются лучи возле моторов и отверстия под стойки, особенно после жёсткой посадки. Осматривайте [[carbon|углеволокно]] **на просвет**. Типичные ошибки сборки: перетянутые винты моторов, забытый фиксатор резьбы и аккумулятор не по центру. Из-за них нарушается [[balance|баланс]]: дрон валится на бок и плохо держит курс.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для пятидюймового дрона выбирайте раму в [[layout|компоновке]] **X** с креплениями под нужную электронику и камеру. Размеры и масса в карточке служат *ориентиром* для класса, а не спецификацией конкретной рамы. После удара осмотрите лучи и крепёж; повреждённый луч замените, а момент затяжки проверьте по документации рамы.',
          },
        ],
      },
      en: {
        name: 'Frame',
        nameFull: 'Structural frame',
        short: 'Structure that holds everything and sets the geometry',
        overview:
          'The **frame** is the *skeleton* of the quadcopter. Its **[[material|material]]** is [[carbon|carbon fibre]]: it is [[stiffness|rigid]], *light* and damps part of the vibrations. The [[layout|X layout]] sends the four arms out diagonally, placing the motors at the corners of a square.',
        role:
          'The **frame** holds the motors, electronics and battery, and keeps their relative position under load. Its [[stiffness|stiffness]] determines how accurately the [[imu|gyroscope]] senses movement. *Vibrations* from motors and propellers are the main enemy of stability.',
        connections:
          'The [[motor|motors]] mount on the arms, and between the bottom and top plates, **on standoffs**, sits the «[[stack|stack]]» with the [[esc|ESC]] and [[fc|flight controller]]. On top, **held by straps**, goes the [[lipo|battery]]; at the front, **in its cage**, sits the FPV camera.',
        specs: [
          { label: 'Layout', value: 'X' },
          { label: 'Material', value: 'carbon fibre' },
          { label: 'Purpose', value: 'structural base' },
          { label: 'Check', value: 'arms and fasteners' },
        ],
        note:
          'Cracks in the [[carbon|carbon fibre]] appear next to the motors and standoffs. Check the arms and fasteners **before every flight**: a cracked arm can snap in the air.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The **frame** is the *chassis and bumper*: it fixes the motor positions, keeps the propellers apart so they do not touch, and takes the impact of every crash. Its [[layout|layout]] determines where the battery sits and whether there is room for the electronics and camera.',
          },
          {
            title: 'How it works',
            text:
              'The [[stiffness|stiffness]] of carbon keeps the *geometry*: the arms barely flex, the motors stay in one plane and thrust points straight down. Propeller vibrations reach the frame and are absorbed by the soft mounting of the flight controller. The stiffer the assembly, the cleaner the [[imu|gyroscope]] signal.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'Cracks usually appear on the arms next to the motors and at the standoff holes, especially after a hard landing. Check the [[carbon|carbon]] **against the light**. Assembly mistakes: overtightened motor screws, missing threadlocker or an off-centre battery; [[balance|balance]] is lost and the drone dips to one side.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'For a 5-inch drone, pick an [[xframe|X frame]] with room for the electronics and a camera mount. Check the fasteners *after every impact*, replace a damaged arm instead of bending it back, and fit screws with blue threadlocker.',
          },
        ],
      },
    },
  },

  motor: {
    id: 'motor',
    icon: 'motor',
    color: '#157f7d',
    tag: { ru: '×4', en: '×4' },
    anchor: [0.86, 0.38, 0.86],
    callout: { x: 78, y: 3, w: 190, from: 'bottom' },
    text: {
      ru: {
        name: 'Мотор',
        nameFull: 'Бесколлекторный двигатель',
        short: 'Превращает электричество в крутящий момент',
        overview:
          'На квадрокоптере **четыре** [[motor|бесколлекторных мотора]]. У них нет щёток: обмотки статора *неподвижны*, а колокол с постоянными магнитами вращается снаружи. Поочерёдно подаёт ток на обмотки электронный регулятор оборотов — [[esc|ESC]].',
        role:
          'Мотор раскручивает [[propeller|винт]]. [[kv|KV]] приблизительно показывает число оборотов в минуту на вольт **без нагрузки**. Само по себе более высокое KV *не означает* больший ток: ток и нагрев зависят также от напряжения, винта, режима и нагрузки.',
        connections:
          'Питание приходит от [[esc|ESC]] по **трём фазным проводам**. Направление вращения меняют *перестановкой любых двух проводов*.',
        specs: [
          { label: 'Тип', value: '**бесколлекторный**' },
          { label: 'Статор класса 5″', value: 'типичный размер 2207' },
          { label: '[[kv|KV]] для 6S', value: '1750-1950, *ориентир*' },
          { label: 'Износ', value: 'подшипники и вал' },
        ],
        note:
          '*Перегрев* мотора обычно связан с перегрузкой винтом или изношенным подшипником. **Не трогайте колокол** сразу после полёта: он горячий.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Четыре мотора создают всю [[thrust|тягу]] дрона. Каждый вращает свой винт, а вместе они позволяют не только висеть, но и **резко тормозить**, выходить из пикирования и держаться на ветру. Запас тяги должен быть *в несколько раз* больше массы аппарата.',
          },
          {
            title: 'Как это работает',
            text:
              '[[esc|ESC]] по очереди подаёт ток на три обмотки, и вращающееся поле статора увлекает за собой колокол с магнитами. [[kv|KV]] приблизительно показывает обороты на вольт **без нагрузки**. Под винтом мотор вращается медленнее и потребляет больше тока, чем на холостом ходу; фактические обороты, тяга и ток зависят от напряжения, винта и режима.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Мотор греется и тянет хуже, если износился подшипник, погнулся вал или винт оказался *слишком тяжёлым*. Треск и люфт колокола говорят о разбитом подшипнике, дёрганье на газе — об ослабшем винте или перепутанной фазе. После падения проверьте, что колокол крутится **без заеданий**.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Мотор подбирают совместно с напряжением батареи и винтом. Значения 2207 и 1750-1950 KV в карточке относятся к типичным ориентирам 5″ FPV на 6S, а *не ко всем моторам*. Проверяйте таблицы производителя для конкретной пары «мотор и винт».',
          },
        ],
      },
      en: {
        name: 'Motor',
        nameFull: 'Brushless motor',
        short: 'Turns electricity into torque and thrust',
        overview:
          'A quadcopter carries **four** [[motor|brushless outrunner motors]]. They have no brushes: the stator windings are *fixed* and the bell with magnets spins on the outside. The [[esc|ESC]] switches current through the phases.',
        role:
          'The motor spins the [[propeller|propeller]]. Its key figure is [[kv|KV]], the no-load revolutions per minute per volt. Higher KV means more rpm *and more current draw*; with a propeller fitted, rpm is always lower.',
        connections:
          'It gets power from the [[esc|ESC]] through **three phase wires**. The direction of rotation reverses by *swapping any two wires*.',
        specs: [
          { label: 'Type', value: '**brushless**' },
          { label: 'Supply', value: 'three ESC phases' },
          { label: 'Key figure', value: '[[kv|KV]]' },
          { label: 'Wear', value: 'bearings and shaft' },
        ],
        note:
          'A motor that runs *hot* is usually overloaded by its propeller or has a worn bearing. **Do not touch the bell** after landing: it burns.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The four motors produce all of the drone [[thrust|thrust]]. Each one drives its propeller and together they let the craft hover, **brake hard**, pull out of a dive or hold against the wind. Thrust margin must be *several times* the weight of the craft.',
          },
          {
            title: 'How it works',
            text:
              'The [[esc|ESC]] feeds the three coils in turn and the stator field drags round the bell with magnets. [[kv|KV]] gives revolutions per volt **with no load**, so more voltage and higher KV mean more rpm. With a propeller fitted, rpm drops and current rises.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'A motor that gets hot and produces less thrust often has a worn bearing, a bent shaft or a propeller that is *too demanding*. Clicking and play in the bell point to the bearing; twitching under throttle, to a loose screw or a swapped phase. After an impact, turn the bell **by hand**.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose the motor for the planned voltage and propeller. Smooth, load-carrying setups usually use *lower* KV; speed and response, *higher* KV. Replace bearings when there is play, do not pack grease into the bell, and **clean the motor** after flying in sand.',
          },
        ],
      },
    },
  },

  prop: {
    id: 'prop',
    icon: 'prop',
    color: '#157f7d',
    tag: { ru: '3 лопасти', en: '3 blades' },
    anchor: [-0.66, 0.46, 0.56],
    callout: { x: 1, y: 3, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Винт',
        nameFull: 'Воздушный винт',
        short: 'Отбрасывает воздух вниз и создаёт тягу вверх',
        overview:
          'Воздушный [[propeller|винт]] похож на *маленькое крыло*, закрученное вокруг ступицы. Вращаясь, он создаёт разрежение над лопастями и отбрасывает воздух вниз, а по **третьему закону Ньютона** дрон получает [[thrust|тягу]] вверх.',
        role:
          'Основные параметры винта: **диаметр**, *шаг* и число лопастей. Шаг показывает условное продвижение за оборот в идеальной среде. При одинаковых диаметре и шаге трёхлопастный винт обычно сильнее нагружает [[motor|мотор]], чем двухлопастный; точный эффект зависит от профиля и всей силовой установки.',
        connections:
          'Винт крепится **гайкой на валу [[motor|мотора]]**. Диагонально противоположные винты вращаются в одну сторону и имеют одинаковый шаг: пара *CW* и пара *CCW* компенсируют реактивный момент.',
        specs: [
          { label: 'Диаметр класса 5″', value: 'около 5,1″' },
          { label: 'Тип', value: 'трёхлопастный винт' },
          { label: 'Пара', value: 'CW и CCW по диагонали' },
          { label: 'Шаг', value: 'зависит от модели винта' },
        ],
        note:
          'Перепутанный винт — **частая ошибка новичка**: дрон не взлетит или опрокинется. Берегите пальцы: на *рабочих* оборотах лопасти опасны.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Винт превращает обороты [[motor|мотора]] в [[thrust|тягу]]. Четыре винта удерживают дрон в воздухе и разгоняют его **за доли секунды**. Это самая дешёвая и самая расходная деталь, поэтому её меняют без жалости после каждого краша.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждая лопасть создаёт поток воздуха вниз и [[thrust|тягу]] вверх. *Шаг* и профиль влияют на нагрузку и поток. При одинаковом диаметре и шаге три лопасти обычно сильнее нагружают мотор, чем две; результат также зависит от формы винта, оборотов и мотора.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Если перепутать направление или поставить винт не на ту диагональ, дрон **не взлетает** или сразу опрокидывается. Повреждённый винт выдаёт вибрацию, резкий свист и увод картинки в OSD. После каждой посадки осматривайте *кромки и кончики* лопастей.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Винт подбирают под [[motor|мотор]], батарею и требуемый режим. Диаметр 5,1″ в карточке служит ориентиром класса 5″, а шаг нужно сверять с конкретной моделью. Перед полётом проверьте маркировку **CW/CCW**, состояние лопастей и рекомендации производителя мотора.',
          },
        ],
      },
      en: {
        name: 'Propeller',
        nameFull: 'Fixed-pitch propeller',
        short: 'Pushes air down and lifts the drone',
        overview:
          'A [[propeller|propeller]] is like a *small wing* twisted around the hub. As it spins it creates low pressure above the blades and throws air downward; by **Newton’s third law** the drone receives upward [[thrust|thrust]].',
        role:
          'Its character is set by **diameter** and *pitch*. Pitch is how far the propeller would advance in one turn under ideal conditions. Three-blade propellers give more thrust and response, but use more energy than two-blade ones.',
        connections:
          'It attaches to the [[motor|motor]] shaft with a **nut**. Diagonally opposite propellers spin the same way and share pitch: one *CW* pair and one *CCW* pair cancel reactive torque.',
        specs: [
          { label: 'Type', value: 'three-blade propeller' },
          { label: 'Pairs', value: 'CW and CCW on the diagonal' },
          { label: 'Mounting', value: 'nut on the shaft' },
          { label: 'Consumable', value: 'replaced after every impact' },
        ],
        note:
          'Fitting a propeller upside down is a **classic mistake**: the drone will not take off or flips over. Watch your fingers: at *flight* rpm the blades cut.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The propeller turns [[motor|motor]] rpm into [[thrust|thrust]]. Four propellers hold the drone up and accelerate it **in a fraction of a second**. It is the cheapest part and the one that breaks most often, so replace it without hesitation after every impact.',
          },
          {
            title: 'How it works',
            text:
              'Each blade works like a *small wing*: it pushes air down and creates low pressure above. *Pitch* determines how much air it moves per turn. Three blades give more [[thrust|thrust]] and response, but load the motor more and drain the battery sooner.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'If the spin direction or the diagonal is mixed up, the drone **will not take off** or flips at once. A damaged propeller causes vibrations, a high-pitched whine and drift on the OSD. Check *edges and tips* after every landing.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose propellers to match the [[motor|motor]] and flight style: more pitch gives speed and punch; less pitch, *smoothness and longer flight time*. Tighten the nut by hand, keep spares and do not mix models, or the drone will be out of [[balance|balance]].',
          },
        ],
      },
    },
  },

  battery: {
    id: 'battery',
    icon: 'battery',
    color: '#d98b20',
    tag: { ru: 'LiPo 6S', en: 'LiPo 6S' },
    anchor: [0, 0.83, -0.15],
    callout: { x: 51, y: 2, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Аккумулятор',
        nameFull: 'Литий-полимерная батарея (LiPo)',
        short: 'Энергия для моторов и всей электроники',
        overview:
          'В типичном FPV-квадрокоптере [[lipo|аккумулятор]] заметно влияет на *массу* и время полёта. LiPo-батарея состоит из ячеек; маркировка **6S** означает шесть ячеек, соединённых последовательно. Значение 6S относится к выбранному примеру сборки, а не ко всем FPV-дронам.',
        role:
          '**Ёмкость** в мА·ч показывает электрический заряд, а запас энергии зависит также от напряжения и выражается в Вт·ч. Время полёта зависит от нагрузки и расхода тока. Масса батареи влияет на запас [[thrust|тяги]], [[com|центровку]] и управляемость.',
        connections:
          'Через разъём **XT60** питание идёт на [[esc|ESC]], от него к [[motor|моторам]], а через встроенный стабилизатор — на [[fc|полётный контроллер]], камеру и VTX.',
        specs: [
          { label: 'Тип', value: '[[lipo|LiPo 6S]]' },
          { label: 'Ёмкость примера', value: 'около 1300 мА·ч' },
          { label: 'Напряжение примера', value: '22,2 В номинал, 25,2 В полный заряд' },
          { label: 'Разъём', value: 'XT60' },
        ],
        note:
          'Повреждённую или вздутую батарею **нельзя заряжать или использовать**. Заряжайте исправную [[lipo|LiPo]] балансирным зарядным устройством, *под наблюдением* и по инструкции производителя. Огнестойкий чехол не заменяет присмотр и безопасное место зарядки.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              '[[lipo|Аккумулятор]] играет роль *топливного бака* дрона. От его ёмкости зависит время полёта, а от массы и расположения зависят центровка и поведение аппарата. Даже небольшое смещение батареи заметно меняет [[balance|баланс]].',
          },
          {
            title: 'Как это работает',
            text:
              'Для LiPo типичны около **3,7 В** на ячейку при номинальном напряжении и до **4,2 В** при полном заряде. В батарее 6S напряжения ячеек складываются. Допустимые напряжение хранения и нижний предел разряда сверяйте с документацией конкретной батареи; под нагрузкой напряжение *проседает*.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'LiPo убивают **глубокий разряд**, зарядка вздутой батареи, хранение полностью заряженной и перегрев на солнце. Уставшая ячейка сильнее проседает под газом и теряет ёмкость. Вздутую или повреждённую батарею сразу снимают с эксплуатации, её *нельзя проверять ещё раз*.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для примера 5″ FPV используется LiPo 6S около 1300 мА·ч; это *ориентир*, а не универсальная рекомендация. Сверяйте число ячеек, допустимый ток и зарядный режим с [[esc|ESC]], мотором и паспортом батареи. Проверяйте напряжение ячеек и выводите повреждённую батарею из эксплуатации.',
          },
        ],
      },
      en: {
        name: 'Battery',
        nameFull: 'Lithium polymer battery (LiPo)',
        short: 'Power for the motors and all the electronics',
        overview:
          'The [[lipo|battery]] is the heaviest and most energy-dense part of the drone. FPV uses lithium polymer batteries built from cells in series. The **6S** label means six cells connected in series: their voltages add up.',
        role:
          '**Capacity** sets the available energy and approximate flight time, while the discharge rating says how much current it can deliver without voltage sag. Battery weight and position are the big *trade-off* between flight time, [[thrust|thrust]] margin, [[com|centre of gravity]] and agility.',
        connections:
          'Through the **XT60** connector it powers the [[esc|ESC]], and from there the [[motor|motors]]; via the onboard regulator it also supplies the [[fc|flight controller]], camera and VTX.',
        specs: [
          { label: 'Type', value: '[[lipo|LiPo 6S]]' },
          { label: 'Function', value: 'powers the whole system' },
          { label: 'Connector', value: 'XT60' },
          { label: 'Safety', value: 'charging and storage' },
        ],
        note:
          '[[lipo|LiPo]] packs are **flammable**. Do not discharge below the safe limit, do not charge a damaged battery, do not leave it in the sun or store it fully charged. Charge in a fireproof bag *under supervision* and always store at storage voltage.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The battery is the *fuel tank* of the drone. Capacity determines flight time, and its weight and position determine [[balance|balance]] and behaviour. Moving the battery a little changes the trim noticeably.',
          },
          {
            title: 'How it works',
            text:
              'Each LiPo cell has a nominal voltage and a maximum voltage when fully charged. In a series battery these voltages add up. The discharge rating says how much current it can deliver **without collapsing**. In flight the voltage *falls* and the OSD warns the pilot.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'What kills a LiPo is **deep discharge**, charging a swollen battery, storing it full or heating it in the sun. A tired cell sags more under throttle and loses capacity. A swollen or damaged battery is retired *at once* and never tested again.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose a battery suited to the drone class and the flight time you want, with a weight close to the rest of the setup. Charge at the recommended current, store at storage voltage, check that the cells stay balanced and **recycle swollen batteries**.',
          },
        ],
      },
    },
  },

  esc: {
    id: 'esc',
    icon: 'esc',
    color: '#d98b20',
    tag: { ru: '4 в 1', en: '4-in-1' },
    anchor: [0.24, 0.235, 0.24],
    callout: { x: 19, y: 80, w: 190, from: 'top' },
    text: {
      ru: {
        name: 'ESC',
        nameFull: 'Регуляторы оборотов (ESC)',
        short: 'Коммутирует ток в обмотках мотора по команде FC',
        overview:
          'Бесколлекторному [[motor|мотору]] нужно поочерёдно подавать ток на три обмотки. Этим занимается электронный регулятор оборотов — [[esc|ESC]]. На квадрокоптерах чаще всего ставят плату **4 в 1**, где четыре регулятора объединены на одной плате.',
        role:
          'ESC получает от [[fc|полётного контроллера]] команду на обороты по протоколу, например **DShot**, и электронно коммутирует фазы бесколлекторного мотора. Частота передачи команд и частота переключения силовых ключей *различаются*; увеличение частоты не гарантирует более плавную работу или меньшие потери.',
        connections:
          'На вход приходят питание от [[lipo|аккумулятора]] и сигнал от [[fc|полётного контроллера]]. На выходе — **три фазы** на каждый из четырёх моторов.',
        specs: [
          { label: 'Тип', value: '[[esc|ESC]] **4 в 1**' },
          { label: 'Вход', value: 'питание и сигнал FC' },
          { label: 'Выход', value: 'три фазы на мотор' },
          { label: 'Протокол', value: 'DShot' },
        ],
        note:
          'Нагрев зависит от нагрузки и конструкции ESC. *Необычно сильный* нагрев, дым, запах гари или повреждённый конденсатор требуют **прекратить использование** и проверить плату по инструкции производителя. Входной конденсатор сглаживает часть пульсаций питания.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'ESC работает как *мышца* между мозгом и моторами. Он получает команду от [[fc|полётного контроллера]] и отдаёт каждому [[motor|мотору]] нужный ток. Без него контроллер мог бы только посылать сигналы, но не вращать моторы.',
          },
          {
            title: 'Как это работает',
            text:
              '[[fc|Полётный контроллер]] передаёт ESC команду по **DShot** или другому поддерживаемому протоколу. Силовые ключи ESC поочерёдно коммутируют фазы мотора. Скорость обмена командами *не равна* частоте коммутации силовых ключей, а повышение последней может увеличить потери и нагрев.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Дым, запах горелого или вздутый конденсатор после удара означают, что ESC **мёртв**: его меняют, а не ремонтируют. Ранние признаки: мотор поздно стартует, дёргается на газе или плата греется без нагрузки. Проверьте также *пайку фаз*: холодный контакт ведёт себя так же.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте ESC с **запасом по току** под свои моторы и винты. Паяйте конденсатор как можно ближе к площадкам питания, используйте качественный припой и проверяйте ориентацию платы до подключения батареи.',
          },
        ],
      },
      en: {
        name: 'ESC',
        nameFull: 'Electronic speed controllers (ESC)',
        short: 'Switches current through the motor phases on command from the FC',
        overview:
          'A brushless [[motor|motor]] needs alternating current in its three windings. The electronic speed controller — [[esc|ESC]] — takes care of that. Quadcopters use a **4-in-1** board with four controllers on a single board.',
        role:
          'The ESC receives the digital command from the [[fc|flight controller]] and switches the phases at high frequency. Higher frequency and better firmware make the motor response *smoother and more responsive*.',
        connections:
          'Input: power from the [[lipo|battery]] and signal from the [[fc|flight controller]]. Output: **three phases** to each of the four motors.',
        specs: [
          { label: 'Type', value: '**4-in-1** [[esc|ESC]]' },
          { label: 'Input', value: 'power and FC signal' },
          { label: 'Output', value: 'three phases per motor' },
          { label: 'Protocol', value: 'DShot' },
        ],
        note:
          'An ESC running *warm* is normal. Smoke, a burnt smell or a swollen capacitor means it **must be replaced**. The input capacitor absorbs voltage spikes.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The ESC is the *muscle* between the brain and the motors. It receives the command from the [[fc|flight controller]] and delivers to each [[motor|motor]] the current it needs. Without it the flight controller could only send signals, but the motors would not turn.',
          },
          {
            title: 'How it works',
            text:
              'The ESC converts the fixed battery voltage into **three switched phases**. With **DShot** the flight controller sends a digital value and the ESC firmware calculates the switching times. Higher frequency means smoother rotation and lower losses.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'Smoke, a burnt smell or a swollen capacitor after an impact mean the ESC is **dead** and is replaced, not repaired. Earlier signs: a motor that starts late, twitching under throttle or a board that is hot with no load. Also check the *phase solder joints*: a cold joint mimics the same fault.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose an ESC with **current headroom** for your motors and propellers. Solder the capacitor as close as possible to the power pads, use good quality solder and check the board orientation before connecting the battery.',
          },
        ],
      },
    },
  },

  fc: {
    id: 'fc',
    icon: 'fc',
    color: '#157f7d',
    tag: { ru: 'PID · IMU', en: 'PID · IMU' },
    anchor: [0, 0.34, 0.02],
    callout: { x: 23, y: 2, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Полётный контроллер',
        nameFull: 'Полётный контроллер (FC)',
        short: 'Мозг дрона: читает датчики и стабилизирует аппарат',
        overview:
          '**[[fc|Полётный контроллер]]** (FC) представляет собой плату с микроконтроллером и инерциальным измерительным модулем ([[imu|IMU]]). В режиме стабилизации он сравнивает заданное и измеренное положение и распределяет команды между [[motor|моторами]]. В режиме *Acro* управление строится вокруг заданной угловой скорости, поэтому аппарат сам не выравнивается.',
        role:
          '[[imu|IMU]] измеряет угловую скорость гироскопом и ускорение акселерометром. Контроллер сопоставляет измерения с командой пилота и рассчитывает коррекцию с помощью [[pid|ПИД-регулятора]] (пропорционально-интегрально-дифференциального). Смеситель моторов распределяет эту коррекцию между [[esc|ESC]].',
        connections:
          'Получает команды приёмника, данные IMU, барометра и [[gnss|GNSS]], управляет [[esc|ESC]] по **DShot**, а также отдаёт [[telemetry|телеметрию]] и OSD на видеопередатчик.',
        specs: [
          { label: 'Основа', value: 'микроконтроллер и [[imu|IMU]]' },
          { label: 'Задача', value: 'стабилизация и управление' },
          { label: 'Связи', value: 'приёмник, ESC, датчики' },
          { label: 'Прошивки', value: 'Betaflight, ArduPilot, PX4' },
        ],
        note:
          'Настройки меняют **только с выключенных винтов**: ошибка в миксе или направлении мотора на столе опасна для рук. Плату защищают от влаги и перегрева.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Полётный контроллер обрабатывает команды пилота и датчиков, затем обновляет команды моторам. В режиме стабилизации он помогает удерживать заданное положение; в *Acro* он управляет угловой скоростью без автоматического выравнивания. Набор режимов, OSD и [[failsafe|failsafe]] зависит от прошивки и настройки.',
          },
          {
            title: 'Как это работает',
            text:
              '[[imu|IMU]] измеряет угловую скорость и ускорение. [[pid|ПИД-регулятор]] сопоставляет измерения с заданием: *пропорциональная* часть реагирует на текущую ошибку, *интегральная* учитывает накопленную ошибку, *дифференциальная* помогает реагировать на её изменение. Смеситель распределяет команды между моторами, а [[esc|ESC]] управляют их фазами.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Классические ошибки: контроллер жёстко закреплён и ловит вибрации, неверно задана раскладка моторов, винт вращается в обратную сторону или слишком высокий [[pid|PID]]. Симптомы: дрон кабрирует, самопроизвольно разворачивается или опрокидывается при ARM. Перед полётом проверяйте вкладку моторов в конфигураторе.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте плату с совместимыми интерфейсами для приёмника, [[esc|ESC]] и датчиков. Крепите её способом, рекомендованным производителем, настройте [[failsafe|failsafe]] и нужные режимы, а после настройки сохраните **резервную копию** конфигурации.',
          },
        ],
      },
      en: {
        name: 'Flight controller',
        nameFull: 'Flight controller (FC)',
        short: 'The brain: reads sensors and keeps the drone stable',
        overview:
          'The **[[fc|flight controller]]** (FC) is a board with a microcontroller and an inertial measurement unit ([[imu|IMU]]). It is what makes the quadcopter stable: it compares the desired attitude with the actual one and shares thrust among the [[motor|motors]].',
        role:
          'The [[imu|IMU]] measures angular rate with a gyroscope and acceleration with an accelerometer many times per second. The controller compares that data with the pilot command, applies a [[pid|PID loop]] and, through *motor mixing*, raises some motors and lowers others.',
        connections:
          'It receives commands from the receiver and data from the IMU, barometer and [[gnss|GNSS]], sends setpoints to the [[esc|ESC]] over **DShot**, and passes [[telemetry|telemetry]] and OSD to the video transmitter.',
        specs: [
          { label: 'Core', value: 'microcontroller and [[imu|IMU]]' },
          { label: 'Function', value: 'stabilisation and control' },
          { label: 'Connections', value: 'receiver, ESC, sensors' },
          { label: 'Firmware', value: 'Betaflight, ArduPilot, PX4' },
        ],
        note:
          'Always configure **with the propellers removed**: a wrong motor mix or spin direction on the bench can hurt your hands. Protect the board from moisture and heat.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The flight controller is the *autopilot* that makes an unstable platform controllable. You move the sticks and it translates that movement into commands to four motors hundreds of times per second. It also handles the OSD, [[failsafe|failsafe]], flight modes and [[telemetry|telemetry]].',
          },
          {
            title: 'How it works',
            text:
              'The [[imu|IMU]] measures angular rate and acceleration. The flight controller compares the desired attitude with the actual one and calculates the [[pid|PID loop]]: the *proportional* part corrects the error, the *integral* part removes drift and the *derivative* part damps overshoot. The result is shared among the motors and sent to the [[esc|ESC]].',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'Classic mistakes: flight controller mounted rigidly and vibrating, motor mix configured wrongly, a propeller spinning backwards or [[pid|PID]] gains too high. Symptoms: the drone nods, yaws on its own or flips when armed. Before flying, check the motors tab in the configurator.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose a board with the connections you need for receiver, [[esc|ESC]] and GPS. Mount it on rubber standoffs, configure [[failsafe|failsafe]] and flight modes, and keep a **backup** of the configuration so you can move to a new board quickly.',
          },
        ],
      },
    },
  },

  camera: {
    id: 'camera',
    icon: 'camera',
    color: '#157f7d',
    tag: { ru: 'FPV', en: 'FPV' },
    anchor: [0, 0.32, 0.78],
    callout: { x: 80, y: 43, w: 186, from: 'left' },
    text: {
      ru: {
        name: 'FPV-камера',
        nameFull: 'FPV-камера',
        short: 'Передаёт пилоту бортовое изображение; задержка зависит от видеосистемы',
        overview:
          '**FPV-камера** передаёт изображение с борта на очки или экран. Для управления важны *задержка* и обзор, но их значения зависят от камеры и всей видеосистемы; разрешение тоже влияет на видимые детали. OSD с [[telemetry|телеметрией]] обычно формирует [[fc|полётный контроллер]], а способ наложения зависит от аналоговой или цифровой системы.',
        role:
          'Матрица и объектив формируют изображение. В аналоговой системе OSD обычно добавляет [[fc|полётный контроллер]], а в цифровой путь наложения данных зависит от видеосистемы. Аналоговый и цифровой варианты могут различаться *задержкой и чёткостью*; сравнивайте конкретные модели и режимы.',
        connections:
          'Камера передаёт видео на видеопередатчик или цифровой воздушный блок. Питание подаётся от [[fc|полётного контроллера]] или **совместимого видеоблока**. Куда именно добавляется OSD, зависит от *аналоговой или цифровой* системы.',
        specs: [
          { label: 'Тип', value: 'FPV-камера' },
          { label: 'Передача', value: 'аналоговая или цифровая' },
          { label: 'Связь', value: 'видеопередатчик или воздушный блок' },
          { label: 'Параметры', value: 'зависят от модели и режима' },
        ],
        note:
          'Камера **не стабилизирует дрон**, она только показывает мир. Для плавной съёмки нужен отдельный *подвес* ([[gimbal|гимбал]]) или цифровая стабилизация.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'FPV-камера служит *окном пилота* в воздух. Без неё дрон летит вслепую, а OSD с [[telemetry|телеметрией]] помогает следить за напряжением и временем полёта. Ей нужна не кинематографическая картинка, а **минимальная задержка** и широкий угол обзора, чтобы вовремя замечать препятствия и оценивать расстояние до них.',
          },
          {
            title: 'Как это работает',
            text:
              'Матрица фиксирует свет, затем изображение поступает в совместимый видеопередатчик. В аналоговой системе [[fc|контроллер]] обычно добавляет OSD до передачи; в цифровой обработка зависит от оборудования. Сравнивайте задержку *только в одинаковых режимах* работы.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Тёмная картинка или полосы появляются из-за **грязного объектива**, повреждённого сенсора или плохого питания. Застывшее изображение говорит об отошедшем видеокабеле или неверной настройке VTX. После удара проверьте, не сместился ли объектив и не погнуты ли контакты разъёма.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'При выборе сопоставьте угол обзора, задержку, разрешение и совместимость с видеопередатчиком. Ориентируйтесь на характеристики *конкретной* камеры и системы. Протирайте оптику мягкой салфеткой и проверяйте изображение и OSD до полёта.',
          },
        ],
      },
      en: {
        name: 'FPV camera',
        nameFull: 'FPV camera',
        short: 'The pilot eyes: latency matters more than resolution',
        overview:
          'The **FPV camera** sends the drone view to the pilot goggles or a screen. For piloting, resolution matters *little* and latency matters *a lot*: the pilot has to see the surroundings with almost no delay. An OSD with [[telemetry|telemetry]] is usually generated by the [[fc|flight controller]], and how it is overlaid depends on the analogue or digital video system.',
        role:
          'A wide-angle lens and the sensor form the image. The [[fc|flight controller]] overlays the OSD with voltage, current, time and other [[telemetry|telemetry]]. Analogue cameras usually offer *lower latency*, while digital ones give a sharper image.',
        connections:
          'The camera sends video to the **VTX**, which transmits it from the antenna to the pilot goggles or monitor. It is powered from the [[fc|flight controller]] or from the **video transmitter**.',
        specs: [
          { label: 'Type', value: 'FPV camera' },
          { label: 'Output', value: 'video to VTX' },
          { label: 'Function', value: 'image to the pilot and OSD' },
          { label: 'Requirement', value: 'low latency' },
        ],
        note:
          'The camera **does not stabilise the drone**: it only shows the *world*. Smooth footage needs a [[gimbal|gimbal]] or *digital stabilisation*.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The FPV camera is the *window* through which the pilot sees the air. Without it the drone flies blind, and the OSD with [[telemetry|telemetry]] is what keeps voltage and flight time in view. It is not after cinema looks but **minimum latency** and a wide angle to spot obstacles and judge distances in time.',
          },
          {
            title: 'How it works',
            text:
              'The sensor captures light and the wide-angle lens spreads it across the frame. The signal leaves for the VTX in *analogue or digital* form, and the [[fc|flight controller]] adds the OSD with voltage, current and time. Every extra millisecond of delay shows when dodging an obstacle.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'A dark image or one with bands: **dirty lens**, damaged sensor or noisy power. A frozen image: loose video wire or VTX set up wrongly. After an impact, check that the lens has not shifted and that no connector pin is bent.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'For fast flight choose a camera with *low latency* and a wide angle; for smoother shots, a narrower lens. Clean the optics with a microfibre cloth, secure the connector with a drop of glue and check the OSD before takeoff.',
          },
        ],
      },
    },
  },

  vtx: {
    id: 'vtx',
    icon: 'vtx',
    color: '#157f7d',
    tag: { ru: '5,8 ГГц', en: '5.8 GHz' },
    anchor: [0, 0.86, -0.95],
    callout: { x: 1, y: 46, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'VTX и антенна',
        nameFull: 'Видеопередатчик и антенна',
        short: 'Передаёт видеосигнал с борта на наземный приёмник',
        overview:
          '**Видеопередатчик** (VTX) отправляет сигнал с камеры и OSD с [[telemetry|телеметрией]], которую готовит [[fc|полётный контроллер]], на наземный приёмник. Во многих FPV-системах используют диапазон **5,8 ГГц**, но доступный диапазон зависит от оборудования и региона. Качество связи меняется из-за *препятствий, помех, антенн и мощности*.',
        role:
          'Передатчик **модулирует** видеосигнал и подаёт его на антенну. Дальность нельзя задать одним числом: она зависит от мощности, антенн, приёмника, препятствий, помех и действующих в регионе правил. Антенны с *круговой поляризацией* могут уменьшать влияние некоторых отражений.',
        connections:
          'На вход приходят видео с камеры, OSD от [[fc|полётного контроллера]] и питание. Выходом служит **антенна**, а на земле сигнал принимают очки или монитор с видеоприёмником.',
        specs: [
          { label: 'Диапазон', value: 'часто 5,8 ГГц, зависит от системы' },
          { label: 'Вход', value: 'видео и OSD' },
          { label: 'Выход', value: 'антенна' },
          { label: 'Мощность', value: 'по паспорту оборудования и правилам региона' },
        ],
        note:
          'Передача **без антенны** или эквивалента нагрузки может повредить некоторые VTX. Следуйте инструкции именно к своей модели; перед включением проверьте антенну, канал и допустимую мощность.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'VTX передаёт видеосигнал и OSD с [[telemetry|телеметрией]] от [[fc|полётного контроллера]] на совместимые очки или монитор. Диапазон **5,8 ГГц** распространён в FPV, но *не универсален*. На качество приёма влияют оборудование, прямая видимость, препятствия и помехи.',
          },
          {
            title: 'Как это работает',
            text:
              'VTX модулирует видео на выбранной **несущей частоте** и передаёт его через антенну. Канал, мощность и тип антенны должны соответствовать системе и местным правилам. Для *круговой поляризации* согласуйте поляризацию передающей и приёмной антенн.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Потеря изображения может быть связана с разъёмом, антенной, помехами или настройкой канала. **Сильный нагрев** требует проверки режима работы и требований производителя. Не передавайте сигнал без антенны или нагрузки, если этого требует инструкция VTX.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте мощность *в пределах паспорта* устройства и местных правил. Размещайте антенну согласно инструкции производителя и проверяйте соединитель после удара. Не указывайте дальность без конкретной системы и условий измерения.',
          },
        ],
      },
      en: {
        name: 'VTX and antenna',
        nameFull: 'Video transmitter and antenna',
        short: 'Sends video to the ground on the 5.8 GHz band',
        overview:
          'The **video transmitter** (VTX) sends the camera signal and the OSD with [[telemetry|telemetry]] from the [[fc|flight controller]] to the ground. Hobby FPV drones use the **5.8 GHz** band: it is less crowded, but it passes *poorly through obstacles*.',
        role:
          'Power is chosen by balancing *range, heat and interference* with other pilots. Circularly polarised antennas reduce the effect of reflections. With a simple antenna the range is a few hundred metres; with a directional antenna on the ground, much more.',
        connections:
          'Input: video from the camera, OSD from the [[fc|flight controller]] and power. Output: **antenna**. On the ground the signal is received by goggles or a monitor with a video receiver.',
        specs: [
          { label: 'Band', value: '5.8 GHz' },
          { label: 'Input', value: 'video and OSD' },
          { label: 'Output', value: 'antenna' },
          { label: 'Rule', value: 'never power up without an antenna' },
        ],
        note:
          '**Never power up** the VTX without an antenna: reflected power *damages* it and overheats it. Check channel and power before takeoff.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The VTX is the transmitter that carries the camera image and the OSD with [[telemetry|telemetry]] from the [[fc|flight controller]] to the pilot goggles. Without it the camera is useless. At **5.8 GHz** the signal is received well in open fields, but is easily lost behind obstacles or when there is interference.',
          },
          {
            title: 'How it works',
            text:
              'The VTX modulates the video onto a **5.8 GHz carrier** and feeds it to the antenna. Power is shared between range, heat and interference with other pilots. *Circular polarisation* reduces reflections, and antenna and receiver must match in rotation sense.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              '**Never power up** the VTX without an antenna: reflected power burns it out in seconds. Snowy video at short range points to a bad antenna contact or the wrong polarisation. Excessive heat reveals high power without ventilation. Check the connector after every impact.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'To start with, the *lowest power* is enough: it heats less and interferes less. Raise power only in open fields. Mount the antenna away from carbon, agree a channel with other pilots and use a flexible extension so the board connector does not get torn off.',
          },
        ],
      },
    },
  },

  receiver: {
    id: 'receiver',
    icon: 'receiver',
    color: '#157f7d',
    tag: { ru: 'радиоканал', en: '2.4 GHz' },
    anchor: [-0.5, 0.31, -0.62],
    callout: { x: 2, y: 63, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'Приёмник',
        nameFull: 'Приёмник радиосигнала (RX)',
        short: 'Принимает команды пульта; действие при потере связи задаёт failsafe',
        overview:
          '**Приёмник** (RX) принимает *радиокоманды* и передаёт их [[fc|полётному контроллеру]]. Рабочая полоса зависит от системы: встречаются **2,4 ГГц** и субгигагерцевые варианты, например 868 или 915 МГц. Допустимый домен частот зависит от региона и оборудования.',
        role:
          '**ExpressLRS** и **Crossfire** служат примерами цифровых систем радиоуправления; частота обновления и [[telemetry|телеметрия]] зависят от протокола и режима. При потере связи полётный контроллер выполняет настроенный [[failsafe|failsafe]]. Он может остановить моторы, перейти к посадке или выполнить GPS Rescue, если функция поддерживается, настроена и получает надёжные данные [[gnss|GNSS]].',
        connections:
          'Пульт передаёт радиосигнал на приёмник. Тот подключается к [[fc|полётному контроллеру]] по поддерживаемому интерфейсу, например **UART** с CRSF или SBUS. Размещение и ориентацию антенн выбирают по инструкции конкретного приёмника.',
        specs: [
          { label: 'Частота', value: '2,4 или субгигагерцевый диапазон' },
          { label: 'Домен', value: 'выбирается по региону и системе' },
          { label: 'Интерфейс', value: 'UART: CRSF или SBUS' },
        ],
        note:
          'До полёта выясните, какое действие настроено при потере связи, и проверьте конфигурацию **без винтов** по инструкции прошивки. *Не считайте* возврат домой автоматической функцией приёмника.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Приёмник передаёт команды пульта на борт. Некоторые системы также возвращают [[telemetry|телеметрию]], если это поддерживают передатчик, приёмник и настройки. [[fc|Полётный контроллер]] использует выбранный [[failsafe|failsafe]] при длительной потере связи.',
          },
          {
            title: 'Как это работает',
            text:
              'Приёмник декодирует пакеты радиосистемы и передаёт **каналы управления** контроллеру. Частота пакетов и способы работы с помехами зависят от протокола и выбранного режима. Если связь теряется дольше заданного времени, контроллер запускает настроенный failsafe.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Провалы связи возможны, если антенны экранированы рамой или батареей, повреждены либо размещены рядом с источником помех. Последствие потери сигнала определяется конфигурацией [[failsafe|failsafe]]. Проверьте выбранное действие **на земле без винтов** и не предполагайте, что моторы всегда остановятся или дрон вернётся домой.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Подберите приёмник к системе пульта и выберите разрешённый для региона домен частот. Следуйте инструкции производителя по антеннам и прошивке; передатчик и приёмник должны быть *совместимы*. Надёжно закрепите приёмник и проверьте действие [[failsafe|failsafe]] до полёта.',
          },
        ],
      },
      en: {
        name: 'Receiver',
        nameFull: 'Radio receiver (RX)',
        short: 'Receives commands from the transmitter and triggers failsafe',
        overview:
          'The **receiver** (RX) is the receiving end of the *control link*. It picks up the transmitter signal on the **2.4 GHz** band or at 868/915 MHz and turns it into commands the [[fc|flight controller]] understands.',
        role:
          'Modern protocols such as **ExpressLRS** and **Crossfire** send stick inputs over a digital channel with a high refresh rate and two-way [[telemetry|telemetry]]. If the link is lost, the receiver stops sending commands and the flight controller runs the configured [[failsafe|failsafe]]: cut throttle or return home.',
        connections:
          'The transmitter sends by radio to the receiver, and the receiver connects to the [[fc|flight controller]] over **UART** using CRSF or SBUS. Antennas are mounted *at right angles* to reduce blind spots.',
        specs: [
          { label: 'Band', value: '2.4 GHz' },
          { label: 'Protocol', value: 'CRSF / SBUS' },
          { label: 'Connection', value: 'UART to the FC' },
          { label: 'Function', value: 'telemetry and failsafe' },
        ],
        note:
          'Set up and test [[failsafe|failsafe]] before the first takeoff, **on the ground and without propellers**: if the signal is lost, the drone must not fly away.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The receiver is the *invisible thread* between transmitter and drone. It carries stick movements on board and sends [[telemetry|telemetry]] back: voltage, signal level and coordinates. Without it the drone does not know what you want it to do, so the link and [[failsafe|failsafe]] are critical.',
          },
          {
            title: 'How it works',
            text:
              'The receiver picks up packets in its band and turns them into **control channels**. Protocols such as ExpressLRS refresh at high rate and hop channels to dodge interference. If packets are missing for longer than expected, [[failsafe|failsafe]] takes over.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'A low signal level and dropouts appear when the antennas are blocked by carbon or the battery, or when the receiver sits next to the video transmitter. A badly configured [[failsafe|failsafe]] lets the drone keep accelerating when the signal is lost. On the ground and **without propellers**, check that switching off the transmitter cuts throttle.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose the protocol that matches your transmitter; today **ExpressLRS** is the usual choice. Keep antennas *at right angles* and away from power wires, and keep transmitter and receiver on the same firmware version. Secure the receiver with a zip tie or tape, never loose on the board.',
          },
        ],
      },
    },
  },

  gps: {
    id: 'gps',
    icon: 'gps',
    color: '#157f7d',
    tag: { ru: 'GNSS + компас', en: 'GNSS + compass' },
    anchor: [0, 1.06, -0.55],
    callout: { x: 1, y: 29, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'GNSS-модуль',
        nameFull: 'GNSS-модуль, иногда с компасом',
        short: 'Оценивает положение и скорость; функции навигации зависят от настройки',
        overview:
          '[[gnss|GNSS-приёмник]] вычисляет положение и скорость по сигналам спутниковых систем. Поддерживаемые системы зависят от модели: некоторые модули принимают **GPS, ГЛОНАСС, Galileo и BeiDou**. Компас-магнитометр может быть встроен, но есть *не в каждом модуле*.',
        role:
          'GNSS **сам по себе не стабилизирует дрон**. Он даёт [[fc|полётному контроллеру]] оценку положения и скорости; удержание точки или возврат возможны только при поддержке и правильной настройке прошивки, исправном датчике и надёжном спутниковом решении. Точность зависит от модели и условий приёма.',
        connections:
          'Данные GNSS обычно передаются [[fc|полётному контроллеру]] по **UART**. Если у модуля есть компас, для него может использоваться **I²C**. Интерфейсы зависят от модели. Антенну размещают по инструкции, с обзором неба и подальше от источников помех.',
        specs: [
          { label: 'Системы', value: 'зависят от модели приёмника' },
          { label: 'Интерфейсы', value: 'обычно UART; компас может использовать I²C' },
          { label: 'Функция', value: 'оценка положения и скорости' },
          { label: 'Установка', value: 'мачта, открытое небо' },
        ],
        note:
          'Качество и время получения спутникового решения зависят от приёмника, антенны и условий обзора неба. *Не считайте* один и тот же срок холодного старта или точность универсальными для всех модулей.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              '[[gnss|GNSS]] не нужен для каждого визуального полёта. Возврат домой или GPS Rescue выполняет [[fc|полётный контроллер]], но только при поддержке прошивки, корректной настройке, установленной точке старта и **надёжном фиксе**; эту функцию нужно проверять отдельно и не считать гарантированной.',
          },
          {
            title: 'Как это работает',
            text:
              'Приёмник обрабатывает сигналы поддерживаемых спутниковых систем и оценивает *положение и скорость*. Если в модуле установлен компас, он измеряет магнитное поле. [[fc|Полётный контроллер]] объединяет доступные данные GNSS, [[imu|IMU]] и других датчиков согласно своей прошивке.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Спутникового решения может не быть при закрытой антенне, внутри здания, при плохом обзоре неба или во время запуска. Если компас установлен, на него могут влиять силовые провода, моторы и магниты. **Без требуемого фикса** режим GPS-возврата обычно недоступен или не сможет работать штатно.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Размещайте антенну и модуль по документации производителя. Калибруйте компас *только если он есть* и этого требует выбранная прошивка. Перед использованием навигационного режима проверьте фиксацию позиции и работу функции в безопасных условиях; не полагайтесь на неё в помещении или при плохом приёме.',
          },
        ],
      },
      en: {
        name: 'GNSS module',
        nameFull: 'GNSS module with compass',
        short: 'Position and heading for return to home',
        overview:
          'The [[gnss|GNSS module]] works out position and speed from the signals of several satellite systems: **GPS, GLONASS, Galileo and BeiDou**. It usually includes a magnetometer compass that measures heading using the *Earth magnetic field*.',
        role:
          'GNSS **on its own does not stabilise the drone**: the [[imu|IMU]] is enough for balance. It is used for navigation: holding position, returning home, rescue mode and logging the route. Accuracy depends on reception conditions and is usually *a few metres*.',
        connections:
          'It connects to the [[fc|flight controller]] over **UART** and the compass over **I²C**. The antenna must face the sky, so the module sits on a mast away from power wires and the video transmitter.',
        specs: [
          { label: 'Systems', value: 'GPS, GLONASS, Galileo, BeiDou' },
          { label: 'Connection', value: 'UART and I²C' },
          { label: 'Function', value: 'navigation and return to home' },
          { label: 'Mounting', value: 'mast, open sky' },
        ],
        note:
          'Satellites are received *poorly indoors and in dense areas*. A few minutes of cold start under open sky is **normal**, not a fault.',
        guide: [
          {
            title: 'Why it matters',
            text:
              '[[gnss|GNSS]] is not essential for simple visual flight, but without it there is no return to home. The [[fc|flight controller]] stores the takeoff point and can bring the drone back if the pilot loses orientation. It also logs the route and shows speed and altitude on the OSD.',
          },
          {
            title: 'How it works',
            text:
              'The module listens to satellites from several constellations and calculates **position, speed and altitude**. The compass measures heading from the Earth magnetic field. The [[fc|flight controller]] combines GNSS, barometer and [[imu|IMU]] to know where it is and where it is moving.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              '**Without a fix**, the antenna is blocked, the drone is under a roof or it has just started cold. The compass goes wild near power wires, motors or magnets. Mounting mistakes: module stuck next to the video transmitter or antenna facing carbon. Without a fix the return mode does not work.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Mount the GNSS on a mast with the antenna facing the sky and the compass away from power leads. Calibrate the compass *outdoors and away from metal*, and wait for a stable fix before arming. Do not rely on return to home indoors or between buildings.',
          },
        ],
      },
    },
  },

  payload: {
    id: 'payload',
    icon: 'payload',
    color: '#d98b20',
    tag: { ru: 'экшн-камера', en: 'action camera' },
    anchor: [0, 0.78, 0.74],
    callout: { x: 80, y: 26, w: 186, from: 'left' },
    text: {
      ru: {
        name: 'Полезная нагрузка',
        nameFull: 'Полезная нагрузка: экшн-камера',
        short: 'То, ради чего летит дрон: камера или датчик',
        overview:
          '**Полезная нагрузка** включает всё, что дрон несёт для выполнения задачи помимо собственных систем: экшн-камеру, подвес, тепловизор или сбрасываемый груз. На FPV-дроне это чаще всего компактная камера на верхней пластине.',
        role:
          'Нагрузка увеличивает *массу*, поэтому для удержания аппарата требуется больше суммарной [[thrust|тяги]] и уменьшается запас тяги. Если её [[com|центр тяжести]] смещён относительно рамы, меняется [[balance|баланс]] сил и момент, который должен компенсировать контроллер. Результат зависит от массы, положения и крепления нагрузки.',
        connections:
          'Механически нагрузка крепится к раме: **TPU-держателем**, винтами или ремнями. Экшн-камера обычно автономна и питается от своего аккумулятора, а нагрузка с передачей данных подключается к [[fc|полётному контроллеру]] или отдельному радиоканалу.',
        specs: [
          { label: 'Тип', value: 'экшн-камера или датчик' },
          { label: 'Крепление', value: 'TPU или винты' },
          { label: 'Питание', value: 'автономное' },
          { label: 'Влияние', value: 'масса и [[com|центр масс]]' },
        ],
        note:
          'Перед полётом проверьте, что нагрузка **не задевает винты** и не перекрывает обзор FPV-камере и антеннам [[gnss|GNSS]].',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Полезная нагрузка отвечает на вопрос, *ради чего* летит дрон: камера для съёмки маршрута, тепловизор или груз. На FPV-дроне это обычно экшн-камера на верхней пластине, и от крепления зависит, будет картинка чистой или вибрированной.',
          },
          {
            title: 'Как это работает',
            text:
              'Дополнительная масса уменьшает запас [[thrust|тяги]] относительно веса аппарата. Смещение [[com|центра тяжести]] создаёт дисбаланс и требует от [[motor|моторов]] разной тяги для его компенсации; влияние зависит от расположения нагрузки и настройки контроллера. Масса и крепление также меняют *инерцию* аппарата.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Дрожание и «желе» на видео появляются из-за **слабого держателя** или болтающейся камеры. Дрон становится вялым, быстрее садится и хуже выходит из пикирования при перегрузе. Ошибки: перекрыть антенну GNSS или FPV-камеру либо поставить камеру без нужного угла и потерять горизонт при наклоне.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите лёгкую камеру и жёсткий держатель с достаточным числом стенок или винтовую клетку. Угол наклона подбирайте *под стиль полёта*. Балансируйте дрон сдвигом аккумулятора и проверяйте винты после каждой посадки.',
          },
        ],
      },
      en: {
        name: 'Payload',
        nameFull: 'Payload: action camera',
        short: 'What the drone flies for: camera or sensor',
        overview:
          'The **payload** is everything the drone carries to do its job besides its own systems: action camera, [[gimbal|gimbal]], thermal camera or release mechanism. On an FPV drone it is usually a compact camera on the top plate.',
        role:
          'Payload adds *mass* and shifts the [[com|centre of gravity]]. Every extra gram demands more [[thrust|thrust]], and imbalance calls for more attention from the pilot and the controller. It must be held firmly: in manoeuvres the drone faces significant accelerations.',
        connections:
          'It mounts to the frame with a **TPU mount**, screws or straps. An action camera is usually self-contained and uses its own battery; a payload that sends data connects to the [[fc|flight controller]] or to a separate radio channel.',
        specs: [
          { label: 'Type', value: 'action camera or sensor' },
          { label: 'Mount', value: 'TPU or screws' },
          { label: 'Power', value: 'self-contained' },
          { label: 'Effect', value: 'mass and [[com|centre of gravity]]' },
        ],
        note:
          'Before flying, check that the payload **does not touch the propellers** or block the FPV camera or the [[gnss|GNSS]] antenna.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The payload is *what the drone flies for*: a camera to film the route, a thermal camera or a parcel. On a 5-inch FPV drone it is usually an action camera on the top plate, and how it is mounted decides whether the footage comes out clean or shaky.',
          },
          {
            title: 'How it works',
            text:
              'Every extra gram cuts into [[thrust|thrust]] margin, so payload capacity is always limited. Mass up high raises the [[com|centre of gravity]] and makes the drone more *pendular* and sensitive to vibration. A rigid mount stops oscillations from building up and spoiling the video.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'Shaky or «jello» footage comes from a **loose mount** or an unsecured camera. With too much payload the drone becomes sluggish, drains the battery sooner and pulls out of a dive worse. Mistakes: covering the GNSS antenna or the FPV camera, or mounting the camera at the wrong angle and losing the horizon when tilting.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose a light camera and a rigid mount with enough walls or a bolted cage. Set the tilt angle *to your flying style*. Balance the drone by moving the battery and check the screws after every landing.',
          },
        ],
      },
    },
  },

  buzzer: {
    id: 'buzzer',
    icon: 'buzzer',
    color: '#d98b20',
    tag: { ru: 'маяк', en: 'beeper' },
    anchor: [0.24, 0.54, -0.46],
    callout: { x: 81, y: 60, w: 184, from: 'left' },
    text: {
      ru: {
        name: 'Звуковой маяк и светодиоды',
        nameFull: 'Бузер и светодиодная индикация',
        short: 'Звуковой маяк помогает найти аппарат, светодиоды показывают его состояние',
        overview:
          '**Звуковой маяк** и светодиоды дают два разных вида обратной связи. Бузер может помочь найти аппарат *после посадки или падения* и предупредить о низком напряжении [[lipo|аккумулятора]], а светодиоды показывают выбранную индикацию и помогают заметить дрон. Их функции зависят от модели и настроек прошивки.',
        role:
          'Бузер издаёт звуковые сигналы по команде [[fc|контроллера]] или собственного маяка. Светодиоды отображают заданные состояния или цвета. Они *не заменяют* OSD, радиоканал или сертифицированные навигационные огни.',
        connections:
          'Подключаются к **совместимым выходам** [[fc|контроллера]]. Для бузера может требоваться драйвер, а адресные светодиоды используют отдельную линию данных; схема зависит от платы и конкретных компонентов.',
        specs: [
          { label: 'Звуковой элемент', value: 'тип и ток зависят от модели' },
          { label: 'Светодиоды', value: 'обычные или адресные' },
          { label: 'Подключение', value: 'совместимые выходы контроллера' },
          { label: 'Функция', value: 'поиск и индикация состояния' },
        ],
        note:
          'Перед подключением **сверяйте напряжение и ток** бузера со спецификацией выхода [[fc|контроллера]]. Если прямое подключение превышает допустимую нагрузку выхода, используйте рекомендованный драйвер.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Звуковой маяк помогает *найти аппарат*, если он остановился вне поля зрения, а сигнал бузера предупреждает о [[lipo|разряде аккумулятора]]. Светодиоды дают визуальную индикацию, если они установлены и настроены. Конкретные предупреждения задаются прошивкой [[fc|контроллера]] и оборудованием.',
          },
          {
            title: 'Как это работает',
            text:
              '[[fc|Контроллер]] включает бузер через выход, рассчитанный на его **напряжение и ток**; если мощности выхода недостаточно, может понадобиться драйвер. Адресные светодиоды, например **WS2812**, получают данные по отдельной линии, но схема подключения зависит от конкретной ленты и контроллера.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Бузер может не работать из-за повреждения, плохого контакта, неверного питания или настройки. Светодиоды могут не загораться при *перепутанной полярности*, ошибке линии данных или отсутствии общей земли. Неподходящая нагрузка способна повредить выход контроллера.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Подбирайте бузер и светодиоды по **напряжению, току и схеме выхода** своей платы. Установку драйвера выполняйте только если он требуется по документации. Проверьте звуковую и световую индикацию в настройках перед использованием.',
          },
        ],
      },
      en: {
        name: 'Buzzer and LED',
        nameFull: 'Buzzer and LED indicator',
        short: 'Sound and light: finding the drone and seeing its state',
        overview:
          'The **piezoelectric buzzer** and the LED strip are simple but important feedback elements. The buzzer sounds on command from the [[fc|flight controller]] and can warn of a *low* [[lipo|battery]], while the LEDs show the drone state and help to spot it in the grass.',
        role:
          'Sound makes it possible to *locate the drone* after a crash, and the beep warns of a low battery. LEDs make the craft more visible at dusk and in ground recordings. They are powered from a low-voltage line on the flight controller.',
        connections:
          'They are controlled from the [[fc|flight controller]]: the buzzer through a **transistor or an integrated driver**, and the LEDs from a dedicated pin.',
        specs: [
          { label: 'Components', value: 'buzzer and LED' },
          { label: 'Power', value: 'low-voltage line' },
          { label: 'Control', value: 'flight controller pin' },
          { label: 'Function', value: 'locating and indication' },
        ],
        note:
          'The buzzer draws **quite a lot of current**: do not connect it directly to a weak pin on the [[fc|flight controller]] without a transistor. Enable the beeper in firmware so you can find the drone *by sound*.',
        guide: [
          {
            title: 'Why it matters',
            text:
              'The buzzer and LEDs are the *safety net* of the drone. After a crash in tall grass, the beep is what lets you find it; at night, the LEDs show where it is. They also warn of a low [[lipo|battery]] without having to look at the OSD, and the [[fc|flight controller]] decides when they sound.',
          },
          {
            title: 'How it works',
            text:
              'The [[fc|flight controller]] drives the buzzer from a pin, usually through a transistor, because the piezo needs **more current** than the pin can supply. Addressable LEDs such as **WS2812** run in a chain and the flight controller sends colour and brightness over a single wire. In Betaflight they are configured as beeper and LED strip.',
          },
          {
            title: 'What fails and typical mistakes',
            text:
              'The buzzer sounds weak or silent if the transistor is burnt out, there is a bad contact or the model is meant for another voltage. LEDs stay dark if the chain is reversed or common ground is missing. A buzzer wired **directly to a weak pin** can damage the flight controller port.',
          },
          {
            title: 'Practice: choosing and maintenance',
            text:
              'Choose a buzzer and LEDs that match your **board voltage** and place the first LED close to the flight controller. If the board has no transistor, solder one. Enable the low-battery beeper and test the beep before every flight.',
          },
        ],
      },
    },
  },
};

export const PART_LIST: Part[] = PART_ORDER.map((id) => PARTS[id]);

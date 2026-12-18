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
    tag: 'X-рама',
    anchor: [0.62, 0.2, 0.62],
    callout: { x: 61, y: 81, w: 196, from: 'top' },
    text: {
      ru: {
        name: 'Рама',
        nameFull: 'Силовая рама',
        short: 'Несущая конструкция: держит всё и задаёт геометрию',
        overview:
          'Рама служит скелетом квадрокоптера. У FPV-дронов её делают из углеволокна: материал жёсткий, лёгкий и хорошо гасит вибрации. Компоновка X означает, что четыре луча расходятся по диагоналям, а моторы оказываются в углах квадрата.',
        role:
          'Рама удерживает моторы, электронику и аккумулятор, сохраняя их взаимное положение под нагрузкой. От её жёсткости зависит, насколько точно гироскоп чувствует движение дрона. Вибрации от моторов и винтов сильнее всего мешают стабильности.',
        connections:
          'К лучам крепятся моторы, а между нижней и верхней пластинами на стойках стоит «стек» из ESC и полётного контроллера. Сверху на ремнях закреплён аккумулятор, спереди в защитной клетке стоит FPV-камера.',
        specs: [
          { label: 'Компоновка', value: 'X-рама' },
          { label: 'Материал', value: 'углеволокно' },
          { label: 'Назначение', value: 'несущая основа' },
          { label: 'Проверка', value: 'лучи и крепёж' },
        ],
        note:
          'Трещины в углеволокне появляются у моторов и стоек. Осматривайте лучи и крепёж перед каждым полётом: треснувший луч может сломаться в воздухе.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Рама служит шасси и страховкой: она задаёт взаимное расположение моторов, разносит винты, чтобы они не цепляли друг друга, и принимает удар при падении. От её компоновки зависит, хватит ли места для электроники, аккумулятора и камеры.',
          },
          {
            title: 'Как это работает',
            text:
              'Жёсткость углеволокна сохраняет геометрию: лучи почти не гнутся, моторы остаются в одной плоскости, и тяга идёт строго вниз. Вибрации от винтов уходят в раму и гасятся мягким креплением полётного контроллера. Чем жёстче рама, тем чище сигнал гироскопа.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Чаще всего трескаются лучи возле моторов и отверстия под стойки, особенно после жёсткой посадки. Осматривайте углеволокно на просвет. Типичные ошибки сборки: перетянутые винты моторов, забытый фиксатор резьбы и аккумулятор не по центру. Из-за них дрон валится на бок и плохо держит курс.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для пятидюймового дрона выбирайте раму в компоновке X с запасом места под электронику и креплением под камеру. После краша проверяйте винты и лучи, треснувшую деталь меняйте, а не выпрямляйте, и фиксируйте резьбовые соединения синим фиксатором.',
          },
        ],
      },
      es: {
        name: 'Chasis',
        nameFull: 'Chasis estructural',
        short: 'Estructura que sostiene todo y fija la geometría',
        overview:
          'El chasis es el esqueleto del cuadricóptero. En los drones FPV se fabrica en fibra de carbono: es rígida, ligera y amortigua parte de las vibraciones. La configuración X hace que los cuatro brazos salgan en diagonal y que los motores queden en las esquinas de un cuadrado.',
        role:
          'El chasis sostiene motores, electrónica y batería, y mantiene su posición relativa bajo carga. De su rigidez depende la precisión con la que el giróscopo percibe el movimiento. Las vibraciones de motores y hélices son el principal enemigo de la estabilidad.',
        connections:
          'En los brazos van los motores y, entre las placas inferior y superior, sobre separadores, se monta la torre de ESC y controladora de vuelo. Arriba, sujeta con correas, va la batería; delante, en su caja, la cámara FPV.',
        specs: [
          { label: 'Configuración', value: 'X' },
          { label: 'Material', value: 'fibra de carbono' },
          { label: 'Función', value: 'base estructural' },
          { label: 'Revisión', value: 'brazos y tornillería' },
        ],
        note:
          'Las grietas en el carbono aparecen junto a motores y separadores. Revisa brazos y tornillería antes de cada vuelo: un brazo agrietado se rompe en el aire.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El chasis es el bastidor y el parachoques: fija la posición de los motores, separa las hélices para que no se toquen y se lleva el golpe en cada caída. De su diseño depende dónde queda la batería y si hay sitio para la electrónica y la cámara.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La rigidez del carbono conserva la geometría: los brazos apenas flexionan, los motores siguen en un mismo plano y el empuje va recto hacia abajo. Las vibraciones de las hélices llegan al chasis y las absorbe el montaje blando de la controladora. Cuanto más rígido es el conjunto, más limpia es la señal del giróscopo.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Lo típico son grietas en los brazos junto a los motores y en los agujeros de los separadores, sobre todo tras un aterrizaje duro. Revisa el carbono a contraluz. Errores de montaje: tornillos de motor apretados de más, falta de fijatornillos o batería descentrada; el dron se cae a un lado.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para un dron de cinco pulgadas elige un chasis en X con sitio para la electrónica y soporte para la cámara. Revisa la tornillería tras cada golpe, sustituye el brazo dañado en vez de enderezarlo y monta los tornillos con fijador azul.',
          },
        ],
      },
    },
  },

  motor: {
    id: 'motor',
    icon: 'motor',
    color: '#157f7d',
    tag: '×4',
    anchor: [0.86, 0.38, 0.86],
    callout: { x: 78, y: 3, w: 190, from: 'bottom' },
    text: {
      ru: {
        name: 'Мотор',
        nameFull: 'Бесколлекторный двигатель',
        short: 'Превращает электричество в крутящий момент',
        overview:
          'На квадрокоптере четыре бесколлекторных мотора. У них нет щёток: обмотки статора неподвижны, а колокол с постоянными магнитами вращается снаружи. Поочерёдно подаёт ток на обмотки электронный регулятор оборотов, ESC.',
        role:
          'Мотор раскручивает винт. Его главная характеристика KV показывает, сколько оборотов в минуту мотор даёт на каждом вольте без нагрузки. Чем выше KV, тем быстрее крутится винт, но тем больше ток и нагрев. Под нагрузкой обороты всегда ниже расчётных.',
        connections:
          'Питание приходит от ESC по трём фазным проводам. Направление вращения меняют перестановкой любых двух проводов.',
        specs: [
          { label: 'Тип', value: 'бесколлекторный' },
          { label: 'Питание', value: 'три фазы от ESC' },
          { label: 'Характеристика', value: 'KV' },
          { label: 'Износ', value: 'подшипники и вал' },
        ],
        note:
          'Перегрев мотора обычно связан с перегрузкой винтом или изношенным подшипником. Не трогайте колокол сразу после полёта: он горячий.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Четыре мотора создают всю тягу дрона. Каждый вращает свой винт, а вместе они позволяют не только висеть, но и резко тормозить, выходить из пикирования и держаться на ветру. Запас тяги должен быть в несколько раз больше массы аппарата.',
          },
          {
            title: 'Как это работает',
            text:
              'ESC по очереди подаёт ток на три обмотки, и вращающееся поле статора увлекает за собой колокол с магнитами. KV показывает обороты на вольт без нагрузки, поэтому более высокое напряжение и большее KV дают более высокие обороты. С винтом обороты падают, а ток растёт.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Мотор греется и тянет хуже, если износился подшипник, погнулся вал или винт оказался слишком тяжёлым. Треск и люфт колокола говорят о разбитом подшипнике, дёрганье на газе об ослабшем винте или перепутанной фазе. После падения проверьте, что колокол крутится без заеданий.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Мотор подбирают под напряжение и винт. Для спокойных и грузоподъёмных конфигураций обычно берут более низкое KV, для скорости и резкости повыше. Меняйте подшипники при люфте, не заливайте смазку в колокол и очищайте мотор от песка после полётов.',
          },
        ],
      },
      es: {
        name: 'Motor',
        nameFull: 'Motor brushless',
        short: 'Convierte electricidad en par y empuje',
        overview:
          'El cuadricóptero lleva cuatro motores brushless de rotor externo. No tienen escobillas: los devanados del estátor están fijos y la campana con imanes gira por fuera. El ESC se encarga de conmutar la corriente por las fases.',
        role:
          'El motor hace girar la hélice. Su dato clave es el KV, que indica las vueltas por minuto por cada voltio sin carga. A más KV, más vueltas y más consumo; con hélice montada las vueltas siempre son menores.',
        connections:
          'Recibe alimentación del ESC por tres cables de fase. El sentido de giro se invierte intercambiando dos cables cualesquiera.',
        specs: [
          { label: 'Tipo', value: 'brushless' },
          { label: 'Alimentación', value: 'tres fases del ESC' },
          { label: 'Dato clave', value: 'KV' },
          { label: 'Desgaste', value: 'rodamientos y eje' },
        ],
        note:
          'Un motor que se calienta suele estar sobrecargado por la hélice o tener un rodamiento gastado. No toques la campana al aterrizar: quema.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'Los cuatro motores generan todo el empuje del dron. Cada uno mueve su hélice y, en conjunto, permiten tanto flotar como frenar en seco, salir de un picado o aguantar el viento. El margen de empuje debe superar varias veces el peso del aparato.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El ESC alimenta por turnos las tres bobinas y el campo del estátor arrastra la campana con imanes. El KV indica las vueltas por voltio sin carga, así que más tensión y más KV dan más vueltas. Con hélice, las vueltas bajan y la corriente sube.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Un motor que se calienta y empuja menos suele tener un rodamiento gastado, el eje doblado o una hélice demasiado exigente. Chasquidos y holgura en la campana delatan el rodamiento; tirones al acelerar, un tornillo flojo o una fase cambiada. Tras un golpe, gira la campana a mano.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'El motor se elige para la tensión y la hélice previstas. Para configuraciones suaves y de carga suele ir un KV más bajo; para velocidad y respuesta, más alto. Cambia los rodamientos cuando haya holgura, no metas grasa en la campana y limpia el motor tras volar en arena.',
          },
        ],
      },
    },
  },

  prop: {
    id: 'prop',
    icon: 'prop',
    color: '#157f7d',
    tag: '3 лопасти',
    anchor: [-0.66, 0.46, 0.56],
    callout: { x: 1, y: 3, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Винт',
        nameFull: 'Воздушный винт',
        short: 'Отбрасывает воздух вниз и создаёт тягу вверх',
        overview:
          'Воздушный винт похож на маленькое крыло, закрученное вокруг ступицы. Вращаясь, он создаёт разрежение над лопастями и отбрасывает воздух вниз, а по третьему закону Ньютона дрон получает тягу вверх.',
        role:
          'Характер винта определяют диаметр и шаг. Шаг показывает, насколько далеко винт продвинулся бы за один оборот в идеальной среде. Трёхлопастные винты дают больше тяги и отзывчивости, но расходуют больше энергии, чем двухлопастные.',
        connections:
          'Винт крепится гайкой на валу мотора. Диагонально противоположные винты вращаются в одну сторону и имеют одинаковый шаг: пара CW и пара CCW компенсируют реактивный момент.',
        specs: [
          { label: 'Тип', value: 'трёхлопастный винт' },
          { label: 'Пара', value: 'CW и CCW по диагонали' },
          { label: 'Крепление', value: 'гайка на валу' },
          { label: 'Расходник', value: 'меняют после краша' },
        ],
        note:
          'Перепутанный винт считается частой ошибкой новичка: дрон не взлетит или опрокинется. Берегите пальцы: на рабочих оборотах лопасти опасны.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Винт превращает обороты мотора в тягу. Четыре винта удерживают дрон в воздухе и разгоняют его за доли секунды. Это самая дешёвая и самая расходная деталь, поэтому её меняют без жалости после каждого краша.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждая лопасть работает как маленькое крыло: она загоняет воздух вниз и создаёт разрежение сверху. Шаг определяет, сколько воздуха винт захватывает за оборот. Три лопасти дают больше тяги и отклика, но сильнее нагружают мотор и быстрее сажают батарею.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Если перепутать направление или поставить винт не на ту диагональ, дрон не взлетает или сразу опрокидывается. Повреждённый винт выдаёт вибрацию, резкий свист и увод картинки в OSD. После каждой посадки осматривайте кромки и кончики лопастей.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Винты подбирают под мотор и стиль полёта: высокий шаг даёт скорость и резкость, низкий плавность и экономию. Затягивайте гайку рукой, держите запасные комплекты и не смешивайте модели, иначе дрон будет разбалансирован.',
          },
        ],
      },
      es: {
        name: 'Hélice',
        nameFull: 'Hélice de paso fijo',
        short: 'Empuja el aire hacia abajo y hace subir el dron',
        overview:
          'La hélice se parece a un ala pequeña retorcida alrededor del buje. Al girar crea baja presión sobre las palas y lanza el aire hacia abajo; por la tercera ley de Newton el dron recibe un empuje hacia arriba.',
        role:
          'Su carácter lo definen el diámetro y el paso. El paso indica cuánto avanzaría la hélice en una vuelta en condiciones ideales. Las hélices de tres palas dan más empuje y respuesta, pero gastan más energía que las de dos.',
        connections:
          'Se fija con una tuerca al eje del motor. Las hélices diagonalmente opuestas giran en el mismo sentido y comparten paso: una pareja CW y otra CCW compensan el par reactivo.',
        specs: [
          { label: 'Tipo', value: 'hélice de tres palas' },
          { label: 'Pareja', value: 'CW y CCW en diagonal' },
          { label: 'Fijación', value: 'tuerca en el eje' },
          { label: 'Consumible', value: 'se cambia tras cada golpe' },
        ],
        note:
          'Montar una hélice invertida es un error típico: el dron no despega o vuelca. Cuidado con los dedos: a régimen de vuelo las palas cortan.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La hélice convierte las revoluciones del motor en empuje. Cuatro hélices sostienen el dron y lo aceleran en una fracción de segundo. Es la pieza más barata y la que más se rompe, así que se cambia sin dudar tras cada golpe.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada pala funciona como un ala pequeña: empuja el aire hacia abajo y genera baja presión arriba. El paso determina cuánto aire mueve por vuelta. Tres palas dan más empuje y respuesta, pero cargan más el motor y consumen antes la batería.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Si se confunde el sentido de giro o la diagonal, el dron no despega o vuelca al instante. Una hélice dañada produce vibraciones, silbido agudo y deriva en el OSD. Revisa bordes y puntas después de cada aterrizaje.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Las hélices se eligen según el motor y el estilo de vuelo: más paso da velocidad y contundencia; menos paso, suavidad y autonomía. Aprieta la tuerca con la mano, guarda repuestos y no mezcles modelos, o el dron quedará desequilibrado.',
          },
        ],
      },
    },
  },

  battery: {
    id: 'battery',
    icon: 'battery',
    color: '#d98b20',
    tag: 'LiPo 6S',
    anchor: [0, 0.83, -0.15],
    callout: { x: 51, y: 2, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Аккумулятор',
        nameFull: 'Литий-полимерная батарея (LiPo)',
        short: 'Энергия для моторов и всей электроники',
        overview:
          'Аккумулятор занимает первое место по массе и запасу энергии среди элементов дрона. В FPV используют литий-полимерные батареи из последовательных ячеек. Маркировка 6S означает, что внутри шесть банок, соединённых последовательно: их напряжение складывается.',
        role:
          'Ёмкость определяет запас энергии и примерное время полёта, а токоотдача показывает, какой ток батарея отдаёт без сильной просадки напряжения. Масса аккумулятора становится главным компромиссом между временем полёта и управляемостью.',
        connections:
          'Через разъём XT60 питание идёт на ESC, от него к моторам, а через встроенный стабилизатор на полётный контроллер, камеру и VTX.',
        specs: [
          { label: 'Тип', value: 'LiPo 6S' },
          { label: 'Роль', value: 'питание всей системы' },
          { label: 'Разъём', value: 'XT60' },
          { label: 'Безопасность', value: 'заряд и хранение' },
        ],
        note:
          'LiPo пожароопасен. Не разряжайте его ниже безопасного порога, не заряжайте повреждённую батарею, не оставляйте на солнце и не храните полностью заряженным. Заряжайте в огнестойком мешке и под присмотром, а храните при напряжении хранения.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Аккумулятор играет роль топливного бака дрона. От его ёмкости зависит время полёта, а от массы и расположения зависят центровка и поведение аппарата. Даже небольшое смещение батареи заметно меняет баланс.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждая ячейка LiPo имеет номинальное напряжение и максимальное напряжение при полном заряде. В последовательной сборке эти значения складываются. Токоотдача показывает, какой ток батарея способна отдать без просадки. В полёте напряжение падает, и OSD предупреждает пилота.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'LiPo убивают глубокий разряд, зарядка вздутой батареи, хранение полностью заряженной и перегрев на солнце. Уставшая ячейка сильнее проседает под газом и теряет ёмкость. Вздутую или повреждённую батарею сразу снимают с эксплуатации, её нельзя проверять ещё раз.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте батарею под класс дрона и нужный запас энергии, близкую по массе к остальной сборке. Заряжайте током не выше рекомендованного, храните при напряжении хранения, проверяйте разбег напряжений между ячейками и утилизируйте вздутые аккумуляторы.',
          },
        ],
      },
      es: {
        name: 'Batería',
        nameFull: 'Batería de polímero de litio (LiPo)',
        short: 'Energía para los motores y toda la electrónica',
        overview:
          'La batería es el elemento más pesado y con más energía del dron. En FPV se usan baterías de polímero de litio formadas por celdas en serie. La etiqueta 6S indica seis celdas conectadas en serie: sus tensiones se suman.',
        role:
          'La capacidad marca la energía disponible y la autonomía aproximada, mientras que la tasa de descarga indica cuánta corriente puede entregar sin que caiga la tensión. El peso de la batería es el gran compromiso entre tiempo de vuelo y agilidad.',
        connections:
          'A través del conector XT60 alimenta el ESC, de ahí pasa a los motores y, mediante el regulador integrado, a la controladora de vuelo, la cámara y el VTX.',
        specs: [
          { label: 'Tipo', value: 'LiPo 6S' },
          { label: 'Función', value: 'alimenta todo el sistema' },
          { label: 'Conector', value: 'XT60' },
          { label: 'Seguridad', value: 'carga y almacenaje' },
        ],
        note:
          'Las LiPo son inflamables. No las descargues por debajo del límite seguro, no cargues una batería dañada, no las dejes al sol ni guardes una carga completa. Carga en bolsa ignífuga y vigilada, y guarda siempre a tensión de almacenaje.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La batería es el depósito de combustible del dron. De su capacidad depende la autonomía y, de su peso y colocación, el centrado y el comportamiento del aparato. Mover un poco la batería cambia el equilibrio de forma notable.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada celda LiPo tiene una tensión nominal y una tensión máxima con carga completa. En una batería en serie estas tensiones se suman. La tasa de descarga indica cuánta corriente puede dar sin hundirse. Durante el vuelo la tensión baja y el OSD avisa al piloto.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Lo que mata una LiPo es la descarga profunda, cargar una batería hinchada, guardarla llena o calentarla al sol. Una celda cansada se hunde más al acelerar y pierde capacidad. Una batería hinchada o dañada se retira de inmediato y no se vuelve a probar.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige una batería adecuada a la clase del dron y a la autonomía que buscas, con un peso parecido al del resto del conjunto. Carga con la corriente recomendada, guarda a tensión de almacenaje, revisa que las celdas no se desvíen y recicla las baterías hinchadas.',
          },
        ],
      },
    },
  },

  esc: {
    id: 'esc',
    icon: 'esc',
    color: '#d98b20',
    tag: '4 в 1',
    anchor: [0.24, 0.235, 0.24],
    callout: { x: 19, y: 80, w: 190, from: 'top' },
    text: {
      ru: {
        name: 'ESC',
        nameFull: 'Регуляторы оборотов (ESC)',
        short: 'Коммутирует ток в обмотках мотора по команде FC',
        overview:
          'Бесколлекторному мотору нужно поочерёдно подавать ток на три обмотки. Этим занимается электронный регулятор оборотов, ESC. На квадрокоптерах чаще всего ставят плату 4 в 1, где четыре регулятора объединены на одной плате.',
        role:
          'ESC принимает цифровую команду от полётного контроллера и с высокой частотой переключает фазы. Чем выше частота переключения и удачнее прошивка, тем плавнее и отзывчивее работает мотор.',
        connections:
          'На вход приходят питание от аккумулятора и сигнал от полётного контроллера. На выходе три фазы на каждый из четырёх моторов.',
        specs: [
          { label: 'Тип', value: 'ESC 4 в 1' },
          { label: 'Вход', value: 'питание и сигнал FC' },
          { label: 'Выход', value: 'три фазы на мотор' },
          { label: 'Протокол', value: 'DShot' },
        ],
        note:
          'ESC греется во время работы, и это нормально. Дым, запах горелого или вздутый конденсатор требуют немедленной замены. Входной конденсатор гасит выбросы напряжения.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'ESC работает как мышца между мозгом и моторами. Он получает команду от полётного контроллера и отдаёт каждому мотору нужный ток. Без него контроллер мог бы только посылать сигналы, но не вращать моторы.',
          },
          {
            title: 'Как это работает',
            text:
              'ESC превращает постоянное напряжение батареи в три переключаемые фазы. По протоколу DShot полётный контроллер передаёт цифровое значение, а прошивка регулятора рассчитывает моменты переключения. Чем выше частота, тем плавнее вращение и меньше потерь.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Дым, запах горелого или вздутый конденсатор после удара означают, что ESC мёртв, его меняют, а не ремонтируют. Ранние признаки: мотор поздно стартует, дёргается на газе или плата греется без нагрузки. Проверьте также пайку фаз: холодный контакт ведёт себя так же.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте ESC с запасом по току под свои моторы и винты. Паяйте конденсатор как можно ближе к площадкам питания, используйте качественный припой и проверяйте ориентацию платы до подключения батареи.',
          },
        ],
      },
      es: {
        name: 'ESC',
        nameFull: 'Reguladores de velocidad (ESC)',
        short: 'Conmuta la corriente en las fases del motor por orden de la FC',
        overview:
          'Un motor brushless necesita corriente alterna en sus tres devanados. De eso se encarga el regulador electrónico de velocidad, ESC. En cuadricópteros se usa una placa 4 en 1 con cuatro reguladores en un solo circuito.',
        role:
          'El ESC recibe la orden digital de la controladora de vuelo y conmuta las fases a gran frecuencia. A mayor frecuencia y mejor firmware, más suave y reactiva es la respuesta del motor.',
        connections:
          'Entrada: alimentación de la batería y señal de la controladora. Salida: tres fases a cada uno de los cuatro motores.',
        specs: [
          { label: 'Tipo', value: 'ESC 4 en 1' },
          { label: 'Entrada', value: 'alimentación y señal de FC' },
          { label: 'Salida', value: 'tres fases por motor' },
          { label: 'Protocolo', value: 'DShot' },
        ],
        note:
          'Que el ESC se caliente es normal. Humo, olor a quemado o un condensador hinchado exigen sustituirlo. El condensador de entrada absorbe picos de tensión.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El ESC es el músculo entre el cerebro y los motores. Recibe la orden de la controladora y entrega a cada motor la corriente que necesita. Sin él la controladora solo podría mandar señales, pero los motores no girarían.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El ESC convierte la tensión fija de la batería en tres fases conmutadas. Con DShot la controladora envía un valor digital y el firmware del regulador calcula los tiempos de conmutación. A más frecuencia, giro más suave y menores pérdidas.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Humo, olor a quemado o un condensador hinchado tras un golpe significan que el ESC está muerto y se sustituye, no se repara. Síntomas previos: un motor que arranca tarde, tirones al acelerar o la placa caliente sin carga. Revisa también las soldaduras de las fases: un contacto frío imita la misma avería.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige un ESC con margen de corriente para tus motores y hélices. Suelda el condensador lo más cerca posible de los pads de alimentación, usa estaño de calidad y comprueba la orientación de la placa antes de conectar la batería.',
          },
        ],
      },
    },
  },

  fc: {
    id: 'fc',
    icon: 'fc',
    color: '#157f7d',
    tag: 'PID · IMU',
    anchor: [0, 0.34, 0.02],
    callout: { x: 23, y: 2, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Полётный контроллер',
        nameFull: 'Полётный контроллер (FC)',
        short: 'Мозг дрона: читает датчики и стабилизирует аппарат',
        overview:
          'Полётный контроллер (FC) представляет собой плату с микроконтроллером и инерциальным измерительным модулем IMU. Он делает квадрокоптер устойчивым: сравнивает желаемое положение с реальным и распределяет тягу между моторами.',
        role:
          'IMU измеряет угловую скорость гироскопом и ускорение акселерометром много раз в секунду. Контроллер сравнивает эти данные с командой пилота, применяет ПИД-регулятор и через мод-микс увеличивает газ на одних моторах и уменьшает на других.',
        connections:
          'Получает команды приёмника, данные IMU, барометра и GNSS, управляет ESC по DShot, а также отдаёт телеметрию и OSD на видеопередатчик.',
        specs: [
          { label: 'Основа', value: 'микроконтроллер и IMU' },
          { label: 'Задача', value: 'стабилизация и управление' },
          { label: 'Связи', value: 'приёмник, ESC, датчики' },
          { label: 'Прошивки', value: 'Betaflight, ArduPilot, PX4' },
        ],
        note:
          'Настройки меняют только с выключенных винтов: ошибка в миксе или направлении мотора на столе опасна для рук. Плату защищают от влаги и перегрева.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Полётный контроллер работает как автопилот, который делает управляемой неустойчивую платформу. Вы двигаете стиками, а он сотни раз в секунду переводит это движение в команды четырём моторам. Ещё он ведёт OSD, failsafe, режимы полёта и телеметрию.',
          },
          {
            title: 'Как это работает',
            text:
              'IMU измеряет угловую скорость и ускорение. Контроллер сравнивает желаемое положение с реальным и считает ПИД: пропорциональная часть исправляет ошибку, интегральная убирает дрейф, дифференциальная гасит перерегулирование. Результат распределяется по моторам и уходит на ESC.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Классические ошибки: контроллер жёстко закреплён и ловит вибрации, неверно задана раскладка моторов, винт вращается в обратную сторону или слишком высокий PID. Симптомы: дрон кабрирует, самопроизвольно разворачивается или опрокидывается при ARM. Перед полётом проверяйте вкладку моторов в конфигураторе.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте плату с нужными интерфейсами для приёмника, ESC и GPS. Ставьте её на мягкие стойки, настраивайте failsafe и режимы полёта, а после настройки сохраняйте копию конфигурации, чтобы быстро перенести её на новую плату.',
          },
        ],
      },
      es: {
        name: 'Controladora de vuelo',
        nameFull: 'Controladora de vuelo (FC)',
        short: 'El cerebro: lee sensores y estabiliza el dron',
        overview:
          'La controladora de vuelo (FC) es una placa con microcontrolador y una unidad de medida inercial IMU. Gracias a ella el cuadricóptero es estable: compara la actitud deseada con la real y reparte el empuje entre los motores.',
        role:
          'La IMU mide la velocidad angular con un giróscopo y la aceleración con un acelerómetro muchas veces por segundo. La controladora compara esos datos con la orden del piloto, aplica un PID y, mediante la mezcla de motores, sube el gas de unos y lo baja de otros.',
        connections:
          'Recibe órdenes del receptor y datos de la IMU, el barómetro y el GNSS, manda consignas al ESC por DShot y envía telemetría y OSD al videotransmisor.',
        specs: [
          { label: 'Base', value: 'microcontrolador e IMU' },
          { label: 'Función', value: 'estabilización y control' },
          { label: 'Conexiones', value: 'receptor, ESC, sensores' },
          { label: 'Firmware', value: 'Betaflight, ArduPilot, PX4' },
        ],
        note:
          'Configura siempre sin hélices: un error de mezcla o de sentido de giro en la mesa es peligroso para las manos. Protege la placa de humedad y calor.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La controladora de vuelo es el piloto automático que vuelve manejable una plataforma inestable. Mueves los sticks y ella traduce ese movimiento en órdenes a cuatro motores cientos de veces por segundo. También gestiona el OSD, el failsafe, los modos de vuelo y la telemetría.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La IMU mide velocidad angular y aceleración. La controladora compara la actitud deseada con la real y calcula el PID: la parte proporcional corrige el error, la integral elimina la deriva y la derivativa frena el exceso. El resultado se reparte entre los motores y sale hacia el ESC.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Errores clásicos: controladora montada rígida y vibrando, mezcla de motores mal configurada, hélice girando al revés o PID demasiado alto. Síntomas: el dron cabecea, gira solo o vuelca al armar. Antes de volar revisa la pestaña de motores en el configurador.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige una placa con las conexiones necesarias para receptor, ESC y GPS. Móntala sobre separadores de goma, configura failsafe y modos de vuelo y guarda una copia de la configuración para pasarla rápido a una placa nueva.',
          },
        ],
      },
    },
  },

  camera: {
    id: 'camera',
    icon: 'camera',
    color: '#157f7d',
    tag: 'FPV',
    anchor: [0, 0.32, 0.78],
    callout: { x: 80, y: 43, w: 186, from: 'left' },
    text: {
      ru: {
        name: 'FPV-камера',
        nameFull: 'FPV-камера',
        short: 'Глаза пилота: низкая задержка важнее разрешения',
        overview:
          'FPV-камера передаёт пилоту картинку с борта в очки или на экран. Для управления важно не разрешение, а минимальная задержка: пилот должен видеть мир почти без запаздывания.',
        role:
          'Объектив с большим углом обзора и матрица формируют изображение. Поверх него полётный контроллер накладывает OSD: напряжение, ток, время и другую телеметрию. Аналоговые камеры обычно дают меньшую задержку, цифровые более чёткую картинку.',
        connections:
          'Камера передаёт видео на VTX, тот отправляет его через антенну на очки или монитор пилота. Питание камера получает от платы или видеопередатчика.',
        specs: [
          { label: 'Тип', value: 'FPV-камера' },
          { label: 'Выход', value: 'видео на VTX' },
          { label: 'Функция', value: 'картинка пилоту и OSD' },
          { label: 'Требование', value: 'низкая задержка' },
        ],
        note:
          'Камера не стабилизирует дрон, она только показывает мир. Для плавной съёмки нужен отдельный подвес или цифровая стабилизация.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'FPV-камера служит окном пилота в воздух. Без неё дрон летит вслепую. Ей нужна не кинематографическая картинка, а минимальная задержка и широкий угол обзора, чтобы вовремя замечать препятствия и оценивать расстояние до них.',
          },
          {
            title: 'Как это работает',
            text:
              'Матрица ловит свет, а объектив с большим углом обзора раскладывает его на кадр. Сигнал уходит на VTX аналоговым или цифровым, а полётный контроллер добавляет OSD с напряжением, током и временем. Каждая лишняя миллисекунда задержки заметна при облёте препятствий.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Тёмная картинка или полосы появляются из-за грязного объектива, повреждённого сенсора или плохого питания. Застывшее изображение говорит об отошедшем видеокабеле или неверной настройке VTX. После удара проверьте, не сместился ли объектив и не погнуты ли контакты разъёма.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для быстрых полётов выбирайте камеру с минимальной задержкой и широким углом, для более плавных кадров объектив поуже. Протирайте оптику микрофиброй, фиксируйте разъём каплей клея и проверяйте OSD перед взлётом.',
          },
        ],
      },
      es: {
        name: 'Cámara FPV',
        nameFull: 'Cámara FPV',
        short: 'Los ojos del piloto: la latencia importa más que la resolución',
        overview:
          'La cámara FPV envía al piloto la imagen del dron a unas gafas o a una pantalla. Para pilotar importa poco la resolución y mucho la latencia: el piloto debe ver el entorno casi sin retraso.',
        role:
          'Un objetivo de gran angular y el sensor forman la imagen. Sobre ella la controladora superpone el OSD con tensión, corriente, tiempo y otra telemetría. Las cámaras analógicas suelen ofrecer menos latencia y las digitales una imagen más nítida.',
        connections:
          'La cámara manda el vídeo al VTX, que lo envía por la antena a las gafas o al monitor del piloto. Se alimenta desde la placa o desde el videotransmisor.',
        specs: [
          { label: 'Tipo', value: 'cámara FPV' },
          { label: 'Salida', value: 'vídeo al VTX' },
          { label: 'Función', value: 'imagen al piloto y OSD' },
          { label: 'Requisito', value: 'baja latencia' },
        ],
        note:
          'La cámara no estabiliza el dron: solo muestra el mundo. Para grabaciones suaves hace falta un gimbal o estabilización digital.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La cámara FPV es la ventana del piloto al aire. Sin ella el dron vuela a ciegas. No busca imagen de cine sino una latencia mínima y un gran angular para ver los obstáculos y calcular distancias a tiempo.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El sensor capta la luz y el objetivo de gran angular la reparte en el encuadre. La señal sale hacia el VTX en analógico o digital, y la controladora añade el OSD con tensión, corriente y tiempo. Cada milisegundo extra de retardo se nota al esquivar un obstáculo.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Imagen oscura o con bandas: objetivo sucio, sensor dañado o alimentación sucia. Imagen congelada: cable de vídeo flojo o VTX mal configurado. Tras un golpe comprueba que el objetivo no se haya descentrado y que ningún pin del conector esté doblado.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para vuelo rápido elige una cámara con poca latencia y gran angular; para planos más suaves, un objetivo más cerrado. Limpia la óptica con microfibra, fija el conector con una gota de pegamento y comprueba el OSD antes de despegar.',
          },
        ],
      },
    },
  },

  vtx: {
    id: 'vtx',
    icon: 'vtx',
    color: '#157f7d',
    tag: '5,8 ГГц',
    anchor: [0, 0.86, -0.95],
    callout: { x: 1, y: 46, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'VTX и антенна',
        nameFull: 'Видеопередатчик и антенна',
        short: 'Отправляет видео на землю по каналу 5,8 ГГц',
        overview:
          'Видеопередатчик (VTX) отправляет сигнал с камеры на землю. На любительских FPV-дронах он работает в диапазоне 5,8 ГГц: этот диапазон меньше забит помехами, но хуже проходит сквозь препятствия.',
        role:
          'Мощность передатчика выбирают из баланса между дальностью, нагревом и помехами другим пилотам. Антенны с круговой поляризацией уменьшают влияние отражений. Со штатной антенной сигнал уходит на сотни метров, с направленной на земле значительно дальше.',
        connections:
          'На вход приходят видео с камеры, OSD от полётного контроллера и питание. Выходом служит антенна, а на земле сигнал принимают очки или монитор с видеоприёмником.',
        specs: [
          { label: 'Диапазон', value: '5,8 ГГц' },
          { label: 'Вход', value: 'видео и OSD' },
          { label: 'Выход', value: 'антенна' },
          { label: 'Правило', value: 'не включать без антенны' },
        ],
        note:
          'Не включайте VTX без антенны: отражённая мощность быстро выводит передатчик из строя и перегревает его. Проверяйте канал и мощность до старта.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'VTX служит передатчиком, который несёт картинку с камеры в очки пилота. Без него камера бесполезна. В диапазоне 5,8 ГГц сигнал уверенно принимается на открытой местности, но легко теряется за препятствиями и при сильных помехах.',
          },
          {
            title: 'Как это работает',
            text:
              'VTX модулирует видео на несущей 5,8 ГГц и отдаёт сигнал антенне. Мощность делят между дальностью, нагревом и помехами другим пилотам. Круговая поляризация уменьшает отражения, а антенна и приёмник должны быть согласованы по направлению вращения.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Никогда не включайте VTX без антенны: отражённая мощность сжигает его за секунды. Снег на малой дистанции говорит о плохом контакте антенны или перепутанной поляризации. Сильный нагрев означает высокую мощность без обдува. После удара проверьте разъём антенны.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Новичку хватает минимальной мощности: меньше нагрева и помех. Повышайте мощность только на открытой местности. Ставьте антенну подальше от углеволокна, согласуйте канал с другими пилотами и используйте гибкий переходник, чтобы не вырвать разъём с платы.',
          },
        ],
      },
      es: {
        name: 'VTX y antena',
        nameFull: 'Videotransmisor y antena',
        short: 'Envía el vídeo a tierra en la banda de 5,8 GHz',
        overview:
          'El videotransmisor (VTX) manda la señal de la cámara a tierra. En drones FPV de aficionado trabaja en la banda de 5,8 GHz: está menos saturada, pero atraviesa mal los obstáculos.',
        role:
          'La potencia se elige equilibrando alcance, calor y molestias a otros pilotos. Las antenas de polarización circular reducen el efecto de los reflejos. Con una antena sencilla el alcance es de cientos de metros; con una direccional en tierra, mucho mayor.',
        connections:
          'Entrada: vídeo de la cámara, OSD de la controladora y alimentación. Salida: antena. En tierra reciben la señal las gafas o un monitor con receptor de vídeo.',
        specs: [
          { label: 'Banda', value: '5,8 GHz' },
          { label: 'Entrada', value: 'vídeo y OSD' },
          { label: 'Salida', value: 'antena' },
          { label: 'Regla', value: 'no encender sin antena' },
        ],
        note:
          'No enciendas el VTX sin antena: la potencia reflejada lo daña y lo sobrecalienta. Comprueba canal y potencia antes de despegar.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El VTX es el emisor que lleva la imagen de la cámara a las gafas del piloto. Sin él la cámara no sirve de nada. En 5,8 GHz la señal se recibe bien en campo abierto, pero se pierde con facilidad detrás de obstáculos o con interferencias.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El VTX modula el vídeo en una portadora de 5,8 GHz y lo entrega a la antena. La potencia se reparte entre alcance, calor y molestias a otros pilotos. La polarización circular reduce los reflejos, y antena y receptor deben coincidir en el sentido de giro.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Nunca enciendas el VTX sin antena: la potencia reflejada lo quema en segundos. La imagen con nieve a poca distancia indica un mal contacto de antena o polarización cambiada. Un calentamiento excesivo delata potencia alta sin ventilación. Revisa el conector tras cada golpe.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para empezar basta la potencia mínima: calienta menos y molesta menos. Sube la potencia solo en campo abierto. Monta la antena lejos del carbono, acuerda el canal con los demás pilotos y usa un latiguillo flexible para no arrancar el conector de la placa.',
          },
        ],
      },
    },
  },

  receiver: {
    id: 'receiver',
    icon: 'receiver',
    color: '#157f7d',
    tag: '2,4 ГГц',
    anchor: [-0.5, 0.31, -0.62],
    callout: { x: 2, y: 63, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'Приёмник',
        nameFull: 'Приёмник радиосигнала (RX)',
        short: 'Ловит команды с пульта и запускает failsafe',
        overview:
          'Приёмник (RX) образует приёмную часть радиоканала управления. Он ловит сигнал с наземного пульта в диапазоне 2,4 ГГц или 868/915 МГц и превращает его в команды, понятные полётному контроллеру.',
        role:
          'Современные протоколы, такие как ExpressLRS и Crossfire, передают стики по цифровому каналу с высокой частотой обновления и двусторонней телеметрией. При потере связи приёмник перестаёт слать команды, и полётный контроллер переходит в заранее настроенный failsafe: сбрасывает газ или запускает возврат домой.',
        connections:
          'Пульт передаёт сигнал по радиоканалу на приёмник, а тот подключается к полётному контроллеру по UART по протоколу CRSF или SBUS. Антенны разносят под прямым углом, чтобы уменьшить слепые зоны.',
        specs: [
          { label: 'Диапазон', value: '2,4 ГГц' },
          { label: 'Протокол', value: 'CRSF / SBUS' },
          { label: 'Связь', value: 'UART с FC' },
          { label: 'Функция', value: 'телеметрия и failsafe' },
        ],
        note:
          'Настройте failsafe до первого взлёта и проверьте его на земле без винтов: при пропадании сигнала дрон не должен улетать.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Приёмник можно назвать невидимой нитью между пультом и дроном. Он передаёт движения стиков на борт и возвращает телеметрию: напряжение, уровень сигнала, координаты. Без него дрон не знает, чего вы хотите, поэтому радиоканал и failsafe критически важны.',
          },
          {
            title: 'Как это работает',
            text:
              'Приёмник принимает пакеты в своём диапазоне и превращает их в каналы управления. Протоколы вроде ExpressLRS обновляются с высокой частотой и перестраиваются по частоте, обходя помехи. Если пакеты пропадают дольше заданного времени, срабатывает failsafe.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Низкий уровень сигнала и провалы случаются, когда антенны закрыты углеволокном или батареей либо приёмник стоит вплотную к видеопередатчику. Неверный failsafe приводит к тому, что при потере связи дрон продолжает тянуть газ. Проверьте на земле без винтов, что при выключении пульта газ сбрасывается.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте протокол под свой пульт, сейчас чаще всего это ExpressLRS. Разносите антенны под прямым углом и подальше от силовых проводов, держите прошивки передатчика и приёмника одной версии. Крепите приёмник стяжкой или скотчем, а не россыпью на плате.',
          },
        ],
      },
      es: {
        name: 'Receptor',
        nameFull: 'Receptor de radio (RX)',
        short: 'Recibe las órdenes del mando y activa el failsafe',
        overview:
          'El receptor (RX) es la parte receptora del enlace de control. Capta la señal del mando en la banda de 2,4 GHz o en 868/915 MHz y la convierte en órdenes que entiende la controladora de vuelo.',
        role:
          'Los protocolos actuales como ExpressLRS y Crossfire envían los sticks por un canal digital con alta tasa de refresco y telemetría bidireccional. Si se pierde el enlace, el receptor deja de enviar órdenes y la controladora ejecuta el failsafe configurado: corte de gas o regreso a casa.',
        connections:
          'El mando transmite por radio al receptor, y este se conecta a la controladora por UART con el protocolo CRSF o SBUS. Las antenas se colocan en ángulo recto para reducir zonas ciegas.',
        specs: [
          { label: 'Banda', value: '2,4 GHz' },
          { label: 'Protocolo', value: 'CRSF / SBUS' },
          { label: 'Conexión', value: 'UART con la FC' },
          { label: 'Función', value: 'telemetría y failsafe' },
        ],
        note:
          'Configura y prueba el failsafe antes del primer despegue, en el suelo y sin hélices: si se pierde la señal, el dron no debe escaparse.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El receptor es el hilo invisible entre el mando y el dron. Lleva los movimientos de los sticks a bordo y devuelve telemetría: tensión, nivel de señal y coordenadas. Sin él el dron no sabe qué quieres hacer, así que el enlace y el failsafe son críticos.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El receptor recibe paquetes en su banda y los convierte en canales de control. Protocolos como ExpressLRS se actualizan a gran frecuencia y saltan de canal para esquivar interferencias. Si los paquetes faltan durante más tiempo del previsto, entra el failsafe.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Un nivel de señal bajo y los cortes aparecen cuando las antenas quedan tapadas por el carbono o la batería, o cuando el receptor está pegado al videotransmisor. Un failsafe mal configurado hace que el dron siga acelerando al perder la señal. Comprueba en el suelo y sin hélices que al apagar el mando se corta el gas.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige el protocolo de tu mando, hoy lo habitual es ExpressLRS. Separa las antenas en ángulo recto y lejos de los cables de potencia, y mantén emisor y receptor en la misma versión de firmware. Fija el receptor con una brida o cinta, nunca suelto sobre la placa.',
          },
        ],
      },
    },
  },

  gps: {
    id: 'gps',
    icon: 'gps',
    color: '#157f7d',
    tag: 'GNSS + компас',
    anchor: [0, 1.06, -0.55],
    callout: { x: 1, y: 29, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'GNSS-модуль',
        nameFull: 'GNSS-модуль с компасом',
        short: 'Координаты и курс для возврата домой',
        overview:
          'GNSS-модуль определяет координаты и скорость по сигналам спутников нескольких систем: GPS, ГЛОНАСС, Galileo и BeiDou. В него часто встроен магнитометр-компас, который измеряет курс по магнитному полю Земли.',
        role:
          'Сам по себе GNSS не стабилизирует дрон: для равновесия хватает IMU. GNSS нужен для навигации: удержания точки, возврата домой, режима спасения и записи трека. Точность зависит от условий приёма и обычно составляет несколько метров.',
        connections:
          'Модуль подключается к полётному контроллеру по UART, а компас по I²C. Антенна должна смотреть в небо, поэтому модуль ставят на мачту подальше от силовых проводов и видеопередатчика.',
        specs: [
          { label: 'Системы', value: 'GPS, ГЛОНАСС, Galileo, BeiDou' },
          { label: 'Связь', value: 'UART и I²C' },
          { label: 'Функция', value: 'навигация и возврат домой' },
          { label: 'Установка', value: 'мачта, открытое небо' },
        ],
        note:
          'Спутники плохо ловятся в помещении и плотной застройке. Несколько минут холодного старта под открытым небом считаются нормой, а не поломкой.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'GNSS не обязателен для простого визуального полёта, но без него нет возврата домой. Модуль запоминает точку старта и позволяет дрону вернуться, если пилот потерял ориентацию. Ещё он записывает трек и показывает скорость с высотой в OSD.',
          },
          {
            title: 'Как это работает',
            text:
              'Модуль слушает спутники нескольких систем и вычисляет позицию, скорость и высоту. Компас измеряет курс по магнитному полю Земли. Полётный контроллер совмещает данные GNSS, барометра и IMU, чтобы понимать, где находится аппарат и куда он движется.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Если фикса нет, антенна закрыта, дрон находится в помещении или идёт холодный старт. Компас сбивается рядом с силовыми проводами, моторами и магнитами. Ошибки монтажа: модуль стоит вплотную к видеопередатчику или антенна смотрит в углерод. Без фикса режим возврата не работает.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Ставьте GNSS на мачту, антенной в небо, а компас подальше от токовых дорожек. Калибруйте компас на улице, вдали от металла, и дожидайтесь устойчивого фикса спутников перед ARM. Не летайте в помещении и у плотной застройки в расчёте на возврат домой.',
          },
        ],
      },
      es: {
        name: 'Módulo GNSS',
        nameFull: 'Módulo GNSS con brújula',
        short: 'Posición y rumbo para el regreso a casa',
        overview:
          'El módulo GNSS calcula posición y velocidad a partir de las señales de varios sistemas de satélites: GPS, GLONASS, Galileo y BeiDou. Suele incorporar un magnetómetro-brújula que mide el rumbo gracias al campo magnético terrestre.',
        role:
          'El GNSS por sí solo no estabiliza el dron: para el equilibrio basta la IMU. Sirve para navegar: mantener posición, regresar a casa, usar el modo rescate y registrar la ruta. La precisión depende de las condiciones de recepción y suele ser de unos pocos metros.',
        connections:
          'Se conecta a la controladora por UART y la brújula por I²C. La antena debe mirar al cielo, así que el módulo va en un mástil lejos de cables de potencia y del videotransmisor.',
        specs: [
          { label: 'Sistemas', value: 'GPS, GLONASS, Galileo, BeiDou' },
          { label: 'Conexión', value: 'UART e I²C' },
          { label: 'Función', value: 'navegación y regreso a casa' },
          { label: 'Montaje', value: 'mástil, cielo abierto' },
        ],
        note:
          'Los satélites se captan mal en interiores y zonas densas. Unos minutos de arranque en frío a cielo abierto son normales, no una avería.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El GNSS no es imprescindible para un vuelo visual sencillo, pero sin él no hay regreso a casa. El módulo guarda el punto de despegue y permite que el dron vuelva si el piloto pierde la orientación. También registra la ruta y muestra velocidad y altura en el OSD.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El módulo escucha satélites de varias constelaciones y calcula posición, velocidad y altura. La brújula mide el rumbo con el campo magnético terrestre. La controladora combina GNSS, barómetro e IMU para saber dónde está y hacia dónde se mueve.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Sin fix la antena está tapada, el dron está bajo techo o acaba de arrancar en frío. La brújula se vuelve loca cerca de cables de potencia, motores o imanes. Errores de montaje: módulo pegado al videotransmisor o antena mirando al carbono. Sin fix el modo de regreso no funciona.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Monta el GNSS en un mástil con la antena al cielo y la brújula lejos de las pistas de corriente. Calibra la brújula al aire libre y lejos del metal, y espera un fix estable antes de armar. No cuentes con el regreso a casa en interiores ni entre edificios.',
          },
        ],
      },
    },
  },

  payload: {
    id: 'payload',
    icon: 'payload',
    color: '#d98b20',
    tag: 'экшн-камера',
    anchor: [0, 0.78, 0.74],
    callout: { x: 80, y: 26, w: 186, from: 'left' },
    text: {
      ru: {
        name: 'Полезная нагрузка',
        nameFull: 'Полезная нагрузка: экшн-камера',
        short: 'То, ради чего летит дрон: камера или датчик',
        overview:
          'Полезная нагрузка включает всё, что дрон несёт для выполнения задачи помимо собственных систем: экшн-камеру, подвес, тепловизор или сбрасываемый груз. На FPV-дроне это чаще всего компактная камера на верхней пластине.',
        role:
          'Нагрузка увеличивает массу и смещает центр тяжести. Каждый лишний грамм требует больше тяги, а смещение массы приходится компенсировать внимательнее пилоту и регулятору. Крепление должно быть надёжным: в манёврах дрон испытывает заметные перегрузки.',
        connections:
          'Механически нагрузка крепится к раме: TPU-держателем, винтами или ремнями. Экшн-камера обычно автономна и питается от своего аккумулятора, а нагрузка с передачей данных подключается к полётному контроллеру или отдельному радиоканалу.',
        specs: [
          { label: 'Тип', value: 'экшн-камера или датчик' },
          { label: 'Крепление', value: 'TPU или винты' },
          { label: 'Питание', value: 'автономное' },
          { label: 'Влияние', value: 'масса и центр масс' },
        ],
        note:
          'Перед полётом проверьте, что нагрузка не задевает винты и не перекрывает обзор FPV-камере и антеннам GNSS.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Полезная нагрузка отвечает на вопрос, ради чего летит дрон: камера для съёмки маршрута, тепловизор или груз. На FPV-дроне это обычно экшн-камера на верхней пластине, и от крепления зависит, будет картинка чистой или вибрированной.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждый грамм нагрузки снижает запас тяги, поэтому грузоподъёмность всегда ограничена. Масса сверху поднимает центр тяжести: дрон становится более маятниковым и чувствительным к вибрациям. Жёсткий держатель не даёт колебаниям усиливаться и портить видео.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Дрожание и «желе» на видео появляются из-за слабого держателя или болтающейся камеры. Дрон становится вялым, быстрее садится и хуже выходит из пикирования при перегрузе. Ошибки: перекрыть антенну GNSS или FPV-камеру либо поставить камеру без нужного угла и потерять горизонт при наклоне.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите лёгкую камеру и жёсткий держатель с достаточным числом стенок или винтовую клетку. Угол наклона подбирайте под стиль полёта. Балансируйте дрон сдвигом аккумулятора и проверяйте винты после каждой посадки.',
          },
        ],
      },
      es: {
        name: 'Carga útil',
        nameFull: 'Carga útil: cámara de acción',
        short: 'Aquello para lo que vuela el dron: cámara o sensor',
        overview:
          'La carga útil es todo lo que el dron transporta para cumplir su misión además de sus propios sistemas: cámara de acción, gimbal, cámara térmica o carga liberable. En un dron FPV suele ser una cámara compacta sobre la placa superior.',
        role:
          'La carga aumenta la masa y desplaza el centro de gravedad. Cada gramo extra pide más empuje y el desequilibrio exige más atención al piloto y al regulador. La sujeción debe ser firme: en las maniobras el dron soporta aceleraciones notables.',
        connections:
          'Se fija al chasis con soporte TPU, tornillos o correas. La cámara de acción suele ser autónoma y usar su propia batería; una carga con transmisión de datos se conecta a la controladora o a un canal de radio aparte.',
        specs: [
          { label: 'Tipo', value: 'cámara de acción o sensor' },
          { label: 'Fijación', value: 'TPU o tornillos' },
          { label: 'Alimentación', value: 'autónoma' },
          { label: 'Efecto', value: 'masa y centro de masas' },
        ],
        note:
          'Antes de volar, comprueba que la carga no toque las hélices ni tape la cámara FPV o las antenas GNSS.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La carga útil es aquello por lo que vuela el dron: una cámara para grabar la ruta, una cámara térmica o un paquete. En un FPV de cinco pulgadas suele ser una action cam sobre la placa superior, y su montaje decide si la imagen sale limpia o vibrada.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada gramo extra recorta margen de empuje, así que la capacidad de carga siempre es limitada. La masa arriba sube el centro de gravedad y vuelve el dron más pendular y sensible a las vibraciones. Un soporte rígido evita que las oscilaciones se amplifiquen y estropeen el vídeo.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'La imagen temblorosa o con «jello» aparece por un soporte flojo o una cámara suelta. Con exceso de carga el dron se vuelve perezoso, gasta antes la batería y sale peor de un picado. Errores: tapar la antena GNSS o la cámara FPV, o montar la cámara sin el ángulo adecuado y perder el horizonte al inclinarse.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige una cámara ligera y un soporte rígido con suficientes paredes o una jaula atornillada. Ajusta el ángulo de inclinación a tu estilo de vuelo. Equilibra el dron moviendo la batería y revisa los tornillos tras cada aterrizaje.',
          },
        ],
      },
    },
  },

  buzzer: {
    id: 'buzzer',
    icon: 'buzzer',
    color: '#d98b20',
    tag: 'маяк',
    anchor: [0.24, 0.54, -0.46],
    callout: { x: 81, y: 60, w: 184, from: 'left' },
    text: {
      ru: {
        name: 'Бузер и LED',
        nameFull: 'Бузер и светодиодная индикация',
        short: 'Звук и свет: найти дрон и видеть статус',
        overview:
          'Пьезо-бузер и светодиодная лента служат простой, но важной обратной связью. Бузер пищит по команде полётного контроллера, а светодиоды показывают состояние дрона и помогают заметить его в траве.',
        role:
          'По звуку дрон находят после падения, а писк предупреждает о низком заряде батареи. Светодиоды делают аппарат заметнее в сумерках и при съёмке с земли. Питаются они от низковольтной линии полётного контроллера.',
        connections:
          'Управляются с полётного контроллера: бузер через транзисторный ключ или встроенный драйвер, светодиоды через отдельный пин.',
        specs: [
          { label: 'Состав', value: 'бузер и светодиоды' },
          { label: 'Питание', value: 'низковольтная линия' },
          { label: 'Управление', value: 'пин полётного контроллера' },
          { label: 'Функция', value: 'поиск и индикация' },
        ],
        note:
          'Бузер потребляет заметный ток, поэтому его не подключают напрямую к слабому пину без ключевого транзистора. Настройте звуковой маяк в прошивке, чтобы найти дрон по писку.',
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Бузер и светодиоды служат страховкой дрона. После падения в высокую траву именно писк помогает его найти, а ночью свет показывает, где аппарат. Ещё они предупреждают о низком заряде, когда смотреть в OSD некогда.',
          },
          {
            title: 'Как это работает',
            text:
              'Полётный контроллер включает бузер отдельным пином, обычно через транзистор, потому что пьезоэлементу нужно больше тока, чем даёт пин. Адресные светодиоды вроде WS2812 соединяются в цепочку, и контроллер передаёт цвет и яркость по одному проводу. В Betaflight их настраивают как beeper и LED strip.',
          },
          {
            title: 'Что ломается и типичные ошибки',
            text:
              'Бузер пищит тихо или молчит, если пробит транзистор, плохой контакт или модель рассчитана на другое напряжение. Светодиоды не горят, когда цепочка подключена не с той стороны или нет общей земли. Бузер, подключённый напрямую к слабому пину, может сжечь порт контроллера.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите бузер и светодиоды под напряжение своей платы и ставьте первый светодиод ближе к контроллеру. Если на плате нет ключевого транзистора, впаяйте его. Включите звуковой маяк при низком заряде и проверяйте писк перед каждым вылетом.',
          },
        ],
      },
      es: {
        name: 'Zumbador y LED',
        nameFull: 'Zumbador y señalización LED',
        short: 'Sonido y luz: encontrar el dron y ver su estado',
        overview:
          'El zumbador piezoeléctrico y la tira LED son elementos sencillos pero importantes de realimentación. El zumbador suena por orden de la controladora, y los LED muestran el estado del dron y ayudan a verlo entre la hierba.',
        role:
          'El sonido permite localizar el dron tras una caída, y el pitido avisa de batería baja. Los LED hacen el aparato más visible al anochecer y en grabaciones desde tierra. Se alimentan de una línea de baja tensión de la controladora.',
        connections:
          'Se controlan desde la controladora: el zumbador mediante un transistor o un driver integrado, y los LED por un pin dedicado.',
        specs: [
          { label: 'Componentes', value: 'zumbador y LED' },
          { label: 'Alimentación', value: 'línea de baja tensión' },
          { label: 'Control', value: 'pin de la controladora' },
          { label: 'Función', value: 'búsqueda e indicación' },
        ],
        note:
          'El zumbador consume bastante corriente: no lo conectes directo a un pin débil sin transistor. Activa el faro sonoro en el firmware para encontrar el dron por sonido.',
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El zumbador y los LED son el seguro del dron. Tras una caída en hierba alta, el pitido es lo que permite encontrarlo; de noche, los LED muestran dónde está. También avisan de batería baja sin necesidad de mirar el OSD.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La controladora activa el zumbador con un pin, normalmente a través de un transistor, porque el piezo necesita más corriente de la que el pin puede dar. Los LED direccionables como el WS2812 van en cadena y la controladora manda color y brillo por un solo cable. En Betaflight se configuran como beeper y LED strip.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'El zumbador suena flojo o no suena si el transistor está quemado, hay mal contacto o el modelo es para otra tensión. Los LED no encienden si la cadena está al revés o falta masa común. Un zumbador conectado directo a un pin débil puede dañar el puerto de la controladora.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige zumbador y LED adecuados a la tensión de tu placa y coloca el primer LED cerca de la controladora. Si la placa no trae transistor, suéldalo. Activa el faro sonoro con batería baja y prueba el pitido antes de cada vuelo.',
          },
        ],
      },
    },
  },
};

export const PART_LIST: Part[] = PART_ORDER.map((id) => PARTS[id]);

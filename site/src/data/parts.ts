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
          'Рама — скелет квадрокоптера. У FPV-дронов её делают из углеволокна 3K: оно жёсткое, лёгкое и гасит часть вибраций. Конфигурация X означает, что четыре луча расходятся по диагоналям, а моторы стоят в углах квадрата.',
        role:
          'Рама удерживает моторы, электронику и аккумулятор, сохраняя их взаимное положение под нагрузкой. От её жёсткости зависит, насколько точно гироскоп чувствует движение дрона: вибрации от моторов и винтов — главный враг стабильности.',
        connections:
          'К лучам крепятся моторы; между нижней и верхней пластинами на стойках стоит «стек» — ESC и полётный контроллер. Сверху на ремнях — аккумулятор, спереди в клетке — FPV-камера.',
        specs: [
          { label: 'Колёсная база', value: '220–240 мм' },
          { label: 'Материал', value: 'карбон 3K' },
          { label: 'Толщина лучей', value: '5–6 мм' },
          { label: 'Масса рамы', value: '80–130 г' },
        ],
        note:
          'Трещины в карбоне появляются у моторов и стоек. Осматривайте лучи и крепёж перед каждым полётом: треснувший луч ломается в воздухе.',
      },
      es: {
        name: 'Chasis',
        nameFull: 'Chasis estructural',
        short: 'Estructura que sostiene todo y fija la geometría',
        overview:
          'El chasis es el esqueleto del cuadricóptero. En los drones FPV se fabrica en fibra de carbono 3K: rígida, ligera y capaz de amortiguar parte de las vibraciones. La configuración X hace que los cuatro brazos salgan en diagonal y los motores queden en las esquinas de un cuadrado.',
        role:
          'El chasis sostiene motores, electrónica y batería, manteniendo su posición relativa bajo carga. De su rigidez depende la precisión con la que el giróscopo percibe el movimiento: las vibraciones de motores y hélices son el principal enemigo de la estabilidad.',
        connections:
          'En los brazos van los motores; entre las placas inferior y superior, sobre separadores, se apila el ESC y la controladora de vuelo. Arriba, con correas, la batería; delante, en su caja, la cámara FPV.',
        specs: [
          { label: 'Distancia entre motores', value: '220–240 mm' },
          { label: 'Material', value: 'carbono 3K' },
          { label: 'Grosor de brazos', value: '5–6 mm' },
          { label: 'Peso del chasis', value: '80–130 g' },
        ],
        note:
          'Las grietas en el carbono aparecen junto a motores y separadores. Revisa brazos y tornillería antes de cada vuelo: un brazo agrietado se rompe en el aire.',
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
          'На квадрокоптере четыре бесколлекторных мотора-аутраннера. У них нет щёток: обмотки статора неподвижны, а колокол с постоянными магнитами вращается снаружи. Поочерёдную подачу тока на обмотки выполняет ESC.',
        role:
          'Мотор раскручивает винт. Ключевая характеристика — KV: сколько оборотов в минуту мотор даёт на 1 В без нагрузки. Мотор 1900 KV на 6S (22,2 В) теоретически развивает около 42 000 об/мин, под нагрузкой — заметно меньше.',
        connections:
          'Питание приходит от ESC по трём фазным проводам. Направление вращения меняют перестановкой любых двух проводов.',
        specs: [
          { label: 'Размер статора', value: '2207' },
          { label: 'KV (на 6S)', value: '1750–1950' },
          { label: 'Рабочий ток', value: 'до 30–40 А' },
          { label: 'Тяга с винтом 5″', value: '1,0–1,5 кг' },
        ],
        note:
          'Перегрев мотора — обычно следствие перегрузки винтом или изношенного подшипника. Не трогайте колокол сразу после полёта: он горячий.',
      },
      es: {
        name: 'Motor',
        nameFull: 'Motor brushless',
        short: 'Convierte electricidad en par y empuje',
        overview:
          'El cuadricóptero lleva cuatro motores brushless de rotor externo (outrunner). No tienen escobillas: los devanados del estátor están fijos y la campana con imanes gira por fuera. El ESC se encarga de conmutar la corriente por las fases.',
        role:
          'El motor hace girar la hélice. Su dato clave es el KV: vueltas por minuto por cada voltio sin carga. Un motor de 1900 KV a 6S (22,2 V) giraría teóricamente a unas 42 000 rpm; con carga, bastante menos.',
        connections:
          'Recibe alimentación del ESC por tres cables de fase. El sentido de giro se invierte intercambiando dos cables cualesquiera.',
        specs: [
          { label: 'Tamaño de estátor', value: '2207' },
          { label: 'KV (a 6S)', value: '1750–1950' },
          { label: 'Corriente de trabajo', value: 'hasta 30–40 A' },
          { label: 'Empuje con hélice 5″', value: '1,0–1,5 kg' },
        ],
        note:
          'Un motor que se calienta suele estar sobrecargado por la hélice o tener un rodamiento gastado. No toques la campana al aterrizar: quema.',
      },
    },
  },

  prop: {
    id: 'prop',
    icon: 'prop',
    color: '#157f7d',
    tag: '5.1″ × 3 пары',
    anchor: [-0.66, 0.46, 0.56],
    callout: { x: 1, y: 3, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Винт',
        nameFull: 'Воздушный винт',
        short: 'Отбрасывает воздух вниз — дрон получает тягу вверх',
        overview:
          'Воздушный винт — маленькое крыло, закрученное вокруг ступицы. Вращаясь, он создаёт разницу давлений и отбрасывает поток воздуха вниз; по третьему закону Ньютона дрон получает тягу вверх.',
        role:
          'Характер винта задают диаметр (5 дюймов, ≈12,7 см) и шаг — расстояние, которое винт «прошёл бы» за оборот в идеале (3,5–4,3″). Трёхлопастные винты дают больше тяги и отзывчивости, но расходуют больше энергии.',
        connections:
          'Крепится гайкой на валу мотора. Диагонально противоположные винты вращаются в одну сторону и имеют одинаковый шаг: пара CW (по часовой) и пара CCW (против часовой) компенсируют реактивный момент.',
        specs: [
          { label: 'Диаметр', value: '5,1″' },
          { label: 'Шаг', value: '3,5–4,3″' },
          { label: 'Лопастей', value: '3' },
          { label: 'Направление', value: 'CW / CCW парами' },
        ],
        note:
          'Перепутанный винт — частая ошибка новичка: дрон не взлетит или опрокинется. Берегите пальцы: на рабочих оборотах лопасти опасны.',
      },
      es: {
        name: 'Hélice',
        nameFull: 'Hélice de paso fijo',
        short: 'Empuja el aire hacia abajo y el dron sube',
        overview:
          'La hélice es un ala pequeña retorcida alrededor del buje. Al girar crea una diferencia de presión y lanza el aire hacia abajo; por la tercera ley de Newton el dron recibe un empuje hacia arriba.',
        role:
          'Su carácter lo definen el diámetro (5 pulgadas, ≈12,7 cm) y el paso: cuánto «avanzaría» en una vuelta ideal (3,5–4,3″). Las hélices de tres palas dan más empuje y respuesta, a cambio de consumir más energía.',
        connections:
          'Se fija con una tuerca al eje del motor. Las hélices diagonalmente opuestas giran en el mismo sentido y comparten paso: una pareja CW (horario) y otra CCW (antihorario) compensan el par reactivo.',
        specs: [
          { label: 'Diámetro', value: '5,1″' },
          { label: 'Paso', value: '3,5–4,3″' },
          { label: 'Palas', value: '3' },
          { label: 'Sentido', value: 'parejas CW / CCW' },
        ],
        note:
          'Montar una hélice invertida es un error típico: el dron no despega o vuelca. Cuidado con los dedos: a régimen de vuelo las palas cortan.',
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
          'Аккумулятор — самый тяжёлый и энергоёмкий элемент. В FPV-дронах используют литий-полимерные (LiPo) батареи из последовательных ячеек: 6S — это шесть банок по 3,7 В: 22,2 В номинала и 25,2 В при полном заряде.',
        role:
          'Ёмкость (например, 1300 мА·ч) задаёт запас энергии, а токоотдача (C-рейтинг, 100C и выше) — какой ток батарея отдаёт без просадки напряжения. Масса батареи — главный компромисс между временем полёта и управляемостью.',
        connections:
          'Через разъём XT60 питание идёт на ESC 4-в-1, от него — на моторы, а через BEC — на полётный контроллер, камеру и VTX.',
        specs: [
          { label: 'Конфигурация', value: '6S · 22,2 В ном.' },
          { label: 'Максимум', value: '25,2 В (4,2 В/яч.)' },
          { label: 'Ёмкость', value: '1300 мА·ч' },
          { label: 'Токоотдача', value: '100C+' },
        ],
        note:
          'LiPo пожароопасен: нельзя разряжать ниже ~3,3–3,5 В на ячейку, заряжать повреждённую батарею, оставлять её на солнце или хранить полностью заряженной. Зарядка — в огнестойком мешке и под присмотром. Хранить при 3,8 В на ячейку.',
      },
      es: {
        name: 'Batería',
        nameFull: 'Batería de polímero de litio (LiPo)',
        short: 'Energía para motores y toda la electrónica',
        overview:
          'La batería es el elemento más pesado y con más energía. Los drones FPV usan baterías LiPo de celdas en serie: 6S son seis celdas de 3,7 V, es decir, 22,2 V nominales y 25,2 V con carga completa.',
        role:
          'La capacidad (por ejemplo, 1300 mAh) marca la energía disponible; la tasa de descarga (100C o más) indica cuánta corriente puede entregar sin que caiga la tensión. El peso de la batería es el gran compromiso entre autonomía y agilidad.',
        connections:
          'A través del conector XT60 alimenta el ESC 4 en 1; de ahí va a los motores y, mediante el BEC, a la controladora de vuelo, cámara y VTX.',
        specs: [
          { label: 'Configuración', value: '6S · 22,2 V nom.' },
          { label: 'Máximo', value: '25,2 V (4,2 V/celda)' },
          { label: 'Capacidad', value: '1300 mAh' },
          { label: 'Descarga', value: '100C+' },
        ],
        note:
          'Las LiPo son inflamables: no las descargues por debajo de ~3,3–3,5 V por celda, no cargues una batería dañada, no las dejes al sol ni guardes una carga completa. Carga siempre en bolsa ignífuga y vigilada. Guarda a 3,8 V por celda.',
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
          'Бесколлекторному мотору нужно поочерёдно подавать ток на три обмотки. Этим занимается электронный регулятор оборотов (Electronic Speed Controller). На квадрокоптерах обычно ставят плату «4 в 1», объединяющую четыре регулятора на одной плате.',
        role:
          'ESC принимает цифровую команду от полётного контроллера (DShot, Oneshot и др.) и с высокой частотой переключает фазы. Чем выше частота и удачнее прошивка, тем плавнее и отзывчивее отклик моторов.',
        connections:
          'Вход: питание от аккумулятора и сигнал от полётного контроллера. Выход: три фазы на каждый из четырёх моторов.',
        specs: [
          { label: 'Ток на канал', value: '45–60 А' },
          { label: 'Питание', value: '6S' },
          { label: 'Протокол', value: 'DShot600 / 1200' },
          { label: 'Прошивка', value: 'BLHeli_32 / AM32' },
        ],
        note:
          'ESC греется — это нормально. Дым, запах горелого или вздутый конденсатор требуют немедленной замены. Входной конденсатор гасит выбросы напряжения.',
      },
      es: {
        name: 'ESC',
        nameFull: 'Reguladores de velocidad (ESC)',
        short: 'Conmuta la corriente en las fases del motor por orden de la FC',
        overview:
          'Un motor brushless necesita corriente alterna en sus tres devanados. De eso se encarga el regulador electrónico de velocidad (Electronic Speed Controller). En cuadricópteros se usa una placa «4 en 1» con cuatro reguladores en un solo circuito.',
        role:
          'El ESC recibe la orden digital de la controladora de vuelo (DShot, Oneshot, etc.) y conmuta las fases a gran frecuencia. A mayor frecuencia y mejor firmware, más suave y reactiva es la respuesta.',
        connections:
          'Entrada: alimentación de la batería y señal de la controladora. Salida: tres fases a cada uno de los cuatro motores.',
        specs: [
          { label: 'Corriente por canal', value: '45–60 A' },
          { label: 'Alimentación', value: '6S' },
          { label: 'Protocolo', value: 'DShot600 / 1200' },
          { label: 'Firmware', value: 'BLHeli_32 / AM32' },
        ],
        note:
          'Que el ESC se caliente es normal. Humo, olor a quemado o un condensador hinchado exigen sustituirlo. El condensador de entrada absorbe picos de tensión.',
      },
    },
  },

  fc: {
    id: 'fc',
    icon: 'fc',
    color: '#157f7d',
    tag: 'PID · 6 осей',
    anchor: [0, 0.34, 0.02],
    callout: { x: 23, y: 2, w: 196, from: 'bottom' },
    text: {
      ru: {
        name: 'Полётный контроллер',
        nameFull: 'Полётный контроллер (FC)',
        short: 'Мозг дрона: читает датчики и стабилизирует аппарат',
        overview:
          'Полётный контроллер (Flight Controller, FC) — плата с микроконтроллером и инерциальным измерительным модулем (IMU). Именно он делает квадрокоптер устойчивым: без него это была бы неуправляемая платформа.',
        role:
          'IMU измеряет угловую скорость (гироскоп) и ускорение (акселерометр) сотни и тысячи раз в секунду. Контроллер сравнивает желаемое положение с фактическим и через ПИД-регулятор распределяет мощность между моторами.',
        connections:
          'Получает команды приёмника (CRSF/SBUS), данные IMU, барометра и GNSS; отправляет команды ESC по DShot; отдаёт телеметрию и OSD на VTX.',
        specs: [
          { label: 'Микроконтроллер', value: 'STM32 F405 / F7 / H7' },
          { label: 'IMU', value: '6 осей (ICM-42688, BMI270)' },
          { label: 'Частота PID-цикла', value: '4–8 кГц' },
          { label: 'Прошивки', value: 'Betaflight, INAV, ArduPilot, PX4' },
        ],
        note:
          'Настройки меняют только с выключенных винтов: ошибка в миксе или направлении мотора на столе опасна для рук. Плату защищают от влаги и перегрева.',
      },
      es: {
        name: 'Controladora de vuelo',
        nameFull: 'Controladora de vuelo (FC)',
        short: 'El cerebro: lee sensores y estabiliza el dron',
        overview:
          'La controladora de vuelo (Flight Controller, FC) es una placa con microcontrolador y una unidad de medida inercial (IMU). Gracias a ella el cuadricóptero es estable; sin ella sería una plataforma ingobernable.',
        role:
          'La IMU mide la velocidad angular (giróscopo) y la aceleración (acelerómetro) cientos o miles de veces por segundo. La controladora compara la actitud deseada con la real y, mediante un PID, reparte la potencia entre los motores.',
        connections:
          'Recibe órdenes del receptor (CRSF/SBUS), datos de la IMU, barómetro y GNSS; manda consignas al ESC por DShot; envía telemetría y OSD al VTX.',
        specs: [
          { label: 'Microcontrolador', value: 'STM32 F405 / F7 / H7' },
          { label: 'IMU', value: '6 ejes (ICM-42688, BMI270)' },
          { label: 'Bucle PID', value: '4–8 kHz' },
          { label: 'Firmware', value: 'Betaflight, INAV, ArduPilot, PX4' },
        ],
        note:
          'Configura siempre sin hélices: un error de mezcla o de sentido de giro en la mesa es peligroso para las manos. Protege la placa de humedad y calor.',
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
        short: 'Глаза пилота: низкая задержка важнее 4K',
        overview:
          'FPV-камера передаёт картинку с борта пилоту в очки или на экран. Ключевое требование — минимальная задержка (единицы–десятки миллисекунд), чтобы управлять дроном в реальном времени.',
        role:
          'Объектив с большим углом обзора (2,1 мм ≈150°) и матрица формируют изображение, поверх которого накладывается OSD: напряжение, ток, время. Разрешение аналоговых камер — обычно 1200 TVL; цифровые системы дают HD-картинку.',
        connections:
          'Камера → VTX (видеопередатчик) → антенна → очки пилота. Питание — от платы или VTX, обычно 5–9 В.',
        specs: [
          { label: 'Сенсор', value: 'CMOS, ~1200 TVL' },
          { label: 'Объектив', value: '2,1–2,5 мм, 150–160°' },
          { label: 'Задержка', value: '10–30 мс' },
          { label: 'Телеметрия', value: 'OSD' },
        ],
        note:
          'Камера не стабилизирует дрон — она только показывает мир. Для плавной съёмки нужен отдельный подвес (гимбал) или цифровая стабилизация.',
      },
      es: {
        name: 'Cámara FPV',
        nameFull: 'Cámara FPV',
        short: 'Los ojos del piloto: la latencia importa más que el 4K',
        overview:
          'La cámara FPV envía imagen desde el dron a las gafas o pantalla del piloto. Su requisito clave es una latencia mínima (unidades o decenas de milisegundos) para pilotar en tiempo real.',
        role:
          'Un objetivo de gran angular (2,1 mm ≈150°) y el sensor forman la imagen, sobre la que se superpone el OSD: tensión, corriente, tiempo. La resolución típica de las cámaras analógicas es 1200 TVL; las digitales ofrecen HD.',
        connections:
          'Cámara → VTX → antena → gafas del piloto. Se alimenta desde la placa o el VTX, normalmente a 5–9 V.',
        specs: [
          { label: 'Sensor', value: 'CMOS, ~1200 TVL' },
          { label: 'Objetivo', value: '2,1–2,5 mm, 150–160°' },
          { label: 'Latencia', value: '10–30 ms' },
          { label: 'Telemetría', value: 'OSD' },
        ],
        note:
          'La cámara no estabiliza el dron: solo muestra el mundo. Para grabaciones suaves hace falta un gimbal o estabilización digital.',
      },
    },
  },

  vtx: {
    id: 'vtx',
    icon: 'vtx',
    color: '#157f7d',
    tag: '5.8 ГГц',
    anchor: [0, 0.86, -0.95],
    callout: { x: 1, y: 46, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'VTX и антенна',
        nameFull: 'Видеопередатчик и антенна',
        short: 'Отправляет видео на землю по каналу 5,8 ГГц',
        overview:
          'Видеопередатчик (Video Transmitter, VTX) отправляет аналоговый или цифровой видеосигнал с камеры на землю. На любительских дронах он работает в диапазоне 5,8 ГГц: он свободен от помех, но плохо проходит сквозь препятствия.',
        role:
          'Мощность (25–1000 мВт) выбирают из баланса «дальность — нагрев — помехи другим». Круговая поляризация антенн (lollipop) снижает влияние отражений. Со штатной антенной сигнал идёт на сотни метров, с направленной — на десятки километров.',
        connections:
          'Вход: видео с камеры, OSD от полётного контроллера, питание. Выход: антенна SMA / u.FL. На земле — видеоприёмник в очках или мониторе.',
        specs: [
          { label: 'Диапазон', value: '5,8 ГГц' },
          { label: 'Мощность', value: '25–1000 мВт' },
          { label: 'Поляризация', value: 'RHCP / LHCP' },
          { label: 'Видео', value: 'аналог или цифровое HD' },
        ],
        note:
          'Не включайте VTX без антенны: отражённая мощность быстро выводит передатчик из строя и перегревает его. Проверяйте канал и мощность до старта.',
      },
      es: {
        name: 'VTX y antena',
        nameFull: 'Videotransmisor y antena',
        short: 'Envía el vídeo a tierra por 5,8 GHz',
        overview:
          'El videotransmisor (Video Transmitter, VTX) manda la señal de vídeo, analógica o digital, desde la cámara a tierra. En drones de aficionado trabaja en 5,8 GHz: banda poco ruidosa, pero que atraviesa mal los obstáculos.',
        role:
          'La potencia (25–1000 mW) se elige equilibrando alcance, calor y molestias a otros. La polarización circular (lollipop) reduce los reflejos. Con antena de serie el alcance es de cientos de metros; con antena direccional, de decenas de kilómetros.',
        connections:
          'Entrada: vídeo de la cámara, OSD de la controladora y alimentación. Salida: antena SMA / u.FL. En tierra, un receptor de vídeo en las gafas o monitor.',
        specs: [
          { label: 'Banda', value: '5,8 GHz' },
          { label: 'Potencia', value: '25–1000 mW' },
          { label: 'Polarización', value: 'RHCP / LHCP' },
          { label: 'Vídeo', value: 'analógico o HD digital' },
        ],
        note:
          'No enciendas el VTX sin antena: la potencia reflejada lo daña y lo sobrecalienta. Comprueba canal y potencia antes de despegar.',
      },
    },
  },

  receiver: {
    id: 'receiver',
    icon: 'receiver',
    color: '#157f7d',
    tag: '2.4 ГГц',
    anchor: [-0.5, 0.31, -0.62],
    callout: { x: 2, y: 63, w: 188, from: 'right' },
    text: {
      ru: {
        name: 'Приёмник',
        nameFull: 'Приёмник радиосигнала (RX)',
        short: 'Ловит команды с пульта и запускает failsafe',
        overview:
          'Приёмник (RX) — приёмная часть радиоканала управления. Он ловит сигнал с наземного пульта на 2,4 ГГц (или 868/915 МГц) и превращает его в понятные полётному контроллеру команды.',
        role:
          'Современные протоколы (ExpressLRS, Crossfire) передают стики по цифровому каналу с высокой частотой обновления (до 500–1000 Гц) и двусторонней телеметрией. При потере связи приёмник переводит контроллер в заранее заданный failsafe: сброс газа или возврат домой.',
        connections:
          'Пульт → радиоканал → приёмник → UART полётного контроллера (CRSF / SBUS). Антенны разносят под прямым углом, чтобы не было «слепых» положений.',
        specs: [
          { label: 'Диапазон', value: '2,4 ГГц / 868–915 МГц' },
          { label: 'Протокол', value: 'CRSF / SBUS' },
          { label: 'Частота пакетов', value: '50–1000 Гц' },
          { label: 'Функции', value: 'телеметрия, failsafe' },
        ],
        note:
          'Настройте failsafe до первого взлёта и проверьте его на земле без винтов: при пропадании сигнала дрон не должен «улетать».',
      },
      es: {
        name: 'Receptor',
        nameFull: 'Receptor de radio (RX)',
        short: 'Recibe órdenes del mando y activa el failsafe',
        overview:
          'El receptor (RX) es la parte receptora del enlace de control. Capta la señal del mando emisora en 2,4 GHz (o 868/915 MHz) y la convierte en órdenes que entiende la controladora de vuelo.',
        role:
          'Los protocolos actuales (ExpressLRS, Crossfire) envían los sticks por canal digital con alta tasa de refresco (hasta 500–1000 Hz) y telemetría bidireccional. Si se pierde el enlace, el receptor pone a la controladora en el failsafe configurado: corte de gas o regreso a casa.',
        connections:
          'Mando → radioenlace → receptor → UART de la controladora (CRSF / SBUS). Las antenas se colocan en ángulo recto para evitar zonas ciegas.',
        specs: [
          { label: 'Banda', value: '2,4 GHz / 868–915 MHz' },
          { label: 'Protocolo', value: 'CRSF / SBUS' },
          { label: 'Tasa de paquetes', value: '50–1000 Hz' },
          { label: 'Funciones', value: 'telemetría, failsafe' },
        ],
        note:
          'Configura y prueba el failsafe antes del primer despegue, en el suelo y sin hélices: si se pierde la señal, el dron no debe «escaparse».',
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
          'GNSS-модуль (GPS + ГЛОНАСС + Galileo + BeiDou) определяет координаты и скорость по сигналам спутников. В него часто встроен магнитометр-компас, измеряющий курс по магнитному полю Земли.',
        role:
          'Сам по себе GNSS не стабилизирует дрон — для равновесия хватает IMU. Он нужен для навигации: удержания точки, возврата домой, режима «спасатель» и записи трека. Точность — единицы метров, обновление 5–10 Гц.',
        connections:
          'Подключается по UART к полётному контроллеру, компас — по I²C. Антенна должна смотреть в небо, а модуль — стоять на мачте подальше от силовых проводов и VTX.',
        specs: [
          { label: 'Системы', value: 'GPS, ГЛОНАСС, Galileo, BeiDou' },
          { label: 'Обновление', value: '5–10 Гц' },
          { label: 'Точность', value: '±1,5–3 м' },
          { label: 'Компас', value: 'QMC5883 / IST8310' },
        ],
        note:
          'Спутники плохо ловятся в помещении и плотной застройке. Несколько минут «холодного старта» под открытым небом — норма, а не поломка.',
      },
      es: {
        name: 'Módulo GNSS',
        nameFull: 'Módulo GNSS con brújula',
        short: 'Posición y rumbo para el regreso a casa',
        overview:
          'El módulo GNSS (GPS + GLONASS + Galileo + BeiDou) calcula posición y velocidad a partir de satélites. Suele incorporar un magnetómetro-brújula que mide el rumbo gracias al campo magnético terrestre.',
        role:
          'El GNSS no estabiliza el dron por sí solo: para el equilibrio basta la IMU. Sirve para navegar: mantener posición, regresar a casa, modo rescate y registrar la ruta. Precisión de unos metros y refresco de 5–10 Hz.',
        connections:
          'Se conecta por UART a la controladora; la brújula por I²C. La antena debe mirar al cielo y el módulo ir en un mástil, lejos de cables de potencia y del VTX.',
        specs: [
          { label: 'Sistemas', value: 'GPS, GLONASS, Galileo, BeiDou' },
          { label: 'Refresco', value: '5–10 Hz' },
          { label: 'Precisión', value: '±1,5–3 m' },
          { label: 'Brújula', value: 'QMC5883 / IST8310' },
        ],
        note:
          'Los satélites se captan mal en interiores y zonas densas. Unos minutos de arranque en frío a cielo abierto son normales, no una avería.',
      },
    },
  },

  payload: {
    id: 'payload',
    icon: 'payload',
    color: '#d98b20',
    tag: '4K · 120–160 г',
    anchor: [0, 0.78, 0.74],
    callout: { x: 80, y: 26, w: 186, from: 'left' },
    text: {
      ru: {
        name: 'Полезная нагрузка',
        nameFull: 'Полезная нагрузка: экшн-камера',
        short: 'То, ради чего летит дрон: камера или датчик',
        overview:
          'Полезная нагрузка — всё, что дрон несёт для выполнения задачи помимо собственных систем: экшн-камера, гимбал, тепловизор, мультиспектральный сенсор или сбрасываемый груз. На FPV-дроне это обычно компактная камера на верхней пластине.',
        role:
          'Нагрузка увеличивает массу и смещает центр тяжести. Каждый лишний грамм требует больше тяги, а смещение массы — коррекции PID и внимания пилота. Крепление должно быть надёжным: на 6S-дроне перегрузки в манёврах значительны.',
        connections:
          'Механически крепится к раме (TPU-держатель, винты, ремни). Экшн-камера автономна и питается от своего аккумулятора; нагрузка с передачей данных подключается к FC или отдельному радиоканалу.',
        specs: [
          { label: 'Тип', value: 'экшн-камера 4K' },
          { label: 'Масса', value: '120–160 г' },
          { label: 'Крепление', value: 'TPU / винты' },
          { label: 'Питание', value: 'автономное' },
        ],
        note:
          'Перед полётом проверьте, что нагрузка не задевает винты и не перекрывает обзор FPV-камере и антеннам GNSS.',
      },
      es: {
        name: 'Carga útil',
        nameFull: 'Carga útil: cámara de acción',
        short: 'Aquello para lo que vuela el dron: cámara o sensor',
        overview:
          'La carga útil es todo lo que el dron transporta para cumplir su misión además de sus propios sistemas: cámara de acción, gimbal, cámara térmica, sensor multiespectral o carga liberable. En un dron FPV suele ser una cámara compacta sobre la placa superior.',
        role:
          'La carga aumenta la masa y desplaza el centro de gravedad. Cada gramo extra pide más empuje, y el desequilibrio exige corregir el PID y más atención del piloto. La sujeción debe ser firme: en un dron 6S las aceleraciones son notables.',
        connections:
          'Se fija al chasis (soporte TPU, tornillos, correas). La cámara de acción es autónoma y usa su propia batería; una carga con transmisión de datos se conecta a la FC o a un canal de radio aparte.',
        specs: [
          { label: 'Tipo', value: 'cámara de acción 4K' },
          { label: 'Peso', value: '120–160 g' },
          { label: 'Fijación', value: 'TPU / tornillos' },
          { label: 'Alimentación', value: 'autónoma' },
        ],
        note:
          'Antes de volar, comprueba que la carga no toque las hélices ni tape la cámara FPV o las antenas GNSS.',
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
          'Пьезо-бузер и светодиодные ленты — простые, но важные элементы обратной связи. Бузер пищит по команде полётного контроллера, а светодиоды показывают состояние дрона и помогают заметить его в траве.',
        role:
          'По звуку дрон находят после падения, а сигнал «бип-бип» предупреждает о низком напряжении батареи. LED-ленты делают модель заметнее в сумерках и при съёмке с земли; на FPV-дронах их запитывают от 5 В.',
        connections:
          'Управляются с полётного контроллера: бузер — через транзисторный ключ или встроенный драйвер, светодиоды — через пин LED.',
        specs: [
          { label: 'Бузер', value: '5 В, ~85 дБ' },
          { label: 'Светодиоды', value: 'WS2812, 5 В' },
          { label: 'Управление', value: 'с полётного контроллера' },
          { label: 'Функция', value: 'индикация и поиск' },
        ],
        note:
          'Бузер потребляет заметный ток: не подключайте его напрямую к слабому пину без ключа. Настройте «маяк» в прошивке, чтобы найти дрон по звуку.',
      },
      es: {
        name: 'Zumbador y LED',
        nameFull: 'Zumbador y señalización LED',
        short: 'Sonido y luz: encontrar el dron y ver su estado',
        overview:
          'El zumbador piezoeléctrico y las tiras LED son elementos sencillos pero importantes de realimentación. El zumbador suena por orden de la controladora y los LED muestran el estado del dron y ayudan a verlo entre la hierba.',
        role:
          'El sonido permite localizar el dron tras una caída y el pitido avisa de batería baja. Las tiras LED hacen la aeronave más visible al anochecer y en grabaciones desde tierra; en drones FPV se alimentan a 5 V.',
        connections:
          'Se controlan desde la controladora de vuelo: el zumbador mediante un transistor o driver integrado, los LED por un pin LED.',
        specs: [
          { label: 'Zumbador', value: '5 V, ~85 dB' },
          { label: 'LED', value: 'WS2812, 5 V' },
          { label: 'Control', value: 'desde la controladora' },
          { label: 'Función', value: 'indicación y búsqueda' },
        ],
        note:
          'El zumbador consume bastante corriente: no lo conectes directo a un pin débil sin transistor. Activa el «faro sonoro» en el firmware para encontrar el dron por sonido.',
      },
    },
  },
};

export const PART_LIST: Part[] = PART_ORDER.map((id) => PARTS[id]);

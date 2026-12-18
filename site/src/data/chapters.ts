import type { Chapter, ChapterText } from './types';

const kicker = (n: string, ru: string, es: string) => ({
  ru: `Раздел ${n} · ${ru}`,
  es: `Sección ${n} · ${es}`,
});

function chapter(
  id: string,
  num: string,
  icon: string,
  color: string,
  parts: Chapter['parts'],
  preset: Chapter['preset'],
  kick: [string, string],
  text: Record<'ru' | 'es', Omit<ChapterText, 'kicker'>>,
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
      es: { ...text.es, kicker: kicker(num, kick[0], kick[1]).es },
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
    ['Обзор', 'Visión general'],
    {
      ru: {
        title: 'Знакомство с дроном',
        lead:
          'Квадрокоптер это не просто «летающая камера», а система из четырёх моторов, электроники и антенн. Разберитесь, из чего она собрана, прежде чем говорить о полёте.',
        body: [
          'Перед вами FPV-квадрокоптер класса 5″ в конфигурации X: четыре луча, моторы в углах, электроника в центре. Это компактная машина для съёмки и скоростных полётов.',
          'Каждая пара «мотор и винт» создаёт вертикальную тягу. Вместе четыре винта дают запас тяги в несколько раз больше веса аппарата, поэтому дрон не только висит в воздухе, но и резко маневрирует. Наклоняя корпус, контроллер превращает часть тяги в горизонтальную скорость.',
          'Дрон живёт за счёт двух цепочек: энергия идёт от аккумулятора через ESC к моторам, а управление проходит от пульта через приёмник и полётный контроллер к тем же ESC. Нажимая на детали, вы увидите их роль в обеих цепочках.',
        ],
        points: [
          'Четыре мотора и четыре винта в конфигурации X',
          'Запас тяги в несколько раз больше веса',
          'Две цепочки: энергия и управление',
        ],
        facts: [
          { label: 'Класс', value: '5″ FPV' },
          { label: 'Компоновка', value: 'X' },
          { label: 'Моторы', value: '4 бесколлекторных' },
          { label: 'Питание', value: 'LiPo 6S' },
        ],
      },
      es: {
        title: 'Conoce el dron',
        lead:
          'Un cuadricóptero no es solo una «cámara voladora», sino un sistema de cuatro motores, electrónica y antenas. Entiende de qué está hecho antes de hablar de vuelo.',
        body: [
          'Tienes delante un cuadricóptero FPV de clase 5″ en configuración X: cuatro brazos, motores en las esquinas y la electrónica en el centro. Es una máquina compacta para grabación y vuelo rápido.',
          'Cada par de motor y hélice genera empuje vertical. Las cuatro hélices juntas dan un margen de empuje varias veces mayor que el peso del aparato, así que el dron no solo se sostiene, también maniobra con violencia. Al inclinar el cuerpo, la controladora convierte parte del empuje en velocidad horizontal.',
          'El dron funciona gracias a dos cadenas: la energía va de la batería por el ESC hasta los motores, y el control va del mando por el receptor y la controladora hasta esos mismos ESC. Pulsa las piezas y verás su papel en ambas cadenas.',
        ],
        points: [
          'Cuatro motores y cuatro hélices en configuración X',
          'Margen de empuje varias veces mayor que el peso',
          'Dos cadenas: energía y control',
        ],
        facts: [
          { label: 'Clase', value: '5″ FPV' },
          { label: 'Configuración', value: 'X' },
          { label: 'Motores', value: '4 brushless' },
          { label: 'Alimentación', value: 'LiPo 6S' },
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
    ['Рама', 'Chasis'],
    {
      ru: {
        title: 'Рама и компоновка',
        lead:
          'Рама задаёт геометрию аппарата: от неё зависит, где окажется центр масс, как дрон поведёт себя в манёвре и где разместятся электроника с аккумулятором.',
        body: [
          'Лучи из углеволокна расходятся от центра, и моторы оказываются в углах квадрата. Схема X симметрична и компактна, а винты при ней не мешают друг другу.',
          'Между нижней и верхней пластинами на стойках стоит «стек»: ESC 4-в-1 и полётный контроллер. Сверху на ремнях закреплён аккумулятор, спереди в защитной клетке стоит FPV-камера, сзади вынесена мачта GNSS.',
          'Центр тяжести должен совпадать с геометрическим центром. Иначе контроллеру приходится постоянно компенсировать перекос, а моторы нагружаются неравномерно. Раскройте сцену ползунком «Разнести» на панели видов или включите разнесённый вид.',
        ],
        points: [
          'Углеволокно: жёсткость, малый вес, гашение вибраций',
          'X-схема: моторы в углах квадрата',
          'Аккумулятор и полезная нагрузка смещают центр масс',
        ],
        facts: [
          { label: 'Компоновка', value: 'X-рама' },
          { label: 'Материал', value: 'углеволокно' },
          { label: 'Основа', value: 'жёсткость и лёгкость' },
          { label: 'Баланс', value: 'центр масс по центру' },
        ],
      },
      es: {
        title: 'Chasis y disposición',
        lead:
          'El chasis define la geometría del aparato: de él dependen el centro de masas, el comportamiento en una maniobra y el sitio para la electrónica y la batería.',
        body: [
          'Los brazos de fibra de carbono salen del centro y los motores quedan en las esquinas de un cuadrado. La configuración X es simétrica y compacta, y evita que las hélices interfieran entre sí.',
          'Entre la placa inferior y la superior, sobre separadores, va la «torre»: ESC 4 en 1 y controladora de vuelo. Arriba, la batería sujeta con correas; delante, la cámara FPV en su caja; detrás, el mástil GNSS.',
          'El centro de gravedad debe coincidir con el centro geométrico. Si no, la controladora compensa continuamente el desequilibrio y los motores trabajan de forma desigual. Abre la escena con el control «Despiezar» o activa la vista despiezada.',
        ],
        points: [
          'Carbono: rigidez, poco peso, amortiguación de vibraciones',
          'Configuración X: motores en las esquinas',
          'Batería y carga útil desplazan el centro de masas',
        ],
        facts: [
          { label: 'Configuración', value: 'chasis en X' },
          { label: 'Material', value: 'fibra de carbono' },
          { label: 'Base', value: 'rigidez y ligereza' },
          { label: 'Equilibrio', value: 'centro de masas centrado' },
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
    ['Силовая установка', 'Planta motriz'],
    {
      ru: {
        title: 'Силовая установка',
        lead: 'Электричество превращается в тягу в четыре шага: аккумулятор, ESC, мотор и винт.',
        body: [
          'Аккумулятор 6S питает ESC 4-в-1. Регулятор поочерёдно подаёт ток на обмотки каждого мотора, и тот вращается. Чем выше напряжение и KV, тем быстрее крутится мотор, а винт превращает вращение в поток воздуха вниз, и дрон отталкивается вверх.',
          'Запас тяги у FPV-дрона большой: суммарная тяга винтов в несколько раз превышает вес аппарата. Поэтому дрон виснет уже на среднем газе, а остальная мощность остаётся резервом для резких манёвров.',
          'Диагональные моторы вращаются в одну сторону. Пары винтов прямого и обратного вращения компенсируют реактивный момент, иначе корпус раскручивался бы в сторону, противоположную винтам.',
        ],
        points: [
          'Цепочка: аккумулятор, ESC, мотор, винт',
          'KV показывает обороты на вольт',
          'Пары CW и CCW гасят реактивный момент',
        ],
        facts: [
          { label: 'Цепочка', value: 'аккумулятор → ESC → мотор → винт' },
          { label: 'Питание', value: 'LiPo 6S' },
          { label: 'Регулятор', value: '4-в-1' },
          { label: 'Баланс', value: 'пары CW и CCW' },
        ],
      },
      es: {
        title: 'Planta motriz',
        lead: 'La electricidad se convierte en empuje en cuatro pasos: batería, ESC, motor y hélice.',
        body: [
          'Una batería 6S alimenta el ESC 4 en 1. El regulador conmuta la corriente por los devanados de cada motor y lo hace girar. Cuanta más tensión y KV, más rápido gira el motor; la hélice transforma ese giro en una corriente de aire hacia abajo y el dron se impulsa hacia arriba.',
          'El margen de empuje de un dron FPV es grande: la suma de las hélices supera varias veces el peso del aparato. Por eso el dron flota ya con gas medio y el resto de la potencia queda como reserva para maniobras bruscas.',
          'Los motores en diagonal giran en el mismo sentido. Las parejas de hélices CW y CCW compensan el par reactivo; si no, el cuerpo giraría en sentido contrario a las hélices.',
        ],
        points: [
          'Cadena: batería, ESC, motor, hélice',
          'El KV indica las vueltas por voltio',
          'Las parejas CW y CCW anulan el par reactivo',
        ],
        facts: [
          { label: 'Cadena', value: 'batería → ESC → motor → hélice' },
          { label: 'Alimentación', value: 'LiPo 6S' },
          { label: 'Regulador', value: '4 en 1' },
          { label: 'Equilibrio', value: 'parejas CW y CCW' },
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
    ['Полётный контроллер', 'Controladora de vuelo'],
    {
      ru: {
        title: 'Мозг: полётный контроллер',
        lead: 'Контроллер превращает платформу с четырьмя винтами в управляемый дрон: он держит равновесие много раз в секунду.',
        body: [
          'Гироскоп в IMU измеряет скорость вращения, а акселерометр ускорения. Контроллер сравнивает измеренное положение с желаемым, применяет ПИД-регулятор и через мод-микс увеличивает газ на одних моторах и уменьшает на других.',
          'Хотите подняться, и контроллер одновременно добавляет газ всем моторам. Хотите наклониться вперёд, и передние моторы замедляются, задние ускоряются, аппарат наклоняется, а часть тяги уходит вперёд.',
          'Прошивки Betaflight, INAV, ArduPilot и PX4 обрабатывают сигнал приёмника, считают контур стабилизации с высокой частотой, управляют failsafe и телеметрией.',
        ],
        points: [
          'IMU: гироскоп и акселерометр',
          'ПИД и мод-микс распределяют тягу по моторам',
          'Прошивка задаёт частоту контура и режимы',
        ],
        facts: [
          { label: 'Основа', value: 'микроконтроллер и IMU' },
          { label: 'Контур', value: 'PID и мод-микс' },
          { label: 'Прошивки', value: 'Betaflight, INAV, ArduPilot, PX4' },
          { label: 'Задачи', value: 'стабилизация, failsafe, телеметрия' },
        ],
      },
      es: {
        title: 'El cerebro: controladora de vuelo',
        lead: 'La controladora convierte una plataforma con cuatro hélices en un dron gobernable: mantiene el equilibrio muchas veces por segundo.',
        body: [
          'El giróscopo de la IMU mide la velocidad de giro y el acelerómetro mide las aceleraciones. La controladora compara la actitud real con la deseada, aplica un PID y, mediante la mezcla de motores, sube el gas de unos y lo baja de otros.',
          'Para ascender, añade gas a los cuatro motores a la vez. Para inclinarse hacia delante, frena los delanteros y acelera los traseros: el aparato se inclina y parte del empuje se convierte en avance.',
          'Firmwares como Betaflight, INAV, ArduPilot y PX4 traducen la señal del receptor a órdenes, calculan el lazo de estabilización a gran frecuencia y gestionan failsafe y telemetría.',
        ],
        points: [
          'IMU: giróscopo y acelerómetro',
          'PID y mezcla reparten el empuje entre motores',
          'El firmware fija el lazo y los modos de vuelo',
        ],
        facts: [
          { label: 'Base', value: 'microcontrolador e IMU' },
          { label: 'Lazo', value: 'PID y mezcla de motores' },
          { label: 'Firmware', value: 'Betaflight, INAV, ArduPilot, PX4' },
          { label: 'Funciones', value: 'estabilización, failsafe, telemetría' },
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
    ['Датчики', 'Sensores'],
    {
      ru: {
        title: 'Как дрон видит мир',
        lead: 'У дрона несколько «чувств»: одни держат равновесие, другие подсказывают, где он и куда летит, третьи показывают мир пилоту.',
        body: [
          'К внутренним датчикам относятся гироскоп и акселерометр (IMU) в полётном контроллере, барометр, определяющий высоту по давлению, и иногда компас. Они работают быстро и не зависят от внешних сигналов.',
          'Снаружи приходят данные GNSS-модуля (координаты и курс) и FPV-камеры, которая даёт картинку пилоту. Важно: камера не входит в контур стабилизации, дрон держит равновесие и без неё.',
          'На корпусе расположены антенны: VTX передаёт видео на 5,8 ГГц, приёмник ловит управление на 2,4 ГГц. Потеря сигнала считается штатной ситуацией, к которой готовятся заранее с помощью failsafe.',
        ],
        points: [
          'IMU и барометр отвечают за равновесие и высоту',
          'GNSS даёт координаты, курс и возврат домой',
          'Камера нужна пилоту и для съёмки, не для баланса',
        ],
        facts: [
          { label: 'Равновесие', value: 'IMU' },
          { label: 'Высота', value: 'барометр' },
          { label: 'Навигация', value: 'GNSS и компас' },
          { label: 'Видео', value: '5,8 ГГц' },
        ],
      },
      es: {
        title: 'Cómo percibe el dron',
        lead: 'El dron tiene varios «sentidos»: unos mantienen el equilibrio, otros indican dónde está y hacia dónde va, y otros muestran el mundo al piloto.',
        body: [
          'Entre los sensores internos están el giróscopo y el acelerómetro (IMU) de la controladora, el barómetro, que estima la altitud por presión, y a veces la brújula. Funcionan rápido y no dependen de señales externas.',
          'Desde fuera llegan los datos del módulo GNSS (posición y rumbo) y de la cámara FPV, que ofrece imagen al piloto. La cámara no forma parte del lazo de estabilización: el dron se mantiene estable sin ella.',
          'En el cuerpo van las antenas: el VTX envía vídeo en 5,8 GHz y el receptor capta el control en 2,4 GHz. Perder la señal es una situación prevista, y para eso existe el failsafe.',
        ],
        points: [
          'IMU y barómetro: equilibrio y altitud',
          'GNSS: posición, rumbo y regreso a casa',
          'La cámara es para el piloto y la grabación, no para el equilibrio',
        ],
        facts: [
          { label: 'Equilibrio', value: 'IMU' },
          { label: 'Altitud', value: 'barómetro' },
          { label: 'Navegación', value: 'GNSS y brújula' },
          { label: 'Vídeo', value: '5,8 GHz' },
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
    ['Радиоканал', 'Enlace de radio'],
    {
      ru: {
        title: 'Радиоканал: управление и видео',
        lead: 'Дрон связан с землёй двумя независимыми радиоканалами: команды идут вверх, видео вниз. У них разные частоты, антенны и требования.',
        body: [
          'Управление: стики пульта, передатчик на 2,4 ГГц (например, ExpressLRS), приёмник на борту и UART полётного контроллера. Цифровой канал передаёт не только команды, но и телеметрию обратно на пульт.',
          'Видео: FPV-камера, VTX на 5,8 ГГц, антенна и очки пилота. Аналоговое видео даёт минимальную задержку, цифровое более чёткую картинку; в обоих случаях важна круговая поляризация антенн.',
          'Если управление пропало, приёмник перестаёт слать команды, и полётный контроллер выполняет failsafe: сбрасывает газ или запускает возврат домой. Настроенный и проверенный failsafe обязателен перед полётом.',
        ],
        points: [
          '2,4 ГГц: управление и телеметрия',
          '5,8 ГГц: видеоканал',
          'Failsafe определяет поведение дрона при потере связи',
        ],
        facts: [
          { label: 'Управление', value: '2,4 ГГц, ExpressLRS' },
          { label: 'Видео', value: '5,8 ГГц' },
          { label: 'Антенны', value: 'круговая поляризация' },
          { label: 'Защита', value: 'настроенный failsafe' },
        ],
      },
      es: {
        title: 'Radioenlace: control y vídeo',
        lead: 'El dron se comunica con tierra por dos canales independientes: las órdenes suben y el vídeo baja. Tienen frecuencias, antenas y requisitos distintos.',
        body: [
          'Control: sticks del mando, emisora de 2,4 GHz (por ejemplo ExpressLRS), receptor a bordo y UART de la controladora. El canal digital transporta órdenes y también telemetría de vuelta al mando.',
          'Vídeo: cámara FPV, VTX de 5,8 GHz, antena y gafas del piloto. El vídeo analógico ofrece la menor latencia y el digital una imagen más nítida; en ambos casos importa la polarización circular de las antenas.',
          'Si se pierde el control, el receptor deja de enviar órdenes y la controladora ejecuta el failsafe: corte de gas o regreso a casa. Un failsafe configurado y probado es obligatorio antes de volar.',
        ],
        points: [
          '2,4 GHz: control y telemetría',
          '5,8 GHz: canal de vídeo',
          'Failsafe: qué hace el dron al perder la señal',
        ],
        facts: [
          { label: 'Control', value: '2,4 GHz, ExpressLRS' },
          { label: 'Vídeo', value: '5,8 GHz' },
          { label: 'Antenas', value: 'polarización circular' },
          { label: 'Protección', value: 'failsafe probado' },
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
    ['Полезная нагрузка', 'Carga útil'],
    {
      ru: {
        title: 'Полезная нагрузка',
        lead: 'Зачем дрон летит: камера, датчик или груз. Полезная нагрузка меняет массу, баланс и время полёта.',
        body: [
          'На FPV-дроне полезная нагрузка обычно представляет собой экшн-камеру на верхней пластине. Она добавляет массу и требует немного больше газа для висения.',
          'Для плавной картинки камеру ставят на стабилизированный подвес (гимбал). Масса и энергопотребление растут, зато изображение остаётся ровным независимо от наклона корпуса.',
          'Любая нагрузка означает компромисс: масса против времени полёта, разрешение против задержки, дальность против мощности. Перед установкой проверяют, что она не задевает винты и не экранирует антенны.',
        ],
        points: [
          'Нагрузка смещает центр масс',
          'Гимбал стабилизирует камеру, а не дрон',
          'Больше нагрузки, меньше времени полёта',
        ],
        facts: [
          { label: 'Тип', value: 'экшн-камера или датчик' },
          { label: 'Крепление', value: 'TPU или винты' },
          { label: 'Питание', value: 'автономное' },
          { label: 'Влияние', value: 'масса и баланс' },
        ],
      },
      es: {
        title: 'Carga útil',
        lead: 'Para qué vuela el dron: cámara, sensor o carga. La carga útil cambia la masa, el equilibrio y la autonomía.',
        body: [
          'En un dron FPV la carga útil suele ser una cámara de acción sobre la placa superior. Añade masa y exige algo más de gas para mantener el vuelo estacionario.',
          'Para una imagen suave se monta sobre un gimbal estabilizado. Aumentan el peso y el consumo, pero la imagen permanece estable aunque el cuerpo se incline.',
          'Toda carga es un compromiso: masa frente a autonomía, resolución frente a latencia, alcance frente a potencia. Antes de montarla hay que comprobar que no toque las hélices ni apantalle las antenas.',
        ],
        points: [
          'La carga desplaza el centro de masas',
          'El gimbal estabiliza la cámara, no el dron',
          'Más carga, menos autonomía',
        ],
        facts: [
          { label: 'Tipo', value: 'cámara de acción o sensor' },
          { label: 'Fijación', value: 'TPU o tornillos' },
          { label: 'Alimentación', value: 'autónoma' },
          { label: 'Efecto', value: 'masa y equilibrio' },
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
    ['Безопасность', 'Seguridad'],
    {
      ru: {
        title: 'Безопасность и предполётная проверка',
        lead: 'Знание устройства нужно не только чтобы собрать дрон, но и чтобы не пострадать. Винты, аккумулятор и радиопомехи создают реальные риски.',
        body: [
          'LiPo требует дисциплины: заряжайте батарею только под присмотром и в огнестойком мешке, храните при напряжении хранения, не разряжайте ниже безопасного порога и утилизируйте вздутые или повреждённые банки. Если батарея нагрелась или появился запах, зарядку сразу прекращают.',
          'Винты: перед включением моторов убедитесь, что они установлены правильно и рядом нет людей. При настройке на столе винты снимают.',
          'Предполётный чек-лист включает заряд батареи и пульта, прочность рамы и винтов, привязку и failsafe, свободный канал, погоду и место полёта. Гражданские БВС в России, начиная с лёгких аппаратов, подлежат государственному учёту, поэтому перед полётом проверяйте актуальные правила и разрешения.',
        ],
        points: [
          'LiPo: хранить при напряжении хранения, не перегревать',
          'Винты снимают при настройке на столе',
          'Failsafe и место полёта проверяют до взлёта',
        ],
        facts: [
          { label: 'LiPo', value: 'заряд и хранение по правилам' },
          { label: 'Винты', value: 'снимать при настройке' },
          { label: 'Учёт БВС', value: 'государственный учёт в РФ' },
          { label: 'Перед стартом', value: 'чек-лист и правила' },
        ],
      },
      es: {
        title: 'Seguridad y comprobación previa',
        lead: 'Conocer el dron sirve para montarlo, pero también para no salir herido. Las hélices, la batería y la radiofrecuencia son fuentes reales de riesgo.',
        body: [
          'La LiPo exige disciplina: carga siempre vigilada y en bolsa ignífuga, guarda la batería a tensión de almacenaje, no la descargues por debajo del límite seguro y recicla las celdas hinchadas o dañadas. Si se calienta o huele raro, corta la carga de inmediato.',
          'Hélices: antes de dar corriente comprueba que están bien montadas y que no hay nadie cerca. Para configurar en la mesa, quita las hélices.',
          'La lista previa al vuelo incluye carga de batería y mando, integridad del chasis y las hélices, enlace y failsafe, canal libre, meteorología y lugar. En Rusia los UAS civiles están sujetos a registro estatal a partir de cierto peso, así que consulta las normas y permisos vigentes antes de volar.',
        ],
        points: [
          'LiPo: guardar a tensión de almacenaje, sin sobrecalentar',
          'Sin hélices al configurar sobre la mesa',
          'Failsafe y lugar de vuelo se comprueban antes de despegar',
        ],
        facts: [
          { label: 'LiPo', value: 'carga y almacenaje seguros' },
          { label: 'Hélices', value: 'quitar al configurar' },
          { label: 'Registro en Rusia', value: 'registro estatal' },
          { label: 'Antes de volar', value: 'checklist y normativa' },
        ],
      },
    },
  ),
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
);

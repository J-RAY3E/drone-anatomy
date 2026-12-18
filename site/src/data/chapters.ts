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
          'Квадрокоптер — это не «летающая камера», а система из четырёх моторов, электроники и антенн. Разберитесь, из чего она собрана, прежде чем говорить о полёте.',
        body: [
          'Перед вами FPV-квадрокоптер класса 5″ в конфигурации X: четыре луча, моторы в углах, электроника в центре. Его полётная масса с аккумулятором — около 600–700 г.',
          'Каждая пара «мотор + винт» создаёт вертикальную тягу. Суммарная тяга четырёх винтов в несколько раз превышает вес аппарата — поэтому дрон не только висит, но и резко маневрирует. Наклоняя корпус, контроллер превращает часть тяги в горизонтальную скорость.',
          'Дрон живёт за счёт двух цепочек: энергия идёт от аккумулятора через ESC к моторам, а управление — от пульта через приёмник и полётный контроллер к тем же ESC. Нажимая на детали, вы увидите их роль в обеих цепочках.',
        ],
        points: [
          '4 мотора и 4 винта в конфигурации X',
          'Масса 600–700 г, тяга — в несколько раз больше',
          'Две цепочки: энергия и управление',
        ],
        facts: [
          { label: 'Класс', value: '5″ FPV' },
          { label: 'Полётная масса', value: '600–700 г' },
          { label: 'Моторы', value: '4 × бесколлекторных' },
          { label: 'Питание', value: 'LiPo 6S' },
        ],
      },
      es: {
        title: 'Conoce el dron',
        lead:
          'Un cuadricóptero no es una «cámara voladora», sino un sistema de cuatro motores, electrónica y antenas. Entiende de qué está hecho antes de hablar de vuelo.',
        body: [
          'Tienes delante un cuadricóptero FPV de clase 5″ en configuración X: cuatro brazos, motores en las esquinas y la electrónica en el centro. Su masa al despegue con batería ronda los 600–700 g.',
          'Cada par «motor + hélice» genera empuje vertical. El empuje total de las cuatro hélices multiplica varias veces el peso del aparato: por eso no solo se sostiene, sino que maniobra con violencia. Al inclinar el cuerpo, la controladora convierte parte del empuje en velocidad horizontal.',
          'El dron vive de dos cadenas: la energía va de la batería por el ESC hasta los motores, y el control va del mando por el receptor y la controladora hasta esos mismos ESC. Pulsa las piezas y verás su papel en ambas cadenas.',
        ],
        points: [
          '4 motores y 4 hélices en configuración X',
          'Masa 600–700 g, empuje varias veces mayor',
          'Dos cadenas: energía y control',
        ],
        facts: [
          { label: 'Clase', value: '5″ FPV' },
          { label: 'Masa al despegue', value: '600–700 g' },
          { label: 'Motores', value: '4 × brushless' },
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
          'Рама задаёт геометрию аппарата. От неё зависит, где окажется центр масс, как дрон поведёт себя в манёвре и куда встанут электроника и аккумулятор.',
        body: [
          'Лучи из углеволокна расходятся из центра под 45°: моторы оказываются в углах квадрата. Схема X симметрична, компактна и позволяет винтам не мешать друг другу.',
          'Между нижней и верхней пластинами на стойках стоит «стек»: ESC 4-в-1 и полётный контроллер. Сверху — аккумулятор на ремнях, спереди — FPV-камера в защитной клетке, сзади — мачта GNSS.',
          'Центр тяжести должен совпадать с геометрическим центром. Иначе контроллеру придётся постоянно компенсировать перекос, а моторы будут нагружены неравномерно. Раскройте сцену ползунком «Разнести» на панели видов или включите разнесённый вид.',
        ],
        points: [
          'Углеволокно: жёсткость, малый вес, гашение вибраций',
          'X-схема: моторы в углах квадрата',
          'Аккумулятор и полезная нагрузка смещают центр масс',
        ],
        facts: [
          { label: 'Колёсная база', value: '220–240 мм' },
          { label: 'Материал', value: 'карбон 3K' },
          { label: 'Лучи', value: '5–6 мм' },
          { label: 'Масса рамы', value: '80–130 г' },
        ],
      },
      es: {
        title: 'Chasis y disposición',
        lead:
          'El chasis define la geometría del aparato: dónde queda el centro de masas, cómo se comporta en una maniobra y dónde se colocan electrónica y batería.',
        body: [
          'Los brazos de fibra de carbono salen del centro a 45°: los motores quedan en las esquinas de un cuadrado. La configuración X es simétrica, compacta y evita que las hélices interfieran entre sí.',
          'Entre la placa inferior y la superior, sobre separadores, va la «torre»: ESC 4 en 1 y controladora de vuelo. Arriba, la batería sujeta con correas; delante, la cámara FPV en su caja; detrás, el mástil GNSS.',
          'El centro de gravedad debe coincidir con el centro geométrico. Si no, la controladora compensa continuamente el desequilibrio y los motores trabajan de forma desigual.',
        ],
        points: [
          'Carbono: rigidez, poco peso, amortiguación de vibraciones',
          'Configuración X: motores en las esquinas',
          'Batería y carga útil desplazan el centro de masas',
        ],
        facts: [
          { label: 'Distancia entre motores', value: '220–240 mm' },
          { label: 'Material', value: 'carbono 3K' },
          { label: 'Brazos', value: '5–6 mm' },
          { label: 'Peso del chasis', value: '80–130 g' },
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
        lead: 'Как электричество превращается в тягу: четыре звена одной цепи — аккумулятор, ESC, мотор, винт.',
        body: [
          'Аккумулятор 6S даёт 22,2 В номинала. ESC 4-в-1 поочерёдно подаёт ток на три обмотки каждого мотора, заставляя его вращаться. Мотор тем быстрее, чем выше напряжение и KV; винт превращает вращение в поток воздуха вниз — и дрон отталкивается вверх.',
          'Тяга одного мотора с винтом 5″ на 6S достигает 1–1,5 кг. При массе дрона 650 г суммарный запас — в разы: уже на 40–50 % газа дрон виснет, а остальное — резерв для манёвра.',
          'Диагональные моторы вращаются в одну сторону. Винты CW и CCW компенсируют реактивный момент, иначе дрон раскручивался бы в сторону, противоположную винтам.',
        ],
        points: [
          'Цепочка: аккумулятор → ESC → мотор → винт',
          'KV — обороты на вольт; тяга растёт с газом',
          'Пары CW/CCW гасят реактивный момент',
        ],
        facts: [
          { label: 'Питание', value: '6S, 25,2 В макс.' },
          { label: 'Тяга мотора', value: '1,0–1,5 кг' },
          { label: 'Ток', value: 'до 30–40 А на мотор' },
          { label: 'Винт', value: '5,1″ × 3,5–4,3″' },
        ],
      },
      es: {
        title: 'Planta motriz',
        lead: 'Cómo la electricidad se convierte en empuje: cuatro eslabones, batería, ESC, motor y hélice.',
        body: [
          'Una batería 6S entrega 22,2 V nominales. El ESC 4 en 1 conmuta la corriente por las tres fases de cada motor y lo hace girar. Cuanta más tensión y KV, más rápido gira; la hélice transforma ese giro en una corriente de aire hacia abajo y el dron se impulsa hacia arriba.',
          'Un motor con hélice de 5″ a 6S puede dar 1–1,5 kg de empuje. Con 650 g de masa, el margen es enorme: a 40–50 % de gas el dron ya flota y el resto queda como reserva para maniobrar.',
          'Los motores en diagonal giran en el mismo sentido. Las hélices CW y CCW compensan el par reactivo; si no, el dron giraría en sentido contrario a las hélices.',
        ],
        points: [
          'Cadena: batería → ESC → motor → hélice',
          'KV son rpm por voltio; el empuje crece con el gas',
          'Las parejas CW/CCW anulan el par reactivo',
        ],
        facts: [
          { label: 'Alimentación', value: '6S, 25,2 V máx.' },
          { label: 'Empuje por motor', value: '1,0–1,5 kg' },
          { label: 'Corriente', value: 'hasta 30–40 A por motor' },
          { label: 'Hélice', value: '5,1″ × 3,5–4,3″' },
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
        lead: 'Контроллер отличает управляемый квадрокоптер от платформы с четырьмя винтами. Он держит равновесие сотни раз в секунду.',
        body: [
          'Гироскоп в IMU измеряет скорость вращения, акселерометр — ускорения. Контроллер сравнивает измеренное положение с желаемым, применяет ПИД-регулятор и через «мод-микс» увеличивает газ на одних моторах и уменьшает на других.',
          'Хотите подняться — контроллер одновременно добавляет газ всем моторам. Хотите наклониться вперёд — передние моторы замедляются, задние ускоряются, аппарат наклоняется, и часть тяги уходит вперёд.',
          'Прошивки Betaflight, INAV, ArduPilot и PX4 задают частоту PID-цикла (4–8 кГц), преобразуют сигнал приёмника в команды, управляют failsafe и телеметрией.',
        ],
        points: [
          'IMU: гироскоп + акселерометр',
          'ПИД и мод-микс распределяют тягу по моторам',
          'Частота контура 4–8 кГц',
        ],
        facts: [
          { label: 'Микроконтроллер', value: 'STM32 F405 / F7 / H7' },
          { label: 'IMU', value: '6 осей' },
          { label: 'Период петли', value: '250–125 мкс' },
          { label: 'Прошивки', value: 'Betaflight, ArduPilot, PX4' },
        ],
      },
      es: {
        title: 'El cerebro: controladora de vuelo',
        lead: 'La controladora convierte una plataforma con cuatro hélices en un dron gobernable: mantiene el equilibrio cientos de veces por segundo.',
        body: [
          'El giróscopo de la IMU mide la velocidad de giro y el acelerómetro las aceleraciones. La controladora compara la actitud real con la deseada, aplica un PID y, mediante la mezcla de motores, sube el gas de unos y lo baja de otros.',
          'Para ascender, añade gas a los cuatro motores a la vez. Para inclinarse hacia delante, frena los delanteros y acelera los traseros: el aparato se inclina y parte del empuje se convierte en avance.',
          'Firmwares como Betaflight, INAV, ArduPilot y PX4 fijan la frecuencia del bucle PID (4–8 kHz), traducen la señal del receptor a órdenes y gestionan failsafe y telemetría.',
        ],
        points: [
          'IMU: giróscopo + acelerómetro',
          'PID y mezcla reparten el empuje entre motores',
          'Bucle de control a 4–8 kHz',
        ],
        facts: [
          { label: 'Microcontrolador', value: 'STM32 F405 / F7 / H7' },
          { label: 'IMU', value: '6 ejes' },
          { label: 'Periodo del bucle', value: '250–125 µs' },
          { label: 'Firmware', value: 'Betaflight, ArduPilot, PX4' },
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
        lead: 'У дрона несколько «чувств»: одни держат равновесие, другие говорят, где он и куда летит, третьи показывают мир пилоту.',
        body: [
          'Внутренние датчики — гироскоп и акселерометр (IMU) в полётном контроллере, барометр (высота по давлению), иногда компас. Они работают быстро и не зависят от внешних сигналов.',
          'Внешние — GNSS-модуль (координаты и курс) и FPV-камера (картинка для пилота). Важно: камера не входит в контур стабилизации — дрон держит равновесие и без неё.',
          'Снаружи — антенны: VTX передаёт видео на 5,8 ГГц, приёмник ловит управление на 2,4 ГГц. Потеря сигнала — штатная ситуация, к которой готовятся заранее: failsafe.',
        ],
        points: [
          'IMU и барометр — равновесие и высота',
          'GNSS — координаты, курс, возврат домой',
          'Камера — для пилота и съёмки, не для баланса',
        ],
        facts: [
          { label: 'IMU', value: '6 осей, 1–8 кГц' },
          { label: 'GNSS', value: '5–10 Гц, ±1,5–3 м' },
          { label: 'Барометр', value: 'оценка высоты' },
          { label: 'Видео', value: '5,8 ГГц' },
        ],
      },
      es: {
        title: 'Cómo percibe el dron',
        lead: 'El dron tiene varios «sentidos»: unos mantienen el equilibrio, otros dicen dónde está y hacia dónde va, y otros muestran el mundo al piloto.',
        body: [
          'Sensores internos: giróscopo y acelerómetro (IMU) en la controladora, barómetro (altitud por presión) y, a veces, brújula. Funcionan rápido y no dependen de señales externas.',
          'Externos: el módulo GNSS (posición y rumbo) y la cámara FPV (imagen para el piloto). La cámara no forma parte del lazo de estabilización: el dron se mantiene estable sin ella.',
          'Por fuera están las antenas: el VTX envía vídeo a 5,8 GHz y el receptor capta el control a 2,4 GHz. Perder la señal es una situación prevista; por eso existe el failsafe.',
        ],
        points: [
          'IMU y barómetro: equilibrio y altitud',
          'GNSS: posición, rumbo y regreso a casa',
          'La cámara es para el piloto y la grabación, no para el equilibrio',
        ],
        facts: [
          { label: 'IMU', value: '6 ejes, 1–8 kHz' },
          { label: 'GNSS', value: '5–10 Hz, ±1,5–3 m' },
          { label: 'Barómetro', value: 'estimación de altura' },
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
        lead: 'Дрон связан с землёй двумя независимыми радиоканалами: команды вверх и видео вниз. У них разные частоты, антенны и требования.',
        body: [
          'Управление: стики пульта → передатчик 2,4 ГГц (ExpressLRS и др.) → приёмник на борту → UART полётного контроллера. Цифровой канал передаёт не только команды, но и телеметрию обратно на пульт.',
          'Видео: FPV-камера → VTX 5,8 ГГц → антенна → очки пилота. Аналоговое видео даёт минимальную задержку, цифровое — чёткую картинку; в обоих случаях важна круговая поляризация антенн.',
          'Если управление пропало, приёмник перестаёт слать команды, и полётный контроллер выполняет failsafe: сброс газа или возврат домой. Настроенный и проверенный failsafe — обязательное условие полёта.',
        ],
        points: [
          '2,4 ГГц — управление и телеметрия',
          '5,8 ГГц — видеоканал',
          'Failsafe: что делает дрон при потере связи',
        ],
        facts: [
          { label: 'Управление', value: '2,4 ГГц, ELRS' },
          { label: 'Видео', value: '5,8 ГГц, 25–1000 мВт' },
          { label: 'Задержка аналога', value: '10–30 мс' },
          { label: 'Антенны', value: 'RHCP / LHCP' },
        ],
      },
      es: {
        title: 'Radioenlace: control y vídeo',
        lead: 'El dron se comunica con tierra por dos canales independientes: órdenes hacia arriba y vídeo hacia abajo, con frecuencias y antenas distintas.',
        body: [
          'Control: sticks del mando → emisora de 2,4 GHz (ExpressLRS y similares) → receptor a bordo → UART de la controladora. El canal digital transporta órdenes y también telemetría de vuelta al mando.',
          'Vídeo: cámara FPV → VTX de 5,8 GHz → antena → gafas del piloto. El vídeo analógico ofrece la menor latencia; el digital, imagen nítida. En ambos casos importa la polarización circular de las antenas.',
          'Si se pierde el control, el receptor deja de enviar órdenes y la controladora ejecuta el failsafe: corte de gas o regreso a casa. Un failsafe configurado y probado es obligatorio antes de volar.',
        ],
        points: [
          '2,4 GHz: control y telemetría',
          '5,8 GHz: canal de vídeo',
          'Failsafe: qué hace el dron al perder la señal',
        ],
        facts: [
          { label: 'Control', value: '2,4 GHz, ELRS' },
          { label: 'Vídeo', value: '5,8 GHz, 25–1000 mW' },
          { label: 'Latencia analógica', value: '10–30 ms' },
          { label: 'Antenas', value: 'RHCP / LHCP' },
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
          'На FPV-дроне полезная нагрузка — обычно экшн-камера на верхней пластине. Её масса 120–160 г добавляется к полётной массе 650 г и требует немного больше газа для висения.',
          'Для плавной картинки камеру ставят на стабилизированный подвес (гимбал). Масса и энергопотребление растут, зато изображение остаётся ровным независимо от наклона корпуса.',
          'Любая нагрузка — компромисс: масса против времени полёта, разрешение против задержки, дальность против мощности. Перед установкой проверяют, что она не задевает винты и не экранирует антенны.',
        ],
        points: [
          'Нагрузка смещает центр масс',
          'Гимбал стабилизирует камеру, а не дрон',
          'Больше нагрузки — меньше времени полёта',
        ],
        facts: [
          { label: 'Камера', value: 'экшн 4K, 120–160 г' },
          { label: 'Крепление', value: 'TPU / винты' },
          { label: 'Питание', value: 'автономное' },
          { label: 'Влияние', value: 'масса и баланс' },
        ],
      },
      es: {
        title: 'Carga útil',
        lead: 'Para qué vuela el dron: cámara, sensor o carga. La carga útil cambia masa, equilibrio y autonomía.',
        body: [
          'En un dron FPV la carga útil suele ser una cámara de acción sobre la placa superior. Sus 120–160 g se suman a los 650 g de masa al despegue y exigen algo más de gas para mantener el vuelo estacionario.',
          'Para una imagen suave se monta sobre un gimbal estabilizado. Aumentan peso y consumo, pero la imagen permanece estable aunque el cuerpo se incline.',
          'Toda carga es un compromiso: masa frente a autonomía, resolución frente a latencia, alcance frente a potencia. Antes de montarla hay que comprobar que no toque las hélices ni apantalle las antenas.',
        ],
        points: [
          'La carga desplaza el centro de masas',
          'El gimbal estabiliza la cámara, no el dron',
          'Más carga, menos autonomía',
        ],
        facts: [
          { label: 'Cámara', value: 'acción 4K, 120–160 g' },
          { label: 'Fijación', value: 'TPU / tornillos' },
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
        lead: 'Знание устройства нужно не только чтобы собрать дрон, но и чтобы не пострадать. Винты, аккумулятор и радиопомехи — три источника реальных рисков.',
        body: [
          'LiPo: заряжать только под присмотром и в огнестойком мешке, хранить при 3,8 В на ячейку, не разряжать ниже 3,3–3,5 В на ячейку, утилизировать вздутые и повреждённые батареи. При нагреве или запахе — прекратить зарядку.',
          'Винты: перед включением моторов убедитесь, что они установлены правильно и рядом нет людей. При настройке на столе винты снимают.',
          'Предполётный чек-лист: заряд батареи и пульта, прочность рамы и винтов, привязка и failsafe, свободный канал, погода и место. В России гражданские БВС массой от 0,15 кг подлежат государственному учёту; перед полётом проверяйте актуальные правила и разрешения.',
        ],
        points: [
          'LiPo: хранение 3,8 В/ячейка, без перегрева',
          'Винты снимают при настройке на столе',
          'Failsafe и место полёта проверяют до взлёта',
        ],
        facts: [
          { label: 'LiPo', value: '3,3–4,2 В/ячейка' },
          { label: 'Хранение', value: '3,8 В/ячейка' },
          { label: 'Учёт БВС в РФ', value: 'от 0,15 кг' },
          { label: 'Перед стартом', value: 'чек-лист' },
        ],
      },
      es: {
        title: 'Seguridad y comprobación previa',
        lead: 'Conocer el dron sirve para montarlo, pero también para no salir herido. Hélices, batería y radiofrecuencia son tres fuentes reales de riesgo.',
        body: [
          'LiPo: carga siempre vigilada y en bolsa ignífuga, almacena a 3,8 V por celda, no descargues por debajo de 3,3–3,5 V por celda y recicla las baterías hinchadas o dañadas. Si se calienta o huele raro, corta la carga.',
          'Hélices: antes de dar corriente comprueba que están bien montadas y que no hay nadie cerca. Para configurar en la mesa, quita las hélices.',
          'Lista previa al vuelo: carga de batería y mando, integridad del chasis y las hélices, enlace y failsafe, canal libre, meteorología y lugar. En Rusia los UAS civiles de 0,15 kg o más están sujetos a registro estatal; consulta normas y permisos vigentes antes de volar.',
        ],
        points: [
          'LiPo: guardar a 3,8 V/celda, sin sobrecalentar',
          'Sin hélices al configurar sobre la mesa',
          'Failsafe y lugar de vuelo se comprueban antes de despegar',
        ],
        facts: [
          { label: 'LiPo', value: '3,3–4,2 V/celda' },
          { label: 'Almacenaje', value: '3,8 V/celda' },
          { label: 'Registro en Rusia', value: 'desde 0,15 kg' },
          { label: 'Antes de volar', value: 'checklist' },
        ],
      },
    },
  ),
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
);

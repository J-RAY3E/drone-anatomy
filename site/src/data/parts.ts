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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Рама — это шасси и страховка: она задаёт колею 220–240 мм, разносит винты, чтобы они не цепляли друг друга, и принимает удар при падении. От её компоновки зависит, поместится ли стек 30,5 мм, батарея и камера.',
          },
          {
            title: 'Как это работает',
            text:
              'Жёсткость карбона держит геометрию: лучи 5–6 мм почти не гнутся, моторы остаются в одной плоскости, и тяга идёт строго вниз. Вибрации от винтов уходят в раму и гасятся мягким креплением FC — чем жёстче рама, тем чище сигнал гироскопа.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Обычно трескаются лучи у моторов и отверстия стоек — после жёсткой посадки смотрите карбон на просвет. Ошибки сборки: перетянутые винты моторов, забытый фиксатор резьбы, батарея не по центру — дрон валится на бок и плохо держит курс.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для 5″ берите раму 220–240 мм с лучами 5–6 мм и местом под стек 30,5×30,5 мм. После краша проверяйте винты, треснувший луч меняйте, а не выпрямляйте, и сажайте крепёж на синий фиксатор резьбы.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El chasis es el bastidor y el parachoques: fija la distancia entre motores (220–240 mm), separa las hélices para que no se toquen y se lleva el golpe en cada caída. De su diseño depende dónde va la batería y si cabe la cámara.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La rigidez del carbono conserva la geometría: brazos de 5–6 mm apenas flexionan, así los motores siguen en un mismo plano y el empuje va recto hacia abajo. Las vibraciones de las hélices llegan al chasis y las absorbe el montaje blando de la FC; cuanto más rígido, más limpia la señal del giróscopo.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Lo típico son grietas en los brazos junto a los motores y en los agujeros de los separadores: tras un aterrizaje duro revisa el carbono a contraluz. Errores de montaje: tornillos de motor apretados de más, falta de fijatornillos o batería descentrada, y el dron se cae a un lado.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para 5″ elige un chasis de 220–240 mm, brazos de 5–6 mm y sitio para un stack de 30,5×30,5 mm. Revisa la tornillería tras cada golpe, sustituye el brazo doblado en vez de enderezarlo y monta los tornillos con fijador azul.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Четыре мотора — единственный источник тяги: на 6S каждый с винтом 5″ даёт 1,0–1,5 кг, а весь дрон весит около 650 г. Запас в 5–7 раз позволяет резко тормозить, выходить из пике и держаться в ветер.',
          },
          {
            title: 'Как это работает',
            text:
              'ESC по очереди подаёт ток на три обмотки, и поле статора тянет колокол с магнитами. KV — это обороты на вольт без нагрузки: 1900 KV на 22,2 В дают около 42 000 об/мин. Под винтом обороты падают, а ток растёт до 30–40 А.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Мотор греется и тянет хуже — износ подшипника, погнутый вал или слишком тяжёлый винт. Треск и люфт колокола — разбитый подшипник. Дёргается на газу — ослаб винт или перепутана фаза. После падения проверьте, что колокол крутится без заеданий.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Под 6S и 5″ берите 2207 с KV 1750–1950: ниже — для тяжёлых винтов и плавности, выше — для скорости. Меняйте подшипники при люфте, не заливайте смазку в колокол, а после песка продувайте мотор сжатым воздухом.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'Los cuatro motores son la única fuente de empuje: a 6S, cada uno con hélice de 5″ entrega 1,0–1,5 kg, y el dron pesa unos 650 g. Ese margen de 5–7 veces permite frenar en seco, salir de un picado y aguantar el viento.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El ESC alimenta por turnos las tres bobinas y el campo del estátor arrastra la campana con imanes. El KV son las vueltas por voltio sin carga: 1900 KV a 22,2 V rondan 42 000 rpm. Con hélice bajan las vueltas y la corriente sube hasta 30–40 A.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Un motor que se calienta y empuja menos suele tener rodamiento gastado, eje doblado o hélice demasiado exigente. Chasquidos y holgura en la campana delatan el rodamiento; tirones al acelerar, un tornillo flojo o una fase cambiada. Tras un golpe, gira la campana a mano.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para 6S y 5″ usa 2207 con KV 1750–1950: menos KV para hélices pesadas y suavidad, más KV para velocidad. Cambia rodamientos cuando haya holgura, no metas grasa en la campana y, tras la arena, sopla el motor con aire comprimido.',
          },
        ],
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Винт превращает обороты в тягу: четыре винта 5″ держат 650 г дрона и разгоняют его до полного газа за доли секунды. Это самая дешёвая и самая расходная деталь — её меняют без жалости после каждого краша.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждая лопасть — маленькое крыло: вращаясь, она гонит воздух вниз и создаёт разрежение сверху. Шаг 3,5–4,3″ показывает, сколько воздуха винт захватывает за оборот; три лопасти дают больше тяги и отклика, но растят ток и нагрев мотора.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Перепутанный винт — дрон не взлетает или сразу опрокидывается: CW и CCW стоят по диагонали, а не рядом. Симптомы повреждения — вибрация, резкий свист, увод в OSD. После каждой посадки осматривайте кромки и кончики лопастей.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите 5,1″ с шагом 3,5–4,3″ под свой KV и стиль: высокий шаг для фристайла, низкий для плавности и автономности. Затягивайте гайку рукой, держите запасные пары и не смешивайте модели — разный винт разбалансирует дрон.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La hélice convierte revoluciones en empuje: cuatro hélices de 5″ sostienen los 650 g del dron y lo aceleran a fondo en una fracción de segundo. Es la pieza más barata y la que más se rompe, así que se cambia sin drama tras cada golpe.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada pala es un ala: al girar acelera aire hacia abajo y genera baja presión arriba. El paso (3,5–4,3″) indica cuánto aire mueve por vuelta; las tres palas agarran más y responden antes que dos, pero consumen más corriente y cargan el motor.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Hélice invertida significa despegue imposible o vuelco instantáneo: la CW y la CCW van en diagonal, no lado a lado. Una hélice dañada se nota en vibraciones, silbido agudo y deriva en el OSD. Revisa muescas y puntas dobladas tras cada aterrizaje.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige 5,1″ con paso 3,5–4,3″ según KV y estilo: paso alto para freestyle, bajo para autonomía y suavidad. Aprieta la tuerca con la mano, guarda pares de repuesto y no mezcles modelos: una hélice distinta desequilibra el dron.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'LiPo 6S — это топливный бак: 1300 мА·ч обычно хватает на 3–5 минут агрессивного FPV. Весит она около 200 г, почти треть дрона, поэтому сдвиг на сантиметр меняет центр тяжести и поведение в повороте.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждая банка даёт 3,7 В номинала и до 4,2 В на заряде; шесть последовательно — 22,2–25,2 В. Рейтинг 100C при 1300 мА·ч означает до 130 А, больше, чем просят четыре мотора на полном газу. В полёте напряжение проседает, и OSD предупреждает.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Убивают LiPo разряд ниже 3,3–3,5 В на банку, зарядка вздутой батареи, хранение полной или на солнце. Уставшая банка проседает при газе и теряет ёмкость. Вздутую батарею снимают с эксплуатации сразу, а не проверяют ещё раз.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для 6S берите 1300–1500 мА·ч с 100C+ и разъёмом XT60, близким по массе. Заряжайте током 1C в огнестойком мешке, храните при 3,8 В на банку и раз в пару месяцев сверяйте внутреннее сопротивление; банки с разбросом больше 0,1 В — в утиль.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La LiPo 6S es el depósito: 1300 mAh suelen dar 3–5 minutos de vuelo FPV agresivo. Pesa unos 200 g, casi un tercio del dron, así que moverla un centímetro cambia el centro de gravedad y el comportamiento en curva.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada celda entrega 3,7 V nominales y hasta 4,2 V cargada; seis en serie suman 22,2–25,2 V. El C-rating indica corriente: 100C sobre 1300 mAh son 130 A teóricos, más de lo que piden cuatro motores a fondo. Al volar, la tensión cae y el OSD avisa.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Lo que mata una LiPo: descargarla por debajo de 3,3–3,5 V por celda, cargarla hinchada, guardarla llena o al sol. Una celda cansada hunde la tensión al acelerar y recorta la autonomía. Una batería hinchada se retira de inmediato, no se prueba otra vez.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para 6S elige 1300–1500 mAh y 100C+, con XT60 y peso similar. Carga a 1C en bolsa ignífuga, guarda a 3,8 V por celda y revisa la resistencia interna cada pocos meses; las celdas que se desvían más de 0,1 V se jubilan.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'ESC 4 в 1 — это мышца между мозгом и моторами: он получает команду FC и отдаёт каждому мотору нужный ток. Без него FC могла бы только слать сигналы; с ним четыре мотора по 30–40 А отвечают за микросекунды.',
          },
          {
            title: 'Как это работает',
            text:
              'ESC превращает постоянное напряжение батареи в три переключаемые фазы. По DShot FC шлёт цифровое значение на каждый мотор, а BLHeli_32 или AM32 рассчитывает моменты переключения. Чем выше частота, тем плавнее вращение и меньше потерь.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Дым, запах горелого или вздутый конденсатор после удара — ESC мёртв, его меняют, а не ремонтируют. Ранние признаки: мотор поздно стартует, дёргается на газе или плата греется без нагрузки. Проверьте и пайку фаз — холодный контакт ведёт себя так же.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Под 6S и моторы на 30–40 А хватает 4 в 1 с 45–60 А на канал. Припаивайте конденсатор как можно ближе к площадкам питания, используйте качественный припой и проверяйте ориентацию платы до подключения батареи.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El ESC 4 en 1 es el músculo entre el cerebro y los motores: recibe la orden de la FC y entrega a cada motor la corriente que pide. Sin él la FC solo podría mandar señales; con él, cuatro motores de 30–40 A responden en microsegundos.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El ESC convierte la tensión fija de la batería en tres fases conmutadas. Con DShot la FC envía un valor digital por motor y el firmware BLHeli_32 o AM32 calcula los tiempos de conmutación. A más frecuencia, giro más suave y menores pérdidas.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Humo, olor a quemado o un condensador hinchado tras un golpe: el ESC está muerto y se sustituye, no se repara. Síntomas previos: un motor que arranca tarde, tirones al acelerar o la placa caliente sin carga. Revisa también las soldaduras de las fases: un contacto frío imita la misma avería.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para 6S con motores de 30–40 A basta un 4 en 1 de 45–60 A por canal. Suelda el condensador lo más cerca posible de los pads de alimentación, usa estaño de calidad y comprueba la orientación de la placa antes de conectar la batería.',
          },
        ],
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'FC — автопилот, который делает управляемой неустойчивую платформу: вы двигаете стики, а она сотни раз в секунду переводит это в команды четырём моторам. Ещё она ведёт OSD, failsafe, режимы полёта и телеметрию.',
          },
          {
            title: 'Как это работает',
            text:
              'IMU измеряет угловую скорость и ускорение; FC сравнивает желаемое положение с реальным и считает PID. P исправляет ошибку, I убирает дрейф, D гасит перерегулирование. Результат распределяется по моторам и уходит на ESC по DShot с частотой 4–8 кГц.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Классические ошибки: FC стоит жёстко и ловит вибрации, неверная раскладка моторов, обратное вращение винта, слишком высокий PID. Симптомы — кабрирование, самопроизвольный разворот или опрокидывание при ARM. Проверяйте вкладку моторов в Betaflight до полёта.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите F405/F7/H7 с IMU на 6 осей и нужными UART, I²C и площадками DShot. Ставьте плату на резиновые стойки, настройте failsafe и режимы, храните копию diff: перенос настроек на новую плату занимает минуту.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La FC es el piloto automático que vuelve manejable una plataforma inestable: mueves los sticks y ella traduce eso en órdenes a cuatro motores cientos de veces por segundo. También gestiona el OSD, el failsafe, los modos de vuelo y la telemetría.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La IMU mide velocidad angular y aceleración; la FC compara la actitud deseada con la real y calcula el PID. La P corrige el error, la I elimina la deriva y la D frena el exceso. El resultado se reparte entre los motores y sale por DShot al ESC a 4–8 kHz.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Errores clásicos: FC montada rígida y vibrando, mezcla de motores mal configurada, giro de hélice invertido o PID demasiado alto. Síntomas: el dron cabecea, gira solo o vuelca al armar. Revisa la pestaña de motores en Betaflight antes de volar.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige F405/F7/H7 con IMU de 6 ejes y UART, I²C y pads DShot suficientes. Fija la placa con separadores de goma, configura failsafe y modos, y guarda una copia del diff: restaurar los ajustes en una placa nueva lleva un minuto.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'FPV-камера — ваше окно в воздух: без неё вы летите вслепую. Ей нужна не кинокартинка, а минимальная задержка 10–30 мс и широкий угол, чтобы видеть препятствия и оценивать расстояние до них.',
          },
          {
            title: 'Как это работает',
            text:
              'Матрица CMOS ловит свет, а объектив 2,1–2,5 мм раскладывает его на 150–160°. Сигнал уходит аналогом или цифрой, FC накладывает OSD с напряжением, током и временем. Каждая лишняя миллисекунда задержки заметна при облёте ветки.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Тёмная картинка или полосы — грязный объектив, повреждённый сенсор или грязное питание; застывшее изображение — отошёл видеокабель или сбился VTX. После удара проверьте, не сместился ли объектив и не загнуты ли пины разъёма.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Для фристайла хватит CMOS ~1200 TVL с объективом 2,1 мм; для плавных полётов 2,5 мм уберёт лишний угол. Протирайте оптику микрофиброй, фиксируйте разъём каплей клея и проверяйте OSD перед взлётом.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La cámara FPV es tu ventana al aire: sin ella vuelas a ciegas. No busca imagen de cine sino una latencia mínima de 10–30 ms y un gran angular para ver los obstáculos y calcular distancias antes de que sea tarde.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El sensor CMOS capta la luz y el objetivo de 2,1–2,5 mm la reparte en 150–160°. La señal sale como vídeo analógico o digital y la FC superpone el OSD con tensión, corriente y tiempo. Cada milisegundo extra de retardo se nota al esquivar una rama.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Imagen oscura o con bandas: objetivo sucio, sensor dañado o alimentación sucia; imagen congelada: cable de vídeo flojo o VTX mal configurado. Tras un golpe comprueba que el objetivo no se haya descentrado y que ningún pin del conector esté doblado.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para freestyle basta una CMOS de ~1200 TVL con objetivo de 2,1 mm; para vuelo suave, 2,5 mm recorta el angular. Limpia la óptica con microfibra, fija el conector con una gota de pegamento y comprueba el OSD antes de despegar.',
          },
        ],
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'VTX — передатчик, который несёт картинку с камеры в ваши очки: без него камера бесполезна. На 5,8 ГГц со штатной антенной сигнал идёт на сотни метров, а с направленной антенной на земле — заметно дальше.',
          },
          {
            title: 'Как это работает',
            text:
              'VTX модулирует видео на несущей 5,8 ГГц и отдаёт его антенне. Мощность 25–1000 мВт делят между дальностью, нагревом и помехами другим пилотам. Круговая поляризация RHCP или LHCP снижает отражения; антенна и приёмник должны совпадать по направлению.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Никогда не включайте VTX без антенны: отражённая мощность сжигает его за секунды. Снег на малой дистанции — плохой контакт антенны или перепутанная поляризация; VTX кипит — высокая мощность без обдува. После удара проверьте разъём u.FL.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Новичку хватает 25–200 мВт — меньше греется и мешает; 400–800 мВт включайте в чистом поле. Ставьте антенну подальше от карбона, согласуйте канал с другими пилотами и используйте гибкий pigtail, чтобы не вырвать разъём с платы.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El VTX es el emisor que lleva la imagen de la cámara a tus gafas: sin él la cámara no sirve de nada. En 5,8 GHz, con antena de serie el alcance es de cientos de metros; con antena direccional en tierra, bastante más.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El VTX modula el vídeo en una portadora de 5,8 GHz y lo entrega a la antena. La potencia (25–1000 mW) se reparte entre alcance, calor y molestias a otros pilotos. La polarización circular RHCP o LHCP reduce los reflejos; antena y receptor deben coincidir en sentido.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Nunca enciendas el VTX sin antena: la potencia reflejada lo quema en segundos. Imagen con nieve a poca distancia: antena floja o polarización cambiada; VTX ardiendo: potencia alta sin ventilación. Revisa el conector u.FL tras cada golpe.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Para empezar bastan 25–200 mW: calientan menos y molestan menos; sube a 400–800 mW solo en campo abierto. Monta la antena lejos del carbono, acuerda el canal con los demás pilotos y usa un pigtail flexible para no arrancar el conector de la placa.',
          },
        ],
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Приёмник — невидимая пуповина: он несёт ваши движения на дрон и возвращает телеметрию — напряжение, RSSI, координаты. Без него дрон не знает, чего вы хотите, поэтому его радиоканал и failsafe критичны.',
          },
          {
            title: 'Как это работает',
            text:
              'RX принимает пакеты на 2,4 ГГц или 868/915 МГц и превращает их в каналы CRSF или SBUS. ExpressLRS и Crossfire обновляются с частотой 50–1000 Гц и прыгают по частотам, обходя помехи. Если пакеты теряются, срабатывает failsafe.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Низкий RSSI и провалы — антенны закрыты карбоном или батареей, либо RX стоит вплотную к VTX. Неверный failsafe: при потере сигнала дрон продолжает тянуть газ. Проверьте на земле без винтов, что при выключении пульта газ сбрасывается.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Выбирайте протокол под свой пульт (сейчас стандарт — ELRS), разносите антенны под прямым углом и подальше от силовых проводов, держите прошивки передатчика и приёмника одной версии. Крепите RX стяжкой или скотчем, а не россыпью на FC.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El receptor es el cordón umbilical invisible: lleva tus movimientos al dron y devuelve la telemetría (tensión, RSSI, coordenadas). Sin él el dron no sabe qué quieres hacer, así que su enlace y su failsafe son críticos.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El RX recibe paquetes en 2,4 GHz o 868/915 MHz y los convierte en canales CRSF o SBUS. ExpressLRS y Crossfire se actualizan a 50–1000 Hz y saltan de frecuencia para esquivar interferencias. Si los paquetes se pierden, entra el failsafe.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'RSSI bajo y cortes: antenas tapadas por el carbono o la batería, o RX pegado al VTX. Failsafe mal puesto: al perder señal el dron sigue acelerando. Comprueba en el suelo y sin hélices que, al apagar el mando, el gas se corta.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige el protocolo de tu mando (hoy el estándar es ELRS), separa las antenas en ángulo recto y lejos de los cables de potencia, y mantén emisor y receptor en la misma versión de firmware. Fija el RX con bridas o cinta, nunca suelto sobre la FC.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'GNSS не нужен для полётов в acro, но без него нет возврата домой: он запоминает точку старта и позволяет дрону вернуться, если вы потеряли ориентацию. Ещё он пишет трек и показывает скорость с высотой в OSD.',
          },
          {
            title: 'Как это работает',
            text:
              'Модуль слушает спутники нескольких систем и вычисляет позицию с точностью 1,5–3 м, обновляясь 5–10 раз в секунду. Компас измеряет курс по магнитному полю Земли. FC совмещает GNSS, барометр и IMU, чтобы понимать, где аппарат.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Нет фикса — антенна закрыта, вы в помещении или идёт холодный старт. Компас «сходит с ума» — рядом силовые провода или магниты. Ошибки: модуль стоит у VTX или антенна смотрит в карбон. Без фикса режим возврата не работает.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Ставьте GNSS на мачту, антенной в небо, а компас — подальше от токовых дорожек. Калибруйте компас на улице, вдали от металла, и дожидайтесь полного фикса (больше шести спутников) до ARM.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El GNSS no hace falta para volar en acro, pero sin él no hay regreso a casa: guarda el punto de despegue y permite el modo rescate y la vuelta si pierdes la orientación. También registra la ruta y da velocidad y altura en el OSD.',
          },
          {
            title: 'Cómo funciona',
            text:
              'El módulo escucha satélites de varias constelaciones y calcula la posición con 1,5–3 m de precisión, refrescando a 5–10 Hz. La brújula mide el rumbo con el campo magnético terrestre. La FC combina GNSS, barómetro e IMU para saber dónde está.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Sin fix: antena tapada, interior o arranque en frío. La brújula enloquece: cables de potencia o imanes cerca. Errores: montar el módulo junto al VTX o con la antena mirando al carbono. Sin fix, el modo rescate no funciona.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Monta el GNSS en un mástil, con la antena al cielo y la brújula lejos de las pistas de corriente. Calibra la brújula al aire libre y lejos del metal, y espera al fix completo (más de seis satélites) antes de armar.',
          },
        ],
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Полезная нагрузка — то, ради чего вообще летит дрон: камера 4K для съёмки маршрута, тепловизор или груз. На 5″ FPV это обычно экшн-камера 120–160 г на верхней пластине, и от крепления зависит, будет картинка чистой или вибрированной.',
          },
          {
            title: 'Как это работает',
            text:
              'Каждый грамм снижает запас тяги: при 650 г массы и 4,8 кг максимальной тяги камера на 150 г съедает почти четверть запаса. Масса сверху поднимает центр тяжести и делает дрон более маятниковым, а жёсткий держатель не даёт вибрациям усиливаться.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Дрожание и «желе» на видео — слабый держатель или болтающаяся камера; дрон вялый и быстро садится — перегруз. Ошибки: перекрыть антенну GNSS или FPV-камеру, поставить камеру без угла и потерять горизонт при наклоне.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите лёгкую экшн-камеру 120–160 г и TPU-держатель с 3–4 стенками или винтовую клетку. Подбирайте угол под стиль (20–30° для фристайла), балансируйте дрон сдвигом батареи и проверяйте винты после каждой посадки.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'La carga útil es aquello por lo que vuela el dron: una cámara 4K para grabar la ruta, una cámara térmica o un paquete. En un FPV de 5″ suele ser una action cam de 120–160 g sobre la placa superior, y su montaje decide si la imagen sale limpia o vibrada.',
          },
          {
            title: 'Cómo funciona',
            text:
              'Cada gramo extra recorta margen de empuje: con 650 g de masa y 4,8 kg de empuje máximo, una cámara de 150 g se come casi un 25% del margen. La masa arriba sube el centro de gravedad y vuelve el dron más pendular; el soporte rígido evita amplificar vibraciones.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'Imagen temblorosa o con «jello»: soporte flojo o cámara suelta; dron pesado y con poca autonomía: exceso de carga. Errores: tapar la antena GNSS o la cámara FPV, o montar la cámara sin ángulo y perder el horizonte al inclinarse.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige una action cam ligera (120–160 g) y un soporte TPU con 3–4 paredes o una jaula atornillada. Ajusta el ángulo según tu estilo (20–30° en freestyle), equilibra el dron moviendo la batería y revisa los tornillos tras cada aterrizaje.',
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
        guide: [
          {
            title: 'Зачем это нужно',
            text:
              'Бузер и LED — страховка дрона: после падения в высокую траву именно писк помогает его найти, а ночью светодиоды показывают, где аппарат и что с ним. Ещё они предупреждают о низком заряде, когда смотреть в OSD некогда.',
          },
          {
            title: 'Как это работает',
            text:
              'FC включает бузер пином, обычно через транзистор: пьезоэлементу нужно больше тока, чем даёт пин. WS2812 — адресные светодиоды в цепочке, FC передаёт цвет и яркость по одному проводу. В Betaflight их настраивают как beeper и LED strip.',
          },
          {
            title: 'Что ломается и ошибки',
            text:
              'Бузер пищит тихо или молчит — пробит транзистор, плохой контакт или модель на 12 В в выходе 5 В. LED не горят — цепочка перевёрнута по DIN/DOUT или нет общей земли. Бузер, подключённый напрямую к пину, может сжечь порт FC.',
          },
          {
            title: 'Практика: выбор и обслуживание',
            text:
              'Берите бузер на 5 В и ~85 дБ, а WS2812 — на 5 В, ставя первый LED ближе к FC. Если плата без ключа, впаяйте транзистор, включите «маяк» при низком заряде и проверяйте писк перед каждым вылетом.',
          },
        ],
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
        guide: [
          {
            title: 'Para qué sirve',
            text:
              'El zumbador y los LED son el seguro del dron: tras una caída en hierba alta, el pitido es lo que permite encontrarlo; de noche, los LED dicen dónde está y en qué estado. También avisan de batería baja sin mirar el OSD.',
          },
          {
            title: 'Cómo funciona',
            text:
              'La FC activa el zumbador por un pin, normalmente con un transistor porque el piezo pide más corriente de la que el pin da. Los WS2812 son LED direccionables en cadena: la FC manda color y brillo por un solo cable. En Betaflight se configuran como beeper y LED strip.',
          },
          {
            title: 'Qué falla y errores típicos',
            text:
              'El zumbador suena flojo o no suena: transistor quemado, mal contacto o un modelo de 12 V en una salida de 5 V. Los LED no encienden: cadena al revés (DIN/DOUT) o falta masa común. Un zumbador conectado directo al pin puede dañar la FC.',
          },
          {
            title: 'Práctica: elección y mantenimiento',
            text:
              'Elige un zumbador de 5 V y ~85 dB, y LED WS2812 de 5 V con el primero cerca de la FC. Si la placa no trae transistor, suéldalo; activa el «faro» al bajar la batería y prueba el pitido antes de cada vuelo.',
          },
        ],
      },
    },
  },
};

export const PART_LIST: Part[] = PART_ORDER.map((id) => PARTS[id]);

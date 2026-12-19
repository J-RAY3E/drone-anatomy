import type { Lang } from '../data/types';
import { Icon } from './Icon';

type Mode = 'welcome' | 'complete';

interface Props {
  mode: Mode;
  lang: Lang;
  onAction: () => void;
}

const COPY = {
  ru: {
    welcome: {
      eyebrow: 'ИНТЕРАКТИВНЫЙ УЧЕБНЫЙ МАРШРУТ · 8 РАЗДЕЛОВ',
      title: 'Как устроен дрон от питания до полёта',
      lead: 'К концу маршрута вы сможете простыми словами объяснить, откуда берётся тяга, как дрон удерживает равновесие и что проверить перед запуском.',
      steps: [
        'Сначала посмотрим, как рама и детали образуют одну систему.',
        'Проследим, как аккумулятор питает регулятор скорости, мотор и винт.',
        'Узнаем, как датчики и контроллер помогают дрону держать курс.',
        'В конце проверим, готов ли аппарат к полёту.',
      ],
      outcome: 'После курса вы сможете объяснить, как питание и управление помогают дрону подняться в воздух.',
      action: 'Начать с обзора',
    },
    complete: {
      eyebrow: 'МАРШРУТ ЗАВЕРШЁН',
      title: 'Поздравляем! Вы разобрались в системе дрона.',
      lead: 'Теперь вы можете объяснить путь энергии от аккумулятора до винта, роль контроллера и связь между датчиками, управлением и моторами.',
      steps: [
        'Питание превращается во вращение моторов и тягу.',
        'Контроллер сопоставляет команды с показаниями датчиков и меняет скорость моторов.',
        'Перед запуском нужно проверить аппарат, аккумулятор, связь и место полёта.',
      ],
      outcome: 'Следующий шаг: выберите деталь на 3D-модели и объясните, с чем она соединена и что произойдёт при её отказе.',
      action: 'Повторить маршрут',
    },
  },
  en: {
    welcome: {
      eyebrow: 'INTERACTIVE LEARNING PATH · 8 CHAPTERS',
      title: 'How a drone works, from power to flight',
      lead: 'By the end, you will be able to explain where thrust comes from, how the drone stays balanced, and what to check before takeoff.',
      steps: [
        'See how the frame and components form one system.',
        'Follow how the battery powers the speed controller, motor and propeller.',
        'Learn how the sensors and controller help the drone stay on course.',
        'Finish by checking whether the craft is ready to fly.',
      ],
      outcome: 'By the end, you will be able to explain how power and control help the drone lift off.',
      action: 'Start with the overview',
    },
    complete: {
      eyebrow: 'LEARNING PATH COMPLETE',
      title: 'Congratulations! You understand the drone as a system.',
      lead: 'You can now explain how power reaches the propellers, what the flight controller does, and how sensors, control and motors connect.',
      steps: [
        'Electrical power spins the motors; the propellers produce thrust.',
        'The flight controller compares commands with sensor readings and adjusts motor speed.',
        'Before takeoff, check the craft, battery, radio link and flying area.',
      ],
      outcome: 'Next: choose a component on the 3D model and explain what it connects to and what happens if it fails.',
      action: 'Review the path',
    },
  },
} satisfies Record<Lang, Record<Mode, { eyebrow: string; title: string; lead: string; steps: string[]; outcome: string; action: string }>>;

export function CourseModal({ mode, lang, onAction }: Props) {
  const copy = COPY[lang][mode];
  const welcome = mode === 'welcome';

  return (
    <div className="course-modal-layer">
      <section className="course-dialog" role="dialog" aria-modal="true" aria-labelledby="course-title">
        <div className="course-dialog-head">
          <div className="course-mark" aria-hidden="true">
            <Icon name={welcome ? 'drone' : 'check'} size={26} />
          </div>
          <span className="course-eyebrow mono">{copy.eyebrow}</span>
        </div>
        <h2 className="course-title" id="course-title">{copy.title}</h2>
        <p className="course-lead">{copy.lead}</p>
        <ol className="course-steps">
          {copy.steps.map((step, index) => (
            <li key={step}>
              <span className="course-step-number mono">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="course-outcome">{copy.outcome}</p>
        <div className="course-actions">
          <button type="button" className="btn btn-primary" onClick={onAction}>
            {copy.action}
            <Icon name={welcome ? 'arrowRight' : 'rotateRight'} size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

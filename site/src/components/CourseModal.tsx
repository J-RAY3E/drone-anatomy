import { useEffect, useRef } from 'react';
import type { Lang } from '../data/types';
import { Icon } from './Icon';

type Mode = 'welcome' | 'complete';

interface Props {
  mode: Mode;
  lang: Lang;
  onAction: () => void;
  onClose: () => void;
}

const COPY = {
  ru: {
    welcome: {
      eyebrow: 'ИНТЕРАКТИВНЫЙ УЧЕБНЫЙ МАРШРУТ · 8 РАЗДЕЛОВ',
      title: 'Как устроен дрон от питания до полёта',
      lead: 'К концу маршрута вы сможете простыми словами объяснить, откуда берётся тяга, как дрон удерживает равновесие и что проверить перед запуском.',
      stepsTitle: 'Что вы пройдёте',
      steps: [
        'Сначала посмотрим, как рама и детали образуют одну систему.',
        'Проследим, как аккумулятор питает регулятор скорости, мотор и винт.',
        'Узнаем, как датчики и контроллер помогают дрону держать курс.',
        'В конце проверим, готов ли аппарат к полёту.',
      ],
      outcome: 'После курса вы сможете объяснить, как питание и управление помогают дрону подняться в воздух.',
      meta: '4 шага · 8 разделов · 12 деталей',
      action: 'Начать с обзора',
      close: 'Закрыть',
    },
    complete: {
      eyebrow: 'МАРШРУТ ЗАВЕРШЁН',
      title: 'Поздравляем! Вы разобрались в системе дрона.',
      lead: 'Теперь вы можете объяснить путь энергии от аккумулятора до винта, роль контроллера и связь между датчиками, управлением и моторами.',
      stepsTitle: 'Что вы теперь понимаете',
      steps: [
        'Питание превращается во вращение моторов и тягу.',
        'Контроллер сопоставляет команды с показаниями датчиков и меняет скорость моторов.',
        'Перед запуском нужно проверить аппарат, аккумулятор, связь и место полёта.',
      ],
      outcome: 'Следующий шаг: выберите деталь на 3D-модели и объясните, с чем она соединена и что произойдёт при её отказе.',
      meta: 'Маршрут завершён · 8 разделов',
      action: 'Повторить маршрут',
      close: 'Закрыть',
    },
  },
  en: {
    welcome: {
      eyebrow: 'INTERACTIVE LEARNING PATH · 8 CHAPTERS',
      title: 'How a drone works, from power to flight',
      lead: 'By the end, you will be able to explain where thrust comes from, how the drone stays balanced, and what to check before takeoff.',
      stepsTitle: 'What you will cover',
      steps: [
        'See how the frame and components form one system.',
        'Follow how the battery powers the speed controller, motor and propeller.',
        'Learn how the sensors and controller help the drone stay on course.',
        'Finish by checking whether the craft is ready to fly.',
      ],
      outcome: 'By the end, you will be able to explain how power and control help the drone lift off.',
      meta: '4 steps · 8 chapters · 12 parts',
      action: 'Start with the overview',
      close: 'Close',
    },
    complete: {
      eyebrow: 'LEARNING PATH COMPLETE',
      title: 'Congratulations! You understand the drone as a system.',
      lead: 'You can now explain how power reaches the propellers, what the flight controller does, and how sensors, control and motors connect.',
      stepsTitle: 'What you can now explain',
      steps: [
        'Electrical power spins the motors; the propellers produce thrust.',
        'The flight controller compares commands with sensor readings and adjusts motor speed.',
        'Before takeoff, check the craft, battery, radio link and flying area.',
      ],
      outcome: 'Next: choose a component on the 3D model and explain what it connects to and what happens if it fails.',
      meta: 'Path complete · 8 chapters',
      action: 'Review the path',
      close: 'Close',
    },
  },
} satisfies Record<
  Lang,
  Record<
    Mode,
    {
      eyebrow: string;
      title: string;
      lead: string;
      stepsTitle: string;
      steps: string[];
      outcome: string;
      meta: string;
      action: string;
      close: string;
    }
  >
>;

export function CourseModal({ mode, lang, onAction, onClose }: Props) {
  const copy = COPY[lang][mode];
  const welcome = mode === 'welcome';
  const dialogRef = useRef<HTMLElement>(null);
  const titleId = `course-title-${mode}`;
  const leadId = `course-lead-${mode}`;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () => {
      if (!dialog) return [] as HTMLElement[];
      return [...dialog.querySelectorAll<HTMLElement>('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter(
        (el) => el.getAttribute('aria-hidden') !== 'true',
      );
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog?.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    const primary = dialog?.querySelector<HTMLElement>('.course-actions .btn-primary');
    primary?.focus({ preventScroll: true });
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className="course-modal-layer">
      <section
        ref={dialogRef}
        className={`course-dialog is-${mode}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={leadId}
      >
        <div className="course-hero">
          <div className="course-hero-top">
            <div className="course-mark" aria-hidden="true">
              <Icon name={welcome ? 'drone' : 'check'} size={24} />
            </div>
            <span className="course-eyebrow mono">{copy.eyebrow}</span>
            <button
              type="button"
              className="icon-btn course-close"
              aria-label={copy.close}
              title={copy.close}
              onClick={onClose}
            >
              <Icon name="close" size={16} />
            </button>
          </div>
          <div className="course-hero-body">
            <div className="course-hero-copy">
              <h2 className="course-title" id={titleId}>{copy.title}</h2>
              <p className="course-lead" id={leadId}>{copy.lead}</p>
            </div>
            <div className="course-orbit" aria-hidden="true">
              <span className="course-orbit-ring" />
              <span className="course-orbit-core">
                <Icon name={welcome ? 'drone' : 'check'} size={27} />
              </span>
              <span className="course-orbit-dot d1" />
              <span className="course-orbit-dot d2" />
              <span className="course-orbit-dot d3" />
              <span className="course-orbit-dot d4" />
            </div>
          </div>
        </div>

        <div className="course-steps-block">
          <div className="course-steps-head">
            <span className="course-steps-title">{copy.stepsTitle}</span>
            <span className="course-steps-count mono" aria-hidden="true">
              {welcome ? '01—04' : '01—03'}
            </span>
          </div>
          <ol className={`course-steps ${copy.steps.length === 3 ? 'is-three' : 'is-four'}`}>
            {copy.steps.map((step, index) => (
              <li key={step}>
                <span className="course-step-number mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="course-step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="course-outcome">
          <Icon name={welcome ? 'shield' : 'arrowRight'} size={17} />
          <span>{copy.outcome}</span>
        </p>

        <div className="course-actions">
          <span className="course-meta mono">{copy.meta}</span>
          <button type="button" className="btn btn-primary course-action" onClick={onAction}>
            {copy.action}
            <Icon name={welcome ? 'arrowRight' : 'rotateRight'} size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

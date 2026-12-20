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
      eyebrow: 'СИСТЕМА FPV · СТАРТ',
      title: 'От рамы до полёта',
      lead: 'Соберём понятную картину дрона: что держит конструкцию, куда идёт энергия, кто управляет моторами и что проверить перед запуском.',
      stepsTitle: 'Маршрут разбора',
      steps: [
        'Что держит детали вместе и задаёт геометрию?',
        'Как энергия аккумулятора превращается в тягу?',
        'Как контроллер понимает движение и меняет команды?',
        'Что проверить до подключения аккумулятора?',
      ],
      outcome: 'Вы будете видеть не набор деталей, а одну работающую систему.',
      meta: '8 разделов · 12 деталей · FPV 5″',
      action: 'Начать разбор',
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
      eyebrow: 'FPV SYSTEM · START',
      title: 'From frame to flight',
      lead: 'Build a clear picture of the drone: what holds the frame, where power goes, who controls the motors and what to check before takeoff.',
      stepsTitle: 'Your route through the system',
      steps: [
        'What holds the components together and sets the geometry?',
        'How does battery energy become thrust?',
        'How does the controller read motion and change commands?',
        'What should be checked before connecting the battery?',
      ],
      outcome: 'You will see one working system, not a pile of separate parts.',
      meta: '8 chapters · 12 parts · FPV 5″',
      action: 'Start the breakdown',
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

    const primary = dialog?.querySelector<HTMLElement>('.course-actions .btn-primary') || dialog?.querySelector<HTMLElement>('.course-action');
    primary?.focus({ preventScroll: true });
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  const nodes = [
    { icon: 'frame', label: lang === 'ru' ? 'Рама' : 'Frame' },
    { icon: 'bolt', label: lang === 'ru' ? 'Питание' : 'Power' },
    { icon: 'fc', label: lang === 'ru' ? 'Управление' : 'Control' },
    { icon: 'checklist', label: lang === 'ru' ? 'Проверка' : 'Check' },
  ];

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
        <button
          type="button"
          className="icon-btn course-close"
          aria-label={copy.close}
          title={copy.close}
          onClick={onClose}
        >
          <Icon name="close" size={16} />
        </button>

        <div className="course-hero">
          <div className="course-hero-copy">
            <span className="course-eyebrow mono">{copy.eyebrow}</span>
            <h2 className="course-title" id={titleId}>{copy.title}</h2>
            <p className="course-lead" id={leadId}>{copy.lead}</p>
          </div>

          <div
            className="course-orbit"
            role="group"
            aria-label={lang === 'ru' ? 'Четыре шага разбора дрона' : 'Four steps to understand the drone'}
          >
            <svg className="course-orbit-rings" viewBox="0 0 228 228" aria-hidden="true" focusable="false">
              <circle cx="114" cy="114" r="100" className="orbit-ring" />
              <circle cx="114" cy="114" r="76" className="orbit-ring orbit-ring-muted" />
              <circle cx="114" cy="114" r="100" className="orbit-arc" />
            </svg>
            <span className="course-orbit-core" aria-hidden="true">
              <Icon name={welcome ? 'drone' : 'check'} size={20} />
              <b>{lang === 'ru' ? 'АНАТОМИЯ' : 'ANATOMY'}</b>
            </span>
            {nodes.map((node, index) => (
              <span key={node.label} className={`course-orbit-node orbit-node-${index + 1}`}>
                <span className="course-orbit-node-icon" aria-hidden="true">
                  <Icon name={node.icon} size={14} />
                </span>
                <span className="course-orbit-node-label mono">
                  <i>0{index + 1}</i>{node.label}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="course-steps-block">
          <h3 className="course-steps-title">{copy.stepsTitle}</h3>
          <ol className={`course-steps ${copy.steps.length === 3 ? 'is-three' : 'is-four'}`}>
            {copy.steps.map((step, index) => (
              <li key={step}>
                <span className="course-step-index mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="course-step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="course-outcome">
          <Icon name={welcome ? 'target' : 'check'} size={15} />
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

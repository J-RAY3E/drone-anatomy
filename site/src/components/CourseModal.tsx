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
      title: 'Как устроен дрон',
      steps: [
        'Рама и компоновка',
        'Питание и тяга',
        'Контроллер и датчики',
        'Проверка перед стартом',
      ],
      stepsLabel: 'Темы разбора',
      action: 'Начать',
      close: 'Закрыть',
    },
    complete: {
      title: 'Разбор завершён',
      steps: [
        'Путь энергии до винта',
        'Контроллер и датчики',
        'Проверка перед стартом',
      ],
      stepsLabel: 'Итоги разбора',
      action: 'Ещё раз',
      close: 'Закрыть',
    },
  },
  en: {
    welcome: {
      title: 'How the drone works',
      steps: [
        'Frame and layout',
        'Power and thrust',
        'Controller and sensors',
        'Pre-flight check',
      ],
      stepsLabel: 'Walkthrough topics',
      action: 'Start',
      close: 'Close',
    },
    complete: {
      title: 'Walkthrough complete',
      steps: [
        'Power path to the propellers',
        'Controller and sensors',
        'Pre-flight check',
      ],
      stepsLabel: 'Walkthrough summary',
      action: 'Again',
      close: 'Close',
    },
  },
} satisfies Record<
  Lang,
  Record<
    Mode,
    {
      title: string;
      steps: string[];
      stepsLabel: string;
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

    const primary = dialog?.querySelector<HTMLElement>('.course-action');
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
          <h2 className="course-title" id={titleId}>{copy.title}</h2>

          <div
            className="course-orbit"
            role="group"
            aria-label={lang === 'ru' ? 'Четыре темы разбора дрона' : 'Four drone walkthrough topics'}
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

          <ol
            className={`course-steps ${copy.steps.length === 3 ? 'is-three' : 'is-four'}`}
            aria-label={copy.stepsLabel}
          >
            {copy.steps.map((step, index) => (
              <li key={step}>
                <span className="course-step-index mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="course-step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="course-actions">
          <button type="button" className="btn btn-primary course-action" onClick={onAction}>
            {copy.action}
            <Icon name={welcome ? 'arrowRight' : 'rotateRight'} size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

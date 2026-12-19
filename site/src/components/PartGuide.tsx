import { useId, useState } from 'react';
import type { GuideStep, Lang } from '../data/types';
import { Icon } from './Icon';
import { RichText } from './RichText';
import '../styles/part-guide.css';

const LABELS: Record<
  Lang,
  {
    routeTitle: string;
    routeBadge: string;
    routeNodes: string[];
    level: string;
    openHint: string;
  }
> = {
  ru: {
    routeTitle: 'Путь: от нуля до практики',
    routeBadge: 'Уровни 0-3',
    routeNodes: ['Смысл', 'Механизм', 'Риски', 'Практика'],
    level: 'Уровень',
    openHint: 'Нажмите на уровень, чтобы раскрыть',
  },
  en: {
    routeTitle: 'Path: from basics to practice',
    routeBadge: 'Levels 0-3',
    routeNodes: ['Purpose', 'Mechanism', 'Risks', 'Practice'],
    level: 'Level',
    openHint: 'Select a level to expand it',
  },
};

interface Props {
  lang: Lang;
  steps: GuideStep[];
  onOpenGlossary: (termId?: string) => void;
}

/**
 * Zero-to-hero guide for a part: a compact 0→3 route bar plus an accordion
 * (level 0 = why, 1 = how, 2 = failures, 3 = choosing & maintenance).
 * First level is open by default; clicking a route node or a header switches it.
 */
export function PartGuide({ lang, steps, onOpenGlossary }: Props) {
  const l = LABELS[lang];
  const baseId = useId();
  const [open, setOpen] = useState(0);

  if (steps.length === 0) return null;

  const toggle = (i: number) => setOpen((cur) => (cur === i ? -1 : i));

  return (
    <div className="guide">
      <div className="guide-route">
        <div className="guide-route-top">
          <span className="guide-route-title">{l.routeTitle}</span>
          <span className="guide-route-badge">{l.routeBadge}</span>
        </div>
        <div className="guide-route-track">
          {steps.map((step, i) => {
            const active = open === i;
            return (
              <button
                key={step.title}
                type="button"
                className={`guide-route-node${active ? ' is-active' : ''}${i < open ? ' is-passed' : ''}`}
                onClick={() => setOpen(i)}
                aria-pressed={active}
                aria-label={`${l.level} ${i}: ${step.title}`}
                title={l.openHint}
              >
                <span className="guide-route-dot">{i}</span>
                <span className="guide-route-label">{l.routeNodes[i] ?? step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ol className="guide-steps">
        {steps.map((step, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-guide-${i}`;
          return (
            <li
              key={step.title}
              className={`guide-step${isOpen ? ' is-open' : ''}`}
              data-level={i}
            >
              <button
                type="button"
                className="guide-step-head"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="guide-step-num" aria-hidden="true">
                  {i}
                </span>
                <span className="guide-step-headtext">
                  <span className="guide-step-kicker">
                    {l.level} {i}
                  </span>
                  <span className="guide-step-title">{step.title}</span>
                </span>
                <Icon name="chevronDown" size={15} className="guide-step-chevron" />
              </button>
              {isOpen && (
                <div className="guide-step-body" id={panelId}>
                  <p className="guide-step-text">
                    <RichText text={step.text} lang={lang} onGlossary={onOpenGlossary} />
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

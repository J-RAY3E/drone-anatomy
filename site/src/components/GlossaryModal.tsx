import { useEffect, useRef, useState } from 'react';
import {
  GLOSSARY,
  GLOSSARY_GROUPS,
  GLOSSARY_GROUP_ORDER,
  type GlossaryGroup,
} from '../data/glossary';
import type { Lang } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

interface Props {
  open: boolean;
  lang: Lang;
  /** Glossary entry to reveal, centre and flash when the dialog opens. */
  focusId: string | null;
  reduceMotion: boolean;
  onClose: () => void;
}

export function GlossaryModal({ open, lang, focusId, reduceMotion, onClose }: Props) {
  const t = UI[lang];
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setHighlight(null);
      return;
    }
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);

    const raf = requestAnimationFrame(() => {
      if (focusId) {
        const row = document.getElementById(`gloss-${focusId}`);
        const modal = dialogRef.current;
        if (row && modal) {
          const modalRect = modal.getBoundingClientRect();
          const rowRect = row.getBoundingClientRect();
          const top =
            modal.scrollTop +
            (rowRect.top - modalRect.top) -
            Math.max(0, (modal.clientHeight - rowRect.height) / 2);
          modal.scrollTo({
            top: Math.max(0, top),
            behavior: reduceMotion ? 'auto' : 'smooth',
          });
          setHighlight(focusId);
          return;
        }
      }
      dialogRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey, true);
      restoreRef.current?.focus?.();
    };
  }, [open, focusId, reduceMotion, onClose]);

  useEffect(() => {
    if (!open || !highlight) return;
    const timer = window.setTimeout(() => {
      setHighlight((current) => (current === highlight ? null : current));
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [open, highlight]);

  if (!open) return null;

  return (
    <div className="modal-layer modal-layer-glossary">
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div
        className="modal glossary-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="glossary-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <header className="modal-head">
          <div>
            <span className="kicker">{t.glossaryBtn}</span>
            <h2 className="modal-title" id="glossary-title">
              {t.glossaryTitle}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close} title={t.close}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <p className="modal-lead">{t.glossaryLead}</p>

        <table className="glossary-table">
          <thead>
            <tr>
              <th scope="col">{t.glossaryTerm}</th>
              <th scope="col">{t.glossaryMeaning}</th>
            </tr>
          </thead>
          {GLOSSARY_GROUP_ORDER.map((group: GlossaryGroup) => {
            const entries = GLOSSARY.filter((entry) => entry.group === group);
            if (entries.length === 0) return null;
            return (
              <tbody key={group}>
                <tr className="glossary-group-row">
                  <th colSpan={2} scope="colgroup">
                    {GLOSSARY_GROUPS[group][lang]}
                  </th>
                </tr>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    id={`gloss-${entry.id}`}
                    data-term={entry.id}
                    className={`glossary-row${highlight === entry.id ? ' is-highlight' : ''}`}
                  >
                    <th scope="row" className="glossary-term">
                      {entry.term[lang]}
                    </th>
                    <td className="glossary-def">{entry.definition[lang]}</td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>

        <p className="glossary-source-note">
          {t.glossaryNote}{' '}
          <a
            href="https://docs.geoscan.ru/pioneer/database/wiki/design/frames/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.glossarySourceLink}
            <Icon name="external" size={11} />
          </a>
        </p>

        <footer className="modal-foot">
          <span className="mono modal-count">
            {GLOSSARY.length} · {t.glossaryCount}
          </span>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.glossaryClose}
          </button>
        </footer>
      </div>
    </div>
  );
}

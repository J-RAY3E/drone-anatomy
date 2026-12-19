import { useEffect } from 'react';
import { SOURCES, SOURCE_KINDS } from '../data/sources';
import type { Lang } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

interface Props {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export function SourcesModal({ open, lang, onClose }: Props) {
  const t = UI[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label={t.sourcesTitle}>
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div className="modal">
        <header className="modal-head">
          <div>
            <span className="kicker">{t.sourcesBtn}</span>
            <h2 className="modal-title">{t.sourcesTitle}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close} title={t.close}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <p className="modal-lead">{t.sourcesLead}</p>

        <ol className="sources-list">
          {SOURCES.map((s, i) => (
            <li key={s.id} className="source-item">
              <span className="source-num mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="source-body">
                <div className="source-top">
                  <span className="source-kind">{SOURCE_KINDS[s.kind][lang]}</span>
                  <span className="source-org mono">{s.org[lang]}</span>
                </div>
                <a className="source-link" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title[lang]}
                  <Icon name="external" size={13} />
                </a>
                <p className="source-note">{s.note[lang]}</p>
                <div className="chip-row source-tags">
                  {s.tags[lang].map((tag) => (
                    <span key={tag} className="tag-mini">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <footer className="modal-foot">
          <span className="mono modal-count">{SOURCES.length} · {t.sourcesBtn}</span>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.sourcesClose}
          </button>
        </footer>
      </div>
    </div>
  );
}

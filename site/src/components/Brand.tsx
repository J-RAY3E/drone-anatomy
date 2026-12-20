import type { Lang } from '../data/types';
import { UI } from '../data/ui';

export function Brand({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const words = t.brandTitle.split(' ');
  const accent = words.length > 1 ? words.pop()! : '';
  const lead = words.join(' ');

  return (
    <header className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 52 52" focusable="false">
          <rect x="1" y="1" width="50" height="50" rx="14" fill="var(--ink)" />
          <g fill="none" stroke="var(--card)" strokeWidth="2.4" strokeLinecap="round">
            <path d="M18.5 18.5 24 24M33.5 18.5 28 24M33.5 33.5 28 28M18.5 33.5 24 28" />
            <circle cx="15" cy="15" r="4.6" />
            <circle cx="37" cy="15" r="4.6" />
            <circle cx="15" cy="37" r="4.6" />
            <circle cx="37" cy="37" r="4.6" />
          </g>
          <circle cx="26" cy="26" r="4.2" fill="var(--amber)" />
        </svg>
      </div>
      <div className="brand-text">
        <h1 className="brand-title">
          {lead}
          {accent && (
            <>
              {' '}
              <span className="brand-title-accent">{accent}</span>
            </>
          )}
        </h1>
        <p className="brand-sub">{t.brandSub}</p>
      </div>
    </header>
  );
}

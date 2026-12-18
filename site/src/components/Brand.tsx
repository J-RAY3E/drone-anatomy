import type { Lang } from '../data/types';
import { UI } from '../data/ui';

export function Brand({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <header className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="52" height="52">
          <circle cx="32" cy="32" r="30" fill="#26324d" />
          <g fill="none" stroke="#f7eedd" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 22 42 42M42 22 22 42" opacity="0.45" />
            <circle cx="19" cy="19" r="6.5" />
            <circle cx="45" cy="19" r="6.5" />
            <circle cx="19" cy="45" r="6.5" />
            <circle cx="45" cy="45" r="6.5" />
          </g>
          <circle cx="32" cy="32" r="5.2" fill="#e59b30" />
          <circle cx="32" cy="32" r="2.1" fill="#26324d" />
        </svg>
      </div>
      <div className="brand-text">
        <h1 className="brand-title">{t.brandTitle}</h1>
        <p className="brand-sub">
          {t.brandSub.split('·').map((chunk, i) => (
            <span key={i}>
              {i > 0 && <i className="brand-dot" aria-hidden="true" />}
              {chunk.trim()}
            </span>
          ))}
        </p>
      </div>
    </header>
  );
}

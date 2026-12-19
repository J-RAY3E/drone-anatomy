import type { Lang } from '../data/types';
import { UI } from '../data/ui';

export function Brand({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <header className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 72 72" width="62" height="62">
          <circle cx="36" cy="36" r="34" fill="#14254b" stroke="#79a8ff" strokeWidth="2" />
          <path d="M23 23 32 32M49 23 40 32M23 49 32 40M49 49 40 40" fill="none" stroke="#a64cff" strokeWidth="7" strokeLinecap="round" />
          <circle cx="20" cy="20" r="10" fill="#79a8ff" />
          <circle cx="52" cy="20" r="10" fill="#ffba33" />
          <circle cx="20" cy="52" r="10" fill="#a64cff" />
          <circle cx="52" cy="52" r="10" fill="#79a8ff" />
          <circle cx="20" cy="20" r="3" fill="#14254b" />
          <circle cx="52" cy="20" r="3" fill="#14254b" />
          <circle cx="20" cy="52" r="3" fill="#14254b" />
          <circle cx="52" cy="52" r="3" fill="#14254b" />
          <circle cx="36" cy="36" r="9" fill="#ffba33" stroke="#14254b" strokeWidth="3" />
        </svg>
      </div>
      <div className="brand-text">
        <h1 className="brand-title">{t.brandTitle}</h1>
        <p className="brand-sub">
          {t.brandSub.split('·').map((chunk, i) => (
            <span key={i} className={`brand-phrase brand-phrase-${i + 1}`}>
              {i > 0 && <i className="brand-dot" aria-hidden="true" />}
              {chunk.trim()}
            </span>
          ))}
        </p>
      </div>
    </header>
  );
}

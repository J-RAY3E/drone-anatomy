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
        <svg viewBox="0 0 72 72" width="46" height="46">
          <circle cx="36" cy="36" r="34" fill="#14254b" stroke="#79a8ff" strokeWidth="2" />
          <path d="M23 23 32 32M49 49 40 40" fill="none" stroke="#79a8ff" strokeWidth="7" strokeLinecap="round" />
          <path d="M49 23 40 32M23 49 32 40" fill="none" stroke="#ffba33" strokeWidth="7" strokeLinecap="round" />
          <circle cx="20" cy="20" r="10" fill="#79a8ff" />
          <circle cx="52" cy="20" r="10" fill="#ffba33" />
          <circle cx="20" cy="52" r="10" fill="#ffba33" />
          <circle cx="52" cy="52" r="10" fill="#79a8ff" />
          <circle cx="20" cy="20" r="3" fill="#14254b" />
          <circle cx="52" cy="20" r="3" fill="#14254b" />
          <circle cx="20" cy="52" r="3" fill="#14254b" />
          <circle cx="52" cy="52" r="3" fill="#14254b" />
          <circle cx="36" cy="36" r="9" fill="#05070d" stroke="#14254b" strokeWidth="3" />
        </svg>
      </div>
      <div className="brand-text">
        <span className="brand-kicker">
          <span className="brand-kicker-rule" aria-hidden="true" />
          ITMO · TRACK 02
        </span>
        <h1 className="brand-title">
          {lead}
          {accent && (
            <>
              {' '}
              <span className="brand-title-accent">{accent}</span>
            </>
          )}
        </h1>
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

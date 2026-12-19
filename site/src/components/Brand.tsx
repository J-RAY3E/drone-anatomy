import type { Lang } from '../data/types';
import { UI } from '../data/ui';

function softCase(value: string, lang: Lang) {
  const locale = lang === 'ru' ? 'ru-RU' : 'en-US';
  const lower = value.toLocaleLowerCase(locale);
  return lower.charAt(0).toLocaleUpperCase(locale) + lower.slice(1);
}

export function Brand({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const words = t.brandTitle.split(' ');
  const accent = words.length > 1 ? words.pop()! : '';
  const lead = words.join(' ');

  return (
    <header className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 72 72" width="46" height="46">
          <circle cx="36" cy="36" r="32" fill="var(--card)" stroke="var(--brand-blue)" strokeWidth="2.4" />
          <path d="M24 24 32.5 32.5M48 48 39.5 39.5" fill="none" stroke="var(--brand-blue)" strokeWidth="7" strokeLinecap="round" />
          <path d="M48 24 39.5 32.5M24 48 32.5 39.5" fill="none" stroke="var(--brand-yellow)" strokeWidth="7" strokeLinecap="round" />
          <circle cx="20" cy="20" r="10" fill="var(--brand-blue)" />
          <circle cx="52" cy="20" r="10" fill="var(--brand-yellow)" />
          <circle cx="20" cy="52" r="10" fill="var(--brand-yellow)" />
          <circle cx="52" cy="52" r="10" fill="var(--brand-blue)" />
          <circle cx="20" cy="20" r="3.2" fill="var(--ink)" />
          <circle cx="52" cy="20" r="3.2" fill="var(--ink)" />
          <circle cx="20" cy="52" r="3.2" fill="var(--ink)" />
          <circle cx="52" cy="52" r="3.2" fill="var(--ink)" />
          <circle cx="36" cy="36" r="9" fill="var(--ink)" stroke="var(--card)" strokeWidth="3" />
          <circle cx="36" cy="36" r="2.6" fill="var(--brand-yellow)" />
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
              {softCase(chunk.trim(), lang)}
            </span>
          ))}
        </p>
      </div>
    </header>
  );
}

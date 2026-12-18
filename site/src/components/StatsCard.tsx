import { useEffect, useState } from 'react';
import type { Lang, PartId } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

interface Props {
  lang: Lang;
  explored: PartId[];
}

function stamp(d: Date, lang: Lang) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const time = d.toLocaleTimeString(lang === 'ru' ? 'ru-RU' : 'es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  if (lang === 'ru') return { date: `${dd}.${mm}.${d.getFullYear()}`, time };
  const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  return { date: `${months[d.getMonth()]} ${dd}, ${d.getFullYear()}`, time };
}

export function StatsCard({ lang, explored }: Props) {
  const t = UI[lang];
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const s = stamp(now, lang);
  const total = 12;
  const pct = Math.round((explored.length / total) * 100);

  return (
    <section className="card stats-card" aria-label={t.explored}>
      <div className="stats-icon" aria-hidden="true">
        <Icon name="book" size={24} />
      </div>
      <div className="stats-main">
        <div className="stats-row">
          <span className="stats-kicker">{t.explored}</span>
          <span className="stats-count mono">
            {explored.length}/{total}
          </span>
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={explored.length}
          aria-label={t.explored}
        >
          <span className="progress-fill" style={{ width: `${Math.max(pct, 3)}%` }} />
        </div>
      </div>
      <div className="stats-clock mono" aria-hidden="true">
        <span>{s.date}</span>
        <span>{s.time}</span>
      </div>
    </section>
  );
}

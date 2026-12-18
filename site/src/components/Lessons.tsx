import { useEffect, useRef } from 'react';
import { CHAPTERS } from '../data/chapters';
import type { Chapter, Lang, PartId } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

interface Props {
  lang: Lang;
  activeId: string;
  visited: string[];
  explored: PartId[];
  onSelect: (id: string) => void;
}

function chapterDone(ch: Chapter, explored: PartId[]) {
  return ch.parts.length > 0 && ch.parts.every((p) => explored.includes(p));
}

export function Lessons({ lang, activeId, visited, explored, onSelect }: Props) {
  const t = UI[lang];
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLElement>('.lesson.is-active');
    if (active) {
      const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  }, [activeId]);

  const scrollBy = (dir: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    strip.scrollBy({ left: dir * Math.max(260, strip.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <section className="lessons" aria-label={t.lessonsTitle}>
      <div className="lessons-head">
        <div>
          <h2 className="section-title">{t.lessonsTitle}</h2>
          <p className="section-sub">{t.lessonsSub}</p>
        </div>
        <div className="lessons-arrows">
          <button className="icon-btn" onClick={() => scrollBy(-1)} aria-label={t.scrollPrev} title={t.scrollPrev}>
            <Icon name="arrowLeft" size={16} />
          </button>
          <button className="icon-btn" onClick={() => scrollBy(1)} aria-label={t.scrollNext} title={t.scrollNext}>
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      <div className="lessons-strip" ref={stripRef}>
        {CHAPTERS.map((ch) => {
          const ct = ch.text[lang];
          const active = ch.id === activeId;
          const done = chapterDone(ch, explored);
          const wasVisited = visited.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              className={`lesson ${active ? 'is-active' : ''}`}
              onClick={() => onSelect(ch.id)}
              aria-current={active ? 'step' : undefined}
            >
              <span className="lesson-icon" style={{ background: ch.color + '18', color: ch.color, borderColor: ch.color + '44' }}>
                <Icon name={ch.icon} size={24} />
              </span>
              <span className="lesson-text">
                <span className="lesson-kicker mono">
                  {ch.num}
                  {done ? <Icon name="check" size={11} /> : wasVisited ? <span className="lesson-dot" aria-hidden="true" /> : null}
                </span>
                <span className="lesson-title">{ct.title}</span>
              </span>
              <span className="lesson-go" aria-hidden="true">
                <Icon name="arrowRight" size={16} />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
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

const STATUS: Record<Lang, { chapter: string; done: string; visited: string }> = {
  ru: { chapter: 'Раздел', done: 'Пройден', visited: 'Просмотрен' },
  es: { chapter: 'Sección', done: 'Completado', visited: 'Visitado' },
};

function chapterDone(ch: Chapter, explored: PartId[]) {
  return ch.parts.length > 0 && ch.parts.every((p) => explored.includes(p));
}

export function Lessons({ lang, activeId, visited, explored, onSelect }: Props) {
  const t = UI[lang];
  const st = STATUS[lang];
  const stripRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ prev: false, next: false });

  const syncEdges = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const prev = strip.scrollLeft > 4;
    const next = strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 4;
    setEdges((cur) => (cur.prev === prev && cur.next === next ? cur : { prev, next }));
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    syncEdges();
    const ro = new ResizeObserver(syncEdges);
    ro.observe(strip);
    return () => ro.disconnect();
  }, [syncEdges]);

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
          <button
            className="icon-btn"
            onClick={() => scrollBy(-1)}
            disabled={!edges.prev}
            aria-label={t.scrollPrev}
            title={t.scrollPrev}
          >
            <Icon name="arrowLeft" size={16} />
          </button>
          <button
            className="icon-btn"
            onClick={() => scrollBy(1)}
            disabled={!edges.next}
            aria-label={t.scrollNext}
            title={t.scrollNext}
          >
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      <div className="lessons-strip" ref={stripRef} onScroll={syncEdges}>
        {CHAPTERS.map((ch) => {
          const ct = ch.text[lang];
          const active = ch.id === activeId;
          const done = chapterDone(ch, explored);
          const wasVisited = visited.includes(ch.id);
          const cls = `lesson${active ? ' is-active' : ''}${done ? ' is-done' : ''}${wasVisited && !done ? ' is-visited' : ''}`;
          return (
            <button
              key={ch.id}
              type="button"
              className={cls}
              style={{ ['--ch' as string]: ch.color }}
              onClick={() => onSelect(ch.id)}
              aria-current={active ? 'step' : undefined}
              title={ct.title}
            >
              <span className="lesson-thumb" aria-hidden="true">
                <span className="lesson-thumb-icon">
                  <Icon name={ch.icon} size={23} />
                </span>
                <span className="lesson-thumb-num mono">{ch.num}</span>
                {done ? (
                  <span className="lesson-thumb-badge">
                    <Icon name="check" size={10} />
                  </span>
                ) : wasVisited ? (
                  <span className="lesson-thumb-pip" />
                ) : null}
              </span>
              <span className="lesson-text">
                <span className={`lesson-kicker mono${done ? ' is-done' : wasVisited ? ' is-visited' : ''}`}>
                  {done ? (
                    <>
                      <Icon name="check" size={11} />
                      <span className="lesson-state">{st.done}</span>
                    </>
                  ) : wasVisited ? (
                    <>
                      <span className="lesson-dot" aria-hidden="true" />
                      <span className="lesson-state">{st.visited}</span>
                    </>
                  ) : (
                    <span className="lesson-state">
                      {st.chapter} {ch.num}
                    </span>
                  )}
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

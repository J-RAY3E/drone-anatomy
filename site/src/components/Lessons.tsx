import { useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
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
  en: { chapter: 'Chapter', done: 'Done', visited: 'Visited' },
};

function chapterDone(ch: Chapter, explored: PartId[]) {
  return ch.parts.length > 0 && ch.parts.every((p) => explored.includes(p));
}

export function Lessons({ lang, activeId, visited, explored, onSelect }: Props) {
  const t = UI[lang];
  const st = STATUS[lang];
  const stripRef = useRef<HTMLDivElement>(null);
  const hoverDir = useRef(0);
  const rafRef = useRef(0);
  const lastTs = useRef(0);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLElement>('.lesson.is-active');
    if (active) {
      const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  }, [activeId]);

  // Hover-scroll: rest the pointer near the right edge to advance, near the
  // left edge to go back. Touch devices keep native swipe scrolling.
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const step = (ts: number) => {
    const strip = stripRef.current;
    const dir = hoverDir.current;
    if (!strip || !dir) return;
    const dt = Math.min(ts - lastTs.current, 40);
    lastTs.current = ts;
    const max = strip.scrollWidth - strip.clientWidth;
    const next = Math.min(max, Math.max(0, strip.scrollLeft + dir * dt * 0.85));
    strip.scrollLeft = next;
    if ((dir > 0 && next < max - 0.5) || (dir < 0 && next > 0.5)) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      hoverDir.current = 0;
    }
  };

  const setDir = (dir: number) => {
    if (dir === hoverDir.current) return;
    hoverDir.current = dir;
    cancelAnimationFrame(rafRef.current);
    if (dir !== 0) {
      lastTs.current = performance.now();
      rafRef.current = requestAnimationFrame(step);
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const strip = stripRef.current;
    if (!strip) return;
    const max = strip.scrollWidth - strip.clientWidth;
    if (max <= 2) {
      setDir(0);
      return;
    }
    const r = strip.getBoundingClientRect();
    const x = e.clientX - r.left;
    const zone = Math.min(110, r.width * 0.16);
    if (x >= r.width - zone && strip.scrollLeft < max - 0.5) setDir(1);
    else if (x <= zone && strip.scrollLeft > 0.5) setDir(-1);
    else setDir(0);
  };

  return (
    <section className="lessons" aria-label={t.lessonsTitle}>
      <div
        className="lessons-strip"
        ref={stripRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setDir(0)}
        onPointerCancel={() => setDir(0)}
        onPointerDown={() => setDir(0)}
      >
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

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { GLOSSARY, GLOSSARY_MAP, collectGlossaryIds } from '../data/glossary';
import { PARTS } from '../data/parts';
import type { Chapter, Lang, Part, PartId, Spec } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';
import { PartGuide } from './PartGuide';
import { PowerPath } from './PowerPath';
import { RichText } from './RichText';

const RELATED: Record<PartId, PartId[]> = {
  frame: ['motor', 'battery', 'payload'],
  motor: ['prop', 'esc', 'battery'],
  prop: ['motor', 'fc', 'frame'],
  battery: ['esc', 'fc', 'payload'],
  esc: ['fc', 'battery', 'motor'],
  fc: ['esc', 'receiver', 'gps', 'camera'],
  camera: ['vtx', 'fc', 'payload'],
  vtx: ['camera', 'receiver', 'fc'],
  receiver: ['fc', 'vtx', 'gps'],
  gps: ['fc', 'receiver'],
  payload: ['frame', 'battery', 'camera'],
  buzzer: ['fc', 'battery'],
};

interface Props {
  lang: Lang;
  part: Part | null;
  chapter: Chapter;
  chapterIdx: number;
  chapterCount: number;
  explored: PartId[];
  onSelectPart: (id: PartId) => void;
  onBackToChapter: () => void;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  onPrevPart: () => void;
  onNextPart: () => void;
  onOpenSources: () => void;
  onOpenGlossary: (termId?: string) => void;
}

function SpecTable({
  specs,
  lang,
  onOpenGlossary,
}: {
  specs: Spec[];
  lang: Lang;
  onOpenGlossary: (termId?: string) => void;
}) {
  return (
    <dl className="spec-table">
      {specs.map((s) => (
        <div className="spec-row" key={s.label}>
          <dt>
            <RichText text={s.label} lang={lang} onGlossary={onOpenGlossary} />
          </dt>
          <dd>
            <RichText text={s.value} lang={lang} onGlossary={onOpenGlossary} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function InfoCard(props: Props) {
  const { lang, part, chapter, chapterIdx, chapterCount, explored } = props;
  const t = UI[lang];
  const [tab, setTab] = useState('overview');
  const bodyRef = useRef<HTMLDivElement>(null);
  const hoverDirRef = useRef(0);
  const hoverSpeedRef = useRef(0);
  const hoverRafRef = useRef(0);
  const hoverLastTsRef = useRef(0);
  const [fade, setFade] = useState({ top: false, bottom: false });
  const ch = chapter.text[lang];

  const updateFade = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    const top = el.scrollTop > 4;
    const bottom = el.scrollHeight - el.scrollTop - el.clientHeight > 6;
    setFade((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
  }, []);

  const tabs = part
    ? [
        { id: 'overview', label: t.tabPartFunction, icon: 'info' },
        { id: 'connections', label: t.tabPartSystem, icon: 'flow' },
        { id: 'details', label: t.tabPartPractice, icon: 'book' },
      ]
    : [
        { id: 'overview', label: t.tabOverview, icon: 'target' },
        { id: 'points', label: t.tabPoints, icon: 'idea' },
        { id: 'facts', label: t.tabFacts, icon: 'checklist' },
      ];

  const activeTab = tabs.some((x) => x.id === tab) ? tab : 'overview';
  const tabContext: { step: string; title: string; hint: string } = part
    ? ({
        overview: { step: '01', title: t.tabPartFunction, hint: t.partRoleHint },
        connections: { step: '02', title: t.tabPartSystem, hint: t.partSystemHint },
        details: { step: '03', title: t.tabPartPractice, hint: t.partPracticeHint },
      } as Record<string, { step: string; title: string; hint: string }>)[activeTab]
    : ({
        overview: { step: '01', title: t.chapterContextTitle, hint: t.chapterContextHint },
        points: { step: '02', title: t.chapterPrinciplesTitle, hint: t.chapterPrinciplesHint },
        facts: { step: '03', title: t.chapterFactsTitle, hint: t.chapterFactsHint },
      } as Record<string, { step: string; title: string; hint: string }>)[activeTab];

  // Hover-scroll (same idea as the lessons strip): rest the pointer near the
  // bottom edge to read downward, near the top edge to go back. Touch devices
  // keep native swipe scrolling; wheel and keyboard scrolling stay untouched.
  const stepHoverScroll = (ts: number) => {
    const el = bodyRef.current;
    const dir = hoverDirRef.current;
    if (!el || !dir) {
      hoverRafRef.current = 0;
      return;
    }
    const dt = Math.min(ts - hoverLastTsRef.current, 40);
    hoverLastTsRef.current = ts;
    const max = el.scrollHeight - el.clientHeight;
    const next = Math.min(max, Math.max(0, el.scrollTop + dir * hoverSpeedRef.current * dt));
    el.scrollTop = next;
    if ((dir > 0 && next < max - 0.5) || (dir < 0 && next > 0.5)) {
      hoverRafRef.current = requestAnimationFrame(stepHoverScroll);
    } else {
      hoverRafRef.current = 0;
      hoverDirRef.current = 0;
      hoverSpeedRef.current = 0;
    }
  };

  const updateHoverScroll = (dir: number, speed: number) => {
    if (!dir) {
      hoverDirRef.current = 0;
      hoverSpeedRef.current = 0;
      cancelAnimationFrame(hoverRafRef.current);
      hoverRafRef.current = 0;
      return;
    }
    hoverDirRef.current = dir;
    hoverSpeedRef.current = speed;
    if (!hoverRafRef.current) {
      hoverLastTsRef.current = performance.now();
      hoverRafRef.current = requestAnimationFrame(stepHoverScroll);
    }
  };

  const onBodyPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = bodyRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 2) {
      updateHoverScroll(0, 0);
      return;
    }
    const rect = el.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const zone = Math.min(64, rect.height * 0.18);
    if (y >= rect.height - zone && el.scrollTop < max - 0.5) {
      const depth = Math.min(1, (y - (rect.height - zone)) / zone);
      updateHoverScroll(1, 0.12 + Math.pow(depth, 1.5) * 0.6);
    } else if (y <= zone && el.scrollTop > 0.5) {
      const depth = Math.min(1, (zone - y) / zone);
      updateHoverScroll(-1, 0.12 + Math.pow(depth, 1.5) * 0.6);
    } else {
      updateHoverScroll(0, 0);
    }
  };

  useEffect(() => () => cancelAnimationFrame(hoverRafRef.current), []);

  // Reset the reading position when the content changes and track whether the
  // text overflows above/below so the fade masks only appear where content continues.
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTop = 0;
    updateHoverScroll(0, 0);
    updateFade();
  }, [activeTab, lang, part?.id, chapter.id, updateFade]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    let alive = true;
    const ro = new ResizeObserver(updateFade);
    ro.observe(el);
    const mo = new MutationObserver(updateFade);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    document.fonts?.ready.then(() => {
      if (alive) updateFade();
    });
    return () => {
      alive = false;
      ro.disconnect();
      mo.disconnect();
    };
  }, [updateFade]);

  const bodyCls = `info-body${fade.top ? ' has-fade-top' : ''}${fade.bottom ? ' has-fade-bottom' : ''}`;

  const partIdx = part ? Object.values(PARTS).findIndex((p) => p.id === part.id) : -1;
  const pt = part ? part.text[lang] : null;
  const related = part ? RELATED[part.id] : [];
  const partTermIds = pt
    ? [
        ...new Set(
          [pt.overview, pt.role, pt.connections, pt.note, ...pt.guide.flatMap((g) => [g.title, g.text])]
            .flatMap(collectGlossaryIds)
            .filter((id) => GLOSSARY_MAP[id]),
        ),
      ]
    : [];

  const isLast = chapterIdx >= chapterCount - 1;

  return (
    <section className="card info-card" aria-label={part ? pt!.nameFull : ch.title}>
      <div className="tabs" role="tablist">
        {tabs.map((tb) => {
          const active = activeTab === tb.id;
          return (
            <button
              key={tb.id}
              id={`info-tab-${tb.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="info-panel"
              className={active ? 'is-active' : ''}
              onClick={() => setTab(tb.id)}
            >
              <span className="tab-favicon" aria-hidden="true">
                <Icon name={tb.icon} size={11} />
              </span>
              <span className="tab-label">{tb.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className={bodyCls}
        id="info-panel"
        role="tabpanel"
        aria-labelledby={`info-tab-${activeTab}`}
        ref={bodyRef}
        tabIndex={0}
        onScroll={updateFade}
        onPointerMove={onBodyPointerMove}
        onPointerLeave={() => updateHoverScroll(0, 0)}
        onPointerCancel={() => updateHoverScroll(0, 0)}
        onPointerDown={() => updateHoverScroll(0, 0)}
        onWheel={() => updateHoverScroll(0, 0)}
      >
        {part && pt ? (
          <>
            <div className="kicker-row">
              <span className="kicker">{t.partOf.replace('{n}', String(partIdx + 1))}</span>
              <span className="tag-pill" style={{ color: part.color, borderColor: part.color + '55', background: part.color + '14' }}>
                {part.tag[lang]}
              </span>
            </div>
            <h2 className="info-title">{pt.nameFull}</h2>
            <div className="tab-context">
              <span className="tab-context-step mono">{tabContext.step}</span>
              <div>
                <b>{tabContext.title}</b>
                <p>{tabContext.hint}</p>
              </div>
            </div>

            {activeTab === 'overview' && (
              <>
                <p className="lead">
                  <RichText text={pt.overview} lang={lang} onGlossary={props.onOpenGlossary} />
                </p>
                <h3 className="mini-label">{t.labelRole}</h3>
                <p>
                  <RichText text={pt.role} lang={lang} onGlossary={props.onOpenGlossary} />
                </p>
                {partTermIds.length > 0 && (
                  <div className="part-terms">
                    <span className="part-terms-label">{t.partTerms}</span>
                    <div className="part-terms-list">
                      {partTermIds.map((id) => (
                        <button
                          key={id}
                          type="button"
                          className="chip chip-gloss"
                          onClick={() => props.onOpenGlossary(id)}
                        >
                          <Icon name="glossary" size={12} />
                          {GLOSSARY_MAP[id].term[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="chip-row">
                  {chapter.parts.includes(part.id) && (
                    <span className="chip chip-static">
                      <Icon name="book" size={13} />
                      {t.chapterBadge} {chapter.num}
                    </span>
                  )}
                  {explored.includes(part.id) && (
                    <span className="chip chip-static chip-ok">
                      <Icon name="check" size={13} />
                      {t.studied}
                    </span>
                  )}
                </div>
                <div className="hint-line">
                  <Icon name={part.icon} size={15} />
                  <span>{t.hoverHint}</span>
                </div>
              </>
            )}

            {activeTab === 'connections' && (
              <>
                <h3 className="mini-label">{t.labelConnections}</h3>
                <p>
                  <RichText text={pt.connections} lang={lang} onGlossary={props.onOpenGlossary} />
                </p>
                <h3 className="mini-label" style={{ marginTop: 12 }}>
                  {t.alsoChapter}
                </h3>
                <div className="chip-row">
                  {related.map((rid) => (
                    <button key={rid} className="chip" onClick={() => props.onSelectPart(rid)}>
                      <span className="dot" style={{ background: PARTS[rid].color }} />
                      {PARTS[rid].text[lang].name}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'details' && (
              <>
                <SpecTable specs={pt.specs} lang={lang} onOpenGlossary={props.onOpenGlossary} />
                <div className="note-box">
                  <b>{t.labelNote}</b>
                  <span>
                    <RichText text={pt.note} lang={lang} onGlossary={props.onOpenGlossary} />
                  </span>
                </div>
                <button
                  type="button"
                  className="link-btn glossary-link-btn"
                  onClick={() => props.onOpenGlossary()}
                >
                  <Icon name="glossary" size={15} />
                  {t.glossaryBtn}
                  <span className="mono-dim">
                    · {GLOSSARY.length} {t.glossaryCount}
                  </span>
                </button>
                <PartGuide
                  lang={lang}
                  steps={pt.guide}
                  onOpenGlossary={props.onOpenGlossary}
                />
              </>
            )}
          </>
        ) : (
          <>
            <div className="kicker-row">
              <span className="kicker">{ch.kicker}</span>
            </div>
            <h2 className="info-title">{ch.title}</h2>
            <div className="tab-context">
              <span className="tab-context-step mono">{tabContext.step}</span>
              <div>
                <b>{tabContext.title}</b>
                <p>{tabContext.hint}</p>
              </div>
            </div>

            {activeTab === 'overview' && (
              <>
                <p className="lead">
                  <RichText text={ch.lead} lang={lang} onGlossary={props.onOpenGlossary} />
                </p>
                {chapter.id === 'power' && <PowerPath lang={lang} />}
                {ch.body.map((p, i) => (
                  <p key={i}>
                    <RichText text={p} lang={lang} onGlossary={props.onOpenGlossary} />
                  </p>
                ))}
                <button className="link-btn" onClick={props.onOpenSources}>
                  <Icon name="sources" size={15} />
                  {t.sourcesBtn}
                  <span className="mono-dim">· {t.sourcesIn}</span>
                </button>
              </>
            )}

            {activeTab === 'points' && (
              <>
                <ol className="points-list">
                  {ch.points.map((p, i) => (
                    <li key={i}>
                      <span className="pt-num">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <RichText text={p} lang={lang} onGlossary={props.onOpenGlossary} />
                      </span>
                    </li>
                  ))}
                </ol>
                {chapter.parts.length > 0 && (
                  <>
                    <h3 className="mini-label" style={{ marginTop: 12 }}>
                      {t.inChapter}
                    </h3>
                    <div className="chip-row">
                      {chapter.parts.map((pid) => (
                        <button key={pid} className="chip" onClick={() => props.onSelectPart(pid)}>
                          <Icon name={PARTS[pid].icon} size={13} />
                          {PARTS[pid].text[lang].name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {activeTab === 'facts' && (
              <>
                <SpecTable specs={ch.facts} lang={lang} onOpenGlossary={props.onOpenGlossary} />
                <button
                  type="button"
                  className="link-btn glossary-link-btn"
                  onClick={() => props.onOpenGlossary()}
                >
                  <Icon name="glossary" size={15} />
                  {t.glossaryBtn}
                  <span className="mono-dim">
                    · {GLOSSARY.length} {t.glossaryCount}
                  </span>
                </button>
                {chapter.parts.length > 0 && (
                  <>
                    <h3 className="mini-label" style={{ marginTop: 12 }}>
                      {t.inChapter}
                    </h3>
                    <div className="chip-row">
                      {chapter.parts.map((pid) => (
                        <button key={pid} className="chip" onClick={() => props.onSelectPart(pid)}>
                          <Icon name={PARTS[pid].icon} size={13} />
                          {PARTS[pid].text[lang].name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>

      <div className="info-foot">
        {part ? (
          <>
            <button className="icon-btn" onClick={props.onPrevPart} aria-label={t.btnPrevPart} title={t.btnPrevPart}>
              <Icon name="arrowLeft" size={16} />
            </button>
            <button className="icon-btn" onClick={props.onNextPart} aria-label={t.btnNextPart} title={t.btnNextPart}>
              <Icon name="arrowRight" size={16} />
            </button>
            <span className="spacer" />
            <button className="btn btn-ghost" onClick={props.onBackToChapter}>
              <Icon name="book" size={15} />
              {t.btnBackToChapter}
            </button>
          </>
        ) : (
          <>
            <button
              className="icon-btn"
              onClick={props.onPrevChapter}
              disabled={chapterIdx === 0}
              aria-label={t.btnPrevChapter}
              title={t.btnPrevChapter}
            >
              <Icon name="arrowLeft" size={16} />
            </button>
            <button
              className={`icon-btn${isLast ? ' finish-path-btn' : ''}`}
              onClick={props.onNextChapter}
              aria-label={isLast ? t.btnFinishRoute : t.btnNextChapter}
              title={isLast ? t.btnFinishRoute : t.btnNextChapter}
            >
              {isLast && <span>{t.btnFinishRoute}</span>}
              <Icon name={isLast ? 'check' : 'arrowRight'} size={16} />
            </button>
          </>
        )}
      </div>
    </section>
  );
}

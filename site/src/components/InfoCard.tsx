import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PARTS } from '../data/parts';
import type { Chapter, Lang, Part, PartId, Spec } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';
import { PartGuide } from './PartGuide';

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
}

function SpecTable({ specs }: { specs: Spec[] }) {
  return (
    <dl className="spec-table">
      {specs.map((s) => (
        <div className="spec-row" key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.label === 'Компас' || s.label === 'Brújula' ? s.value : s.value}</dd>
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
        { id: 'overview', label: t.tabOverview },
        { id: 'role', label: t.tabRole },
        { id: 'connections', label: t.tabConnections },
        { id: 'specs', label: t.tabSpecs },
        { id: 'guide', label: t.tabGuide },
      ]
    : [
        { id: 'overview', label: t.tabOverview },
        { id: 'points', label: t.tabPoints },
        { id: 'facts', label: t.tabFacts },
      ];

  const activeTab = tabs.some((x) => x.id === tab) ? tab : 'overview';

  // Reset the reading position when the content changes and track whether the
  // text overflows above/below so the fade masks only appear where content continues.
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTop = 0;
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

  const isLast = chapterIdx >= chapterCount - 1;

  return (
    <section className="card info-card" aria-label={part ? pt!.nameFull : ch.title}>
      <div className="tabs" role="tablist">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            role="tab"
            aria-selected={activeTab === tb.id}
            className={activeTab === tb.id ? 'is-active' : ''}
            onClick={() => setTab(tb.id)}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <div className={bodyCls} role="tabpanel" ref={bodyRef} onScroll={updateFade}>
        {part && pt ? (
          <>
            <div className="kicker-row">
              <span className="kicker">{t.partOf.replace('{n}', String(partIdx + 1))}</span>
              <span className="tag-pill" style={{ color: part.color, borderColor: part.color + '55', background: part.color + '14' }}>
                {part.tag}
              </span>
            </div>
            <h2 className="info-title">{pt.nameFull}</h2>

            {activeTab === 'overview' && (
              <>
                <p className="lead">{pt.overview}</p>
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

            {activeTab === 'role' && (
              <>
                <h3 className="mini-label">{t.labelRole}</h3>
                <p>{pt.role}</p>
                <div className="note-box">
                  <b>{t.labelNote}</b>
                  <span>{pt.note}</span>
                </div>
              </>
            )}

            {activeTab === 'connections' && (
              <>
                <h3 className="mini-label">{t.labelConnections}</h3>
                <p>{pt.connections}</p>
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

            {activeTab === 'guide' && <PartGuide lang={lang} steps={pt.guide} />}

            {activeTab === 'specs' && (
              <>
                <SpecTable specs={pt.specs} />
                <div className="note-box" style={{ marginTop: 12 }}>
                  <b>{t.labelNote}</b>
                  <span>{pt.note}</span>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <div className="kicker-row">
              <span className="kicker">{ch.kicker}</span>
            </div>
            <h2 className="info-title">{ch.title}</h2>

            {activeTab === 'overview' && (
              <>
                <p className="lead">{ch.lead}</p>
                {ch.body.map((p, i) => (
                  <p key={i}>{p}</p>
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
                      <span>{p}</span>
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
                <SpecTable specs={ch.facts} />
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
            <button className="btn btn-ghost" onClick={props.onPrevChapter} disabled={chapterIdx === 0}>
              <Icon name="arrowLeft" size={15} />
              {t.btnPrevChapter}
            </button>
            <span className="spacer" />
            <button className="btn btn-primary" onClick={props.onNextChapter}>
              {isLast ? t.navHome : t.btnNextChapter}
              <Icon name={isLast ? 'home' : 'arrowRight'} size={15} />
            </button>
          </>
        )}
      </div>
    </section>
  );
}

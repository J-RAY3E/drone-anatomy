import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Chapter, Lang, Part, PartId, Theme } from '../data/types';
import { UI } from '../data/ui';
import type { DrawerKind } from './Sidebar';
import { Icon } from './Icon';

/** Strip inline markup so chapter cards inside a button never nest interactive elements. */
function plainText(text: string) {
  return text
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, id: string, label?: string) => label ?? id)
    .replace(/\*/g, '');
}

interface Props {
  kind: DrawerKind;
  lang: Lang;
  chapters: Chapter[];
  activeChapter: string;
  parts: Part[];
  explored: PartId[];
  selectedPart: PartId | null;
  labels: boolean;
  reduceMotion: boolean;
  theme: Theme;
  onClose: () => void;
  onSelectChapter: (id: string) => void;
  onSelectPart: (id: PartId) => void;
  onLang: (l: Lang) => void;
  onLabels: (v: boolean) => void;
  onReduceMotion: (v: boolean) => void;
  onTheme: (theme: Theme) => void;
  onResetProgress: () => void;
  onOpenSources: () => void;
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`switch ${checked ? 'is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="switch-knob" />
    </button>
  );
}

export function Drawer(props: Props) {
  const { kind, lang, chapters, activeChapter, parts, explored, selectedPart, labels, reduceMotion, theme } = props;
  const t = UI[lang];
  const ref = useRef<HTMLDivElement>(null);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    if (!resetDone) return;
    const id = window.setTimeout(() => setResetDone(false), 2000);
    return () => window.clearTimeout(id);
  }, [resetDone]);

  useEffect(() => {
    if (!kind) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        props.onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [kind, props]);

  if (!kind) return null;

  let title: string = t.drawerChapters;
  let content: ReactNode = null;

  if (kind === 'chapters') {
    title = t.drawerChapters;
    content = (
      <>
        <div className="drawer-intro drawer-intro-chapters">
          <Icon name="route" size={18} />
          <span>{lang === 'ru' ? 'Выберите точку маршрута: от общего устройства к предполётной проверке.' : 'Choose a stop: from the overall system to the pre-flight check.'}</span>
        </div>
        <ol className="drawer-list drawer-chapter-grid">
        {chapters.map((ch, i) => {
          const ct = ch.text[lang];
          const active = ch.id === activeChapter;
          const done = ch.parts.length > 0 && ch.parts.every((p) => explored.includes(p));
          return (
            <li key={ch.id}>
              <button
                type="button"
                className={`drawer-item chapter-item ${active ? 'is-active' : ''}`}
                onClick={() => {
                  props.onSelectChapter(ch.id);
                  props.onClose();
                }}
              >
                <span className="drawer-num mono">{ch.num}</span>
                <span className="drawer-icon" style={{ color: ch.color, background: ch.color + '16' }}>
                  <Icon name={ch.icon} size={20} />
                </span>
                <span className="drawer-item-text">
                  <span className="drawer-item-title">{ct.title}</span>
                  <span className="drawer-item-sub">{plainText(ct.lead)}</span>
                </span>
                {done ? (
                  <span className="drawer-check" title={t.studied}>
                    <Icon name="check" size={14} />
                  </span>
                ) : (
                  <span className="mono drawer-idx">{i + 1}/8</span>
                )}
              </button>
            </li>
          );
        })}
        </ol>
      </>
    );
  } else if (kind === 'parts') {
    title = t.drawerParts;
    const groups: { title: string; icon: string; ids: PartId[] }[] = [
      { title: t.partsGroupFrame, icon: 'frame', ids: ['frame', 'motor', 'prop', 'battery', 'esc'] },
      { title: t.partsGroupControl, icon: 'fc', ids: ['fc', 'receiver', 'gps', 'buzzer'] },
      { title: t.partsGroupPayload, icon: 'camera', ids: ['camera', 'vtx', 'payload'] },
    ];
    content = (
      <div className="parts-groups">
        {groups.map((group) => (
          <section className="parts-group" key={group.title}>
            <h3 className="parts-group-title"><Icon name={group.icon} size={15} />{group.title}</h3>
            <ul className="drawer-list">
        {group.ids.map((id) => {
          const p = parts.find((item) => item.id === id);
          if (!p) return null;
          const pt = p.text[lang];
          const seen = explored.includes(p.id);
          const active = selectedPart === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                className={`drawer-item part-item ${active ? 'is-active' : ''}`}
                onClick={() => {
                  props.onSelectPart(p.id);
                  props.onClose();
                }}
              >
                <span className="drawer-icon" style={{ color: p.color, background: p.color + '16' }}>
                  <Icon name={p.icon} size={20} />
                </span>
                <span className="drawer-item-text">
                  <span className="drawer-item-title">{pt.name}</span>
                  <span className="drawer-item-sub">{pt.short}</span>
                </span>
                {seen ? (
                  <span className="drawer-check" title={t.studied}>
                    <Icon name="check" size={14} />
                  </span>
                ) : (
                  <span className="drawer-pending mono" title={t.notStudied}>
                    {t.partProgress}
                  </span>
                )}
              </button>
            </li>
          );
        })}
            </ul>
          </section>
        ))}
      </div>
    );
  } else if (kind === 'settings') {
    title = t.drawerSettings;
    content = (
      <div className="settings">
        <div className="set-group">
          <span className="kicker-sm">{t.setTheme}</span>
          <div className="seg">
            <button type="button" className={theme === 'itmo' ? 'is-active' : ''} aria-pressed={theme === 'itmo'} onClick={() => props.onTheme('itmo')}>
              {t.themeItmo}
            </button>
            <button type="button" className={theme === 'coffee' ? 'is-active' : ''} aria-pressed={theme === 'coffee'} onClick={() => props.onTheme('coffee')}>
              {t.themeCoffee}
            </button>
          </div>
          <p className="set-small">{t.themeItmoHint}</p>
        </div>

        <div className="set-group">
          <span className="kicker-sm">{t.setLanguage}</span>
          <div className="seg">
            <button type="button" className={lang === 'ru' ? 'is-active' : ''} onClick={() => props.onLang('ru')}>
              Русский
            </button>
            <button type="button" className={lang === 'en' ? 'is-active' : ''} onClick={() => props.onLang('en')}>
              English
            </button>
          </div>
        </div>

        <div className="set-row">
          <span className="set-text">
            <b>{t.setCallouts}</b>
            <small>{t.viewLabels}</small>
          </span>
          <Toggle checked={labels} onChange={props.onLabels} label={t.setCallouts} />
        </div>

        <div className="set-row">
          <span className="set-text">
            <b>{t.setMotion}</b>
            <small>prefers-reduced-motion</small>
          </span>
          <Toggle checked={reduceMotion} onChange={props.onReduceMotion} label={t.setMotion} />
        </div>

        <div className="set-divider" />

        <button
          type="button"
          className="btn btn-ghost set-reset"
          disabled={resetDone}
          onClick={() => {
            props.onResetProgress();
            setResetDone(true);
          }}
        >
          <Icon name={resetDone ? 'check' : 'reset'} size={15} />
          {resetDone ? t.setResetDone : t.setReset}
        </button>
        <p className="set-small">{t.sourcesLead}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            props.onClose();
            props.onOpenSources();
          }}
        >
          <Icon name="sources" size={15} />
          {t.sourcesBtn}
        </button>
      </div>
    );
  }

  return (
    <div className="drawer-layer">
      <div className="scrim" onClick={props.onClose} aria-hidden="true" />
      <aside className={`drawer drawer-${kind}`} role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <header className="drawer-head">
          <h2 className="drawer-title">{title}</h2>
          <button type="button" className="icon-btn" onClick={props.onClose} aria-label={t.close} title={t.close}>
            <Icon name="close" size={17} />
          </button>
        </header>
        <div className="drawer-body">{content}</div>
        {kind === 'chapters' && (
          <footer className="drawer-foot mono">
            <Icon name="book" size={14} />
            {t.lessonsSub}
          </footer>
        )}
      </aside>
    </div>
  );
}

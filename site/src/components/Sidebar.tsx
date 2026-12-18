import type { Lang } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

export type DrawerKind = 'chapters' | 'parts' | 'settings' | null;

interface Props {
  lang: Lang;
  onHome: () => void;
  onToggleLang: () => void;
  onOpenChapters: () => void;
  onOpenParts: () => void;
  onFocusSim: () => void;
  onOpenSettings: () => void;
  onOpenSources: () => void;
  activeDrawer: DrawerKind;
}

export function Sidebar({
  lang,
  onHome,
  onToggleLang,
  onOpenChapters,
  onOpenParts,
  onFocusSim,
  onOpenSettings,
  onOpenSources,
  activeDrawer,
}: Props) {
  const t = UI[lang];
  return (
    <nav className="sidebar" aria-label={lang === 'ru' ? 'Основная навигация' : 'Navegación principal'}>
      <div className="side-top">
        <button className="side-btn side-collapse" aria-label={t.navHome} title={t.navHome} onClick={onHome}>
          <Icon name="home" size={17} />
        </button>
        <span className="side-sep" aria-hidden="true" />
        <button className="side-btn" aria-label={t.navChapters} title={t.navChapters} onClick={onOpenChapters} aria-pressed={activeDrawer === 'chapters'}>
          <Icon name="book" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navParts} title={t.navParts} onClick={onOpenParts} aria-pressed={activeDrawer === 'parts'}>
          <Icon name="parts" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navSim} title={t.navSim} onClick={onFocusSim}>
          <Icon name="sim" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navSettings} title={t.navSettings} onClick={onOpenSettings} aria-pressed={activeDrawer === 'settings'}>
          <Icon name="settings" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navLang} title={t.navLang} onClick={onToggleLang}>
          <Icon name="globe" size={22} />
          <span className="side-mini">{lang === 'ru' ? 'RU' : 'ES'}</span>
        </button>
        <button className="side-btn" aria-label={t.navSources} title={t.navSources} onClick={onOpenSources}>
          <Icon name="sources" size={22} />
        </button>
      </div>
      <div className="side-bottom">
        <span className="side-vertical mono">ITMO · TRACK 02 · 2026/27</span>
      </div>
    </nav>
  );
}

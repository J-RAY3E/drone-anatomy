import type { Lang } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

export type DrawerKind = 'chapters' | 'parts' | 'settings' | null;

interface Props {
  lang: Lang;
  onOpenChapters: () => void;
  onOpenParts: () => void;
  onHome: () => void;
  onFocusSim: () => void;
  simOpen: boolean;
  modelView: boolean;
  onToggleModel: () => void;
  onOpenSettings: () => void;
  activeDrawer: DrawerKind;
}

export const REPO_URL = 'https://github.com/J-RAY3E/drone-anatomy';

export function Sidebar({
  lang,
  onOpenChapters,
  onOpenParts,
  onHome,
  onFocusSim,
  simOpen,
  modelView,
  onToggleModel,
  onOpenSettings,
  activeDrawer,
}: Props) {
  const t = UI[lang];
  const githubLabel = lang === 'ru' ? 'Проект на GitHub' : 'Project on GitHub';
  const modelLabel = modelView ? t.modelViewExit : t.modelViewLabel;
  return (
    <nav className="sidebar" aria-label={lang === 'ru' ? 'Основная навигация' : 'Main navigation'}>
      <div className="side-top">
        <a
          className="side-btn side-github"
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={githubLabel}
          title={githubLabel}
        >
          <Icon name="github" size={20} />
        </a>
        <span className="side-sep" aria-hidden="true" />
        <button className="side-btn side-home" aria-label={t.navHome} title={t.navHome} onClick={onHome} aria-pressed={activeDrawer === null}>
          <Icon name="home" size={21} />
        </button>
        <button className="side-btn" aria-label={t.navChapters} title={t.navChapters} onClick={onOpenChapters} aria-pressed={activeDrawer === 'chapters'}>
          <Icon name="book" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navParts} title={t.navParts} onClick={onOpenParts} aria-pressed={activeDrawer === 'parts'}>
          <Icon name="parts" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navSim} title={t.navSim} onClick={onFocusSim} aria-pressed={simOpen}>
          <Icon name="sim" size={22} />
        </button>
        <button
          className="side-btn side-model"
          aria-label={modelLabel}
          title={modelLabel}
          onClick={onToggleModel}
          aria-pressed={modelView}
        >
          <Icon name="model" size={22} />
        </button>
        <button className="side-btn" aria-label={t.navSettings} title={t.navSettings} onClick={onOpenSettings} aria-pressed={activeDrawer === 'settings'}>
          <Icon name="settings" size={22} />
        </button>
      </div>
      <div className="side-bottom">
        <span className="side-vertical mono">2026/27</span>
        <img
          className="sidebar-itmo-logo"
          src={`https://itmo.ru/file/pages/213/logo_osnovnoy_${lang === 'ru' ? 'russkiy' : 'angliyskiy'}_belyy.png`}
          alt={lang === 'ru' ? 'Университет ИТМО' : 'ITMO University'}
        />
      </div>
    </nav>
  );
}

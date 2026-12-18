import { useCallback, useEffect, useRef, useState } from 'react';
import { Brand } from './components/Brand';
import { Drawer } from './components/Drawer';
import { InfoCard } from './components/InfoCard';
import { Lessons } from './components/Lessons';
import { Sidebar, type DrawerKind } from './components/Sidebar';
import { SimCard } from './components/SimCard';
import { SourcesModal } from './components/SourcesModal';
import { Stage, type StageHandle } from './components/Stage';
import { StatsCard } from './components/StatsCard';
import { CHAPTERS } from './data/chapters';
import { PART_ORDER, PARTS } from './data/parts';
import type { FlowMode, Lang, PartId } from './data/types';
import { UI } from './data/ui';
import { SIM_DEFAULTS, sanitizeConfig, type SimConfig } from './sim/model';
import { EXPLODED_POSE } from './three/DroneScene';

const LS = {
  lang: 'da_lang',
  explored: 'da_explored',
  visited: 'da_visited',
  labels: 'da_labels',
  reduce: 'da_reduce',
  sim: 'da_sim',
};

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode) */
  }
}
function readBool(key: string, fallback: boolean): boolean {
  const v = read(key);
  if (v === '1') return true;
  if (v === '0') return false;
  return fallback;
}
function readList<T extends string>(key: string, allowed: readonly T[]): T[] {
  const raw = read(key);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((x): x is T => typeof x === 'string' && (allowed as readonly string[]).includes(x));
  } catch {
    return [];
  }
}

const PART_IDS = PART_ORDER;
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);
const FLOW_ORDER: FlowMode[] = ['off', 'power', 'signal'];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (read(LS.lang) === 'es' ? 'es' : 'ru'));
  const [chapterId, setChapterId] = useState<string>('intro');
  const [selectedPart, setSelectedPart] = useState<PartId | null>(null);
  const [hoveredPart, setHoveredPart] = useState<PartId | null>(null);
  const [explode, setExplode] = useState<number>(CHAPTERS[0].preset.explode);
  const [flow, setFlow] = useState<FlowMode>(CHAPTERS[0].preset.flow);
  const [labels, setLabels] = useState<boolean>(() => readBool(LS.labels, true));
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => {
    const saved = read(LS.reduce);
    if (saved === '1') return true;
    if (saved === '0') return false;
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [explored, setExplored] = useState<PartId[]>(() => readList(LS.explored, PART_IDS));
  const [visited, setVisited] = useState<string[]>(() => {
    const list = readList(LS.visited, CHAPTER_IDS);
    return list.includes('intro') ? list : ['intro', ...list];
  });
  const [sim, setSim] = useState<SimConfig>(() => {
    const raw = read(LS.sim);
    if (!raw) return { ...SIM_DEFAULTS };
    try {
      // Never restore an armed state: reloading the page must not fly the drone.
      return { ...sanitizeConfig(JSON.parse(raw)), armed: false, throttle: 0 };
    } catch {
      return { ...SIM_DEFAULTS };
    }
  });
  const [drawer, setDrawer] = useState<DrawerKind>(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [simFlash, setSimFlash] = useState(false);

  const stageRef = useRef<StageHandle | null>(null);
  const simRef = useRef<HTMLDivElement>(null);
  const flashTimer = useRef<number | null>(null);

  const t = UI[lang];
  const chapterIdx = Math.max(0, CHAPTERS.findIndex((c) => c.id === chapterId));
  const chapter = CHAPTERS[chapterIdx] ?? CHAPTERS[0];

  // ------------------------------------------------------------- persistence & document meta
  useEffect(() => {
    write(LS.lang, lang);
    document.documentElement.lang = lang;
    document.title =
      lang === 'ru'
        ? 'Анатомия дрона — интерактивный 3D-справочник'
        : 'Anatomía del dron — guía 3D interactiva';
  }, [lang]);

  useEffect(() => write(LS.explored, JSON.stringify(explored)), [explored]);
  useEffect(() => write(LS.visited, JSON.stringify(visited)), [visited]);
  useEffect(() => write(LS.labels, labels ? '1' : '0'), [labels]);
  useEffect(() => write(LS.reduce, reduceMotion ? '1' : '0'), [reduceMotion]);
  useEffect(() => write(LS.sim, JSON.stringify(sim)), [sim]);

  useEffect(
    () => () => {
      if (flashTimer.current) window.clearTimeout(flashTimer.current);
    },
    [],
  );

  // ------------------------------------------------------------- actions
  const goChapter = useCallback((id: string) => {
    const ch = CHAPTERS.find((c) => c.id === id);
    if (!ch) return;
    setChapterId(id);
    setSelectedPart(null);
    setHoveredPart(null);
    setExplode(ch.preset.explode);
    setFlow(ch.preset.flow);
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  // Chapter camera moves (and initial camera once the scene is ready).
  useEffect(() => {
    if (!ready) return;
    stageRef.current?.setCamera(chapter.preset.camera, true);
  }, [ready, chapterId]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectPart = useCallback((id: PartId | null) => {
    setSelectedPart(id);
    if (id) {
      setExplored((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
  }, []);

  const toggleExploded = useCallback(() => {
    const next = explode > 0.85 ? 0 : 1;
    setExplode(next);
    stageRef.current?.setCamera(next === 1 ? EXPLODED_POSE : chapter.preset.camera, true);
  }, [explode, chapter]);

  const cycleFlow = useCallback(() => {
    setFlow(FLOW_ORDER[(FLOW_ORDER.indexOf(flow) + 1) % FLOW_ORDER.length]);
  }, [flow]);

  const toggleLabels = useCallback(() => setLabels((v) => !v), []);

  const prevChapter = useCallback(() => {
    if (chapterIdx > 0) goChapter(CHAPTERS[chapterIdx - 1].id);
  }, [chapterIdx, goChapter]);

  const nextChapter = useCallback(() => {
    if (chapterIdx < CHAPTERS.length - 1) goChapter(CHAPTERS[chapterIdx + 1].id);
    else goChapter('intro');
  }, [chapterIdx, goChapter]);

  const selectPartByOffset = useCallback(
    (offset: number) => {
      const base = selectedPart ? PART_ORDER.indexOf(selectedPart) : 0;
      const next = (base + offset + PART_ORDER.length) % PART_ORDER.length;
      selectPart(PART_ORDER[next]);
    },
    [selectedPart, selectPart],
  );

  const toggleArm = useCallback(() => {
    setSim((prev) => (prev.armed ? { ...prev, armed: false, throttle: 0 } : { ...prev, armed: true }));
  }, []);

  const focusSim = useCallback(() => {
    simRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    setSimFlash(true);
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setSimFlash(false), 1400);
  }, [reduceMotion]);

  const resetProgress = useCallback(() => {
    setExplored([]);
    setVisited([chapterId]);
  }, [chapterId]);

  const toggleLang = useCallback(() => setLang((l) => (l === 'ru' ? 'es' : 'ru')), []);

  // ------------------------------------------------------------- global shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape') {
        if (sourcesOpen) setSourcesOpen(false);
        else if (drawer) setDrawer(null);
        else if (selectedPart) setSelectedPart(null);
        return;
      }
      if (sourcesOpen || drawer) return;
      const k = e.key.toLowerCase();
      if (k === 'x') {
        e.preventDefault();
        toggleExploded();
      } else if (k === 'f') {
        e.preventDefault();
        cycleFlow();
      } else if (k === 'l') {
        e.preventDefault();
        toggleLabels();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sourcesOpen, drawer, selectedPart, toggleExploded, cycleFlow, toggleLabels]);

  return (
    <div className={`app ${reduceMotion ? 'reduce-motion' : ''}`}>
      <Sidebar
        lang={lang}
        activeDrawer={drawer}
        onHome={() => goChapter('intro')}
        onToggleLang={toggleLang}
        onOpenChapters={() => setDrawer(drawer === 'chapters' ? null : 'chapters')}
        onOpenParts={() => setDrawer(drawer === 'parts' ? null : 'parts')}
        onFocusSim={focusSim}
        onOpenSettings={() => setDrawer(drawer === 'settings' ? null : 'settings')}
        onOpenSources={() => setSourcesOpen(true)}
      />

      <div className="main">
        <div className="topbar">
          <Brand lang={lang} />
          <StatsCard lang={lang} explored={explored} />
        </div>

        <div className="workspace">
          <Stage
            lang={lang}
            chapter={chapter}
            selectedPart={selectedPart}
            hoveredPart={hoveredPart}
            explode={explode}
            flow={flow}
            labels={labels}
            reduceMotion={reduceMotion}
            config={sim}
            handleRef={stageRef}
            onSelectPart={(id) => {
              setHoveredPart(null);
              selectPart(id);
            }}
            onHoverPart={setHoveredPart}
            onToggleExplode={toggleExploded}
            onCycleFlow={cycleFlow}
            onToggleLabels={toggleLabels}
            onReady={() => setReady(true)}
          />

          <aside className="rail" aria-label={lang === 'ru' ? 'Сведения и симулятор' : 'Información y simulador'}>
            <InfoCard
              key={selectedPart ?? chapter.id}
              lang={lang}
              part={selectedPart ? PARTS[selectedPart] : null}
              chapter={chapter}
              chapterIdx={chapterIdx}
              chapterCount={CHAPTERS.length}
              explored={explored}
              onSelectPart={selectPart}
              onBackToChapter={() => setSelectedPart(null)}
              onPrevChapter={prevChapter}
              onNextChapter={nextChapter}
              onPrevPart={() => selectPartByOffset(-1)}
              onNextPart={() => selectPartByOffset(1)}
              onOpenSources={() => setSourcesOpen(true)}
            />
            <div ref={simRef} className={`sim-wrap ${simFlash ? 'is-flash' : ''}`}>
              <SimCard lang={lang} config={sim} onChange={setSim} onToggleArm={toggleArm} />
            </div>
          </aside>
        </div>

        <Lessons lang={lang} activeId={chapterId} visited={visited} explored={explored} onSelect={goChapter} />

        <footer className="foot">
          <span className="foot-note">{t.footNote}</span>
          <span className="foot-right">
            <button type="button" className="foot-link" onClick={() => setSourcesOpen(true)}>
              {t.sourcesBtn}
            </button>
            <span className="mono foot-credit">{t.footCredit}</span>
          </span>
        </footer>
      </div>

      {drawer && (
        <Drawer
          kind={drawer}
          lang={lang}
          chapters={CHAPTERS}
          activeChapter={chapterId}
          parts={PART_ORDER.map((id) => PARTS[id])}
          explored={explored}
          selectedPart={selectedPart}
          labels={labels}
          reduceMotion={reduceMotion}
          onClose={() => setDrawer(null)}
          onSelectChapter={goChapter}
          onSelectPart={(id) => selectPart(id)}
          onLang={setLang}
          onLabels={setLabels}
          onReduceMotion={setReduceMotion}
          onResetProgress={resetProgress}
          onOpenSources={() => setSourcesOpen(true)}
        />
      )}

      <SourcesModal open={sourcesOpen} lang={lang} onClose={() => setSourcesOpen(false)} />
    </div>
  );
}

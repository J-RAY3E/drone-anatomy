import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from '../data/types';
import { Icon } from './Icon';
import {
  CELL_CRIT,
  CELL_LOW,
  CG_SAFE,
  CG_TIP,
  SIM_DEFAULTS,
  SIM_LIMITS,
  SIM_PRESETS,
  TWR_MIN,
  computePhase,
  computeTelemetry,
  createFlightState,
  evaluate,
  stepFlight,
  type FlightState,
  type Phase,
  type PresetId,
  type SimConfig,
} from '../sim/model';
import { SIM_COPY, cgLabel, describeIssue, formatSimNumber } from '../sim/strings';
import '../styles/sim.css';

interface Props {
  lang: Lang;
  config: SimConfig;
  onChange: (next: SimConfig) => void;
  onToggleArm: () => void;
}

const PARAM_KEYS = ['cells', 'capacityMah', 'maxThrustPerMotorG', 'massG', 'cgPct', 'propPitch'] as const;

function sameTune(a: SimConfig, b: SimConfig): boolean {
  return PARAM_KEYS.every((k) => Math.abs(Number(a[k]) - Number(b[k])) < 1e-6);
}

interface Snap {
  alt: number;
  tip: number;
  phase: Phase;
}

export function SimCard({ lang, config, onChange, onToggleArm }: Props) {
  const copy = SIM_COPY[lang];
  const tele = useMemo(() => computeTelemetry(config), [config]);
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const flightRef = useRef<FlightState>(createFlightState());

  // Popover behaviour: close on outside click or Escape, keep it non-modal.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!cardRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const [snap, setSnap] = useState<Snap>({ alt: 0, tip: 0, phase: 'safe' });

  const liveRef = useRef({ config, tele });
  liveRef.current = { config, tele };

  // Single persistent integration loop mirroring the 3D scene (same pure stepFlight).
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { config: cfg, tele: t } = liveRef.current;
      const f = flightRef.current;
      stepFlight(f, cfg, t, dt);
      acc += dt;
      if (acc >= 0.07) {
        acc = 0;
        const phase = computePhase(cfg, t, f);
        setSnap((prev) =>
          Math.abs(prev.alt - f.alt) < 0.004 && Math.abs(prev.tip - f.tip) < 0.004 && prev.phase === phase
            ? prev
            : { alt: f.alt, tip: f.tip, phase },
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fNow: FlightState = { ...flightRef.current, alt: snap.alt, tip: snap.tip };
  const issues = evaluate(config, tele, fNow);
  const primary = issues[0];
  const desc = describeIssue(lang, primary, config, tele);
  const phase = computePhase(config, tele, fNow);
  const cgModeNow = Math.abs(config.cgPct) > CG_TIP ? 'tip' : Math.abs(config.cgPct) > CG_SAFE ? 'warn' : 'ok';
  const activePreset: PresetId | null = SIM_PRESETS.find((p) => sameTune(p.config, config))?.id ?? null;

  const patch = (p: Partial<SimConfig>) => onChange({ ...config, ...p });

  const pct = Math.round(config.throttle * 100);
  const cgMin = SIM_LIMITS.cgPct.min;
  const cgMax = SIM_LIMITS.cgPct.max;
  const cgPos = ((config.cgPct - cgMin) / (cgMax - cgMin)) * 100;
  const zonePct = (v: number) => ((v - cgMin) / (cgMax - cgMin)) * 100;
  const fmt = (n: number | null, d = 1) => formatSimNumber(n, d, lang);

  const vTone = config.armed && tele.current > 2 ? (tele.vCell < CELL_CRIT ? 'is-crit' : tele.vCell < CELL_LOW ? 'is-warn' : '') : '';
  const cgClass = cgModeNow === 'tip' ? 'is-crit' : cgModeNow === 'warn' ? 'is-warn' : '';
  const diagIcon = primary.severity === 'danger' ? 'alert' : primary.severity === 'warn' ? 'alert' : primary.severity === 'ok' ? 'check' : 'info';

  // CG summary: "−14 % вперёд"
  const cgVal = Math.abs(config.cgPct) < 0.5 ? '0 %' : `${config.cgPct < 0 ? '−' : '+'}${fmt(Math.abs(config.cgPct), 0)} %`;
  const cgWord = cgLabel(copy, config.cgPct);

  const sliderStyle = (value: number, min: number, max: number) => ({ ['--p' as string]: `${((value - min) / (max - min)) * 100}%` });

  return (
    <section ref={cardRef} className={`card sim-card ${primary.severity === 'danger' ? 'has-danger' : ''}`} aria-label={copy.title}>
      <div className="sim-head">
        <h2 className="sim-title">{copy.title}</h2>
        <div className="sim-head-right">
          <span className="badge-mono">{copy.badge}</span>
          <button
            type="button"
            className={`sim-cfg-btn ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="sim-params"
            onClick={() => setOpen((v) => !v)}
            title={open ? copy.hideParams : copy.params}
          >
            <Icon name="settings" size={12} />
            {open ? copy.hideParams : copy.params}
          </button>
        </div>
      </div>

      <div className="sim-controls">
        <button type="button" className={`arm-btn ${config.armed ? 'is-armed' : ''}`} onClick={onToggleArm} aria-pressed={config.armed}>
          <span className="arm-dot" aria-hidden="true" />
          <span className="arm-label mono">{config.armed ? copy.disarm : copy.arm}</span>
          <span className={`status-pill mono ${config.armed ? 'is-armed' : ''} phase-${phase}`}>{copy.phases[phase]}</span>
        </button>

        <label className="throttle">
          <span className="throttle-top">
            <span className="kicker-sm">{copy.throttle}</span>
            <span className="mono throttle-val">{pct}%</span>
          </span>
          <span className="throttle-track-wrap">
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pct}
              onChange={(e) => patch({ throttle: Number(e.target.value) / 100 })}
              style={{ ['--val' as string]: `${pct}%` }}
              aria-label={copy.throttle}
            />
            <span
              className="hover-mark"
              style={{ left: `${Math.min(100, tele.hoverThrottle * 100)}%` }}
              title={`${copy.hoverAt} ≈ ${Math.round(tele.hoverThrottle * 100)}%`}
            />
          </span>
        </label>
      </div>

      <div className="sim-presets" role="group" aria-label={copy.presetHint} title={copy.presetHint}>
        {SIM_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`sim-preset ${activePreset === p.id ? 'is-on' : ''} ${p.id === 'cgForward' || p.id === 'cgBackward' || p.id === 'weakMotor' || p.id === 'overweight' ? 'is-problem' : ''}`}
            onClick={() => onChange({ ...p.config })}
          >
            {copy.presets[p.id]}
          </button>
        ))}
      </div>

      {open && (
        <div className="sim-params" id="sim-params" role="dialog" aria-label={copy.params}>
          <div className="sp-head">
            <span className="sp-title">{copy.params}</span>
            <button type="button" className="sp-close" onClick={() => setOpen(false)} aria-label={copy.hideParams} title={copy.hideParams}>
              <Icon name="close" size={13} />
            </button>
          </div>
          <div className="sp-grid">
            <div className="sp-field">
              <span className="sp-label">{copy.cells}</span>
              <div className="sp-seg" role="group" aria-label={copy.cells}>
                {([4, 6] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={config.cells === c ? 'is-on' : ''}
                    aria-pressed={config.cells === c}
                    onClick={() => patch({ cells: c })}
                  >
                    {c}S
                  </button>
                ))}
              </div>
            </div>

            <label className="sp-field">
              <span className="sp-top">
                <span className="sp-label">{copy.capacity}</span>
                <span className="sp-val mono">{fmt(config.capacityMah, 0)} {copy.uMah}</span>
              </span>
              <span className="sp-track" style={sliderStyle(config.capacityMah, SIM_LIMITS.capacityMah.min, SIM_LIMITS.capacityMah.max)}>
                <input
                  type="range"
                  className="sp-range"
                  min={SIM_LIMITS.capacityMah.min}
                  max={SIM_LIMITS.capacityMah.max}
                  step={SIM_LIMITS.capacityMah.step}
                  value={config.capacityMah}
                  onChange={(e) => patch({ capacityMah: Number(e.target.value) })}
                  aria-label={copy.capacity}
                />
              </span>
            </label>

            <label className="sp-field">
              <span className="sp-top">
                <span className="sp-label">{copy.maxThrust}</span>
                <span className="sp-val mono">{fmt(config.maxThrustPerMotorG, 0)} {copy.uG}</span>
              </span>
              <span
                className="sp-track"
                style={sliderStyle(config.maxThrustPerMotorG, SIM_LIMITS.maxThrustPerMotorG.min, SIM_LIMITS.maxThrustPerMotorG.max)}
              >
                <input
                  type="range"
                  className="sp-range"
                  min={SIM_LIMITS.maxThrustPerMotorG.min}
                  max={SIM_LIMITS.maxThrustPerMotorG.max}
                  step={SIM_LIMITS.maxThrustPerMotorG.step}
                  value={config.maxThrustPerMotorG}
                  onChange={(e) => patch({ maxThrustPerMotorG: Number(e.target.value) })}
                  aria-label={copy.maxThrust}
                />
              </span>
            </label>

            <label className="sp-field">
              <span className="sp-top">
                <span className="sp-label">{copy.mass}</span>
                <span className="sp-val mono">{fmt(config.massG, 0)} {copy.uG}</span>
              </span>
              <span className="sp-track" style={sliderStyle(config.massG, SIM_LIMITS.massG.min, SIM_LIMITS.massG.max)}>
                <input
                  type="range"
                  className="sp-range"
                  min={SIM_LIMITS.massG.min}
                  max={SIM_LIMITS.massG.max}
                  step={SIM_LIMITS.massG.step}
                  value={config.massG}
                  onChange={(e) => patch({ massG: Number(e.target.value) })}
                  aria-label={copy.mass}
                />
              </span>
            </label>

            <label className={`sp-field sp-wide ${cgClass}`}>
              <span className="sp-top">
                <span className="sp-label">{copy.cg}</span>
                <span className={`sp-val mono ${cgClass}`}>
                  {cgVal} · {cgWord}
                </span>
              </span>
              <span
                className={`sp-track is-cg ${cgClass}`}
                style={{ ['--cg-p' as string]: `${cgPos}%`, ['--zone-l' as string]: `${zonePct(-CG_SAFE)}%`, ['--zone-r' as string]: `${zonePct(CG_SAFE)}%` }}
              >
                <span className="cg-zone" aria-hidden="true" />
                <span className="cg-tick" style={{ left: `${zonePct(-CG_TIP)}%` }} aria-hidden="true" />
                <span className="cg-tick" style={{ left: `${zonePct(CG_TIP)}%` }} aria-hidden="true" />
                <span className="cg-mid" aria-hidden="true" />
                <input
                  type="range"
                  className="sp-range is-cg"
                  min={cgMin}
                  max={cgMax}
                  step={SIM_LIMITS.cgPct.step}
                  value={config.cgPct}
                  onChange={(e) => patch({ cgPct: Number(e.target.value) })}
                  aria-label={copy.cg}
                  aria-valuetext={`${cgVal} ${cgWord}`}
                />
              </span>
              <span className="sp-hint">
                <span>{copy.cgUnitNote}</span>
                <span className="mono">{copy.cgZone}</span>
              </span>
            </label>

            <label className="sp-field">
              <span className="sp-top">
                <span className="sp-label">{copy.pitch}</span>
                <span className="sp-val mono">{fmt(config.propPitch, 1)}{copy.uIn}</span>
              </span>
              <span className="sp-track" style={sliderStyle(config.propPitch, SIM_LIMITS.propPitch.min, SIM_LIMITS.propPitch.max)}>
                <input
                  type="range"
                  className="sp-range"
                  min={SIM_LIMITS.propPitch.min}
                  max={SIM_LIMITS.propPitch.max}
                  step={SIM_LIMITS.propPitch.step}
                  value={config.propPitch}
                  onChange={(e) => patch({ propPitch: Math.round(Number(e.target.value) * 10) / 10 })}
                  aria-label={copy.pitch}
                />
              </span>
            </label>

            <div className="sp-summary" aria-hidden="true">
              <span className="sp-sum-item">
                <span className="sp-label">TWR max</span>
                <b className={`mono ${tele.twrMax < TWR_MIN ? 'is-crit' : tele.twrMax < 1.8 ? 'is-warn' : 'is-ok'}`}>{fmt(tele.twrMax, 2)}</b>
              </span>
              <span className="sp-sum-item">
                <span className="sp-label">{copy.hoverAt}</span>
                <b className="mono">{Math.round(tele.hoverThrottle * 100)}%</b>
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="tele-grid">
        <div className={`tele ${vTone}`}>
          <span className="tele-label">{copy.voltage}</span>
          <span className="tele-val mono">
            {fmt(tele.vPack, 1)}
            <small>{copy.uV}</small>
          </span>
          <span className="tele-sub mono">
            {fmt(tele.vCell, 2)} {copy.perCell}
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{copy.current}</span>
          <span className="tele-val mono">
            {fmt(tele.current, 1)}
            <small>{copy.uA}</small>
          </span>
          <span className="tele-sub mono">
            {fmt(tele.powerW, 0)} {copy.uW}
          </span>
        </div>
        <div className={`tele ${tele.twr > 1 ? 'is-lift' : ''} ${tele.twrMax < TWR_MIN ? 'is-warn' : ''}`}>
          <span className="tele-label">{copy.thrust}</span>
          <span className="tele-val mono">
            {fmt(tele.thrustG, 0)}
            <small>{copy.uG}</small>
          </span>
          <span className="tele-sub mono">
            TWR {fmt(tele.twr, 2)} · {copy.weight} {fmt(config.massG, 0)} {copy.uG}
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{copy.rpm}</span>
          <span className="tele-val mono">
            {fmt(tele.rpm, 0)}
            <small>{copy.uRpm}</small>
          </span>
        </div>
        <div className={`tele ${snap.alt > 0.05 ? 'is-lift' : ''}`}>
          <span className="tele-label">{copy.altitude}</span>
          <span className="tele-val mono">
            {fmt(snap.alt, 1)}
            <small>{copy.altUnit}</small>
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{copy.flightTime}</span>
          <span className="tele-val mono">
            {fmt(tele.flightMin, 1)}
            {tele.flightMin != null && <small>{copy.timeUnit}</small>}
          </span>
          <span className="tele-sub mono">
            {copy.hoverAt} {fmt(tele.hoverMin, 1)} {copy.timeUnit}
          </span>
        </div>
      </div>

      <div className={`sim-diag is-${primary.severity}`} role="status" aria-live="polite">
        <span className="sim-diag-icon" aria-hidden="true">
          <Icon name={diagIcon} size={14} />
        </span>
        <div className="sim-diag-body">
          <b>{desc.title}</b>
          <span>{desc.detail}</span>
          {desc.fix && (
            <span className="sim-diag-fix">
              <Icon name="arrowRight" size={11} />
              {desc.fix}
            </span>
          )}
        </div>
      </div>
      <p className="sim-note">{copy.note}</p>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/types';
import { UI } from '../data/ui';
import { Icon } from './Icon';

interface Props {
  lang: Lang;
  armed: boolean;
  throttle: number;
  onToggleArm: () => void;
  onThrottle: (v: number) => void;
}

const MASS_KG = 0.65;
const MAX_THRUST_KG = 4 * 1.2;
const HOVER_T = Math.sqrt(MASS_KG / MAX_THRUST_KG);

const UNITS: Record<Lang, { v: string; a: string; g: string; rpm: string; m: string; s: string }> = {
  ru: { v: 'В', a: 'А', g: 'г', rpm: 'об/мин', m: 'м', s: 'с' },
  es: { v: 'V', a: 'A', g: 'g', rpm: 'RPM', m: 'm', s: 's' },
};

const fmt = (n: number, digits = 0, lang: Lang = 'ru') =>
  n.toLocaleString(lang === 'ru' ? 'ru-RU' : 'es-ES', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

export function SimCard({ lang, armed, throttle, onToggleArm, onThrottle }: Props) {
  const t = UI[lang];
  const u = UNITS[lang];
  const [alt, setAlt] = useState(0);
  const altRef = useRef(0);
  const velRef = useRef(0);
  const throttleRef = useRef(throttle);
  throttleRef.current = throttle;

  // Lightweight copy of the scene's vertical physics so the readout matches the 3D lift.
  useEffect(() => {
    if (!armed) {
      altRef.current = 0;
      velRef.current = 0;
      setAlt(0);
      return;
    }
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const th = throttleRef.current;
      const thrustKg = MAX_THRUST_KG * th * th;
      const accel = (thrustKg / MASS_KG - 1) * 9.81;
      velRef.current += accel * dt;
      altRef.current += velRef.current * dt;
      if (altRef.current <= 0 && velRef.current < 0) {
        altRef.current = 0;
        velRef.current = 0;
      }
      if (altRef.current > 26) {
        altRef.current = 26;
        velRef.current = Math.min(0, velRef.current);
      }
      acc += dt;
      if (acc > 0.08) {
        acc = 0;
        setAlt(altRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [armed]);

  const th = throttle;
  const voltage = 25.2 - 3.6 * th * th;
  const current = armed ? 0.6 + 114 * th * th : 0;
  const thrustG = armed ? MAX_THRUST_KG * 1000 * th * th : 0;
  const rpm = armed ? 1900 * voltage * th * 0.72 : 0;
  const flightTime = armed && current > 0.01 ? (1.3 * 0.8 * 3600) / current : 0;
  const lowVoltage = armed && voltage < 22.3;
  const lifting = armed && thrustG > MASS_KG * 1000 * 0.985;

  let hint: string = t.simHintIdle;
  if (armed) {
    if (lowVoltage) hint = t.simHintLow;
    else if (lifting) hint = t.simHintClimb;
    else hint = t.simHintGround;
  }

  const pct = Math.round(th * 100);

  return (
    <section className="card sim-card" aria-label={t.simTitle}>
      <div className="sim-head">
        <h2 className="sim-title">{t.simTitle}</h2>
        <span className="badge-mono">{t.simBadge}</span>
      </div>

      <div className="sim-controls">
        <button
          type="button"
          className={`arm-btn ${armed ? 'is-armed' : ''}`}
          onClick={onToggleArm}
          aria-pressed={armed}
        >
          <span className="arm-dot" aria-hidden="true" />
          <span className="arm-label mono">{armed ? t.simDisarm : t.simArm}</span>
          <span className={`status-pill mono ${armed ? 'is-armed' : ''}`}>
            {armed ? t.simArmed : t.simSafe}
          </span>
        </button>

        <label className="throttle">
          <span className="throttle-top">
            <span className="kicker-sm">{t.simThrottle}</span>
            <span className="mono throttle-val">{pct}%</span>
          </span>
          <span className="throttle-track-wrap">
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pct}
              onChange={(e) => onThrottle(Number(e.target.value) / 100)}
              style={{ ['--val' as string]: `${pct}%` }}
              aria-label={t.simThrottle}
            />
            <span className="hover-mark" style={{ left: `${HOVER_T * 100}%` }} title={`Hover ≈ ${Math.round(HOVER_T * 100)}%`} />
          </span>
        </label>
      </div>

      <div className="tele-grid">
        <div className={`tele ${lowVoltage ? 'is-warn' : ''}`}>
          <span className="tele-label">{t.simVoltage}</span>
          <span className="tele-val mono">
            {fmt(voltage, 1, lang)}
            <small>{u.v}</small>
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{t.simCurrent}</span>
          <span className="tele-val mono">
            {fmt(current, 1, lang)}
            <small>{u.a}</small>
          </span>
        </div>
        <div className={`tele ${lifting ? 'is-lift' : ''}`}>
          <span className="tele-label">{t.simThrust}</span>
          <span className="tele-val mono">
            {fmt(thrustG, 0, lang)}
            <small>{u.g}</small>
          </span>
          <span className="tele-sub">
            {t.simWeight} {fmt(MASS_KG * 1000, 0, lang)} {u.g}
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{t.simRpm}</span>
          <span className="tele-val mono">
            {fmt(rpm, 0, lang)}
            <small>{u.rpm}</small>
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{t.simAltitude}</span>
          <span className="tele-val mono">
            {fmt(alt, 1, lang)}
            <small>{u.m}</small>
          </span>
        </div>
        <div className="tele">
          <span className="tele-label">{t.simTime}</span>
          <span className="tele-val mono">
            {armed ? fmt(flightTime, 0, lang) : '—'}
            {armed && <small>{u.s}</small>}
          </span>
        </div>
      </div>

      <p className={`sim-hint ${armed ? 'is-live' : ''}`} role="status">
        <Icon name={armed ? (lifting ? 'bolt' : 'info') : 'info'} size={14} />
        <span>{hint}</span>
      </p>
      <p className="sim-note">{t.simNote}</p>
    </section>
  );
}

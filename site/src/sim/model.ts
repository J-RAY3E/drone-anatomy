/**
 * Simplified didactic flight model for a 5″ FPV quadcopter.
 *
 * It is NOT a flight-dynamics simulator: it is a small physical model that
 * makes the main trade-offs visible and consistent between the 2D panel and
 * the 3D scene:
 *   - thrust grows with throttle² and with the effective max thrust of 4 motors
 *   - 4S packs deliver less thrust and need more current for the same lift
 *   - voltage sags under load (internal resistance) and capacity limits flight time
 *   - the centre of gravity (CG) offset pitches the craft; far enough out it
 *     tips over and "falls on its nose" (or on its tail).
 */

export interface SimConfig {
  armed: boolean;
  /** 0..1 */
  throttle: number;
  cells: 4 | 6;
  capacityMah: number;
  /** Rated max thrust per motor at 6S with the reference 4.3″ pitch (grams). */
  maxThrustPerMotorG: number;
  /** All-up mass (grams). */
  massG: number;
  /** CG offset: negative = in front of the centre (nose heavy), positive = behind. */
  cgPct: number;
  /** Propeller pitch in inches. */
  propPitch: number;
}

export const SIM_DEFAULTS: SimConfig = {
  armed: false,
  throttle: 0,
  cells: 6,
  capacityMah: 1300,
  maxThrustPerMotorG: 1200,
  massG: 650,
  cgPct: 0,
  propPitch: 4.3,
};

export const SIM_LIMITS = {
  capacityMah: { min: 850, max: 1800, step: 50 },
  maxThrustPerMotorG: { min: 400, max: 1400, step: 20 },
  massG: { min: 400, max: 1600, step: 10 },
  cgPct: { min: -20, max: 20, step: 1 },
  propPitch: { min: 2.8, max: 5.0, step: 0.1 },
} as const;

/** |CG| within this band is considered balanced. */
export const CG_SAFE = 6;
/** Beyond this |CG| the craft tips over when it tries to lift. */
export const CG_TIP = 11;

/** Thrust-to-weight thresholds (TWR = max thrust / weight). */
export const TWR_NO_LIFT = 1.0;
export const TWR_MIN = 1.35;
export const TWR_LOW = 1.8;

/** Loaded per-cell voltage thresholds (V). */
export const CELL_LOW = 3.35;
export const CELL_CRIT = 3.05;

/** Ceiling of the simulated altitude (m). */
export const MAX_ALT = 16;

/** Factor applied to rated thrust when running on 4S instead of 6S. */
const CELLS_4_FACTOR = 0.62;
const REF_PITCH = 4.3;
const G = 9.81;

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
const damp = (x: number, target: number, lambda: number, dt: number) =>
  x + (target - x) * (1 - Math.exp(-lambda * dt));

// --------------------------------------------------------------------------- telemetry

export interface Telemetry {
  /** Effective max thrust per motor with the selected cells + prop pitch (g). */
  effMaxPerMotorG: number;
  /** Total max thrust with 4 motors (g). */
  maxThrustG: number;
  /** Max thrust / weight. */
  twrMax: number;
  /** Throttle (0..1) needed to hover, capped at 1. */
  hoverThrottle: number;
  /** Instant thrust at the current throttle (g), 0 when disarmed. */
  thrustG: number;
  /** Instant thrust / weight. */
  twr: number;
  /** Pack voltage under load (V). */
  vPack: number;
  /** Voltage per cell under load (V). */
  vCell: number;
  /** Current draw (A). */
  current: number;
  /** Electrical power (W). */
  powerW: number;
  /** Propeller speed (RPM). */
  rpm: number;
  /** Estimated flight time at the current draw (minutes); null when idle. */
  flightMin: number | null;
  /** Estimated flight time while hovering (minutes). */
  hoverMin: number | null;
}

export function thrustFactor(config: Pick<SimConfig, 'cells' | 'propPitch'>): number {
  const cellFactor = config.cells === 4 ? CELLS_4_FACTOR : 1;
  const pitchFactor = Math.pow(config.propPitch / REF_PITCH, 0.9);
  return cellFactor * pitchFactor;
}

export function computeTelemetry(config: SimConfig): Telemetry {
  const effMaxPerMotorG = config.maxThrustPerMotorG * thrustFactor(config);
  const maxThrustG = 4 * effMaxPerMotorG;
  const twrMax = maxThrustG / config.massG;
  const hoverThrottle = Math.min(1, Math.sqrt(config.massG / maxThrustG));
  const t = clamp(config.throttle, 0, 1);
  const thrustG = config.armed ? maxThrustG * t * t : 0;
  const twr = config.armed ? thrustG / config.massG : 0;

  const vNom = config.cells * 3.7;
  // Full-throttle current scales with motor power (thrust^1.5) and with 1/voltage.
  const iFull = 110 * Math.pow(effMaxPerMotorG / 1200, 1.5) * (22.2 / vNom);
  const current = config.armed ? 0.6 + iFull * Math.pow(t, 2.1) : 0;
  // Internal resistance per cell grows as capacity shrinks.
  const rCell = 0.009 * (1300 / config.capacityMah);
  const vPack = config.cells * 4.2 - current * rCell * config.cells;
  const vCell = vPack / config.cells;
  const rpm = config.armed ? 1250 * vPack * Math.pow(t, 0.72) : 0;
  const usableMah = config.capacityMah * 0.8;
  const flightMin = current > 1.5 ? (usableMah * 60) / (1000 * current) : null;
  const hoverCurrent = 0.6 + iFull * Math.pow(hoverThrottle, 2.1);
  const hoverMin = hoverCurrent > 1.5 ? (usableMah * 60) / (1000 * hoverCurrent) : null;

  return {
    effMaxPerMotorG,
    maxThrustG,
    twrMax,
    hoverThrottle,
    thrustG,
    twr,
    vPack,
    vCell,
    current,
    powerW: vPack * current,
    rpm,
    flightMin,
    hoverMin,
  };
}

// --------------------------------------------------------------------------- flight state

export interface FlightState {
  /** Altitude above ground (m). */
  alt: number;
  /** Vertical speed (m/s), positive = climbing. */
  vel: number;
  /** Pitch (rad); positive = nose down (forward CG). */
  pitch: number;
  /** Tip-over progress: 0 upright, 1 lying on its nose/tail. */
  tip: number;
  /** Forward speed feeling (m/s) — used by the panel readout, not by 3D. */
  forward: number;
}

export function createFlightState(): FlightState {
  return { alt: 0, vel: 0, pitch: 0, tip: 0, forward: 0 };
}

export function cgMode(cgPct: number): 'ok' | 'warn' | 'tip' {
  const a = Math.abs(cgPct);
  if (a > CG_TIP) return 'tip';
  if (a > CG_SAFE) return 'warn';
  return 'ok';
}

/** Pitch the craft wants at a given CG offset (rad, + = nose down). */
export function cgPitch(cgPct: number, tip: number): number {
  const a = Math.abs(cgPct);
  const sign = Math.sign(cgPct);
  if (a > CG_TIP) return sign * (0.2 + tip * 1.02);
  if (a > CG_SAFE) return sign * (0.08 + ((a - CG_SAFE) / (CG_TIP - CG_SAFE)) * 0.27);
  return sign * a * 0.008;
}

/** Advance the simplified flight state by dt seconds. Mutates `s`. */
export function stepFlight(s: FlightState, c: SimConfig, tele: Telemetry, dt: number): void {
  const absCg = Math.abs(c.cgPct);
  const tipZone = absCg > CG_TIP;
  const mode = cgMode(c.cgPct);

  if (!c.armed) {
    s.tip = damp(s.tip, 0, 4.5, dt);
    s.pitch = damp(s.pitch, 0, 6, dt);
    s.vel = 0;
    s.forward = damp(s.forward, 0, 5, dt);
    s.alt = damp(s.alt, 0, 4.5, dt);
    if (s.alt < 0.004) s.alt = 0;
    return;
  }

  // Tip-over only starts once the motors produce enough thrust to unload the
  // landing gear; it is sticky while armed with a bad CG until disarmed or fixed.
  const loaded = tele.thrustG > c.massG * 0.55;
  const wantTip = tipZone && (loaded || s.tip > 0.02) ? 1 : 0;
  s.tip = damp(s.tip, wantTip, wantTip ? 3.4 : 4.2, dt);
  if (s.tip < 0.002 && wantTip === 0) s.tip = 0;
  if (s.tip > 0.998 && wantTip === 1) s.tip = 1;

  // Props stall once the craft is lying on the ground.
  const stalled = s.tip > 0.72;
  const propFactor = stalled ? 0.04 : 1;

  const pitchTarget = cgPitch(c.cgPct, s.tip);
  s.pitch = damp(s.pitch, pitchTarget, tipZone ? 5.2 : 7, dt);

  // Wobble in the warning band is integrated as a small extra tilt so the
  // vertical lift stays consistent with the visible attitude.
  const vertThrust = tele.thrustG * Math.cos(s.pitch) * propFactor;
  const accel = (vertThrust / c.massG - 1) * G;
  s.vel += accel * dt;
  s.vel = clamp(s.vel, -14, 6);
  s.alt += s.vel * dt;
  if (s.alt <= 0) {
    s.alt = 0;
    if (s.vel < 0) s.vel = 0;
  }
  if (s.alt > MAX_ALT) {
    s.alt = MAX_ALT;
    s.vel = Math.min(0, s.vel);
  }

  // In a CG warning the craft drifts forward/backward as it flies.
  const drift = mode === 'warn' && s.alt > 0.02 ? Math.sign(c.cgPct) * (absCg - CG_SAFE) * 0.14 : 0;
  s.forward = damp(s.forward, drift, 3, dt);
}

// --------------------------------------------------------------------------- phases & diagnostics

export type Phase = 'safe' | 'ground' | 'fly' | 'low_voltage' | 'underpowered' | 'tipping' | 'crashed';

export function computePhase(c: SimConfig, tele: Telemetry, f: FlightState): Phase {
  if (f.tip > 0.6) return 'crashed';
  if (!c.armed) return 'safe';
  if (cgMode(c.cgPct) === 'tip' && f.tip > 0.03) return 'tipping';
  if (tele.vCell < CELL_LOW && tele.current > 2) return 'low_voltage';
  if (f.alt > 0.08) return 'fly';
  if (tele.twrMax < TWR_MIN) return 'underpowered';
  return 'ground';
}

export type IssueCode =
  | 'cg_tip_forward'
  | 'cg_tip_backward'
  | 'cg_warn_forward'
  | 'cg_warn_backward'
  | 'crashed_forward'
  | 'crashed_backward'
  | 'no_lift'
  | 'underpowered'
  | 'low_margin'
  | 'overweight'
  | 'voltage_critical'
  | 'voltage_low'
  | 'cells4'
  | 'ok_idle'
  | 'ok_ground'
  | 'ok_fly';

export interface Issue {
  code: IssueCode;
  severity: 'danger' | 'warn' | 'info' | 'ok';
  /** Numeric values so the copy can be formatted per language. */
  ctx: {
    cgAbs: number;
    cgDir: 'fwd' | 'back' | 'none';
    twrMax: number;
    twr: number;
    vCell: number;
    massG: number;
    hoverPct: number;
    tip: number;
  };
}

const SEVERITY_RANK: Record<Issue['severity'], number> = { danger: 3, warn: 2, info: 1, ok: 0 };

/** Return every active diagnostic, most severe first. */
export function evaluate(config: SimConfig, tele: Telemetry, f: FlightState): Issue[] {
  const absCg = Math.abs(config.cgPct);
  const cgDir: Issue['ctx']['cgDir'] = absCg < 0.5 ? 'none' : config.cgPct < 0 ? 'fwd' : 'back';
  const mode = cgMode(config.cgPct);
  const ctx: Issue['ctx'] = {
    cgAbs: absCg,
    cgDir,
    twrMax: tele.twrMax,
    twr: tele.twr,
    vCell: tele.vCell,
    massG: config.massG,
    hoverPct: tele.hoverThrottle * 100,
    tip: f.tip,
  };
  const issues: Issue[] = [];
  const add = (code: IssueCode, severity: Issue['severity']) => issues.push({ code, severity, ctx });

  // --- centre of gravity ---------------------------------------------------
  if (f.tip > 0.55) {
    add(cgDir === 'back' ? 'crashed_backward' : 'crashed_forward', 'danger');
  } else if (mode === 'tip' && config.armed && (f.tip > 0.03 || tele.thrustG > config.massG * 0.5)) {
    add(cgDir === 'back' ? 'cg_tip_backward' : 'cg_tip_forward', 'danger');
  } else {
    if (mode === 'tip') add(cgDir === 'back' ? 'cg_tip_backward' : 'cg_tip_forward', 'danger');
    else if (mode === 'warn') add(cgDir === 'back' ? 'cg_warn_backward' : 'cg_warn_forward', 'warn');
  }

  // --- power / thrust ------------------------------------------------------
  if (tele.twrMax < TWR_NO_LIFT) add('no_lift', 'danger');
  else if (tele.twrMax < TWR_MIN) add('underpowered', 'danger');
  else if (tele.twrMax < TWR_LOW) add('low_margin', 'warn');

  if (config.massG > 900 && tele.twrMax >= TWR_MIN) add('overweight', 'warn');

  // --- voltage -------------------------------------------------------------
  if (config.armed && tele.current > 2) {
    if (tele.vCell < CELL_CRIT) add('voltage_critical', 'danger');
    else if (tele.vCell < CELL_LOW) add('voltage_low', 'warn');
  }

  // --- neutral notes -------------------------------------------------------
  if (!config.armed && issues.length === 0) add('ok_idle', 'ok');
  else if (config.cells === 4 && issues.every((i) => SEVERITY_RANK[i.severity] < 2)) add('cells4', 'info');
  if (config.armed && issues.length === 0) add(f.alt > 0.08 ? 'ok_fly' : 'ok_ground', 'ok');

  issues.sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]);
  return issues;
}

// --------------------------------------------------------------------------- presets

export type PresetId = 'normal' | 'cgForward' | 'cgBackward' | 'weakMotor' | 'overweight' | 'cells4';

export interface Preset {
  id: PresetId;
  config: SimConfig;
}

export const SIM_PRESETS: Preset[] = [
  {
    id: 'normal',
    config: { ...SIM_DEFAULTS, armed: true, throttle: 0.4 },
  },
  {
    id: 'cgForward',
    config: { ...SIM_DEFAULTS, armed: true, throttle: 0.48, massG: 690, cgPct: -14 },
  },
  {
    id: 'cgBackward',
    config: { ...SIM_DEFAULTS, armed: true, throttle: 0.48, massG: 690, cgPct: 14 },
  },
  {
    id: 'weakMotor',
    config: {
      ...SIM_DEFAULTS,
      armed: true,
      throttle: 1,
      cells: 4,
      capacityMah: 850,
      maxThrustPerMotorG: 620,
      propPitch: 3.0,
      massG: 950,
    },
  },
  {
    id: 'overweight',
    config: {
      ...SIM_DEFAULTS,
      armed: true,
      throttle: 1,
      cells: 4,
      capacityMah: 1800,
      maxThrustPerMotorG: 800,
      massG: 1500,
    },
  },
  {
    id: 'cells4',
    config: { ...SIM_DEFAULTS, armed: true, throttle: 0.5, cells: 4 },
  },
];

// --------------------------------------------------------------------------- persistence

export function sanitizeConfig(raw: unknown): SimConfig {
  const base = { ...SIM_DEFAULTS };
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;
  const num = (key: keyof typeof SIM_LIMITS, fallback: number) => {
    const v = Number(r[key]);
    if (!Number.isFinite(v)) return fallback;
    const lim = SIM_LIMITS[key];
    return clamp(v, lim.min, lim.max);
  };
  const cells = r.cells === 4 || r.cells === 6 ? r.cells : base.cells;
  return {
    armed: r.armed === true,
    throttle: Number.isFinite(Number(r.throttle)) ? clamp(Number(r.throttle), 0, 1) : 0,
    cells,
    capacityMah: num('capacityMah', base.capacityMah),
    maxThrustPerMotorG: num('maxThrustPerMotorG', base.maxThrustPerMotorG),
    massG: num('massG', base.massG),
    cgPct: num('cgPct', base.cgPct),
    propPitch: Math.round(num('propPitch', base.propPitch) * 10) / 10,
  };
}

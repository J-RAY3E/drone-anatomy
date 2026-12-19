export type Lang = 'ru' | 'en';
export type Theme = 'itmo' | 'coffee';
export type PartId =
  | 'frame'
  | 'motor'
  | 'prop'
  | 'battery'
  | 'esc'
  | 'fc'
  | 'camera'
  | 'vtx'
  | 'receiver'
  | 'gps'
  | 'payload'
  | 'buzzer';

export type FlowMode = 'off' | 'power' | 'signal';

export type Bi = Record<Lang, string>;
export type BiList = Record<Lang, string[]>;

export interface Spec {
  label: string;
  value: string;
}

/** One stop on a part's zero-to-hero guide: 0 why, 1 how, 2 failures, 3 practice. */
export interface GuideStep {
  title: string;
  text: string;
}

export interface PartText {
  name: string;
  nameFull: string;
  short: string;
  overview: string;
  role: string;
  connections: string;
  specs: Spec[];
  note: string;
  /** Four levels, in order: why it exists, how it works, what fails, how to choose and maintain. */
  guide: GuideStep[];
}

export interface Part {
  id: PartId;
  icon: string;
  color: string;
  tag: Bi;
  anchor: [number, number, number];
  /** Callout card position in percent of stage, and which edge the leader leaves from */
  callout: { x: number; y: number; w: number; from: 'left' | 'right' | 'bottom' | 'top' };
  text: Record<Lang, PartText>;
}

export interface ChapterText {
  title: string;
  kicker: string;
  lead: string;
  body: string[];
  points: string[];
  facts: Spec[];
}

export interface Chapter {
  id: string;
  num: string;
  icon: string;
  color: string;
  parts: PartId[];
  preset: {
    explode: number;
    flow: FlowMode;
    camera: { pos: [number, number, number]; target: [number, number, number] };
    highlight?: boolean;
  };
  text: Record<Lang, ChapterText>;
}

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const DURATION = {
  fast: 0.16,
  ui: 0.18,
  enter: 0.22,
  row: 0.38,
  section: 0.44,
  rule: 0.52,
  heroLead: 0.48,
  heroSupport: 0.42,
  heroLedger: 0.4,
} as const;

export const SCROLL_SPRING = {
  stiffness: 280,
  damping: 34,
  restDelta: 0.001,
} as const;

/**
 * Non-uniform shrinking delays for the first-visit monograph hero wave
 * (80ms gap -> 60ms gap) so it reads as one gesture instead of a metronome.
 */
export const HERO_DELAY = {
  lead: 0,
  bio: 0.08,
  ledger: 0.14,
} as const;

/**
 * Shrinking wave offsets for scroll-triggered monograph rows.
 * Capped so longer lists never force the reader to wait through a queue.
 */
const WAVE_DELAYS = [0.04, 0.08, 0.11, 0.135, 0.155] as const;

export function getWaveDelay(index: number): number {
  const clamped = Math.min(Math.max(index, 0), WAVE_DELAYS.length - 1);
  return WAVE_DELAYS[clamped];
}

export const SCROLL_VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -40px 0px",
};

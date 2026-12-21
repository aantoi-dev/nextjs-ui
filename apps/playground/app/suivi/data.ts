// Demo data and pure helpers for the athlete's progress dashboard.

export interface BestSet {
  reps: number;
  load: number;
  rpe: number;
}

export interface LiftWeek {
  best: BestSet;
  /** Estimated one-rep max, in kg. */
  oneRepMax: number;
  /** Higher than every earlier week, even before the period shown. */
  record: boolean;
}

export interface Lift {
  id: string;
  name: string;
  weeks: LiftWeek[];
}

export interface Week {
  /** "24 nov." */
  label: string;
  /** "Semaine du 24 nov. 2026" */
  title: string;
  rpe: number;
  sessions: number;
}

/**
 * Estimated 1RM: Epley's formula, counting the reps left in reserve
 * (10 − RPE) as if they had been done. Rounded to 0.5 kg.
 */
export function estimateOneRepMax({ reps, load, rpe }: BestSet): number {
  const possible = reps + (10 - rpe);
  return Math.round(load * (1 + possible / 30) * 2) / 2;
}

const WEEK_COUNT = 52;
/** Weeks since the current program started. */
const PROGRAM_WEEKS = 24;
const LAST_MONDAY = Date.UTC(2026, 11, 14);
const MONTHS = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];

// Fixed variations, so the server and the browser draw the same figures.
const WAVE = [0, 0.6, -0.4, 0.3, 0.9, -0.7, 0.2, -0.2, 0.7, -0.5, 0.4];
const wave = (i: number) => WAVE[i % WAVE.length] ?? 0;
/** One lighter week out of four, except in the last cycle: that is what the warning is about. */
const isLight = (i: number) => i % 4 === 0 && i < WEEK_COUNT - 4;
const round = (v: number, step: number) => Math.round(v / step) * step;
const indexes = Array.from({ length: WEEK_COUNT }, (_, i) => i);

export const WEEKS: Week[] = indexes.map((i) => {
  const date = new Date(LAST_MONDAY - (WEEK_COUNT - 1 - i) * 7 * 86_400_000);
  const label = `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
  const overload = Math.max(0, i - (WEEK_COUNT - 4)) * 0.4;
  const rpe = isLight(i) ? 6.8 : 7.7 + wave(i) * 0.3 + overload;
  return {
    label,
    title: `Semaine du ${label} ${date.getUTCFullYear()}`,
    rpe: Math.round(rpe * 10) / 10,
    sessions: isLight(i) ? 2 : 3,
  };
});

function lift(
  id: string,
  name: string,
  from: number,
  to: number,
  reps: number,
  shift: number,
): Lift {
  let highest = Infinity; // the first week is a starting point, not a record
  const weeks = indexes.map((i) => {
    const goal =
      from +
      ((to - from) * i) / (WEEK_COUNT - 1) +
      wave(i + shift) * from * 0.02 -
      (isLight(i) ? from * 0.03 : 0);
    const rpe = isLight(i) ? 7 : 8;
    const best = { reps, rpe, load: round(goal / (1 + (reps + 10 - rpe) / 30), 0.5) };
    const oneRepMax = estimateOneRepMax(best);
    const record = oneRepMax > highest;
    highest = i === 0 ? oneRepMax : Math.max(highest, oneRepMax);
    return { best, oneRepMax, record };
  });
  return { id, name, weeks };
}

export const LIFTS: Lift[] = [
  lift("squat", "Squat", 80, 112, 5, 0),
  lift("deadlift", "Soulevé de terre", 105, 142, 4, 3),
  lift("bench", "Développé couché", 62, 81, 6, 5),
  lift("press", "Développé militaire", 38, 51, 6, 8),
];

export interface MuscleGroup {
  name: string;
  /** Tonnes lifted each week. */
  values: number[];
}

const group = (name: string, from: number, to: number, shift: number): MuscleGroup => ({
  name,
  values: indexes.map((i) => {
    const base = from + ((to - from) * i) / (WEEK_COUNT - 1) + wave(i + shift) * 0.2;
    return Math.round(base * (isLight(i) ? 0.65 : 1) * 10) / 10;
  }),
});

export const GROUPS: MuscleGroup[] = [
  group("Jambes", 4.4, 7.3, 1),
  group("Dos", 2.8, 4.5, 4),
  group("Pectoraux", 1.6, 2.7, 6),
  group("Épaules", 0.8, 1.4, 9),
];

export const PROGRAM_OPTIONS = [
  { value: "all", label: "Tous les programmes" },
  { value: "force", label: "Force fondamentale", description: `Depuis ${PROGRAM_WEEKS} semaines` },
];

export const PERIOD_OPTIONS = [
  { value: "4", label: "4 sem." },
  { value: "12", label: "3 mois" },
  { value: "52", label: "1 an" },
  { value: "all", label: "Tout" },
];

/** Weeks [start, end) shown, and the same length just before when the data covers it. */
export interface Range {
  start: number;
  end: number;
  previous: { start: number; end: number } | null;
}

export function rangeOf(program: string, period: string): Range {
  const first = program === "force" ? WEEK_COUNT - PROGRAM_WEEKS : 0;
  const wanted = period === "all" ? WEEK_COUNT : Number(period);
  const start = Math.max(first, WEEK_COUNT - wanted);
  const length = WEEK_COUNT - start;
  const before = start - length;
  return {
    start,
    end: WEEK_COUNT,
    previous: before >= first ? { start: before, end: start } : null,
  };
}

export const RPE_TARGET = { from: 7, to: 8.5 };

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export function tonnage({ start, end }: { start: number; end: number }): number {
  return sum(GROUPS.map((g) => sum(g.values.slice(start, end))));
}

export function meanRpe({ start, end }: { start: number; end: number }): number {
  const weeks = WEEKS.slice(start, end);
  return sum(weeks.map((w) => w.rpe)) / Math.max(weeks.length, 1);
}

export function recordCount({ start, end }: { start: number; end: number }): number {
  return sum(LIFTS.map((l) => l.weeks.slice(start, end).filter((w) => w.record).length));
}

/** Mean RPE over the target two weeks in a row, up to now. */
export function isOverreaching(): boolean {
  return WEEKS.slice(-2).every((w) => w.rpe > RPE_TARGET.to);
}

const oneDecimal = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
export const format = (v: number) => oneDecimal.format(v);
/** Signed number: "+15", "−2,5", "0". */
export function signed(v: number): string {
  const rounded = Math.round(v * 10) / 10;
  return rounded === 0 ? "0" : `${rounded > 0 ? "+" : "−"}${format(Math.abs(rounded))}`;
}

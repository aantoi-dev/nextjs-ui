// Demo data and pure helpers for the sports program screen.

export type ExerciseUnit = "reps" | "s" | "min" | "m";

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  /** Target per set, in `unit`; "max" for as many as possible. */
  target: number | "max";
  unit: ExerciseUnit;
  /** Target load in kg for week 1; `null` = no load field; `0` = body weight (extra load optional). */
  load: number | null;
  /** kg added each week. */
  step?: number;
  rpe: number;
}

export interface Session {
  id: string;
  letter: string;
  title: string;
  day: string;
  minutes: number;
  exercises: Exercise[];
}

export interface Program {
  id: string;
  kind: string;
  title: string;
  description: string;
  level: string;
  weeks: number;
  weekNames: string[];
  duration: string;
  sessions: Session[];
}

const ex = (
  id: string,
  name: string,
  sets: number,
  target: number | "max",
  load: number | null,
  rpe: number,
  o: { unit?: ExerciseUnit; step?: number } = {},
): Exercise => ({ id, name, sets, target, load, rpe, unit: o.unit ?? "reps", step: o.step });

export const PROGRAMS: Program[] = [
  {
    id: "force",
    kind: "Programme force",
    title: "Force fondamentale",
    description:
      "Construire une base solide sur les grands mouvements polyarticulaires, avec une charge qui progresse chaque semaine.",
    level: "Intermédiaire",
    weeks: 8,
    weekNames: [
      "Mise en route",
      "Montée en charge",
      "Volume",
      "Volume",
      "Intensité",
      "Intensité",
      "Pic",
      "Décharge",
    ],
    duration: "≈ 50 min",
    sessions: [
      {
        id: "a",
        letter: "A",
        title: "Bas du corps",
        day: "Lundi",
        minutes: 55,
        exercises: [
          ex("squat", "Squat", 4, 6, 77.5, 8, { step: 2.5 }),
          ex("rdl", "Soulevé de terre roumain", 3, 8, 67.5, 7, { step: 2.5 }),
          ex("lunge", "Fentes haltères", 3, 10, 12, 7),
          ex("thrust", "Hip thrust", 3, 10, 85, 8, { step: 5 }),
          ex("side-plank", "Gainage latéral", 3, 30, null, 7, { unit: "s" }),
        ],
      },
      {
        id: "b",
        letter: "B",
        title: "Haut du corps",
        day: "Mercredi",
        minutes: 50,
        exercises: [
          ex("bench", "Développé couché", 4, 8, 57.5, 8, { step: 2.5 }),
          ex("row", "Rowing barre", 4, 8, 47.5, 8, { step: 2.5 }),
          ex("ohp", "Développé militaire", 3, 10, 30, 8),
          ex("pullup", "Tractions", 3, "max", 0, 9),
          ex("plank", "Gainage", 3, 45, null, 7, { unit: "s" }),
        ],
      },
      {
        id: "c",
        letter: "C",
        title: "Full body",
        day: "Vendredi",
        minutes: 45,
        exercises: [
          ex("deadlift", "Soulevé de terre", 4, 5, 95, 8, { step: 5 }),
          ex("pushup", "Pompes", 3, 15, 0, 8),
          ex("goblet", "Goblet squat", 3, 12, 20, 7),
          ex("farmer", "Farmer walk", 3, 40, 24, 7, { unit: "m" }),
        ],
      },
    ],
  },
  {
    id: "run",
    kind: "Programme cardio",
    title: "Objectif 10 km",
    description:
      "Passer de 5 à 10 km en six semaines : footings, fractionné court et une sortie longue par semaine.",
    level: "Débutant",
    weeks: 6,
    weekNames: ["Reprise", "Reprise", "Construction", "Construction", "Affûtage", "Course"],
    duration: "≈ 40 min",
    sessions: [
      {
        id: "a",
        letter: "A",
        title: "Footing",
        day: "Mardi",
        minutes: 35,
        exercises: [
          ex("warmup", "Échauffement", 1, 10, null, 4, { unit: "min" }),
          ex("easy", "Footing en aisance", 1, 25, null, 5, { unit: "min" }),
        ],
      },
      {
        id: "b",
        letter: "B",
        title: "Fractionné",
        day: "Jeudi",
        minutes: 40,
        exercises: [
          ex("warmup", "Échauffement", 1, 15, null, 4, { unit: "min" }),
          ex("400", "400 m rapides", 6, 400, null, 8, { unit: "m" }),
          ex("cooldown", "Retour au calme", 1, 10, null, 3, { unit: "min" }),
        ],
      },
      {
        id: "c",
        letter: "C",
        title: "Sortie longue",
        day: "Dimanche",
        minutes: 55,
        exercises: [ex("long", "Sortie longue", 1, 50, null, 6, { unit: "min" })],
      },
    ],
  },
  {
    id: "core",
    kind: "Programme mobilité",
    title: "Gainage & mobilité",
    description: "Deux séances courtes pour un tronc solide et des hanches mobiles, sans matériel.",
    level: "Tous niveaux",
    weeks: 4,
    weekNames: ["Découverte", "Régularité", "Tenue", "Bilan"],
    duration: "≈ 25 min",
    sessions: [
      {
        id: "a",
        letter: "A",
        title: "Tronc",
        day: "Mardi",
        minutes: 25,
        exercises: [
          ex("plank", "Planche", 3, 40, null, 7, { unit: "s" }),
          ex("deadbug", "Dead bug", 3, 12, null, 6),
          ex("bird", "Bird dog", 3, 10, null, 6),
        ],
      },
      {
        id: "b",
        letter: "B",
        title: "Hanches",
        day: "Vendredi",
        minutes: 25,
        exercises: [
          ex("90-90", "Rotations 90/90", 3, 8, null, 5),
          ex("cossack", "Squat cosaque", 3, 8, 0, 6),
          ex("bridge", "Pont fessier", 3, 15, 0, 6),
        ],
      },
    ],
  },
];

// ---------- Logs ----------

/** What the user typed for one set. Strings, as typed ("62,5"). */
export interface SetLog {
  value: string;
  load: string;
  rpe: string;
  done: boolean;
}
export type Logs = Record<string, SetLog>;
export const EMPTY_SET: SetLog = { value: "", load: "", rpe: "", done: false };

export const setKey = (
  programId: string,
  week: number,
  sessionId: string,
  exerciseId: string,
  set: number,
) => `${programId}/${week}/${sessionId}/${exerciseId}/${set}`;

export const formatNumber = (n: number) => String(n).replace(".", ",");

export const targetLoad = (e: Exercise, week: number) =>
  e.load === null ? null : e.load + (e.step ?? 0) * (week - 1);

export const UNIT_LABEL: Record<ExerciseUnit, string> = {
  reps: "Reps",
  s: "Durée",
  min: "Durée",
  m: "Distance",
};
export const UNIT_SUFFIX: Record<ExerciseUnit, string | undefined> = {
  reps: undefined,
  s: "s",
  min: "min",
  m: "m",
};

/** "4 × 8 · 60 kg · RPE 8" */
export function targetText(e: Exercise, week: number) {
  const load = targetLoad(e, week);
  const suffix = UNIT_SUFFIX[e.unit];
  return [
    `${e.sets} × ${e.target}${suffix ? ` ${suffix}` : ""}`,
    load === null ? null : load === 0 ? "poids du corps" : `${formatNumber(load)} kg`,
    `RPE ${formatNumber(e.rpe)}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export const setsOf = (e: Exercise) => Array.from({ length: e.sets }, (_, i) => i);

export function exerciseProgress(logs: Logs, p: Program, week: number, s: Session, e: Exercise) {
  const done = setsOf(e).filter((i) => logs[setKey(p.id, week, s.id, e.id, i)]?.done).length;
  return { done, total: e.sets, complete: done === e.sets };
}

export function sessionProgress(logs: Logs, p: Program, week: number, s: Session) {
  const exercises = s.exercises.map((e) => exerciseProgress(logs, p, week, s, e));
  return {
    exercisesDone: exercises.filter((x) => x.complete).length,
    exercises: s.exercises.length,
    setsDone: exercises.reduce((n, x) => n + x.done, 0),
    sets: exercises.reduce((n, x) => n + x.total, 0),
    complete: exercises.every((x) => x.complete),
  };
}

export function weekProgress(logs: Logs, p: Program, week: number) {
  const done = p.sessions.filter((s) => sessionProgress(logs, p, week, s).complete).length;
  return { done, total: p.sessions.length, complete: done === p.sessions.length };
}

export function programProgress(logs: Logs, p: Program) {
  let done = 0;
  for (let w = 1; w <= p.weeks; w++) done += weekProgress(logs, p, w).done;
  return { done, total: p.weeks * p.sessions.length };
}

/** First week that is not finished (the current one). */
export function currentWeek(logs: Logs, p: Program) {
  for (let w = 1; w <= p.weeks; w++) if (!weekProgress(logs, p, w).complete) return w;
  return p.weeks;
}

/** Demo history: week 1 of the force program done, week 2 started (as in the mockup). */
export function demoLogs(): Logs {
  const logs: Logs = {};
  const p = PROGRAMS[0]!;
  const fill = (week: number, s: Session, e: Exercise, sets: number, rpes: number[] = []) => {
    const load = targetLoad(e, week);
    for (let i = 0; i < sets; i++)
      logs[setKey(p.id, week, s.id, e.id, i)] = {
        value: e.target === "max" ? "8" : String(e.target),
        load: load ? formatNumber(load) : "",
        rpe: String(rpes[i] ?? e.rpe),
        done: true,
      };
  };
  for (const s of p.sessions) for (const e of s.exercises) fill(1, s, e, e.sets);
  const [a, b] = p.sessions;
  for (const e of a!.exercises) fill(2, a!, e, e.sets, [7, 7.5, 8, 8.5]);
  fill(2, b!, b!.exercises[0]!, 4, [7.5, 8, 8.5, 9]);
  fill(2, b!, b!.exercises[1]!, 2, [7, 8]);
  return logs;
}

export const RPE_OPTIONS = [
  { value: "10", label: "10", description: "Échec, aucune rep en réserve" },
  { value: "9.5", label: "9,5", description: "Peut-être 1 rep" },
  { value: "9", label: "9", description: "1 rep en réserve" },
  { value: "8.5", label: "8,5", description: "1 à 2 reps" },
  { value: "8", label: "8", description: "2 reps en réserve" },
  { value: "7.5", label: "7,5", description: "2 à 3 reps" },
  { value: "7", label: "7", description: "3 reps en réserve" },
  { value: "6.5", label: "6,5", description: "3 à 4 reps" },
  { value: "6", label: "6", description: "4 reps ou plus" },
  { value: "5", label: "5", description: "Effort modéré" },
  { value: "4", label: "4", description: "Facile" },
  { value: "3", label: "3", description: "Très facile" },
];

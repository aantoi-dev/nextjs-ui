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
  /** Rest between sets, e.g. "2 min 30". */
  rest?: string;
  /** Technique cues, shown in the card's "Consignes" pane. */
  cues?: string[];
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

/** Demo technique cues, by exercise id. To be reviewed by a coach. */
const CUES: Record<string, string[]> = {
  squat: [
    "Pieds largeur d'épaules, pointes légèrement ouvertes.",
    "Descends en poussant les genoux dans l'axe des pieds.",
    "Remonte en gardant le buste gainé et le regard droit.",
  ],
  rdl: [
    "Genoux légèrement fléchis, ils ne bougent plus ensuite.",
    "Recule les hanches en gardant la barre contre les cuisses.",
    "Arrête quand le dos ne peut plus rester plat.",
  ],
  lunge: [
    "Grand pas, buste droit.",
    "Le genou arrière frôle le sol.",
    "Pousse sur le talon avant pour revenir.",
  ],
  thrust: [
    "Haut du dos calé sur le banc, menton rentré.",
    "Monte en serrant les fessiers, sans cambrer.",
    "Marque une seconde en haut.",
  ],
  "side-plank": [
    "Coude sous l'épaule, corps aligné.",
    "Pousse la hanche vers le plafond.",
    "Change de côté à chaque série.",
  ],
  bench: [
    "Omoplates serrées et basses, pieds ancrés au sol.",
    "Descends la barre sur le bas des pectoraux, coudes à environ 45°.",
    "Pousse sans décoller les fessiers du banc.",
  ],
  row: [
    "Buste penché, dos plat, regard vers le sol.",
    "Tire la barre vers le nombril, coudes près du corps.",
    "Contrôle la descente, sans élan du bassin.",
  ],
  ohp: [
    "Abdominaux et fessiers serrés, sans cambrer.",
    "Monte la barre au ras du visage.",
    "Termine bras tendus, barre au-dessus des pieds.",
  ],
  pullup: [
    "Pars bras tendus, épaules basses.",
    "Amène la poitrine vers la barre.",
    "Descends lentement jusqu'en bas.",
  ],
  plank: [
    "Coudes sous les épaules, corps aligné.",
    "Serre fessiers et abdominaux.",
    "Respire régulièrement, arrête si le dos se creuse.",
  ],
  deadlift: [
    "Barre au-dessus du milieu du pied, dos plat.",
    "Pousse le sol avec les jambes avant de tirer.",
    "Garde la barre contre les jambes tout du long.",
  ],
  pushup: [
    "Mains sous les épaules, corps gainé.",
    "Descends la poitrine jusqu'au sol.",
    "Coudes à 45°, pas écartés.",
  ],
  goblet: [
    "Haltère contre la poitrine, coudes vers le bas.",
    "Descends entre les genoux, buste droit.",
    "Remonte en poussant sur les talons.",
  ],
  farmer: [
    "Épaules basses, buste droit.",
    "Petits pas rapides, regard devant.",
    "Pose les charges sans arrondir le dos.",
  ],
  warmup: ["Commence très lentement.", "Accélère un peu sur les dernières minutes."],
  easy: ["Tu dois pouvoir parler en courant.", "Relâche les épaules et les mains."],
  "400": [
    "Rapide mais régulier : le dernier doit être aussi rapide que le premier.",
    "Récupère 1 min 30 en trottinant entre chaque.",
  ],
  cooldown: ["Ralentis jusqu'à la marche.", "Termine par quelques étirements doux."],
  long: [
    "Allure lente, même sur la fin.",
    "Bois un peu toutes les 20 minutes.",
    "Marche quelques secondes si besoin, puis repars.",
  ],
  deadbug: [
    "Bas du dos plaqué au sol.",
    "Tends le bras et la jambe opposés en expirant.",
    "Lent et contrôlé.",
  ],
  bird: [
    "À quatre pattes, dos plat.",
    "Tends le bras et la jambe opposés sans tourner le bassin.",
    "Tiens deux secondes.",
  ],
  "90-90": [
    "Assis, les deux genoux à 90°.",
    "Bascule les genoux d'un côté puis de l'autre.",
    "Garde le buste droit.",
  ],
  cossack: [
    "Pieds très écartés.",
    "Descends sur une jambe, l'autre reste tendue.",
    "Talon au sol tout du long.",
  ],
  bridge: [
    "Pieds près des fessiers.",
    "Monte en serrant les fessiers.",
    "Redescends vertèbre par vertèbre.",
  ],
};

const ex = (
  id: string,
  name: string,
  sets: number,
  target: number | "max",
  load: number | null,
  rpe: number,
  o: { unit?: ExerciseUnit; step?: number; rest?: string } = {},
): Exercise => ({
  id,
  name,
  sets,
  target,
  load,
  rpe,
  unit: o.unit ?? "reps",
  step: o.step,
  rest: o.rest,
  cues: CUES[id],
});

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
          ex("squat", "Squat", 4, 6, 77.5, 8, { step: 2.5, rest: "3 min" }),
          ex("rdl", "Soulevé de terre roumain", 3, 8, 67.5, 7, { step: 2.5, rest: "2 min 30" }),
          ex("lunge", "Fentes haltères", 3, 10, 12, 7, { rest: "1 min 30" }),
          ex("thrust", "Hip thrust", 3, 10, 85, 8, { step: 5, rest: "2 min" }),
          ex("side-plank", "Gainage latéral", 3, 30, null, 7, { unit: "s", rest: "1 min" }),
        ],
      },
      {
        id: "b",
        letter: "B",
        title: "Haut du corps",
        day: "Mercredi",
        minutes: 50,
        exercises: [
          ex("bench", "Développé couché", 4, 8, 57.5, 8, { step: 2.5, rest: "2 min 30" }),
          ex("row", "Rowing barre", 4, 8, 47.5, 8, { step: 2.5, rest: "2 min" }),
          ex("ohp", "Développé militaire", 3, 10, 30, 8, { rest: "2 min" }),
          ex("pullup", "Tractions", 3, "max", 0, 9, { rest: "2 min 30" }),
          ex("plank", "Gainage", 3, 45, null, 7, { unit: "s", rest: "1 min" }),
        ],
      },
      {
        id: "c",
        letter: "C",
        title: "Full body",
        day: "Vendredi",
        minutes: 45,
        exercises: [
          ex("deadlift", "Soulevé de terre", 4, 5, 95, 8, { step: 5, rest: "3 min" }),
          ex("pushup", "Pompes", 3, 15, 0, 8, { rest: "1 min 30" }),
          ex("goblet", "Goblet squat", 3, 12, 20, 7, { rest: "1 min 30" }),
          ex("farmer", "Farmer walk", 3, 40, 24, 7, { unit: "m", rest: "1 min 30" }),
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

// ---------- History ----------

/** Week 1 of every demo program starts on Monday 30 November 2026. */
const START = { year: 2026, month: 10, day: 30 };
const DAY_OFFSET: Record<string, number> = {
  Lundi: 0,
  Mardi: 1,
  Mercredi: 2,
  Jeudi: 3,
  Vendredi: 4,
  Samedi: 5,
  Dimanche: 6,
};

/** "2 déc." — date of a session in a given week (week 0 and below: before the program). */
export function sessionDate(s: Session, week: number) {
  const date = new Date(
    START.year,
    START.month,
    START.day + (week - 1) * 7 + (DAY_OFFSET[s.day] ?? 0),
  );
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export interface HistoryEntry {
  date: string;
  /** Best set, e.g. "8 × 57,5 kg" or "45 s". */
  text: string;
  /** What is tracked: estimated 1RM in kg, or the best set's value. */
  value: number;
  week: number;
}

export interface ExerciseHistory {
  /** "1RM estimé" for loaded lifts, "Meilleure série" otherwise. */
  label: string;
  unit: string;
  entries: HistoryEntry[];
}

const HISTORY_UNIT: Record<ExerciseUnit, string> = { reps: "reps", s: "s", min: "min", m: "m" };
const parseNumber = (s: string) => Number(s.replace(",", "."));
const roundHalf = (n: number) => Math.round(n * 2) / 2;

/** Epley, counting the reps left in reserve (10 − RPE) as done. */
const oneRepMax = (load: number, reps: number, rpe: number) =>
  load * (1 + (reps + Math.max(0, 10 - rpe)) / 30);

interface DoneSet {
  value: number;
  load: number;
  rpe: number;
}

function bestOf(e: Exercise, sets: DoneSet[]) {
  const loaded = !!e.load && e.unit === "reps";
  let best: { value: number; text: string } | null = null;
  for (const set of sets) {
    const value = loaded ? roundHalf(oneRepMax(set.load, set.value, set.rpe)) : set.value;
    if (!best || value > best.value)
      best = {
        value,
        text: loaded
          ? `${set.value} × ${formatNumber(set.load)} kg`
          : `${formatNumber(set.value)} ${HISTORY_UNIT[e.unit]}`,
      };
  }
  return best;
}

/**
 * Best set of each past session of an exercise, oldest first, up to `week`
 * (included). The strength program also gets four demo sessions before week 1,
 * so its trend has something to show.
 */
export function exerciseHistory(
  logs: Logs,
  p: Program,
  week: number,
  s: Session,
  e: Exercise,
): ExerciseHistory {
  const loaded = !!e.load && e.unit === "reps";
  const entries: HistoryEntry[] = [];
  const push = (w: number, sets: DoneSet[]) => {
    const best = bestOf(e, sets);
    if (best) entries.push({ ...best, date: sessionDate(s, w), week: w });
  };

  if (p.id === "force") {
    const base = e.target === "max" ? 8 : e.target;
    for (let k = 4; k >= 1; k--) {
      // Plates go by 2.5 kg.
      const load = Math.round(((targetLoad(e, 1) ?? 0) - (e.step ?? 2.5) * k * 0.5) / 2.5) * 2.5;
      const value = loaded ? base : Math.max(1, Math.round(base * (1 - 0.06 * k)));
      push(1 - k, [{ value, load: Math.max(load, 0), rpe: e.rpe }]);
    }
  }

  for (let w = 1; w <= week; w++) {
    const sets: DoneSet[] = [];
    for (const i of setsOf(e)) {
      const log = logs[setKey(p.id, w, s.id, e.id, i)];
      const value = log ? parseNumber(log.value) : NaN;
      if (!log?.done || !(value > 0)) continue;
      sets.push({ value, load: parseNumber(log.load) || 0, rpe: parseNumber(log.rpe) || e.rpe });
    }
    push(w, sets);
  }

  return {
    label: loaded ? "1RM estimé" : "Meilleure série",
    unit: loaded ? "kg" : HISTORY_UNIT[e.unit],
    entries,
  };
}

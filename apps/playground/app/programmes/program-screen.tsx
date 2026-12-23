"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  ExpandableCardGroup,
  HeroBanner,
  HeroBannerChip,
  IconButton,
  Progress,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@vulcan/ui";
import { useState } from "react";
import {
  PROGRAMS,
  currentWeek,
  demoLogs,
  exerciseProgress,
  programProgress,
  sessionProgress,
  weekProgress,
  type Logs,
  type Program,
  type Session,
  type SetLog,
} from "./data";
import { ExerciseCard, type LogContext } from "./exercise-card";
import { ProgramArt } from "./program-art";
import styles from "./programmes.module.css";

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d={dir === "left" ? "M10 3.5L5.5 8l4.5 4.5" : "M6 3.5L10.5 8 6 12.5"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const icon = (d: string) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
    <path
      d={d}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const I = {
  bolt: icon("M9 2L4 9h4l-1 5 5-7H8z"),
  cal: icon("M3 4h10v9H3zM3 7h10M6 2.5v3M10 2.5v3"),
  clock: icon("M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3l2 1.5"),
  play: icon("M5.5 3.5v9l7-4.5z"),
  check: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

/** Disc showing a session's state: check when validated, else a ring "done/total". */
function StatusDisc({ done, total }: { done: number; total: number }) {
  if (done === total)
    return (
      <span className={styles.discDone} aria-hidden="true">
        {I.check}
      </span>
    );
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <span className={styles.disc} aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r={r} className={styles.discTrack} />
        {done > 0 && (
          <circle
            cx="20"
            cy="20"
            r={r}
            className={styles.discFill}
            strokeDasharray={c}
            strokeDashoffset={c * (1 - done / total)}
          />
        )}
      </svg>
      <span data-started={done > 0 || undefined}>
        {done}/{total}
      </span>
    </span>
  );
}

function SessionBadge({ done, total }: { done: number; total: number }) {
  if (done === total)
    return (
      <Badge variant="success" dot>
        Validée
      </Badge>
    );
  if (done > 0)
    return (
      <Badge variant="accent" dot>
        En cours
      </Badge>
    );
  return <Badge variant="outline">À faire</Badge>;
}

function SessionTitles({ s, sets }: { s: Session; sets?: string }) {
  return (
    <span className={styles.sessionTitles}>
      <span className={styles.eyebrow}>
        Séance {s.letter} · {s.day}
      </span>
      <span className={styles.sessionTitle}>{s.title}</span>
      <span className={styles.sessionMeta}>
        {s.minutes} min · {s.exercises.length} exercices{sets ? ` · ${sets}` : ""}
      </span>
    </span>
  );
}

interface OpenExercise {
  value: string;
  onValueChange: (value: string) => void;
}

/** The exercises of a session as cards that open, one at a time. */
function ExerciseGrid({ ctx, s, open }: { ctx: LogContext; s: Session; open: OpenExercise }) {
  return (
    <ExpandableCardGroup
      className={styles.exercises}
      minColumnWidth="20rem"
      value={open.value}
      onValueChange={open.onValueChange}
    >
      {s.exercises.map((e) => (
        <ExerciseCard key={e.id} ctx={ctx} session={s} exercise={e} />
      ))}
    </ExpandableCardGroup>
  );
}

/** Larger screens: every session in turn, its exercises in a grid of cards. */
function SessionSection({ ctx, s, open }: { ctx: LogContext; s: Session; open: OpenExercise }) {
  const p = sessionProgress(ctx.logs, ctx.program, ctx.week, s);
  return (
    <section className={styles.session} data-session={s.id} aria-labelledby={`session-${s.id}`}>
      <header className={styles.sessionHead}>
        <div className={styles.sessionHeading}>
          <h3 id={`session-${s.id}`} className={styles.cardHeading}>
            <SessionTitles s={s} />
          </h3>
          <SessionBadge done={p.exercisesDone} total={p.exercises} />
        </div>
        <div className={styles.sessionProgress}>
          <span>
            Exercices validés{" "}
            <strong className={styles.mono}>
              {p.exercisesDone}/{p.exercises}
            </strong>
          </span>
          <Progress
            label={`Exercices validés, séance ${s.letter}`}
            value={p.exercisesDone}
            max={p.exercises}
            valueText={`${p.exercisesDone} sur ${p.exercises}`}
          />
        </div>
      </header>
      <ExerciseGrid ctx={ctx} s={s} open={open} />
    </section>
  );
}

/** Phone (variant A): one session open at a time. */
function SessionAccordion({
  ctx,
  open,
  onOpenChange,
  openExercise,
}: {
  ctx: LogContext;
  open: string;
  onOpenChange: (id: string) => void;
  openExercise: (s: Session) => OpenExercise;
}) {
  const { program } = ctx;
  return (
    <Accordion value={open} onValueChange={onOpenChange}>
      {program.sessions.map((s) => {
        const p = sessionProgress(ctx.logs, program, ctx.week, s);
        return (
          <AccordionItem key={s.id} value={s.id} data-session={s.id}>
            <AccordionTrigger start={<StatusDisc done={p.exercisesDone} total={p.exercises} />}>
              <SessionTitles s={s} sets={`${p.setsDone}/${p.sets} séries`} />
              <span className={styles.srOnly}>
                {p.complete ? ", validée" : p.setsDone ? ", en cours" : ", à faire"}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ExerciseGrid ctx={ctx} s={s} open={openExercise(s)} />
              <p className={styles.rule}>
                Un exercice est validé quand toutes ses séries sont cochées ; la séance, quand ses{" "}
                {s.exercises.length} exercices le sont.
              </p>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

const firstOpenSession = (logs: Logs, program: Program, week: number) =>
  program.sessions.find((s) => !sessionProgress(logs, program, week, s).complete) ?? null;

const firstOpenExercise = ({ logs, program, week }: LogContext, s: Session) =>
  s.exercises.find((e) => !exerciseProgress(logs, program, week, s, e).complete)?.id ?? "";

export function ProgramScreen() {
  const [logs, setLogs] = useState<Logs>(demoLogs);
  const [index, setIndex] = useState(0);
  const program = PROGRAMS[index]!;
  const [weeks, setWeeks] = useState<Record<string, number>>({});
  const week = weeks[program.id] ?? currentWeek(logs, program);
  const [openByWeek, setOpenByWeek] = useState<Record<string, string>>({});
  const weekKey = `${program.id}/${week}`;
  const resume = firstOpenSession(logs, program, week);
  const open = openByWeek[weekKey] ?? resume?.id ?? "";

  // Open exercise card of each session; by default the next exercise of the session to resume.
  const [openExercises, setOpenExercises] = useState<Record<string, string>>({});
  const defaultExercise = (s: Session) =>
    s.id === resume?.id ? firstOpenExercise({ program, week, logs, updateSet }, s) : "";
  const openExercise = (s: Session): OpenExercise => {
    const key = `${weekKey}/${s.id}`;
    return {
      value: openExercises[key] ?? defaultExercise(s),
      onValueChange: (value) => setOpenExercises((all) => ({ ...all, [key]: value })),
    };
  };

  function updateSet(key: string, patch: Partial<SetLog>, defaults: SetLog) {
    // The defaults follow progress: pin them on the first edit, so that finishing
    // an exercise (or a session) does not move what is open under the user's hands.
    const session = program.sessions.find((s) => key.startsWith(`${weekKey}/${s.id}/`));
    if (session) {
      const sessionKey = `${weekKey}/${session.id}`;
      setOpenExercises((all) =>
        sessionKey in all ? all : { ...all, [sessionKey]: defaultExercise(session) },
      );
      setOpenByWeek((all) => (weekKey in all ? all : { ...all, [weekKey]: open }));
    }
    setLogs((all) => ({ ...all, [key]: { ...defaults, ...all[key], ...patch } }));
  }
  const ctx: LogContext = { program, week, logs, updateSet };

  const total = programProgress(logs, program);
  const previous = PROGRAMS[index - 1];
  const next = PROGRAMS[index + 1];

  const goToSession = (s: Session) => {
    const exercise = firstOpenExercise(ctx, s);
    setOpenByWeek((all) => ({ ...all, [weekKey]: s.id }));
    setOpenExercises((all) => ({ ...all, [`${weekKey}/${s.id}`]: exercise }));
    // Scroll to whichever layout is visible (sections or accordion), then focus the
    // first field of the open exercise.
    requestAnimationFrame(() => {
      const visible = (selector: string) =>
        [...document.querySelectorAll<HTMLElement>(selector)].find(
          (el) => el.offsetParent !== null,
        );
      const card = visible(`[data-exercise="${s.id}/${exercise}"]`);
      const target = card ?? visible(`[data-session="${s.id}"]`);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const field = target?.querySelector<HTMLElement>("input") ?? target?.querySelector("button");
      field?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <HeroBanner
        key={program.id}
        className={styles.hero}
        eyebrow={program.kind}
        title={program.title}
        description={program.description}
        media={<ProgramArt variant={index} />}
        meta={
          <>
            <HeroBannerChip icon={I.bolt}>{program.level}</HeroBannerChip>
            <HeroBannerChip icon={I.cal}>{program.weeks} semaines</HeroBannerChip>
            <HeroBannerChip>{program.sessions.length} séances / semaine</HeroBannerChip>
            <HeroBannerChip icon={I.clock}>{program.duration}</HeroBannerChip>
          </>
        }
        previous={
          <IconButton
            variant="overlay"
            size="lg"
            label={previous ? `Programme précédent : ${previous.title}` : "Programme précédent"}
            icon={<Arrow dir="left" />}
            disabled={!previous}
            onClick={() => setIndex((i) => i - 1)}
          />
        }
        next={
          <IconButton
            variant="overlay"
            size="lg"
            label={next ? `Programme suivant : ${next.title}` : "Programme suivant"}
            icon={<Arrow dir="right" />}
            disabled={!next}
            onClick={() => setIndex((i) => i + 1)}
          />
        }
        aside={
          <>
            <div className={styles.heroProgress}>
              <div className={styles.heroProgressLabel}>
                <span>Progression</span>
                <span className={styles.mono}>
                  {total.done} / {total.total} séances
                </span>
              </div>
              <Progress
                label="Séances validées du programme"
                value={total.done}
                max={total.total}
                valueText={`${total.done} sur ${total.total}`}
              />
            </div>
            {resume ? (
              <Button size="lg" fullWidth startIcon={I.play} onClick={() => goToSession(resume)}>
                {sessionProgress(logs, program, week, resume).setsDone ? "Reprendre" : "Commencer"}{" "}
                la séance {resume.letter}
              </Button>
            ) : (
              <Button size="lg" fullWidth variant="secondary" disabled>
                Semaine terminée
              </Button>
            )}
          </>
        }
      />
      <p className={styles.srOnly} role="status">
        Programme {index + 1} sur {PROGRAMS.length} : {program.title}
      </p>

      <Tabs
        key={`tabs-${program.id}`}
        value={String(week)}
        onValueChange={(value) => setWeeks((all) => ({ ...all, [program.id]: Number(value) }))}
      >
        <TabsList label="Semaines" className={styles.weekTabs}>
          {Array.from({ length: program.weeks }, (_, i) => {
            const n = i + 1;
            return (
              <TabsTrigger
                key={n}
                value={String(n)}
                icon={weekProgress(logs, program, n).complete ? I.check : undefined}
              >
                <span className={styles.longLabel}>Semaine {n}</span>
                <span className={styles.shortLabel} aria-hidden="true">
                  S{n}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {Array.from({ length: program.weeks }, (_, i) => {
          const n = i + 1;
          if (n !== week) return null;
          const wp = weekProgress(logs, program, n);
          return (
            <TabsContent key={n} value={String(n)} className={styles.week}>
              <div className={styles.weekHead}>
                <div>
                  <span className={styles.eyebrowAccent}>
                    Semaine {n} · {program.sessions.length} séances
                  </span>
                  <h2 className={styles.weekTitle}>{program.weekNames[i]}</h2>
                </div>
                <div className={styles.weekProgress}>
                  <span>
                    <strong className={styles.mono}>
                      {wp.done} / {wp.total}
                    </strong>{" "}
                    séances validées
                  </span>
                  <Progress
                    label={`Séances validées, semaine ${n}`}
                    value={wp.done}
                    max={wp.total}
                  />
                </div>
              </div>

              <div className={styles.sessions}>
                {program.sessions.map((s) => (
                  <SessionSection key={s.id} ctx={ctx} s={s} open={openExercise(s)} />
                ))}
              </div>
              <div className={styles.accordion}>
                <SessionAccordion
                  ctx={ctx}
                  open={open}
                  onOpenChange={(id) => setOpenByWeek((all) => ({ ...all, [weekKey]: id }))}
                  openExercise={openExercise}
                />
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </>
  );
}

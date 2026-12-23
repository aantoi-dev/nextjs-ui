"use client";

import {
  Button,
  Checkbox,
  Delta,
  DetailPanes,
  ExpandableCard,
  NumberField,
  ProgressRing,
  Select,
  Sparkline,
} from "@vulcan/ui";
import {
  EMPTY_SET,
  RPE_OPTIONS,
  UNIT_LABEL,
  UNIT_SUFFIX,
  exerciseHistory,
  exerciseProgress,
  formatNumber,
  setKey,
  setsOf,
  targetLoad,
  targetText,
  type Exercise,
  type ExerciseHistory,
  type Logs,
  type Program,
  type Session,
  type SetLog,
} from "./data";
import styles from "./programmes.module.css";

export interface LogContext {
  program: Program;
  week: number;
  logs: Logs;
  updateSet: (key: string, patch: Partial<SetLog>, defaults: SetLog) => void;
}

interface ExerciseProps {
  ctx: LogContext;
  session: Session;
  exercise: Exercise;
}

const CopyIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="14" height="14">
    <path
      d="M5 3.5h6.5v9H5zM3 5.5v8.5h6.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="15" height="15">
    <path
      d="M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3l2 1.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

/** One row per set (value, load, RPE, done), the rest time and "Comme prévu". */
function SetsPane({ ctx, session, exercise: e }: ExerciseProps) {
  const { program, week, logs, updateSet } = ctx;
  const load = targetLoad(e, week);
  const suffix = UNIT_SUFFIX[e.unit];
  const progress = exerciseProgress(logs, program, week, session, e);
  const planned: SetLog = {
    value: e.target === "max" ? "" : String(e.target),
    load: load ? formatNumber(load) : "",
    rpe: String(e.rpe),
    done: false,
  };

  // Copies the target into the empty fields of the sets not done yet.
  const asPlanned = () => {
    for (const i of setsOf(e)) {
      const key = setKey(program.id, week, session.id, e.id, i);
      const current = logs[key] ?? EMPTY_SET;
      if (current.done) continue;
      updateSet(
        key,
        {
          value: current.value || planned.value,
          load: current.load || planned.load,
          rpe: current.rpe || planned.rpe,
        },
        EMPTY_SET,
      );
    }
  };

  return (
    <div className={styles.setsPane}>
      <div className={styles.setTable} role="group" aria-label={`Séries — ${e.name}`}>
        <div className={styles.setHeader} aria-hidden="true">
          <span>#</span>
          <span>{UNIT_LABEL[e.unit] === "Distance" ? "Dist." : UNIT_LABEL[e.unit]}</span>
          <span>{load === null ? "" : "Poids"}</span>
          <span>RPE</span>
          <span className={styles.center}>Fait</span>
        </div>
        {setsOf(e).map((i) => {
          const key = setKey(program.id, week, session.id, e.id, i);
          const log = logs[key] ?? EMPTY_SET;
          const n = i + 1;
          return (
            <div key={key} className={styles.setRow} data-done={log.done || undefined}>
              <span className={styles.setNumber}>S{n}</span>
              <NumberField
                label={`${UNIT_LABEL[e.unit]}, série ${n}`}
                hideLabel
                size="lg"
                suffix={suffix}
                placeholder={e.target === "max" ? "max" : String(e.target)}
                value={log.value}
                onChange={(event) => updateSet(key, { value: event.target.value }, EMPTY_SET)}
              />
              {load === null ? (
                <span className={styles.noLoad}>Sans charge</span>
              ) : (
                <NumberField
                  label={`Poids, série ${n}`}
                  hideLabel
                  size="lg"
                  suffix="kg"
                  placeholder={load === 0 ? "+0" : formatNumber(load)}
                  value={log.load}
                  onChange={(event) => updateSet(key, { load: event.target.value }, EMPTY_SET)}
                />
              )}
              <Select
                label={`RPE, série ${n}`}
                hideLabel
                size="lg"
                mono
                options={RPE_OPTIONS}
                value={log.rpe}
                onValueChange={(rpe) => updateSet(key, { rpe }, EMPTY_SET)}
                placeholder={formatNumber(e.rpe)}
                menuTitle="Effort perçu"
                menuHint={`cible ${formatNumber(e.rpe)}`}
              />
              <Checkbox
                label={`Série ${n} faite`}
                hideLabel
                shape="round"
                size="lg"
                checked={log.done}
                // Checking a set keeps what was typed and fills the rest with the target.
                onChange={(event) =>
                  updateSet(
                    key,
                    event.target.checked
                      ? {
                          done: true,
                          value: log.value || planned.value,
                          load: log.load || planned.load,
                          rpe: log.rpe || planned.rpe,
                        }
                      : { done: false },
                    EMPTY_SET,
                  )
                }
              />
            </div>
          );
        })}
      </div>

      {(e.rest || !progress.complete) && (
        <div className={styles.setsFoot}>
          {e.rest ? (
            <span className={styles.rest}>
              <ClockIcon />
              Repos {e.rest}
            </span>
          ) : (
            <span />
          )}
          {!progress.complete && (
            <Button variant="secondary" startIcon={<CopyIcon />} onClick={asPlanned}>
              Comme prévu
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/** Latest result, its change since the first session, a trend and the last three sessions. */
function HistoryPane({ history }: { history: ExerciseHistory }) {
  const { entries, label, unit } = history;
  const first = entries[0];
  const latest = entries.at(-1);
  if (!first || !latest)
    return (
      <p className={styles.empty}>
        Pas encore d&apos;historique : il commence à ta première série validée.
      </p>
    );

  const change = latest.value - first.value;
  return (
    <div className={styles.history}>
      <div className={styles.historyHead}>
        <div className={styles.historyFigure}>
          <span className={styles.historyLabel}>{label}</span>
          <span className={styles.historyValue}>
            {formatNumber(latest.value)}
            <span className={styles.historyUnit}> {unit}</span>
          </span>
          {entries.length > 1 && (
            <Delta
              value={`${change > 0 ? "+" : ""}${formatNumber(change)} ${unit}`}
              trend={change > 0 ? "up" : change < 0 ? "down" : "flat"}
              sentiment={change > 0 ? "positive" : change < 0 ? "negative" : "neutral"}
              note={`depuis le ${first.date}`}
            />
          )}
        </div>
        {entries.length > 1 && (
          <Sparkline
            className={styles.trend}
            values={entries.map((x) => x.value)}
            width={130}
            height={56}
          />
        )}
      </div>
      <ul className={styles.sessionList} aria-label="Dernières séances">
        {[...entries]
          .reverse()
          .slice(0, 3)
          .map((x) => (
            <li key={x.week}>
              <span>{x.date}</span>
              <span className={styles.mono}>{x.text}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}

function CuesPane({ cues }: { cues: string[] }) {
  return (
    <ol className={styles.cues}>
      {cues.map((cue) => (
        <li key={cue}>{cue}</li>
      ))}
    </ol>
  );
}

/**
 * An exercise as a card that opens: closed, its progress, target and last
 * result; open, its sets, history and technique cues.
 */
export function ExerciseCard({ ctx, session, exercise: e }: ExerciseProps) {
  const { program, week, logs } = ctx;
  const progress = exerciseProgress(logs, program, week, session, e);
  const history = exerciseHistory(logs, program, week, session, e);
  const previous = history.entries.filter((x) => x.week < week);
  const last = previous.at(-1);

  const panes = [
    {
      value: "sets",
      label: "Séries",
      grow: 1.4,
      content: <SetsPane ctx={ctx} session={session} exercise={e} />,
    },
    { value: "history", label: "Historique", content: <HistoryPane history={history} /> },
    ...(e.cues ? [{ value: "cues", label: "Consignes", content: <CuesPane cues={e.cues} /> }] : []),
  ];

  return (
    <ExpandableCard
      value={e.id}
      data-exercise={`${session.id}/${e.id}`}
      data-complete={progress.complete || undefined}
      className={styles.exerciseCard}
      title={e.name}
      description={targetText(e, week)}
      start={
        <ProgressRing
          value={progress.done}
          max={progress.total}
          label={
            progress.complete
              ? "Validé"
              : `${plural(progress.done, "série")} faite${progress.done > 1 ? "s" : ""} sur ${progress.total}`
          }
        />
      }
      summary={
        <>
          <span className={styles.last}>
            <span>Dernière fois</span>
            <span className={styles.mono}>{last ? last.text : "Jamais fait"}</span>
          </span>
          {previous.length > 1 && (
            <Sparkline
              className={styles.trend}
              values={previous.map((x) => x.value)}
              width={100}
              height={36}
            />
          )}
        </>
      }
    >
      <DetailPanes label={`Détail, ${e.name}`} panes={panes} />
    </ExpandableCard>
  );
}

"use client";

import { Button, Checkbox, NumberField, Select } from "@vulcan/ui";
import {
  EMPTY_SET,
  RPE_OPTIONS,
  UNIT_LABEL,
  UNIT_SUFFIX,
  exerciseProgress,
  formatNumber,
  setKey,
  setsOf,
  targetLoad,
  targetText,
  type Exercise,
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

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="13" height="13">
    <path
      d="M3.5 8.5l3 3 6-7"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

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

/** One exercise: target, status, one row per set (value, load, RPE, done) and "Comme prévu". */
export function ExerciseLog({
  ctx,
  session,
  exercise: e,
}: {
  ctx: LogContext;
  session: Session;
  exercise: Exercise;
}) {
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
    <div className={styles.exercise}>
      <div className={styles.exerciseHead}>
        <div className={styles.exerciseTitles}>
          <h4 className={styles.exerciseName}>{e.name}</h4>
          <span className={styles.target}>{targetText(e, week)}</span>
        </div>
        {progress.complete ? (
          <span className={styles.validated}>
            <CheckIcon />
            Validé
          </span>
        ) : (
          <span className={styles.setCount} data-started={progress.done > 0 || undefined}>
            {progress.done}/{progress.total} séries
          </span>
        )}
      </div>

      <div className={styles.setTable} role="group" aria-label={`Séries — ${e.name}`}>
        <div className={styles.setHeader} aria-hidden="true">
          <span>#</span>
          <span>{UNIT_LABEL[e.unit] === "Distance" ? "Dist." : UNIT_LABEL[e.unit]}</span>
          <span>Poids</span>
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
                <span className={styles.noLoad}>
                  <span aria-hidden="true">—</span>
                  <span className={styles.srOnly}>Sans charge</span>
                </span>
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

      {!progress.complete && (
        <div>
          <Button
            variant="ghost"
            size="sm"
            className={styles.asPlanned}
            startIcon={<CopyIcon />}
            onClick={asPlanned}
          >
            Comme prévu
          </Button>
        </div>
      )}
    </div>
  );
}

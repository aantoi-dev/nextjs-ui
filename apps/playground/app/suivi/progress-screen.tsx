"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import {
  Callout,
  ChartCard,
  ChartLegend,
  Delta,
  LineChart,
  SegmentedControl,
  Select,
  SparkCard,
  StackedBarChart,
  StatTile,
  type DeltaSentiment,
  type LineChartDatum,
} from "@vulcan/ui";
import {
  GROUPS,
  LIFTS,
  PERIOD_OPTIONS,
  PROGRAM_OPTIONS,
  RPE_TARGET,
  WEEKS,
  format,
  isOverreaching,
  meanRpe,
  rangeOf,
  recordCount,
  signed,
  tonnage,
  type Lift,
} from "./data";
import styles from "./suivi.module.css";

const PHONE = "(max-width: 47.999rem)";
function usePhone() {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(PHONE);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}

type View = "chart" | "table";

function ViewToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: View;
  onChange: (view: View) => void;
}) {
  return (
    <SegmentedControl
      label={label}
      hideLabel
      size="sm"
      value={value}
      onValueChange={(v) => onChange(v === "table" ? "table" : "chart")}
      options={[
        { value: "chart", label: "Graphique" },
        { value: "table", label: "Tableau" },
      ]}
    />
  );
}

function DataGrid({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className={styles.tableBox} tabIndex={0} role="region" aria-label={caption}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, k) =>
                k === 0 ? (
                  <th key={k} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={k}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function KgDelta({ change, note }: { change: number; note?: string }) {
  const sentiment: DeltaSentiment = change > 0 ? "positive" : change < 0 ? "negative" : "neutral";
  return (
    <Delta
      value={`${signed(change)} kg`}
      trend={change > 0 ? "up" : change < 0 ? "down" : "flat"}
      sentiment={sentiment}
      note={note}
    />
  );
}

const TROPHY = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      d="M5 2.5h6v3.5a3 3 0 0 1-6 0zM5 3.5H3a2 2 0 0 0 2 3M11 3.5h2a2 2 0 0 1-2 3M8 9v4.5M5.5 13.5h5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function ProgressScreen() {
  const phone = usePhone();
  const [program, setProgram] = useState("force");
  const [period, setPeriod] = useState("12");
  const [liftId, setLiftId] = useState("squat");
  const [strengthView, setStrengthView] = useState<View>("chart");
  const [volumeView, setVolumeView] = useState<View>("chart");

  const range = rangeOf(program, period);
  const weeks = WEEKS.slice(range.start, range.end);
  const since = weeks[0]?.label ?? "";
  const sessions = weeks.reduce((n, w) => n + w.sessions, 0);

  const summary = (lift: Lift) => {
    const shown = lift.weeks.slice(range.start, range.end);
    const values = shown.map((w) => w.oneRepMax);
    const last = values[values.length - 1] ?? 0;
    return { shown, values, last, change: last - (values[0] ?? last) };
  };
  const lift = LIFTS.find((l) => l.id === liftId) ?? LIFTS[0]!;
  const current = summary(lift);
  const points: LineChartDatum[] = current.shown.map((w, i) => ({
    label: weeks[i]?.label ?? "",
    title: weeks[i]?.title,
    value: w.oneRepMax,
    tone: w.record ? "highlight" : "default",
  }));
  const bestSet = (i: number) => {
    const best = current.shown[i]?.best;
    return best ? `${best.reps} × ${format(best.load)} kg · RPE ${format(best.rpe)}` : "";
  };

  const groups = GROUPS.map((g) => ({
    name: g.name,
    values: g.values.slice(range.start, range.end),
  }));
  const tons = tonnage(range);
  const rpe = meanRpe(range);
  const before = range.previous;
  const tonsChange = before ? (tons / tonnage(before) - 1) * 100 : 0;
  const versus = "vs période précédente";
  const size = phone ? "sm" : "md";
  // Same margins on both volume charts, so that each week lines up.
  const inset = { left: 44, right: phone ? 8 : 56 };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Suivi</p>
          <h1 className={styles.title}>Ma progression</h1>
          <p className={styles.muted}>
            Depuis le {since} · {sessions} séances enregistrées
          </p>
        </div>
        <div className={styles.filters}>
          <Select
            className={styles.program}
            label="Programme"
            size={phone ? "lg" : "md"}
            options={PROGRAM_OPTIONS}
            value={program}
            onValueChange={setProgram}
          />
          <SegmentedControl
            label="Période"
            size={phone ? "lg" : "md"}
            fullWidth={phone}
            options={PERIOD_OPTIONS}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
      </header>

      <div className={styles.stats}>
        <StatTile
          size={size}
          label={`1RM estimé · ${lift.name.toLowerCase()}`}
          value={format(current.last)}
          unit="kg"
          delta={<KgDelta change={current.change} note={`depuis le ${since}`} />}
        />
        <StatTile
          size={size}
          label="Tonnage soulevé"
          value={format(Math.round(tons))}
          unit="t"
          delta={
            before && (
              <Delta
                value={`${signed(Math.round(tonsChange))} %`}
                trend={tonsChange > 0 ? "up" : tonsChange < 0 ? "down" : "flat"}
                sentiment={tonsChange > 0 ? "positive" : "neutral"}
                note={versus}
              />
            )
          }
        />
        <StatTile
          size={size}
          label="RPE moyen"
          value={format(rpe)}
          unit="/ 10"
          delta={before && <Delta value={signed(rpe - meanRpe(before))} note={versus} />}
        />
        <StatTile
          size={size}
          icon={TROPHY}
          label="Records battus"
          value={recordCount(range)}
          delta={before && <Delta value={recordCount(before)} note="la période précédente" />}
        />
      </div>

      <section className={styles.section} aria-labelledby="strength">
        <div className={styles.sectionHead}>
          <h2 id="strength">Progression de force</h2>
          <p className={styles.muted}>
            1RM estimé à partir des reps, de la charge et du RPE saisis
          </p>
        </div>
        <div className={styles.lifts} role="group" aria-label="Exercice affiché">
          {LIFTS.map((l) => {
            const s = summary(l);
            return (
              <SparkCard
                key={l.id}
                title={l.name}
                value={format(s.last)}
                unit="kg"
                delta={<KgDelta change={s.change} />}
                values={s.values}
                selected={l.id === lift.id}
                onClick={() => setLiftId(l.id)}
              />
            );
          })}
        </div>
        <ChartCard
          title={`${lift.name} · 1RM estimé`}
          description={`${format(current.values[0] ?? 0)} → ${format(current.last)} kg sur la période`}
          actions={
            <>
              <ChartLegend
                items={[
                  {
                    label: "Record personnel",
                    shape: "diamond",
                    color: "var(--vulcan-color-accent)",
                  },
                ]}
              />
              <ViewToggle
                label="Affichage du 1RM"
                value={strengthView}
                onChange={setStrengthView}
              />
            </>
          }
        >
          <Select
            className={styles.liftSelect}
            label="Exercice"
            size="lg"
            options={LIFTS.map((l) => ({ value: l.id, label: l.name }))}
            value={lift.id}
            onValueChange={setLiftId}
          />
          {strengthView === "chart" ? (
            <LineChart
              label={`1RM estimé par semaine, ${lift.name}`}
              height={phone ? "14rem" : "19rem"}
              unit="kg"
              data={points}
              endLabel={!phone && { caption: current.shown.at(-1)?.record ? "Record" : "Actuel" }}
              renderTooltip={(d, i) => (
                <span className={styles.tip}>
                  <span className={styles.muted}>{d.title}</span>
                  <strong>{format(d.value)} kg</strong>
                  {d.tone === "highlight" && <span>Record personnel</span>}
                  <span className={styles.muted}>Meilleure série : {bestSet(i)}</span>
                </span>
              )}
              describePoint={(d, i) =>
                `${d.title} : ${format(d.value)} kg${d.tone === "highlight" ? ", record personnel" : ""}, meilleure série ${bestSet(i)}`
              }
            />
          ) : (
            <DataGrid
              caption={`1RM estimé par semaine, ${lift.name}`}
              head={["Semaine", "1RM estimé", "Meilleure série", "Record"]}
              rows={points.map((p, i) => [
                p.label,
                `${format(p.value)} kg`,
                bestSet(i),
                p.tone === "highlight" ? "Oui" : "—",
              ])}
            />
          )}
        </ChartCard>
      </section>

      <section className={styles.section} aria-labelledby="volume">
        <div className={styles.sectionHead}>
          <h2 id="volume">Volume et effort</h2>
          <p className={styles.muted}>Le RPE se lit sous le tonnage, semaine par semaine</p>
        </div>
        <ChartCard
          title="Tonnage par semaine"
          description="Séries × reps × charge, par groupe musculaire"
          actions={
            <>
              <ChartLegend items={groups.map((g) => ({ label: g.name }))} />
              <ViewToggle label="Affichage du volume" value={volumeView} onChange={setVolumeView} />
            </>
          }
          footer={
            isOverreaching() && (
              <Callout tone="warning" title="Fatigue en hausse.">
                RPE au-dessus de 8,5 deux semaines de suite : une semaine plus légère aiderait à
                récupérer.
              </Callout>
            )
          }
        >
          {volumeView === "chart" ? (
            <>
              <StackedBarChart
                label="Tonnage par semaine et par groupe musculaire"
                height={phone ? "12rem" : "15rem"}
                unit="t"
                categories={weeks}
                series={groups}
                showXAxis={false}
                showLastTotal={!phone}
                inset={inset}
                tooltipFooter={(i) => `RPE moyen ${format(weeks[i]?.rpe ?? 0)}`}
              />
              <p className={styles.rpeTitle}>
                <strong>RPE moyen</strong>
                <span className={styles.muted}>zone grisée : cible 7 – 8,5</span>
              </p>
              <LineChart
                className={styles.rpe}
                label="RPE moyen par semaine, cible de 7 à 8,5"
                height={phone ? "9.5rem" : "11rem"}
                data={weeks.map((w) => ({
                  label: w.label,
                  title: w.title,
                  value: w.rpe,
                  tone: w.rpe > RPE_TARGET.to ? "warning" : "default",
                }))}
                domain={[6, 10]}
                ticks={[6, 7, 8, 9, 10]}
                area={false}
                showPoints={weeks.length <= 24}
                band={RPE_TARGET}
                references={[{ value: RPE_TARGET.to, label: phone ? undefined : "8,5" }]}
                inset={inset}
              />
            </>
          ) : (
            <DataGrid
              caption="Tonnage et RPE par semaine"
              head={["Semaine", ...groups.map((g) => g.name), "Total", "RPE"]}
              rows={weeks.map((w, i) => [
                w.label,
                ...groups.map((g) => `${format(g.values[i] ?? 0)} t`),
                `${format(groups.reduce((n, g) => n + (g.values[i] ?? 0), 0))} t`,
                format(w.rpe),
              ])}
            />
          )}
        </ChartCard>
      </section>
    </div>
  );
}

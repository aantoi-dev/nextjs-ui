import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { Glyph, type IconComponent } from "./Icon";
import { Text } from "./Text";

export type DeltaTrend = "up" | "down" | "flat";
/** Whether the change is good news. Only `positive` and `negative` are coloured. */
export type DeltaSentiment = "positive" | "negative" | "neutral";

export interface DeltaProps {
  /** The change, signed, e.g. "+15 kg". */
  value: string;
  /** Draws an arrow. @default "flat" (no arrow) */
  trend?: DeltaTrend;
  /** @default "neutral" */
  sentiment?: DeltaSentiment;
  /** What it is compared with, in grey, e.g. "vs 3 mois précédents". */
  note?: string;
}

/** A change compared with a previous period. */
export function Delta({ value, trend = "flat", sentiment = "neutral", note }: DeltaProps) {
  const { colors } = useTheme();
  const color = {
    positive: colors.successFg,
    negative: colors.danger,
    neutral: colors.fgMuted,
  }[sentiment];
  return (
    <View style={styles.delta}>
      <View style={styles.change}>
        {trend !== "flat" && <Glyph name={trend} size={13} color={color} strokeWidth={2} />}
        <Text weight="semibold" style={[styles.small, { color }]}>
          {value}
        </Text>
      </View>
      {!!note && (
        <Text tone="subtle" style={styles.small}>
          {note}
        </Text>
      )}
    </View>
  );
}

export interface StatTileProps {
  /** What is measured, e.g. "Tonnage soulevé". */
  label: string;
  /** The figure, already formatted, e.g. "158". */
  value: string;
  /** Unit after the figure, e.g. "t" or "/ 10". */
  unit?: string;
  icon?: IconComponent;
  /** A `Delta`, or any line under the figure. */
  delta?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Key figure with its label and change, at the web's phone size. */
export function StatTile({ label, value, unit, icon: Icon, delta, style }: StatTileProps) {
  const { colors, fonts } = useTheme();
  return (
    <View
      style={[
        styles.tile,
        { borderColor: colors.border, backgroundColor: colors.bgElevated },
        style,
      ]}
    >
      <View style={styles.label}>
        {Icon && <Icon size={15} color={colors.accent} />}
        <Text weight="medium" tone="muted" style={styles.labelText}>
          {label}
        </Text>
      </View>
      <Text style={[styles.value, { fontFamily: fonts.heading }]}>
        {value}
        {!!unit && (
          <Text weight="medium" tone="muted" style={styles.unit}>
            {" "}
            {unit}
          </Text>
        )}
      </Text>
      {delta}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    gap: 6,
    minWidth: 0,
    paddingTop: 14,
    paddingHorizontal: 14,
    paddingBottom: tokens.space[4],
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
  label: { flexDirection: "row", alignItems: "center", gap: 8 },
  labelText: { flexShrink: 1, fontSize: 12.5, lineHeight: 18 },
  value: { fontSize: 26, lineHeight: 31, letterSpacing: -0.52 },
  unit: { fontSize: 13, letterSpacing: 0 },
  delta: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 6, rowGap: 2 },
  change: { flexDirection: "row", alignItems: "center", gap: 4 },
  small: { fontSize: 13, lineHeight: 20 },
});

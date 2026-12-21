import type { ReactNode } from "react";
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { Sparkline } from "./Sparkline";
import { Text } from "./Text";

export interface SparkCardProps {
  /** Name of the series, e.g. "Squat". */
  title: string;
  /** Current figure, already formatted, e.g. "112,5". */
  value: string;
  /** Unit after the figure, e.g. "kg". */
  unit?: string;
  /** A `Delta`, or any line under the figure. */
  delta?: ReactNode;
  /** Values of the sparkline, oldest first. */
  values: number[];
  /** The card is the one shown in detail. @default false */
  selected?: boolean;
  /** Tag shown at the top right while selected. @default "Affiché" */
  selectedLabel?: string;
  onPress: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

/** Card with a figure and its sparkline: a button that picks the series of a larger chart. */
export function SparkCard({
  title,
  value,
  unit,
  delta,
  values,
  selected = false,
  selectedLabel = "Affiché",
  onPress,
  testID,
  style,
}: SparkCardProps) {
  const { colors, fonts } = useTheme();
  return (
    <Pressable
      role="button"
      aria-selected={selected}
      testID={testID}
      onPress={onPress}
      style={[
        styles.card,
        {
          borderColor: selected ? colors.accent : colors.border,
          backgroundColor: selected ? colors.accentSubtle : colors.bgElevated,
        },
        style,
      ]}
    >
      <View style={styles.top}>
        <Text size="sm" weight="semibold" numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        {selected && (
          <Text weight="medium" tone="accent" aria-hidden style={styles.tag}>
            {selectedLabel}
          </Text>
        )}
      </View>
      <View style={styles.bottom}>
        <View style={styles.figure}>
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
        <Sparkline values={values} color={selected ? colors.accent : undefined} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
    minWidth: 0,
    paddingVertical: tokens.space[4],
    paddingHorizontal: 18,
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  title: { flexShrink: 1 },
  tag: { fontSize: 11.5, lineHeight: 16 },
  bottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: tokens.space[3],
  },
  figure: { flexShrink: 1, gap: 2 },
  value: { fontSize: 24, lineHeight: 28, letterSpacing: -0.48 },
  unit: { fontSize: 13, letterSpacing: 0 },
});

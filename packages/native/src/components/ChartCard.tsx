import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { Heading, Text } from "./Text";

export interface ChartCardProps {
  title: string;
  /** Line under the title, e.g. what is measured. */
  description?: string;
  /** Under the title: legend, buttons (e.g. chart / table toggle). */
  actions?: ReactNode;
  /** Bottom of the card, e.g. a Callout. */
  footer?: ReactNode;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Card holding a chart, with its title, actions and footer. */
export function ChartCard({
  title,
  description,
  actions,
  footer,
  style,
  children,
}: ChartCardProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.card,
        { borderColor: colors.border, backgroundColor: colors.bgElevated },
        style,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.heading}>
          <Heading level={3} style={styles.title}>
            {title}
          </Heading>
          {!!description && (
            <Text tone="muted" style={styles.description}>
              {description}
            </Text>
          )}
        </View>
        {!!actions && <View style={styles.actions}>{actions}</View>}
      </View>
      <View style={styles.body}>{children}</View>
      {footer}
    </View>
  );
}

export type ChartLegendShape = "square" | "diamond" | "dot" | "line" | "dashed";

export interface ChartLegendItem {
  label: string;
  /** @default the chart colour at the item's position */
  color?: string;
  /** @default "square" */
  shape?: ChartLegendShape;
}

/** Keys of a chart: a coloured mark beside each name. */
export function ChartLegend({ items }: { items: ChartLegendItem[] }) {
  const { chart } = useTheme();
  return (
    <View style={styles.legend}>
      {items.map((item, i) => (
        <View key={item.label} style={styles.item}>
          <Mark
            shape={item.shape ?? "square"}
            color={item.color ?? chart.series[i % chart.series.length] ?? chart.line}
          />
          <Text tone="muted" style={styles.itemLabel}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

function Mark({ shape, color }: { shape: ChartLegendShape; color: string }) {
  if (shape === "dashed") {
    return (
      <View style={styles.dashes}>
        <View style={[styles.dash, { backgroundColor: color }]} />
        <View style={[styles.dash, { backgroundColor: color }]} />
      </View>
    );
  }
  return <View style={[styles[shape], { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  card: {
    gap: 14,
    minWidth: 0,
    padding: tokens.space[4],
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
  header: { gap: tokens.space[3] },
  heading: { gap: 2 },
  title: { fontSize: 17, lineHeight: 21, letterSpacing: -0.17 },
  description: { fontSize: 13, lineHeight: 20 },
  actions: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: tokens.space[3] },
  body: { gap: tokens.space[1], minWidth: 0 },
  // Shrinks, so that a long legend wraps instead of leaving the card.
  legend: {
    flexShrink: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: tokens.space[4],
    rowGap: 6,
  },
  item: { flexDirection: "row", alignItems: "center", gap: 8 },
  itemLabel: { fontSize: 12.5, lineHeight: 18 },
  square: { width: 10, height: 10, borderRadius: 3 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  diamond: {
    width: 9,
    height: 9,
    marginHorizontal: 1,
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
  },
  line: { width: 16, height: 2, borderRadius: 1 },
  dashes: { width: 16, flexDirection: "row", justifyContent: "space-between" },
  dash: { width: 6, height: 2 },
});

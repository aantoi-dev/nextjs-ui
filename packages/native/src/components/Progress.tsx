import { View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";

export type ProgressSize = "sm" | "md";

export interface ProgressProps {
  /** Current value, clamped between 0 and `max`. */
  value: number;
  /** @default 100 */
  max?: number;
  /** Accessible name, e.g. "Séances validées". */
  label: string;
  /** Text read by screen readers, e.g. "2 sur 5". Defaults to a percentage. */
  valueText?: string;
  /** sm 4, md 6 tall. @default "md" */
  size?: ProgressSize;
  /** Turns green when `value` reaches `max`. @default true */
  successOnComplete?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Thin progress bar. */
export function Progress({
  value,
  max = 100,
  label,
  valueText,
  size = "md",
  successOnComplete = true,
  style,
}: ProgressProps) {
  const { colors } = useTheme();
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const complete = clamped >= safeMax && successOnComplete;
  return (
    <View
      accessible
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-valuetext={valueText}
      style={[
        {
          height: size === "sm" ? 4 : 6,
          overflow: "hidden",
          borderRadius: tokens.radius.full,
          backgroundColor: colors.bgMuted,
        },
        style,
      ]}
    >
      <View
        style={{
          width: `${(clamped / safeMax) * 100}%`,
          height: "100%",
          borderRadius: tokens.radius.full,
          backgroundColor: complete ? colors.success : colors.accent,
        }}
      />
    </View>
  );
}

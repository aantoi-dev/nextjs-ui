import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "../theme";
import { Field } from "./Field";
import { Text } from "./Text";

export type SegmentedControlSize = "sm" | "md" | "lg";

export interface SegmentedControlOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Name of the group, always given for screen readers. */
  label: string;
  /** Keeps the label for screen readers only. @default false */
  hideLabel?: boolean;
  /** Height: sm 34, md 40, lg 44 (touch). @default "md" */
  size?: SegmentedControlSize;
  /** Takes the whole width, options sharing it equally. @default false */
  fullWidth?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT = { sm: 34, md: 40, lg: 44 } as const;

/** A few mutually exclusive choices shown side by side, e.g. a period. */
export function SegmentedControl({
  options,
  value,
  onValueChange,
  label,
  hideLabel = false,
  size = "md",
  fullWidth = false,
  disabled = false,
  style,
}: SegmentedControlProps) {
  const { colors, shadow } = useTheme();
  const slop = (44 - HEIGHT[size]) / 2;
  return (
    <Field label={hideLabel ? undefined : label} style={style}>
      <View
        role="radiogroup"
        aria-label={label}
        style={[
          styles.track,
          {
            minHeight: HEIGHT[size],
            alignSelf: fullWidth ? "stretch" : "flex-start",
            backgroundColor: colors.bgMuted,
          },
        ]}
      >
        {options.map((option) => {
          const checked = option.value === value;
          const off = disabled || option.disabled;
          return (
            <Pressable
              key={option.value}
              role="radio"
              aria-checked={checked}
              aria-label={option.label}
              aria-disabled={off || undefined}
              disabled={off}
              hitSlop={{ top: slop, bottom: slop }}
              onPress={() => {
                if (!checked) onValueChange(option.value);
              }}
              style={[
                styles.option,
                { paddingHorizontal: size === "sm" ? 10 : 14 },
                fullWidth && styles.share,
                checked && { backgroundColor: colors.bgElevated, boxShadow: shadow.sm },
                off && styles.off,
              ]}
            >
              <Text
                weight={checked ? "semibold" : "medium"}
                tone={checked ? "default" : "muted"}
                numberOfLines={1}
                maxFontSizeMultiplier={1.5}
                style={{ fontSize: size === "sm" ? 12.5 : 13.5 }}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Field>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: "row", gap: 2, padding: 3, borderRadius: 10 },
  option: { alignItems: "center", justifyContent: "center", borderRadius: 7 },
  share: { flex: 1, paddingHorizontal: 4 },
  off: { opacity: 0.45 },
});

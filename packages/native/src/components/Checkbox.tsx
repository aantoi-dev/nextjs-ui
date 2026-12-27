import { Pressable, View, type PressableProps } from "react-native";
import { tokens, useTheme } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";

export type CheckboxShape = "square" | "round";
export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps extends Omit<
  PressableProps,
  "children" | "style" | "onPress" | "disabled"
> {
  /** Label, always given for screen readers. */
  label: string;
  /** Keeps the label for screen readers only; the touch area is then 44 × 44. @default false */
  hideLabel?: boolean;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** `round` suits "done" toggles, e.g. a set of an exercise. @default "square" */
  shape?: CheckboxShape;
  /** Box size: sm 16, md 22, lg 26. @default "md" */
  size?: CheckboxSize;
  invalid?: boolean;
  disabled?: boolean;
}

const BOX = { sm: 16, md: 22, lg: 26 } as const;

export function Checkbox({
  label,
  hideLabel = false,
  checked,
  onCheckedChange,
  shape = "square",
  size = "md",
  invalid = false,
  disabled = false,
  ...props
}: CheckboxProps) {
  const { colors } = useTheme();
  const box = BOX[size];
  return (
    <Pressable
      role="checkbox"
      aria-label={label}
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      style={
        hideLabel
          ? { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
          : { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 10 }
      }
      {...props}
    >
      <View
        style={{
          width: box,
          height: box,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: 1.5,
          borderRadius: shape === "round" ? tokens.radius.full : 6,
          borderColor: checked ? colors.accentSolid : invalid ? colors.danger : colors.borderStrong,
          backgroundColor: checked ? colors.accentSolid : colors.bg,
          opacity: disabled ? 0.45 : 1,
        }}
      >
        {checked && (
          <Glyph name="check" size={box * 0.65} color={colors.accentFg} strokeWidth={2.2} />
        )}
      </View>
      {!hideLabel && (
        <Text size="sm" style={{ flexShrink: 1 }}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

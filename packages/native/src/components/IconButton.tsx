import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { touchSlop } from "./Button";
import type { IconComponent } from "./Icon";

export type IconButtonVariant = "ghost" | "secondary" | "overlay";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends Omit<PressableProps, "children" | "style"> {
  /** Accessible name, required since the button shows only an icon. */
  label: string;
  icon: IconComponent;
  /** `overlay`: round and translucent, on top of a photo. @default "ghost" */
  variant?: IconButtonVariant;
  /** sm 32, md 40, lg 48. @default "md" */
  size?: IconButtonSize;
  style?: StyleProp<ViewStyle>;
}

const SIZES = { sm: [32, 18], md: [40, 20], lg: [48, 23] } as const;

/** Button that shows only an icon. */
export function IconButton({
  label,
  icon: Icon,
  variant = "ghost",
  size = "md",
  disabled,
  style,
  ...props
}: IconButtonProps) {
  const { colors } = useTheme();
  const [box, icon] = SIZES[size];
  const look = {
    ghost: {
      fg: colors.fgMuted,
      bg: "transparent",
      pressed: colors.bgMuted,
      border: "transparent",
    },
    secondary: {
      fg: colors.fg,
      bg: colors.bgElevated,
      pressed: colors.bgMuted,
      border: colors.borderStrong,
    },
    // On a photo: the same look in both themes.
    overlay: {
      fg: "#ffffff",
      bg: "rgba(18, 16, 14, 0.45)",
      pressed: "rgba(18, 16, 14, 0.65)",
      border: "rgba(255, 255, 255, 0.35)",
    },
  }[variant];

  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      hitSlop={touchSlop(box)}
      style={({ pressed }) => [
        {
          width: box,
          height: box,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: 1,
          borderRadius: variant === "overlay" ? tokens.radius.full : tokens.radius.md,
          borderColor: look.border,
          backgroundColor: pressed ? look.pressed : look.bg,
          opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
      {...props}
    >
      <Icon size={icon} color={look.fg} />
    </Pressable>
  );
}

import { useState, type ComponentRef, type Ref } from "react";
import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";
import type { IconComponent } from "./Icon";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<TextInputProps, "style"> {
  /** Visible label, also the accessible name. */
  label?: string;
  /** Help text shown under the field (hidden when `error` is set). */
  hint?: string;
  /** Error message; marks the field invalid. */
  error?: string;
  /** @default "md" */
  size?: InputSize;
  /** Decorative icon at the start of the field, e.g. a magnifier. */
  startIcon?: IconComponent;
  required?: boolean;
  disabled?: boolean;
  /** Style of the wrapper. */
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

const SIZES = {
  sm: { minHeight: 32, paddingHorizontal: 8, fontSize: tokens.text.sm },
  // 44 points and not the web's 40: a field is tapped with a finger.
  md: { minHeight: 44, paddingHorizontal: 12, fontSize: tokens.text.sm },
  lg: { minHeight: 48, paddingHorizontal: 16, fontSize: tokens.text.md },
} as const;

/** Text field with label, hint and error. */
export function Input({
  label,
  hint,
  error,
  size = "md",
  startIcon: StartIcon,
  required,
  disabled = false,
  style,
  onFocus,
  onBlur,
  multiline,
  ...props
}: InputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Field label={label} required={required} hint={hint} error={error} style={style}>
      <View>
        <TextInput
          aria-label={label}
          accessibilityHint={error ?? hint}
          aria-disabled={disabled || undefined}
          editable={!disabled}
          multiline={multiline}
          placeholderTextColor={theme.colors.fgSubtle}
          cursorColor={theme.colors.accent}
          selectionColor={theme.colors.accent}
          keyboardAppearance={theme.scheme}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            controlStyle(theme, { focused, invalid: Boolean(error), disabled }),
            SIZES[size],
            {
              paddingLeft: StartIcon ? ICON_SPACE : SIZES[size].paddingHorizontal,
              paddingVertical: multiline ? tokens.space[2] : 0,
              color: theme.colors.fg,
              fontFamily: theme.fonts.sans.regular,
            },
          ]}
          {...props}
        />
        {StartIcon && (
          <View aria-hidden style={styles.icon}>
            <StartIcon size={16} color={theme.colors.fgSubtle} />
          </View>
        )}
      </View>
    </Field>
  );
}

/** Before the text: the margin, the icon and a gap. */
const ICON_SPACE = 36;

const styles = StyleSheet.create({
  icon: {
    position: "absolute",
    left: 12,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    pointerEvents: "none",
  },
});

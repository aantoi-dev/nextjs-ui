import { useState, type ComponentRef, type Ref } from "react";
import { TextInput, type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";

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
            paddingVertical: multiline ? tokens.space[2] : 0,
            color: theme.colors.fg,
            fontFamily: theme.fonts.sans.regular,
          },
        ]}
        {...props}
      />
    </Field>
  );
}

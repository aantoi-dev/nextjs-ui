import { useState } from "react";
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
import { Text } from "./Text";

export type NumberFieldSize = "sm" | "md" | "lg";

export interface NumberFieldProps extends Omit<TextInputProps, "style"> {
  /** Label of the field, always given for screen readers. */
  label: string;
  /** Keeps the label for screen readers only, e.g. in a row with column headers. @default false */
  hideLabel?: boolean;
  /** Unit shown inside the field on the right, e.g. "kg" or "s". */
  suffix?: string;
  /** Height: sm 32, md 40, lg 44. @default "md" */
  size?: NumberFieldSize;
  invalid?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT = { sm: 32, md: 40, lg: 44 } as const;
/** In a row of a table, larger text would push the last column out. */
const MAX_SCALE = 1.3;

/**
 * Compact numeric field: monospaced digits, a unit on the right and the expected value as
 * a grey placeholder. Opens the number pad; "8,5" is accepted: parse the value yourself.
 */
export function NumberField({
  label,
  hideLabel = false,
  suffix,
  size = "md",
  invalid = false,
  disabled = false,
  inputMode = "decimal",
  onFocus,
  onBlur,
  style,
  ...props
}: NumberFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <Field label={hideLabel ? undefined : label} style={style}>
      <View>
        <TextInput
          aria-label={suffix ? `${label} (${suffix})` : label}
          aria-disabled={disabled || undefined}
          editable={!disabled}
          inputMode={inputMode}
          autoComplete="off"
          selectTextOnFocus
          maxFontSizeMultiplier={MAX_SCALE}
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
            controlStyle(theme, { focused, invalid, disabled }),
            {
              minHeight: HEIGHT[size],
              paddingVertical: 0,
              paddingLeft: 10,
              paddingRight: suffix ? 32 : 10,
              color: theme.colors.fg,
              fontFamily: theme.fonts.mono.medium,
              fontSize: tokens.text.sm,
            },
          ]}
          {...props}
        />
        {!!suffix && (
          <View style={styles.suffix} aria-hidden>
            <Text size="xs" tone="subtle" mono maxFontSizeMultiplier={MAX_SCALE}>
              {suffix}
            </Text>
          </View>
        )}
      </View>
    </Field>
  );
}

const styles = StyleSheet.create({
  suffix: {
    position: "absolute",
    top: 0,
    right: 10,
    bottom: 0,
    justifyContent: "center",
    pointerEvents: "none",
  },
});

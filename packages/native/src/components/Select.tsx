import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";
import { Glyph } from "./Icon";
import { Overlay } from "./Overlay";
import { Heading, Text } from "./Text";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  value: string;
  /** Text shown in the list and in the button once chosen. */
  label: string;
  /** Second text, in the list only, e.g. "2 reps en réserve". */
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  /** Chosen value; `""` shows the placeholder. */
  value: string;
  onValueChange: (value: string) => void;
  /** Label of the field, always given for screen readers. */
  label: string;
  /** Keeps the label for screen readers only. @default false */
  hideLabel?: boolean;
  /** Text shown in grey before a choice, e.g. the expected value. */
  placeholder?: string;
  /** Small title at the top of the list, e.g. "Effort perçu". @default label */
  menuTitle?: string;
  /** Note at the right of the title, e.g. "cible 8". */
  menuHint?: string;
  /** Monospaced digits in the button and the list. @default false */
  mono?: boolean;
  /** Height: sm 32, md 40, lg 44. @default "md" */
  size?: SelectSize;
  error?: string;
  disabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT = { sm: 32, md: 40, lg: 44 } as const;

/** Button that opens the options in a sheet at the bottom of the screen. */
export function Select({
  options,
  value,
  onValueChange,
  label,
  hideLabel = false,
  placeholder = "",
  menuTitle,
  menuHint,
  mono = false,
  size = "md",
  error,
  disabled = false,
  testID,
  style,
}: SelectProps) {
  const theme = useTheme();
  const { colors, shadow } = theme;
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const chosen = options.find((option) => option.value === value);
  const close = () => setOpen(false);

  return (
    <Field label={hideLabel ? undefined : label} error={error} style={style}>
      <Pressable
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-disabled={disabled || undefined}
        aria-valuetext={chosen?.label ?? placeholder}
        disabled={disabled}
        testID={testID}
        onPress={() => setOpen(true)}
        style={[
          controlStyle(theme, { focused: open, invalid: Boolean(error), disabled }),
          styles.trigger,
          { minHeight: HEIGHT[size] },
        ]}
      >
        <Text
          size="sm"
          mono={mono}
          weight={mono ? "medium" : "regular"}
          tone={chosen ? "default" : "subtle"}
          numberOfLines={1}
          maxFontSizeMultiplier={hideLabel ? 1.3 : undefined}
          style={styles.fill}
        >
          {chosen?.label ?? placeholder}
        </Text>
        <Glyph name="chevron" size={14} color={colors.fgSubtle} />
      </Pressable>

      <Overlay open={open} onClose={close} style={styles.bottom}>
        <View
          role="radiogroup"
          aria-label={label}
          onAccessibilityEscape={close}
          style={[
            styles.sheet,
            {
              paddingBottom: Math.max(tokens.space[4], insets.bottom),
              backgroundColor: colors.bgElevated,
              borderColor: colors.border,
              boxShadow: shadow.lg,
            },
          ]}
        >
          <View style={styles.head}>
            <Heading level={6} style={{ color: colors.fgSubtle, fontSize: 11 }}>
              {menuTitle ?? label}
            </Heading>
            {!!menuHint && (
              <Text size="xs" tone="subtle">
                {menuHint}
              </Text>
            )}
          </View>
          <ScrollView style={styles.list}>
            {options.map((option) => {
              const selected = option.value === value;
              return (
                <Pressable
                  key={option.value}
                  role="radio"
                  aria-checked={selected}
                  aria-label={
                    option.description ? `${option.label}, ${option.description}` : option.label
                  }
                  aria-disabled={option.disabled || undefined}
                  disabled={option.disabled}
                  onPress={() => {
                    close();
                    onValueChange(option.value);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    pressed && { backgroundColor: colors.accentSubtle },
                    option.disabled && { opacity: 0.45 },
                  ]}
                >
                  <Text
                    mono={mono}
                    size="sm"
                    weight="medium"
                    tone={selected ? "accent" : "default"}
                    style={option.description ? styles.shortLabel : styles.fill}
                  >
                    {option.label}
                  </Text>
                  {!!option.description && (
                    <Text size="sm" tone="muted" style={styles.fill}>
                      {option.description}
                    </Text>
                  )}
                  {selected && (
                    <Glyph name="check" size={16} color={colors.accent} strokeWidth={2} />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Overlay>
    </Field>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingLeft: 10,
    paddingRight: 8,
  },
  bottom: { justifyContent: "flex-end" },
  sheet: {
    maxHeight: "75%",
    paddingTop: tokens.space[4],
    paddingHorizontal: tokens.space[2],
    borderWidth: 1,
    borderBottomWidth: 0,
    borderTopLeftRadius: tokens.radius.xl,
    borderTopRightRadius: tokens.radius.xl,
  },
  list: { flexGrow: 0 },
  head: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: tokens.space[3],
    paddingHorizontal: tokens.space[2],
    paddingBottom: tokens.space[2],
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    minHeight: 48,
    paddingHorizontal: tokens.space[2],
    borderRadius: tokens.radius.md,
  },
  shortLabel: { minWidth: 34 },
});

import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, type Theme } from "../theme";
import { Text } from "./Text";

/** Label above a field, hint or error below. Shared by the form components. */
export function Field({
  label,
  required = false,
  hint,
  error,
  style,
  children,
}: {
  /** Not shown when the control already carries it for screen readers. */
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  return (
    <View style={[styles.field, style]}>
      {!!label && (
        // The control has the same accessible name: reading both would repeat it.
        <Text size="sm" weight="medium" aria-hidden>
          {label}
          {required && <Text tone="danger"> *</Text>}
        </Text>
      )}
      {children}
      {error ? (
        <Text size="xs" tone="danger" role="alert" aria-live="polite">
          {error}
        </Text>
      ) : (
        !!hint && (
          <Text size="xs" tone="muted">
            {hint}
          </Text>
        )
      )}
    </View>
  );
}

/** Frame of a control: same border, focus halo and error colour everywhere. */
export const controlStyle = (
  { colors }: Theme,
  state: { focused?: boolean; invalid?: boolean; disabled?: boolean },
): ViewStyle => ({
  borderWidth: 1,
  borderRadius: tokens.radius.md,
  borderColor: state.invalid
    ? colors.danger
    : state.focused
      ? colors.focusRing
      : colors.borderStrong,
  backgroundColor: state.disabled ? colors.bgSubtle : colors.bg,
  boxShadow: state.focused ? `0px 0px 0px 3px ${colors.accentSubtle}` : undefined,
  opacity: state.disabled ? 0.6 : 1,
});

const styles = StyleSheet.create({
  field: { gap: tokens.space[1], minWidth: 0 },
});

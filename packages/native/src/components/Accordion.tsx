import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { tokens, useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";
import { Glyph } from "./Icon";

interface AccordionState {
  value: string;
  setValue: (value: string) => void;
}

const AccordionContext = createContext<AccordionState | null>(null);
const ItemContext = createContext<string | null>(null);

const useItem = () => {
  const accordion = useContext(AccordionContext);
  const item = useContext(ItemContext);
  if (!accordion || item === null) {
    throw new Error("AccordionTrigger and AccordionContent go inside an AccordionItem");
  }
  return { open: accordion.value === item, toggle: () => accordion.setValue(item) };
};

export interface AccordionProps {
  /** Open item (controlled); `""` when all are closed. */
  value?: string;
  /** @default "" */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** e.g. `{ flex: 1 }` around a virtualised list. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Cards that fold and unfold, one open at a time. */
export function Accordion({
  value,
  defaultValue = "",
  onValueChange,
  style,
  children,
}: AccordionProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const setValue = (item: string) => {
    const next = item === current ? "" : item;
    setInner(next);
    onValueChange?.(next);
  };
  return (
    <AccordionContext.Provider value={{ value: current, setValue }}>
      <View style={[styles.root, style]}>{children}</View>
    </AccordionContext.Provider>
  );
}

/** One card. Also works in a virtualised list, whose rows get the state from the context. */
export function AccordionItem({
  value,
  style,
  children,
}: {
  value: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const { colors } = useTheme();
  const open = useContext(AccordionContext)?.value === value;
  return (
    <ItemContext.Provider value={value}>
      <View
        style={[
          styles.item,
          {
            backgroundColor: colors.bgElevated,
            borderColor: open ? colors.borderStrong : colors.border,
          },
          style,
        ]}
      >
        {children}
      </View>
    </ItemContext.Provider>
  );
}

export interface AccordionTriggerProps {
  /** Element at the start of the header, e.g. a status icon. */
  start?: ReactNode;
  /** Element before the chevron, e.g. a `Badge`. */
  end?: ReactNode;
  /** Accessible name, when the texts of the header read badly one after another. */
  label?: string;
  testID?: string;
  children: ReactNode;
}

export function AccordionTrigger({ start, end, label, testID, children }: AccordionTriggerProps) {
  const { colors } = useTheme();
  const { open, toggle } = useItem();
  const reducedMotion = useReducedMotion();
  const [turn] = useState(() => new Animated.Value(open ? 1 : 0));

  useEffect(() => {
    const animation = Animated.timing(turn, {
      toValue: open ? 1 : 0,
      duration: reducedMotion ? 0 : tokens.duration.normal,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [open, reducedMotion, turn]);

  const rotate = turn.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });
  return (
    <Pressable
      role="button"
      aria-expanded={open}
      aria-label={label}
      testID={testID}
      onPress={toggle}
      style={styles.trigger}
    >
      {start}
      <View style={styles.label}>{children}</View>
      {end ? <View>{end}</View> : null}
      <Animated.View style={{ transform: [{ rotate }] }}>
        <Glyph name="chevron" size={18} color={colors.fgMuted} />
      </Animated.View>
    </Pressable>
  );
}

/** Content of the card: not rendered at all while folded, so a long list stays light. */
export function AccordionContent({
  style,
  children,
}: {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const { colors } = useTheme();
  const { open } = useItem();
  if (!open) return null;
  return <View style={[styles.content, { borderColor: colors.border }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  root: { gap: tokens.space[3] },
  item: { borderWidth: 1, borderRadius: tokens.radius.lg, overflow: "hidden" },
  trigger: { flexDirection: "row", alignItems: "center", gap: tokens.space[3], padding: 14 },
  label: { flex: 1, minWidth: 0 },
  content: { borderTopWidth: 1 },
});

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import { Animated, Easing, Pressable, StyleSheet, View, } from "react-native";
import { tokens, useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";
import { Glyph } from "./Icon";
const AccordionContext = createContext(null);
const ItemContext = createContext(null);
const useItem = () => {
    const accordion = useContext(AccordionContext);
    const item = useContext(ItemContext);
    if (!accordion || item === null) {
        throw new Error("AccordionTrigger and AccordionContent go inside an AccordionItem");
    }
    return { open: accordion.value === item, toggle: () => accordion.setValue(item) };
};
/** Cards that fold and unfold, one open at a time. */
export function Accordion({ value, defaultValue = "", onValueChange, style, children, }) {
    const [inner, setInner] = useState(defaultValue);
    const current = value ?? inner;
    const setValue = (item) => {
        const next = item === current ? "" : item;
        setInner(next);
        onValueChange?.(next);
    };
    return (_jsx(AccordionContext.Provider, { value: { value: current, setValue }, children: _jsx(View, { style: [styles.root, style], children: children }) }));
}
/** One card. Also works in a virtualised list, whose rows get the state from the context. */
export function AccordionItem({ value, style, children, }) {
    const { colors } = useTheme();
    const open = useContext(AccordionContext)?.value === value;
    return (_jsx(ItemContext.Provider, { value: value, children: _jsx(View, { style: [
                styles.item,
                {
                    backgroundColor: colors.bgElevated,
                    borderColor: open ? colors.borderStrong : colors.border,
                },
                style,
            ], children: children }) }));
}
export function AccordionTrigger({ start, end, label, testID, children }) {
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
    return (_jsxs(Pressable, { role: "button", "aria-expanded": open, "aria-label": label, testID: testID, onPress: toggle, style: styles.trigger, children: [start, _jsx(View, { style: styles.label, children: children }), end ? _jsx(View, { children: end }) : null, _jsx(Animated.View, { style: { transform: [{ rotate }] }, children: _jsx(Glyph, { name: "chevron", size: 18, color: colors.fgMuted }) })] }));
}
/** Content of the card: not rendered at all while folded, so a long list stays light. */
export function AccordionContent({ style, children, }) {
    const { colors } = useTheme();
    const { open } = useItem();
    if (!open)
        return null;
    return _jsx(View, { style: [styles.content, { borderColor: colors.border }, style], children: children });
}
const styles = StyleSheet.create({
    root: { gap: tokens.space[3] },
    item: { borderWidth: 1, borderRadius: tokens.radius.lg, overflow: "hidden" },
    trigger: { flexDirection: "row", alignItems: "center", gap: tokens.space[3], padding: 14 },
    label: { flex: 1, minWidth: 0 },
    content: { borderTopWidth: 1 },
});

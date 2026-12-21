import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useRef, useState, } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useTheme } from "../theme";
import { Text } from "./Text";
const TabsContext = createContext(null);
/**
 * Row of underlined tabs. It scrolls sideways when it does not fit, and keeps the chosen
 * tab in view. On the web, `Tabs` holds the value; here the list does, since the content
 * is ordinary React: render what the value asks for.
 */
export function TabsList({ value, onValueChange, label, children }) {
    const { colors } = useTheme();
    const scroll = useRef(null);
    const [width, setWidth] = useState(0);
    const [places, setPlaces] = useState({});
    const place = places[value];
    useEffect(() => {
        if (place && width) {
            scroll.current?.scrollTo({ x: Math.max(0, place.x - (width - place.width) / 2) });
        }
    }, [place, width]);
    const onPlace = (tab, x, tabWidth) => setPlaces((current) => current[tab]?.x === x && current[tab].width === tabWidth
        ? current
        : { ...current, [tab]: { x, width: tabWidth } });
    return (_jsx(TabsContext.Provider, { value: { value, onValueChange, onPlace }, children: _jsx(View, { role: "tablist", "aria-label": label, style: { borderBottomWidth: 1, borderColor: colors.border }, children: _jsx(ScrollView, { ref: scroll, horizontal: true, showsHorizontalScrollIndicator: false, keyboardShouldPersistTaps: "handled", onLayout: (event) => setWidth(event.nativeEvent.layout.width), children: children }) }) }));
}
export function TabsTrigger({ value, icon: Icon, label, testID, children }) {
    const { colors } = useTheme();
    const tabs = useContext(TabsContext);
    if (!tabs)
        throw new Error("TabsTrigger goes inside a TabsList");
    const active = tabs.value === value;
    return (_jsxs(Pressable, { role: "tab", "aria-selected": active, "aria-label": label, testID: testID, onPress: () => tabs.onValueChange(value), onLayout: ({ nativeEvent: { layout } }) => tabs.onPlace(value, layout.x, layout.width), style: styles.tab, children: [Icon && _jsx(Icon, { size: 14, color: colors.successFg }), _jsx(Text, { size: "sm", weight: active ? "semibold" : "medium", tone: active ? "default" : "subtle", children: children }), active && _jsx(View, { style: [styles.line, { backgroundColor: colors.accent }] })] }));
}
const styles = StyleSheet.create({
    tab: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        minHeight: 48,
        paddingHorizontal: 14,
    },
    line: {
        position: "absolute",
        right: 10,
        bottom: 0,
        left: 10,
        height: 3,
        borderTopLeftRadius: 3,
        borderTopRightRadius: 3,
    },
});

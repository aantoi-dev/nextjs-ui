import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { StyleSheet, View, } from "react-native";
import Svg from "react-native-svg";
import { Text } from "../components/Text";
import { tokens, useTheme } from "../theme";
/** Beside the point, on the side with room; kept inside the frame either way. */
export function placeTooltip(anchor, tip, frame) {
    const gap = 14;
    const fitsRight = anchor.x + gap + tip.width <= frame.width;
    const left = fitsRight ? anchor.x + gap : anchor.x - gap - tip.width;
    const clamp = (v, room) => Math.max(0, Math.min(v, room));
    return {
        left: clamp(left, frame.width - tip.width),
        top: clamp(anchor.y - tip.height / 2, frame.height - tip.height),
    };
}
/**
 * Shared shell of the charts: measures itself, draws at its real size, follows the finger
 * and shows the tooltip. The tooltip stays after the finger leaves; a tap on the same point
 * closes it. For screen readers it is one adjustable element: swiping up or down moves from
 * point to point and reads each one.
 */
export function ChartFrame({ label, hint, height, count, indexAt, render }) {
    const { colors, shadow } = useTheme();
    const [width, setWidth] = useState(0);
    const [tip, setTip] = useState(null);
    const [active, setActive] = useState(null);
    const size = { width, height };
    const current = active !== null && active < count ? active : null;
    const { svg, tooltip } = width > 0 ? render(size, current) : { svg: null, tooltip: null };
    const under = (event) => count === 0 ? null : indexAt(event.nativeEvent.locationX, width);
    const onAction = ({ nativeEvent: { actionName } }) => {
        if (count === 0)
            return;
        const step = actionName === "increment" ? 1 : -1;
        // The first swipe reads the latest point.
        setActive(current === null ? count - 1 : Math.min(count - 1, Math.max(0, current + step)));
    };
    return (_jsx(View, { accessible: true, accessibilityRole: "adjustable", accessibilityLabel: label, accessibilityHint: hint, accessibilityValue: { text: tooltip?.text ?? "" }, accessibilityActions: [{ name: "increment" }, { name: "decrement" }], onAccessibilityAction: onAction, onLayout: (event) => setWidth(event.nativeEvent.layout.width), onStartShouldSetResponder: () => true, onResponderGrant: (event) => {
            const index = under(event);
            setActive(index === current ? null : index);
        }, 
        // A vertical drag goes to the page, which scrolls: the frame gives it up.
        onResponderMove: (event) => {
            const index = under(event);
            // A still finger also sends moves: they must not reopen what the tap closed.
            if (current !== null)
                setActive(index);
        }, style: { height }, children: _jsxs(View, { style: styles.inert, children: [svg && (_jsx(Svg, { width: width, height: height, children: svg })), tooltip && (_jsx(View, { onLayout: ({ nativeEvent: { layout } }) => setTip({ width: layout.width, height: layout.height }), style: [
                        styles.tooltip,
                        {
                            backgroundColor: colors.bgElevated,
                            borderColor: colors.border,
                            boxShadow: shadow.lg,
                        },
                        // Hidden for the frame it takes to know its size.
                        tip ? placeTooltip(tooltip, tip, size) : { opacity: 0 },
                    ], children: tooltip.content }))] }) }));
}
/** First line of a tooltip. */
export function TooltipTitle({ children }) {
    return (_jsx(Text, { size: "xs", tone: "muted", children: children }));
}
const styles = StyleSheet.create({
    // Touches are read on the frame, so that their coordinates are the frame's.
    inert: { ...StyleSheet.absoluteFill, pointerEvents: "none" },
    tooltip: {
        position: "absolute",
        maxWidth: 240,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderWidth: 1,
        borderRadius: tokens.radius.lg,
    },
});

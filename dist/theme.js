import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useMemo } from "react";
import { themes, tokens } from "./tokens.generated";
/** Sizes, and the default palettes to start a custom one from. */
export { themes, tokens };
const defaultFonts = {
    sans: {
        regular: "Inter_400Regular",
        medium: "Inter_500Medium",
        semibold: "Inter_600SemiBold",
    },
    heading: "SpaceGrotesk_600SemiBold",
    mono: { regular: "JetBrainsMono_400Regular", medium: "JetBrainsMono_500Medium" },
};
const ThemeContext = createContext({
    scheme: "light",
    ...themes.light,
    fonts: defaultFonts,
});
export function ThemeProvider({ scheme, colors, chart, fonts = defaultFonts, children, }) {
    const custom = colors?.[scheme];
    const customChart = chart?.[scheme];
    const theme = useMemo(() => {
        const base = themes[scheme];
        const merged = {
            ...base.colors,
            ...custom,
            accentSolid: custom?.accentSolid ?? custom?.accent ?? base.colors.accentSolid,
            accentSolidHover: custom?.accentSolidHover ?? custom?.accentHover ?? base.colors.accentSolidHover,
        };
        return {
            scheme,
            colors: merged,
            chart: { ...base.chart, line: merged.accent, ...customChart },
            shadow: base.shadow,
            fonts,
        };
    }, [scheme, custom, customChart, fonts]);
    return _jsx(ThemeContext.Provider, { value: theme, children: children });
}
/** Colours, shadows and fonts of the current theme. Sizes do not change: see `tokens`. */
export const useTheme = () => useContext(ThemeContext);
/** A `#rrggbb` colour with an opacity between 0 and 1. */
export const withAlpha = (hex, alpha) => `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0")}`;

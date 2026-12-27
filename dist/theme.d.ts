import { type ReactNode } from "react";
import { themes, tokens } from "./tokens.generated";
/** Sizes, and the default palettes to start a custom one from. */
export { themes, tokens };
export type ColorScheme = "light" | "dark";
export type ThemeColors = (typeof themes)["light"]["colors"];
export type ThemeChart = (typeof themes)["light"]["chart"];
/**
 * Colours to change in each scheme. A colour left out keeps its Vulcan value, except
 * `accentSolid` and `accentSolidHover`, which follow `accent` and `accentHover` unless given.
 */
export interface ThemeColorsOverride {
    light?: Partial<ThemeColors>;
    dark?: Partial<ThemeColors>;
}
/** Chart colours to change in each scheme. `line` follows `accent` unless it is given. */
export interface ThemeChartOverride {
    light?: Partial<ThemeChart>;
    dark?: Partial<ThemeChart>;
}
/**
 * Font files by weight: React Native picks a file by its name, it does not derive a weight.
 * The library ships names only. Load the files in the app under these names (the ones of
 * the @expo-google-fonts packages), or pass your own to `ThemeProvider`.
 */
export interface ThemeFonts {
    sans: {
        regular: string;
        medium: string;
        semibold: string;
    };
    heading: string;
    mono: {
        regular: string;
        medium: string;
    };
}
export interface Theme {
    scheme: ColorScheme;
    colors: ThemeColors;
    chart: ThemeChart;
    shadow: (typeof themes)["light"]["shadow"];
    fonts: ThemeFonts;
}
export interface ThemeProviderProps {
    /** The app decides, e.g. from the system setting and the user's choice. */
    scheme: ColorScheme;
    /**
     * The app's palette, merged over Vulcan's. Keep the text on a colour readable: `accentFg`
     * on `accentSolid` (the fill of buttons, counts, own messages, checked boxes), `accent`
     * on the page (text, icons, lines), `dangerFg` on `danger`. Define it outside the component, or memoise it, so
     * the theme does not change on every render.
     */
    colors?: ThemeColorsOverride;
    chart?: ThemeChartOverride;
    fonts?: ThemeFonts;
    children: ReactNode;
}
export declare function ThemeProvider({ scheme, colors, chart, fonts, children, }: ThemeProviderProps): import("react").JSX.Element;
/** Colours, shadows and fonts of the current theme. Sizes do not change: see `tokens`. */
export declare const useTheme: () => Theme;
/** A `#rrggbb` colour with an opacity between 0 and 1. */
export declare const withAlpha: (hex: string, alpha: number) => string;

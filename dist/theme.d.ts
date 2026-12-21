import { type ReactNode } from "react";
import { themes, tokens } from "./tokens.generated";
export { tokens };
export type ColorScheme = "light" | "dark";
export type ThemeColors = (typeof themes)["light"]["colors"];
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
    chart: (typeof themes)["light"]["chart"];
    shadow: (typeof themes)["light"]["shadow"];
    fonts: ThemeFonts;
}
export interface ThemeProviderProps {
    /** The app decides, e.g. from the system setting and the user's choice. */
    scheme: ColorScheme;
    fonts?: ThemeFonts;
    children: ReactNode;
}
export declare function ThemeProvider({ scheme, fonts, children }: ThemeProviderProps): import("react").JSX.Element;
/** Colours, shadows and fonts of the current theme. Sizes do not change: see `tokens`. */
export declare const useTheme: () => Theme;
/** A `#rrggbb` colour with an opacity between 0 and 1. */
export declare const withAlpha: (hex: string, alpha: number) => string;

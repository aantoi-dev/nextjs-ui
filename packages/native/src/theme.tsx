import { createContext, useContext, useMemo, type ReactNode } from "react";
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
  sans: { regular: string; medium: string; semibold: string };
  heading: string;
  mono: { regular: string; medium: string };
}

const defaultFonts: ThemeFonts = {
  sans: {
    regular: "Inter_400Regular",
    medium: "Inter_500Medium",
    semibold: "Inter_600SemiBold",
  },
  heading: "SpaceGrotesk_600SemiBold",
  mono: { regular: "JetBrainsMono_400Regular", medium: "JetBrainsMono_500Medium" },
};

export interface Theme {
  scheme: ColorScheme;
  colors: ThemeColors;
  chart: ThemeChart;
  shadow: (typeof themes)["light"]["shadow"];
  fonts: ThemeFonts;
}

const ThemeContext = createContext<Theme>({
  scheme: "light",
  ...themes.light,
  fonts: defaultFonts,
});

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

export function ThemeProvider({
  scheme,
  colors,
  chart,
  fonts = defaultFonts,
  children,
}: ThemeProviderProps) {
  const custom = colors?.[scheme];
  const customChart = chart?.[scheme];
  const theme = useMemo<Theme>(() => {
    const base = themes[scheme];
    const merged = {
      ...base.colors,
      ...custom,
      accentSolid: custom?.accentSolid ?? custom?.accent ?? base.colors.accentSolid,
      accentSolidHover:
        custom?.accentSolidHover ?? custom?.accentHover ?? base.colors.accentSolidHover,
    };
    return {
      scheme,
      colors: merged,
      chart: { ...base.chart, line: merged.accent, ...customChart },
      shadow: base.shadow,
      fonts,
    };
  }, [scheme, custom, customChart, fonts]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** Colours, shadows and fonts of the current theme. Sizes do not change: see `tokens`. */
export const useTheme = () => useContext(ThemeContext);

/** A `#rrggbb` colour with an opacity between 0 and 1. */
export const withAlpha = (hex: string, alpha: number) =>
  `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0")}`;

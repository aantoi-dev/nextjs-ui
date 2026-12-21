import { createContext, useContext, useMemo, type ReactNode } from "react";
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
  chart: (typeof themes)["light"]["chart"];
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
  fonts?: ThemeFonts;
  children: ReactNode;
}

export function ThemeProvider({ scheme, fonts = defaultFonts, children }: ThemeProviderProps) {
  const theme = useMemo(() => ({ scheme, ...themes[scheme], fonts }), [scheme, fonts]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** Colours, shadows and fonts of the current theme. Sizes do not change: see `tokens`. */
export const useTheme = () => useContext(ThemeContext);

/** A `#rrggbb` colour with an opacity between 0 and 1. */
export const withAlpha = (hex: string, alpha: number) =>
  `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0")}`;

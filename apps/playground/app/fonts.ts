import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// next/font self-hosts the files and exposes each family as a CSS variable;
// fonts.css points the @vulcan/ui font tokens at them.
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [inter.variable, spaceGrotesk.variable, jetbrainsMono.variable].join(
  " ",
);

import { render, screen } from "@testing-library/react";
import { Text } from "react-native";
import { describe, expect, it } from "vitest";
import { ThemeProvider, themes, useTheme, type ThemeColorsOverride } from "./index";

function Probe() {
  const { colors, chart } = useTheme();
  return (
    <Text testID="probe">
      {JSON.stringify({ accent: colors.accent, fg: colors.fg, line: chart.line })}
    </Text>
  );
}

const read = () => JSON.parse(screen.getByTestId("probe").textContent ?? "{}");

const brand: ThemeColorsOverride = {
  light: { accent: "#0b6bcb" },
  dark: { accent: "#5aa7f0" },
};

describe("ThemeProvider colors", () => {
  it("keeps the Vulcan palette by default", () => {
    render(
      <ThemeProvider scheme="light">
        <Probe />
      </ThemeProvider>,
    );
    expect(read()).toEqual({
      accent: themes.light.colors.accent,
      fg: themes.light.colors.fg,
      line: themes.light.chart.line,
    });
  });

  it("merges the colours of the current scheme and keeps the others", () => {
    const { rerender } = render(
      <ThemeProvider scheme="light" colors={brand}>
        <Probe />
      </ThemeProvider>,
    );
    expect(read()).toEqual({ accent: "#0b6bcb", fg: themes.light.colors.fg, line: "#0b6bcb" });

    rerender(
      <ThemeProvider scheme="dark" colors={brand}>
        <Probe />
      </ThemeProvider>,
    );
    expect(read()).toEqual({ accent: "#5aa7f0", fg: themes.dark.colors.fg, line: "#5aa7f0" });
  });

  it("lets the chart line differ from the accent", () => {
    render(
      <ThemeProvider scheme="light" colors={brand} chart={{ light: { line: "#123456" } }}>
        <Probe />
      </ThemeProvider>,
    );
    expect(read().line).toBe("#123456");
  });

  it("fills solid surfaces with the accent unless they are given apart", () => {
    function Solid() {
      const { colors } = useTheme();
      return <Text testID="solid">{`${colors.accentSolid} ${colors.accentSolidHover}`}</Text>;
    }
    const readSolid = () => screen.getByTestId("solid").textContent;
    const { rerender } = render(
      <ThemeProvider
        scheme="light"
        colors={{ light: { accent: "#0b6bcb", accentHover: "#0957a6" } }}
      >
        <Solid />
      </ThemeProvider>,
    );
    expect(readSolid()).toBe("#0b6bcb #0957a6");

    rerender(
      <ThemeProvider
        scheme="dark"
        colors={{
          dark: { accent: "#e64b76", accentSolid: "#92022f", accentSolidHover: "#a80c3e" },
        }}
      >
        <Solid />
      </ThemeProvider>,
    );
    expect(readSolid()).toBe("#92022f #a80c3e");
  });

  it("does not change the default palettes", () => {
    render(
      <ThemeProvider scheme="light" colors={brand}>
        <Probe />
      </ThemeProvider>,
    );
    expect(themes.light.colors.accent).toBe("#b83d0d");
  });
});

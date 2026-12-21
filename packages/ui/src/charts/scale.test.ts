import { describe, expect, it } from "vitest";
import { bandScale, labelEvery, labelIndexes, linearScale, niceTicks } from "./scale";

describe("chart scales", () => {
  it("picks round ticks that cover the range", () => {
    expect(niceTicks(0, 16.1)).toEqual([0, 5, 10, 15, 20]);
    expect(niceTicks(97.5, 112.5)).toEqual([95, 100, 105, 110, 115]);
  });

  it("gives a flat series a range", () => {
    const ticks = niceTicks(50, 50);
    expect(ticks[0]).toBeLessThan(50);
    expect(ticks[ticks.length - 1]).toBeGreaterThan(50);
  });

  it("finds the band under a coordinate, clamped to the ends", () => {
    const band = bandScale(4, 0, 100);
    expect(band.center(0)).toBe(12.5);
    expect(band.indexAt(30)).toBe(1);
    expect(band.indexAt(-10)).toBe(0);
    expect(band.indexAt(900)).toBe(3);
  });

  it("maps values to pixels, y growing downwards", () => {
    const y = linearScale([0, 10], [200, 0]);
    expect(y(0)).toBe(200);
    expect(y(5)).toBe(100);
  });

  it("thins axis labels, keeping the last one and its room", () => {
    expect(labelEvery(12, 300, 64)).toBe(3);
    expect(labelIndexes(12, 3)).toEqual([0, 3, 6, 11]);
    expect(labelIndexes(0, 1)).toEqual([]);
  });
});

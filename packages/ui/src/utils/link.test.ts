import { describe, expect, it } from "vitest";
import { isActiveHref } from "./link";

describe("isActiveHref", () => {
  it.each([
    ["/", "/", true],
    ["/", "/projets", false],
    ["/projets", "/projets", true],
    ["/projets", "/projets/", true],
    ["/projets", "/projets/42", true],
    ["/projets", "/projets-archives", false],
    ["/projets?tab=1", "/projets", true],
    ["/projets", "/projets#top", true],
    ["/projets", undefined, false],
  ])("isActiveHref(%s, %s) → %s", (href, active, expected) => {
    expect(isActiveHref(href, active)).toBe(expected);
  });
});

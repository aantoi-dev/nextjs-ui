---
"@vulcan/ui": minor
"@vulcan/native": minor
---

Add a solid accent for filled surfaces: `--vulcan-color-accent-solid` and `--vulcan-color-accent-solid-hover` (`accentSolid` and `accentSolidHover` in `@vulcan/native`). Primary buttons, counts, own messages, checked boxes, the current page and the tab badge use it, under `accent-fg` text; text, icons and lines keep `accent`. It follows the accent unless it is set, so nothing changes by default, and `ThemeProvider` keeps it in step with a custom `accent`.

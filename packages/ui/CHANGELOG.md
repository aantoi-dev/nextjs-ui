# @vulcan/ui

## 0.9.0

### Minor Changes

- 44b35e5: Add a solid accent for filled surfaces: `--vulcan-color-accent-solid` and `--vulcan-color-accent-solid-hover` (`accentSolid` and `accentSolidHover` in `@vulcan/native`). Primary buttons, counts, own messages, checked boxes, the current page and the tab badge use it, under `accent-fg` text; text, icons and lines keep `accent`. It follows the accent unless it is set, so nothing changes by default, and `ThemeProvider` keeps it in step with a custom `accent`.

## 0.8.0

### Minor Changes

- a78a6ce: Add the messaging components for the coach–client chat.

  - `@vulcan/ui`: `ChatLayout`, `ChatHeader`, `ChatNotice`, `ConversationList`, `ConversationListItem`, `MessageList`, `Message` (links, edited, deleted, pending, seen, "…" actions menu), `DateSeparator`, `TypingIndicator`, `MessageComposer` (Enter to send, edit mode) and `linkify`. `Navbar` items take a `badge`, with a dot on the menu button.
  - `@vulcan/native`: `ConversationListItem`, `ChatHeader`, `ChatNotice` (read only, offline), `Message` (long press for actions), `DateSeparator`, `TypingIndicator`, `MessageComposer` and `splitLinks`. `TabBar` items take a `badge`, and `Avatar` gets an `xl` size.

## 0.7.0

### Minor Changes

- ae41c0a: Cards that open: `ExpandableCard` and `ExpandableCardGroup` (a grid with one card open at a time, the open one on a full row), `DetailPanes` (sections side by side on wide containers, segmented tabs on narrow ones) and `ProgressRing` (a "value/max" ring that turns into a check).

## 0.6.0

### Minor Changes

- 6267a03: Dashboard components: `StatTile` and `Delta`, `SegmentedControl`, `Sparkline`, `SparkCard`, `ChartCard`, `ChartLegend`, `LineChart`, `StackedBarChart` and `Callout`. New tokens: `--vulcan-chart-*` (series palette, grid, axis, band) and `--vulcan-color-warning*`.

## 0.5.0

### Minor Changes

- ffa2e0f: Add `noValidate` to `EditPanel`: turns off the browser's own validation of the panel's form, for forms that validate in JavaScript and show their own messages.
- 12d1ebe: Add `IconButton`, `Progress`, `HeroBanner` (+ `HeroBannerChip`), `Tabs`, `Accordion`, `NumberField`, `Select` and `Checkbox`, used by the new sports program screen of the playground (`/programmes`). New dependencies: `@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-select`.

## 0.4.0

### Minor Changes

- 7dbcda1: Add `EditPanel` and `EditPanelClose`: a modal side panel for forms, sliding in from the right (sizes sm, md, lg; full screen on phones), with a fixed header and footer, an unsaved-changes banner and a locked saving state. New tokens `--vulcan-edit-panel-width-sm/md/lg`.

## 0.3.0

### Minor Changes

- a752ac2: Add the `DataTable` component: global search, column filters (value list or text), sorting, pagination, row selection with a bulk actions bar, and an editor panel that opens under a clicked row. On phones, rows become cards, filters fold behind a button and the editor opens full screen. Works in client mode (the table processes all rows) or server mode (`manual` + `onQueryChange`). Also adds the `Badge` component and the `--vulcan-color-success-fg`, `--vulcan-color-success-subtle`, `--vulcan-color-bg-inverse` and `--vulcan-color-fg-inverse` tokens.

## 0.2.1

### Patch Changes

- b47f80e: The Navbar content now spans the full page width: `--vulcan-navbar-max-width` defaults to `none` instead of `80rem`. Set it back to a length (e.g. `80rem`) to keep a centered bar.
- b47f80e: All theme and component sizes are now in `rem` instead of `px` (radii, borders, focus rings, shadows, blurs, icons and the landscape media query), so the whole UI scales with the user's browser font size. At the default 16px font size nothing changes visually.

## 0.2.0

### Minor Changes

- c187487: Add global styles ("Coulée" direction) for both themes: Space Grotesk headings on a fluid scale with an eyebrow `h6`, Inter body text at 16px / 1.6, JetBrains Mono for `code`, `kbd` and `pre`, and bare links drawn as body text on a 2px lava line with a tinted hover highlight. New tokens: `--vulcan-font-heading`, `--vulcan-leading-body`, `--vulcan-heading-1`…`6`, `--vulcan-heading-weight`, `--vulcan-heading-tracking`, `--vulcan-eyebrow-tracking`, `--vulcan-link-*`, `--vulcan-code-bg`, `--vulcan-selection-bg`. Font tokens now name Inter and JetBrains Mono first; the package ships no font files.
- c1ce58f: Add `Navbar` (responsive top bar with side drawer and compact landscape mode), `UserMenu` and `Avatar` components, plus the `isActiveHref` helper and `--vulcan-navbar-height` / z-index tokens.
- e9cdcea: Volcanic theme by default: basalt neutrals (`--vulcan-basalt-*`), lava accent (`--vulcan-lava-*`) and ember highlight (`--vulcan-ember-500`) replace the gray/violet palette. The `--vulcan-gray-*` and `--vulcan-violet-*` primitives are removed; semantic `--vulcan-color-*` tokens keep their names. New `--vulcan-color-bg-elevated` (menus, drawers, dialogs) and `--vulcan-radius-xl`.

  The Navbar look now follows the theme through new `--vulcan-navbar-*` tokens: in light mode a frosted glass bar with the active link in a tinted pill and a glass drawer; in dark mode a basalt bar with a white active link and a glowing lava underline, and a basalt drawer with a lava bar on the active entry. New `--vulcan-navbar-bar-height` token (64px, 48px on phones in landscape).

  Renamed from `@obsidian/ui` to `@vulcan/ui`: update your imports (`@vulcan/ui`, `@vulcan/ui/styles.css`). Every token prefix changes from `--obs-*` to `--vulcan-*`, cascade layers from `obsidian.*` to `vulcan.*`, and generated class names from `obs-*` to `vulcan-*`. The release tarball is now `vulcan-ui-<version>.tgz`.

## 0.1.1

### Patch Changes

- Translate the package README to English.

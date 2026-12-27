# @vulcan/native

## 0.5.0

### Minor Changes

- 44b35e5: Add a solid accent for filled surfaces: `--vulcan-color-accent-solid` and `--vulcan-color-accent-solid-hover` (`accentSolid` and `accentSolidHover` in `@vulcan/native`). Primary buttons, counts, own messages, checked boxes, the current page and the tab badge use it, under `accent-fg` text; text, icons and lines keep `accent`. It follows the accent unless it is set, so nothing changes by default, and `ThemeProvider` keeps it in step with a custom `accent`.

## 0.4.0

### Minor Changes

- 12cd4b2: `ThemeProvider` takes the app's palette: `colors` (and `chart`) replace the given colours per scheme, the others keep their Vulcan value, and the chart line follows `accent`. The default palettes are exported as `themes`, with the `ThemeColorsOverride` and `ThemeChartOverride` types.

## 0.3.0

### Minor Changes

- a78a6ce: Add the messaging components for the coach–client chat.

  - `@vulcan/ui`: `ChatLayout`, `ChatHeader`, `ChatNotice`, `ConversationList`, `ConversationListItem`, `MessageList`, `Message` (links, edited, deleted, pending, seen, "…" actions menu), `DateSeparator`, `TypingIndicator`, `MessageComposer` (Enter to send, edit mode) and `linkify`. `Navbar` items take a `badge`, with a dot on the menu button.
  - `@vulcan/native`: `ConversationListItem`, `ChatHeader`, `ChatNotice` (read only, offline), `Message` (long press for actions), `DateSeparator`, `TypingIndicator`, `MessageComposer` and `splitLinks`. `TabBar` items take a `badge`, and `Avatar` gets an `xl` size.

## 0.2.0

### Minor Changes

- ae97aaa: Add the media gallery components: `MediaGrid` and `MediaTile` (sections, selection, upload progress and errors), `Sheet` and `SheetAction` (bottom sheet), `UploadList`, `Toast`, `EmptyState`, the camera's `ShutterButton` and `RecordingTimer`, and `VideoControls` (seek bar, frame step, playback speed), plus `play`, `pause`, `stepBack` and `stepForward` icons.

## 0.1.0

### Minor Changes

- 5d3c680: First version: the components of `@vulcan/ui` that an app shows on a phone, for React Native, with the same tokens and close to the same props. Adds a `TabBar`.

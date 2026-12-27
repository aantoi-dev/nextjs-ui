# @vulcan/native

The Vulcan components for React Native: same names, same tokens and nearly the same props as [@vulcan/ui](../ui/README.md).

## Install

```bash
npm i github:aantoi-dev/nextjs-ui#native-v0.1.0
npx expo install react-native-svg react-native-safe-area-context
npx expo install @expo-google-fonts/inter @expo-google-fonts/space-grotesk @expo-google-fonts/jetbrains-mono expo-font
```

Load the fonts before the first screen, then wrap the app:

```tsx
import { ThemeProvider } from "@vulcan/native";

const [loaded] = useFonts({
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  SpaceGrotesk_600SemiBold,
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
});

<SafeAreaProvider>
  <ThemeProvider scheme={useColorScheme() === "dark" ? "dark" : "light"}>…</ThemeProvider>
</SafeAreaProvider>;
```

Other fonts: give their names to `ThemeProvider` (`fonts`).

### Colours

Give `ThemeProvider` your palette with `colors`, one set per scheme. Each colour you give replaces Vulcan's; the others stay. The chart line follows `accent`; set `chart` to choose it, or other chart colours.

```tsx
import { ThemeProvider, type ThemeColorsOverride } from "@vulcan/native";

// Outside the component, so the theme does not change on every render.
const palette: ThemeColorsOverride = {
  light: {
    accent: "#0b6bcb",
    accentHover: "#0957a6",
    accentFg: "#ffffff",
    accentSubtle: "#e8f1fc",
    focusRing: "#0b6bcb",
  },
  dark: {
    accent: "#5aa7f0",
    accentHover: "#8cc3f5",
    accentFg: "#0b0f14",
    accentSubtle: "rgba(11, 107, 203, 0.2)",
    focusRing: "#5aa7f0",
  },
};

<ThemeProvider scheme={scheme} colors={palette}>
  …
</ThemeProvider>;
```

- Change a colour with the ones that go with it: `accent` with `accentHover`, `accentFg`, `accentSubtle` and `focusRing`.
- `accent` colours text, icons and lines on the page; `accentSolid` and `accentSolidHover` fill the surfaces that carry `accentFg`: primary buttons, counts, own messages, checked boxes, the tab badge. They follow `accent` and `accentHover` unless you give them, for a deep brand colour on buttons that would read too dark as text.
- Keep the text readable on its colour: `accentFg` on `accentSolid`, `accent` on `bg`, `dangerFg` on `danger`, at least 4.5:1.
- `themes` holds the default palettes, to start from or to read a value.

## Components

- **Text**: `Text`, `Heading`
- **Actions**: `Button`, `IconButton`
- **Forms**: `Input`, `NumberField`, `Checkbox`, `Select`, `SegmentedControl`, `EditPanel`
- **Display**: `Badge`, `Avatar`, `Callout`, `Accordion`, `HeroBanner`, `HeroBannerChip`, `Progress`, `StatTile`, `Delta`
- **Navigation**: `Navbar`, `UserMenu`, `TabBar` (with a `badge` per tab), `TabsList`, `TabsTrigger`
- **Charts**: `ChartCard`, `ChartLegend`, `LineChart`, `StackedBarChart`, `Sparkline`, `SparkCard`
- **Media**: `MediaGrid`, `MediaTile`, `UploadList`, `ShutterButton`, `RecordingTimer`, `VideoControls`, `formatDuration`
- **Messaging**: `ConversationListItem`, `ChatHeader`, `ChatNotice` (read only, offline), `Message`, `DateSeparator`, `TypingIndicator`, `MessageComposer`, `splitLinks`
- **Feedback**: `Toast`, `EmptyState`
- **Overlays**: `Dialog`, `DialogFooter`, `Sheet`, `SheetAction`
- **Theme**: `ThemeProvider` (`scheme`, `colors`, `chart`, `fonts`), `themes`, `useTheme()` (colours, chart colours, shadows, fonts), `tokens` (space, radius, text sizes)

## Differences with the web

| On the web                             | Here                                                                                                     |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `className`                            | `style`, for the layout around a component                                                               |
| `onClick`                              | `onPress`                                                                                                |
| `<h1>`…`<h6>`                          | `<Heading level={1}>`                                                                                    |
| `startIcon={<Plus />}`                 | `startIcon={Plus}`: a component that takes `size` and `color`, since React Native has no inherited color |
| CSS variables                          | `useTheme()` and `tokens`                                                                                |
| `Tabs` + `TabsContent`                 | `TabsList` holds the value; render the content yourself                                                  |
| `EditPanel` with a form and `trigger`  | No form element in React Native: `open`, and `footer={(close) => …}`                                     |
| `Select` opens a list under the button | A sheet at the bottom of the screen                                                                      |
| Chart followed by pointer and arrows   | Finger, and the "adjustable" gestures of screen readers                                                  |
| Chart heights in CSS units             | Numbers                                                                                                  |
| `DataTable`                            | None: use a list of cards                                                                                |
| `ChatLayout`, `MessageList`            | Your own screen and a `FlatList`, with `ConversationListItem` and `Message` as rows                      |
| A “…” menu on a message                | A long press (`onLongPress`) that opens a `Sheet` of actions                                             |

Screens are measured for a phone 390 points wide: fluid sizes are computed at that width.

## Development

```bash
npm run tokens -w @vulcan/native   # after a change of tokens.css or charts/scale.ts
npm test -w @vulcan/native         # Vitest, on react-native-web
npm run gallery                    # every component in a browser
```

The gallery shows the drawing and the behaviour, not the platform: check keyboard, safe areas, `Modal` and screen readers on a device.

How this package was made: [Refacto for mobile app: Vulcan](docs/refacto-for-mobile-app.md).

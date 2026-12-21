# Refacto for mobile app: Vulcan

What changed in this repository so that the mobile app can look like the web app. December 2026, branch `feat/native`.

## What was added

- `packages/native/`: the library, with its own version.
- `apps/gallery/`: every component in a browser, light and dark (`?theme=dark&tab=charts`).
- CI: build, tests and typecheck of both packages, generated files up to date, gallery build.
- Release: the workflow publishes each package whose version is new. `@vulcan/ui` keeps its branch, tags and CDN. `@vulcan/native` uses the branch `release-native` and the tags `native-vX.Y.Z`.

`@vulcan/ui` itself has not changed: no new version of it is needed.

## Decisions

**One source for the tokens.** `scripts/build-tokens.mjs` reads `tokens.css` and writes `tokens.generated.ts`. It resolves what React Native does not know: variables, `rem`, `clamp()` (at 390 px) and `color-mix()`. The geometry of the charts (`scale.ts`) is copied the same way. CI fails when a generated file is out of date.

- For: a colour changed on the web cannot be forgotten on the phone.
- Against: one command to run after such a change.

**StyleSheet, no NativeWind.** The library depends on React Native, react-native-svg and react-native-safe-area-context only.

- For: no build setup in the app, no version of Tailwind to agree on.
- Against: a component is styled through `style`, not with classes.

**No Tailwind preset.** The architecture document planned one. Tailwind's own spacing and radius scales already equal Vulcan's; an app that wants the colours as classes can build its theme from the exported `tokens` and `useTheme()`.

**React Native's `Modal` and `Animated`.** No gesture or animation library.

- For: smaller app, fewer native modules to keep up to date.
- Against: a sheet is not dragged down to close; it closes with a tap outside, its button or the back gesture.

**Performance.** A folded card renders nothing. Animations use the native driver and move only transforms and opacity. The top bar is opaque: a blur behind a scrolling page is expensive on Android. Reduced motion is respected.

**Accessibility.** Every control has a name, a role and a state. Touch areas reach 44 points, through `hitSlop` when the drawing is smaller. Text follows the system size; in tight places (rows of sets, tab bar) its growth is limited. A chart is one adjustable element that reads its points one by one.

## Not checked

Everything was tested on react-native-web: unit tests and the gallery. The components have not run on a phone yet. To check on a device: keyboard over `EditPanel` and `Dialog`, `Modal` under the Android system bars, TalkBack and VoiceOver on charts and `Select`, shadows on old Android versions.

## Before the app can install it

Merge this branch, then the "Version Packages" pull request: the workflow publishes `native-v0.1.0`. Until then the mobile app uses an archive made with:

```bash
npm run build && node scripts/prepare-release.mjs native
```

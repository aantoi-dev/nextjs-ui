---
"@vulcan/ui": minor
---

Volcanic theme by default: basalt neutrals (`--vulcan-basalt-*`), lava accent (`--vulcan-lava-*`) and ember highlight (`--vulcan-ember-500`) replace the gray/violet palette. The `--vulcan-gray-*` and `--vulcan-violet-*` primitives are removed; semantic `--vulcan-color-*` tokens keep their names. New `--vulcan-color-bg-elevated` (menus, drawers, dialogs) and `--vulcan-radius-xl`.

The Navbar look now follows the theme through new `--vulcan-navbar-*` tokens: in light mode a frosted glass bar with the active link in a tinted pill and a glass drawer; in dark mode a basalt bar with a white active link and a glowing lava underline, and a basalt drawer with a lava bar on the active entry. New `--vulcan-navbar-bar-height` token (64px, 48px on phones in landscape).

Renamed from `@obsidian/ui` to `@vulcan/ui`: update your imports (`@vulcan/ui`, `@vulcan/ui/styles.css`). Every token prefix changes from `--obs-*` to `--vulcan-*`, cascade layers from `obsidian.*` to `vulcan.*`, and generated class names from `obs-*` to `vulcan-*`. The release tarball is now `vulcan-ui-<version>.tgz`.

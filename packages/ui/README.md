# @obsidian/ui

React components for **Next.js** applications (App Router). Compatible with React Server Components, styled with CSS Modules, themable through CSS variables.

## Installation

The package is not published to the npm registry. Install it from one of these sources, always pinning a version:

```bash
# From GitHub (release tag, pre-built package)
npm i github:aantoi-dev/nextjs-ui#v0.1.0

# From the CDN
npm i https://cdn.example.com/ui/0.1.0/obsidian-ui-0.1.0.tgz

# From the GitHub Release
npm i https://github.com/aantoi-dev/nextjs-ui/releases/download/v0.1.0/obsidian-ui-0.1.0.tgz
```

Peer dependencies: `react` and `react-dom` ^19.

## Usage

Import the stylesheet **once**, in the root layout:

```tsx
// app/layout.tsx
import "@obsidian/ui/styles.css";
```

Then use the components, including from a Server Component:

```tsx
// app/page.tsx (Server Component)
import { Button, Dialog, DialogContent, DialogTrigger } from "@obsidian/ui";

export default function Page() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent title="Hello">Content</DialogContent>
    </Dialog>
  );
}
```

| Component                                                                 | Type   | Notes                                                                                                                           |
| ------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                                                  | server | `variant`: primary · secondary · ghost · danger, `size`: sm · md · lg, `loading`, `fullWidth`, `startIcon`, `endIcon`           |
| `Input`                                                                   | client | `label`, `hint`, `error` (accessibility handled), `size`                                                                        |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `DialogFooter` | client | built on Radix UI: focus trap, Escape to close, portal                                                                          |
| `Navbar`                                                                  | client | responsive top bar: logo left, links centered, profile right; side drawer below 1024px; compact 48px bar on phones in landscape |
| `UserMenu`                                                                | client | avatar button opening an account menu (name, email, entries, danger action)                                                     |
| `Avatar`                                                                  | client | round picture with initials fallback, `size`: sm · md · lg                                                                      |

### Navbar with Next.js

The navbar needs the current path to highlight the active link, so wrap it in a small client component:

```tsx
// app/site-navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, UserMenu } from "@obsidian/ui";

export function SiteNavbar() {
  return (
    <Navbar
      logo={<img src="/logo.svg" alt="" />}
      logoLabel="Home"
      items={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
      ]}
      activeHref={usePathname()}
      linkComponent={Link}
      profile={
        <UserMenu
          user={{ name: "Ada Lovelace", email: "ada@example.com", image: "/ada.png" }}
          linkComponent={Link}
          items={[
            { label: "Profile", href: "/profile" },
            { label: "Sign out", onSelect: signOut, variant: "danger", separatorBefore: true },
          ]}
        />
      }
    />
  );
}
```

Render `<SiteNavbar />` at the top of `<body>` in `app/layout.tsx`. Tips:

- Default labels are in French (`Navigation principale`, `Ouvrir le menu`…); override them with `navLabel`, `openMenuLabel`, `closeMenuLabel`, `triggerLabel`.
- `/projects` is also active on `/projects/42`; set `active` on an item to override.
- The navbar is sticky and `--obs-navbar-height` tall (64px, 48px on phones in landscape). Use it to offset anchors: `html { scroll-padding-top: var(--obs-navbar-height); }`.
- For notched phones in landscape, export `viewport = { viewportFit: "cover" }` from your root layout: the navbar pads itself with the safe-area insets.

No `transpilePackages` is needed: the package ships pre-built ESM.

## Theming

- Light by default; dark when `<html data-theme="dark">` is set, or when the OS is in dark mode and `data-theme="light"` is not forced.
- Every token is a `--obs-*` CSS variable you can override:

```css
:root {
  --obs-color-accent: #0d9488;
  --obs-radius-md: 4px;
}
```

- The library's styles live in the `obsidian.base` and `obsidian.components` cascade layers, so your unlayered styles always take precedence.

For non-React pages, `tokens.css` is available on its own: `@obsidian/ui/tokens.css`, or `https://cdn.example.com/ui/<version>/tokens.css`.

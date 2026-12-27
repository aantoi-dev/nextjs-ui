# @vulcan/ui

React components for **Next.js** applications (App Router). Compatible with React Server Components, styled with CSS Modules, themable through CSS variables.

## Installation

The package is not published to the npm registry. Install it from one of these sources, always pinning a version:

```bash
# From GitHub (release tag, pre-built package)
npm i github:aantoi-dev/nextjs-ui#v0.2.0

# From the CDN
npm i https://cdn.example.com/ui/0.2.0/vulcan-ui-0.2.0.tgz

# From the GitHub Release
npm i https://github.com/aantoi-dev/nextjs-ui/releases/download/v0.2.0/vulcan-ui-0.2.0.tgz
```

Peer dependencies: `react` and `react-dom` ^19.

## Usage

Import the stylesheet **once**, in the root layout:

```tsx
// app/layout.tsx
import "@vulcan/ui/styles.css";
```

Then use the components, including from a Server Component:

```tsx
// app/page.tsx (Server Component)
import { Button, Dialog, DialogContent, DialogTrigger } from "@vulcan/ui";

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

| Component                                                                 | Type   | Notes                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`                                                                  | server | `variant`: primary · secondary · ghost · danger, `size`: sm · md · lg, `loading`, `fullWidth`, `startIcon`, `endIcon`                                                                                                                                                                |
| `Input`                                                                   | client | `label`, `hint`, `error` (accessibility handled), `size`                                                                                                                                                                                                                             |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `DialogFooter` | client | built on Radix UI: focus trap, Escape to close, portal                                                                                                                                                                                                                               |
| `Navbar`                                                                  | client | responsive top bar: logo left, links centered, profile right; frosted glass in light mode, basalt with a glowing underline in dark mode; side drawer below 1024px; compact 48px bar on phones in landscape; `badge` on an item (e.g. unread messages), with a dot on the menu button |
| `UserMenu`                                                                | client | avatar button opening an account menu (name, email, entries, danger action)                                                                                                                                                                                                          |
| `Avatar`                                                                  | client | round picture with initials fallback, `size`: sm · md · lg                                                                                                                                                                                                                           |
| `Badge`                                                                   | server | status pill, `variant`: neutral · accent · success · danger · outline, `dot`                                                                                                                                                                                                         |
| `DataTable`                                                               | client | search, column filters, sorting, pagination, row selection with bulk actions, editor panel under a clicked row; cards and a full-screen editor on phones; client or server mode                                                                                                      |
| `EditPanel`, `EditPanelClose`                                             | client | side panel for a form: fixed header and footer, scrolling body, unsaved-changes banner, locked saving state; `size`: sm · md · lg, full screen on phones                                                                                                                             |
| `IconButton`                                                              | server | icon-only button with a required `label`; `variant`: ghost · secondary · overlay (round, translucent, for photos), `size`: sm · md · lg                                                                                                                                              |
| `Progress`                                                                | server | thin bar with `role="progressbar"`; `value`, `max`, `label`, `valueText`; turns green when complete                                                                                                                                                                                  |
| `HeroBanner`, `HeroBannerChip`                                            | server | wide photo banner (`src` or `media`) with a gradient, eyebrow, title, description, `meta` chips, `previous` / `next` slots and an `aside` that moves under the photo on phones                                                                                                       |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                          | client | underlined tabs (Radix), arrow keys, sideways scroll on phones, optional `icon` per tab                                                                                                                                                                                              |
| `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`      | client | bordered cards that fold, one open at a time (Radix); `start` / `end` slots in the header                                                                                                                                                                                            |
| `NumberField`                                                             | client | compact numeric field: mono digits, `suffix` unit, target as placeholder, `hideLabel`; text input with `inputMode="decimal"`                                                                                                                                                         |
| `Select`                                                                  | client | compact select (Radix): options with a `description`, `placeholder`, `menuTitle` / `menuHint`, `mono`                                                                                                                                                                                |
| `Checkbox`                                                                | client | native checkbox with a custom box; `shape`: square · round, `size`, `hideLabel` (2.75rem touch area)                                                                                                                                                                                 |
| `StatTile`, `Delta`                                                       | server | key figure with `label`, `unit`, `icon` and a change (`trend` arrow, `sentiment` colour, `note`); `size`: sm · md                                                                                                                                                                    |
| `SegmentedControl`                                                        | client | a few exclusive choices side by side, on native radio buttons; `size`: sm · md · lg, `fullWidth`, `hideLabel`                                                                                                                                                                        |
| `Sparkline`, `SparkCard`                                                  | server | small trend line; toggle card with a figure and its sparkline, to pick the series of a larger chart                                                                                                                                                                                  |
| `ChartCard`, `ChartLegend`                                                | server | card with title, `actions` and `footer` for a chart; legend with square, diamond, dot or line marks                                                                                                                                                                                  |
| `LineChart`                                                               | client | SVG line over categories: highlighted or warning points, target `band`, `references`, `endLabel`, tooltip, arrow keys                                                                                                                                                                |
| `StackedBarChart`                                                         | client | SVG stacked columns: palette in a fixed order, tooltip with total and `tooltipFooter`, arrow keys                                                                                                                                                                                    |
| `Callout`                                                                 | server | short message with an icon, `tone`: info · success · warning · danger                                                                                                                                                                                                                |
| `ProgressRing`                                                            | server | round counter "value/max" in a ring that fills, then a green check once complete; `label`, `size`: sm · md                                                                                                                                                                           |
| `ExpandableCard`, `ExpandableCardGroup`                                   | client | card whose header opens its detail; in a group, a grid with one card open at a time, the open one on a full row                                                                                                                                                                      |
| `DetailPanes`                                                             | client | a few sections side by side when their container is 40rem wide or more, behind segmented tabs below                                                                                                                                                                                  |
| `ChatLayout`, `ChatHeader`, `ChatNotice`                                  | server | messaging page: conversations on the left, the open one on the right, one pane at a time under 48rem (`view`, `onBack`); `ChatNotice` takes the composer's place when the conversation is read only                                                                                  |
| `ConversationList`, `ConversationListItem`                                | server | avatar, name, time, last message, unread count, “en train d'écrire…”, “Suivi terminé” tag; a link or a button, `selected`                                                                                                                                                            |
| `MessageList`, `Message`, `DateSeparator`, `TypingIndicator`              | client | bubbles (own on the right), clickable links, “modifié”, “Message supprimé”, “En attente”, “Vu”, a “…” menu of `actions`; the list follows new messages while the reader is at the end                                                                                                |
| `MessageComposer`                                                         | client | Enter sends, Shift + Enter breaks the line, grows with the text; edit mode with “Annuler” (Escape too)                                                                                                                                                                               |

### Navbar with Next.js

The navbar needs the current path to highlight the active link, so wrap it in a small client component:

```tsx
// app/site-navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, UserMenu } from "@vulcan/ui";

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
- The navbar is sticky and `--vulcan-navbar-height` tall (64px, 48px on phones in landscape). Use it to offset anchors: `html { scroll-padding-top: var(--vulcan-navbar-height); }`.
- Its look comes from the `--vulcan-navbar-*` theme tokens (background, blur, active link, drawer); override them to restyle it without touching the component.
- For notched phones in landscape, export `viewport = { viewportFit: "cover" }` from your root layout: the navbar pads itself with the safe-area insets.

No `transpilePackages` is needed: the package ships pre-built ESM.

### DataTable

Define the columns in a client component (they hold render functions):

```tsx
"use client";
import { Badge, DataTable, type DataTableColumn } from "@vulcan/ui";

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Nom", sortable: true, width: "30%" }, // first column = row title
  { id: "owner", header: "Responsable", filter: { type: "select" } },
  {
    id: "status",
    header: "Statut",
    filter: { type: "select" },
    cell: (p) => <Badge>{p.status}</Badge>,
  },
  { id: "budget", header: "Budget", sortable: true, align: "end", searchable: false },
  { id: "updatedAt", header: "Mis à jour", sortable: true, hideOnMobile: true },
];

export function ProjectsTable({ projects }: { projects: Project[] }) {
  return (
    <DataTable
      data={projects}
      columns={columns}
      getRowId={(p) => p.id}
      label="Projets"
      selectable
      bulkActions={({ selectedIds, clearSelection }) => <Button size="sm">Archiver</Button>}
      renderEditor={(project, { close }) => <ProjectForm project={project} onDone={close} />}
    />
  );
}
```

- **Columns**: `value` (defaults to `row[id]`) drives sorting, filters and search; `cell` renders the content. Filters are `{ type: "select" }` (options default to the distinct values) or `{ type: "text" }`.
- **Client mode** (default): pass every row; the table searches (case and accent insensitive), filters, sorts and paginates.
- **Server mode**: set `manual`, pass only the current page and `rowCount`, and handle `onQueryChange`, which receives the whole query (`search`, `filters`, `sort`, `page`, `pageSize`) once per user action, e.g. to update `searchParams`. Every piece can also be controlled on its own (`search` / `onSearchChange`, `page` / `onPageChange`…). `loading` dims the rows while a page loads.
- **Editor**: `renderEditor` opens under the clicked row (one at a time), and full screen on phones. Call `close()` after saving.
- **Phones** (below 48rem): rows become cards titled by the first column, filters fold behind a "Filtres" button, sorting moves to a menu and the selection bar floats at the bottom.
- Texts are French by default; override any of them with `labels`.

### EditPanel

A modal panel that slides in from the right to hold a form. It is independent of `DataTable`: open it from any button.

```tsx
"use client";
import { Button, EditPanel, EditPanelClose, Input } from "@vulcan/ui";

export function EditProject({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    await updateProject(new FormData(event.currentTarget));
    setSaving(false);
    setDirty(false);
    setOpen(false);
  }

  return (
    <EditPanel
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Modifier</Button>}
      eyebrow="Modifier le projet"
      title={project.name}
      description="Mis à jour le 8 déc. 2026"
      size="md"
      dirty={dirty}
      onDiscard={() => setDirty(false)}
      submitting={saving}
      onSubmit={save}
      footer={
        <>
          <EditPanelClose asChild>
            <Button variant="secondary">Annuler</Button>
          </EditPanelClose>
          <Button type="submit" loading={saving}>
            Enregistrer
          </Button>
        </>
      }
    >
      <div onChange={() => setDirty(true)}>
        <Input name="name" label="Nom" defaultValue={project.name} />
      </div>
    </EditPanel>
  );
}
```

- **Sizes**: `sm` 24rem, `md` 32rem (default), `lg` 48rem, set by the `--vulcan-edit-panel-width-*` tokens. Below 48rem the panel is full screen.
- **Form**: with `onSubmit`, the body and the footer sit in one `<form>`, so a `type="submit"` button in the footer submits the fields.
- **Validation**: the browser validates that form before `onSubmit` (required, email, url…). When the form validates in JavaScript and shows its own messages (react-hook-form, Zod), pass `noValidate` so the browser does not block the submit with its own bubbles.
- **Unsaved changes**: while `dirty`, Escape, a click outside, the close button and `EditPanelClose` show a banner in place of the footer: "Quitter sans enregistrer" calls `onDiscard` then closes, "Continuer l'édition" (or Escape) goes back to the form.
- **Saving**: while `submitting`, the panel cannot be closed and its fields and buttons are disabled; screen readers hear "Enregistrement en cours…".
- Open and close it controlled (`open` / `onOpenChange`) or not (`defaultOpen`, `trigger`). Texts are French by default; override them with `labels`.

### Workout log (playground)

The playground's `/programmes` page puts these components together in a sports program screen: `HeroBanner` with `IconButton` arrows to switch program, `Tabs` for the weeks, then each session's exercises with one row per set (`NumberField` for reps and load, `Select` for the RPE, a round `Checkbox` for "done"). Each exercise is an `ExpandableCard` with a `ProgressRing`, its target and last result; open, its `DetailPanes` show the sets, the history (estimated 1RM, `Delta`, `Sparkline`) and technique cues. Larger screens show one section per session with its cards in an `ExpandableCardGroup` grid; phones show the sessions in an `Accordion`, the cards in one column and the panes behind tabs. The workout-specific pieces (set rows, history, status rules) live in the playground, not in the library.

### Messaging (playground)

The components draw the messages; the app brings the data and the real time (Socket.IO or another). Feed `Message` from your messages, send "typing" events from `MessageComposer`'s `onValueChange`, and give `seen` to the last message the other person read. The library stores and sends nothing. The playground's `/messages` page shows the coach's page with local data: switching conversations, sending, editing, deleting with a confirmation, a simulated answer with “en train d'écrire…”, and a follow-up that has ended.

### Charts and progress dashboard (playground)

The charts are plain SVG, with no charting library. Each has a single value axis: to compare two measures with different units, stack two charts and give them the same `inset`, so that the categories line up.

```tsx
<StackedBarChart label="Tonnage" unit="t" categories={weeks} series={groups} showXAxis={false} inset={inset} />
<LineChart label="RPE moyen" data={rpe} domain={[6, 10]} band={{ from: 7, to: 8.5 }} inset={inset} />
```

Both can be explored with the pointer or, once focused, with the arrow keys; the active point is announced to screen readers. Offer the same figures as a table too. The `/suivi` page of the playground shows them together, with demo data; its 1RM estimate lives there, not in the library.

## Theming

- Volcanic palette: basalt neutrals (`--vulcan-basalt-*`), a lava accent (`--vulcan-lava-*`) and an ember highlight (`--vulcan-ember-500`).
- Light by default; dark when `<html data-theme="dark">` is set, or when the OS is in dark mode and `data-theme="light"` is not forced.
- Every token is a `--vulcan-*` CSS variable you can override:

```css
:root {
  --vulcan-color-accent: #0d9488;
  --vulcan-radius-md: 4px;
}
```

- `--vulcan-color-accent` colours text, icons and lines on the page; `--vulcan-color-accent-solid` (and `-solid-hover`) fills the surfaces that carry `--vulcan-color-accent-fg` text: primary buttons, counts, own messages, checked boxes, the current page. The solid one follows the accent; set it apart when a deep brand colour suits the buttons but reads too dark as text, for instance in the dark theme:

```css
:root[data-theme="dark"] {
  --vulcan-color-accent: #e64b76; /* text on the page */
  --vulcan-color-accent-solid: #92022f; /* buttons, with white text */
  --vulcan-color-accent-solid-hover: #a80c3e;
  --vulcan-color-accent-fg: #ffffff;
}
```

Set the solid colours where you set the accent: a variable that refers to another is resolved on the element that declares it.

- The library's styles live in the `vulcan.base` and `vulcan.components` cascade layers, so your unlayered styles always take precedence.

### Global styles and fonts

`styles.css` also styles the page itself, in both themes:

- **Background and text**: `body` gets `--vulcan-color-bg`, `--vulcan-color-fg` and Inter at 16px / 1.6.
- **Headings**: `h1`–`h5` use Space Grotesk 600 on a fluid scale (48/36/28/22/18px on desktop, `--vulcan-heading-1`…`5`). `h6` is an eyebrow: JetBrains Mono, uppercase, accent color.
- **Links**: body-colored text on a 2px lava line, with a tinted highlight on hover and a focus ring (`--vulcan-link-*`). Only links without a `class` are styled, so component links stay untouched; add `className="vulcan-link"` to opt a classed link in.
- **Code**: `code`, `kbd` and `pre` use the mono font on a muted background.

The package ships font **names**, not font files. Load the fonts in your app and point the tokens at them, for example with `next/font`:

```tsx
// app/fonts.ts
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
});
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
});

// app/layout.tsx: <html className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
```

```css
/* app/fonts.css, imported after @vulcan/ui/styles.css */
:root:root {
  --vulcan-font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --vulcan-font-heading: var(--font-space-grotesk), var(--font-inter), sans-serif;
  --vulcan-font-mono: var(--font-jetbrains-mono), ui-monospace, monospace;
}
```

Without this, the fonts are used if installed on the device, and the system fonts otherwise.

For non-React pages, `tokens.css` is available on its own: `@vulcan/ui/tokens.css`, or `https://cdn.example.com/ui/<version>/tokens.css`.

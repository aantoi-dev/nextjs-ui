# @obsidian/ui

Composants React pour applications **Next.js** (App Router). Compatible React Server Components, stylés en CSS Modules et thémables par variables CSS.

## Installation

Le paquet n'est pas publié sur le registre npm. Deux sources possibles, toujours avec une version fixée :

```bash
# Depuis GitHub (tag de release, paquet déjà compilé)
npm i github:aantoi-dev/nextjs-ui#v0.1.0

# Depuis le CDN
npm i https://cdn.example.com/ui/0.1.0/obsidian-ui-0.1.0.tgz

# Depuis la GitHub Release
npm i https://github.com/aantoi-dev/nextjs-ui/releases/download/v0.1.0/obsidian-ui-0.1.0.tgz
```

Peer dependencies : `react` et `react-dom` ^19.

## Utilisation

Importez la feuille de styles **une seule fois** dans le layout racine :

```tsx
// app/layout.tsx
import "@obsidian/ui/styles.css";
```

Puis utilisez les composants, y compris depuis un Server Component :

```tsx
// app/page.tsx (Server Component)
import { Button, Dialog, DialogContent, DialogTrigger } from "@obsidian/ui";

export default function Page() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Ouvrir</Button>
      </DialogTrigger>
      <DialogContent title="Bonjour">Contenu</DialogContent>
    </Dialog>
  );
}
```

| Composant                                                                 | Type    | Notes                                                                                                                 |
| ------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| `Button`                                                                  | serveur | `variant`: primary · secondary · ghost · danger, `size`: sm · md · lg, `loading`, `fullWidth`, `startIcon`, `endIcon` |
| `Input`                                                                   | client  | `label`, `hint`, `error` (accessibilité gérée), `size`                                                                |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `DialogFooter` | client  | basé sur Radix UI : focus trap, Échap, portail                                                                        |

Aucun `transpilePackages` n'est nécessaire : le paquet est livré en ESM déjà compilé.

## Thème

- Clair par défaut ; sombre si `<html data-theme="dark">`, ou si l'OS est en sombre et que `data-theme="light"` n'est pas forcé.
- Tous les tokens sont des variables CSS `--obs-*`, surchargeables :

```css
:root {
  --obs-color-accent: #0d9488;
  --obs-radius-md: 4px;
}
```

- Les styles de la bibliothèque sont dans les cascade layers `obsidian.base` et `obsidian.components` : vos styles non layerés passent toujours devant.

Pour une page hors React, `tokens.css` est disponible seul : `@obsidian/ui/tokens.css`, ou `https://cdn.example.com/ui/<version>/tokens.css`.

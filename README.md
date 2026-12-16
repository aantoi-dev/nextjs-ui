# Obsidian UI

Monorepo de la bibliothèque de composants **[@obsidian/ui](packages/ui/README.md)** pour applications Next.js.

```
packages/ui/        la bibliothèque (Vite + CSS Modules + Storybook + Vitest)
apps/playground/    appli Next.js de test d'intégration (RSC / SSR)
scripts/            préparation de la release et envoi vers le CDN
.github/workflows/  CI et release
```

## Développement

Prérequis : Node ≥ 20.19.

```bash
npm install
npm run storybook        # catalogue des composants → http://localhost:6006
npm run playground       # build de la lib + appli Next.js → http://localhost:3000
npm test                 # tests Vitest
npm run lint && npm run typecheck
npm run build            # build de la lib (vérifie aussi les directives "use client")
```

### Ajouter un composant

1. Créer `packages/ui/src/components/<Nom>/` contenant `<Nom>.tsx`, `<Nom>.module.css`, `<Nom>.test.tsx`, `<Nom>.stories.tsx` et `index.ts`.
2. Écrire `"use client";` en première ligne **uniquement** si le composant utilise des hooks, des événements ou des API navigateur.
3. Exporter le composant depuis `packages/ui/src/index.ts`.
4. Mettre les règles CSS dans `@layer obsidian.components { … }` et n'utiliser que des tokens `--obs-*`.

## Versions et releases

1. Dans chaque PR qui modifie la bibliothèque : `npm run changeset`, puis choisir patch, minor ou major.
2. Après le merge sur `main`, la CI ouvre une PR « Version Packages » (bump de version et CHANGELOG).
3. Le merge de cette PR publie automatiquement `vX.Y.Z` :
   - un commit sur la branche **`release`** contenant le paquet compilé, tagué `vX.Y.Z` (→ `npm i github:aantoi-dev/nextjs-ui#vX.Y.Z`) ;
   - une **GitHub Release** avec le `.tgz` en pièce jointe ;
   - un envoi vers le **CDN**, si celui-ci est configuré.

### Configuration GitHub (à faire une fois)

- _Settings → Actions → General → Workflow permissions_ : cocher « Read and write » **et** « Allow GitHub Actions to create and approve pull requests ».

### Configuration du CDN (optionnelle)

L'envoi passe par [rclone](https://rclone.org), compatible avec S3, Cloudflare R2, OVH, GCS, SFTP, FTP…

| Où                | Nom                 | Exemple                                                |
| ----------------- | ------------------- | ------------------------------------------------------ |
| Variable du dépôt | `CDN_RCLONE_REMOTE` | `cdn:mon-bucket`                                       |
| Variable du dépôt | `CDN_PUBLIC_URL`    | `https://cdn.mondomaine.fr`                            |
| Variable du dépôt | `CDN_BASE_PATH`     | `ui` (valeur par défaut)                               |
| Secret du dépôt   | `RCLONE_CONFIG`     | contenu d'un `rclone.conf` qui définit le remote `cdn` |

Arborescence publiée :

```
<CDN_PUBLIC_URL>/ui/<version>/   obsidian-ui-<version>.tgz, styles.css, tokens.css, manifest.json   (cache immutable)
<CDN_PUBLIC_URL>/ui/latest/      les mêmes fichiers                                                  (cache 5 min)
```

Test local sans rien envoyer : `npm run build && node scripts/prepare-release.mjs && npm run cdn:prepare` (génère `cdn/`).

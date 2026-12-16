# Changesets

Chaque PR qui modifie `@obsidian/ui` ajoute un changeset :

```bash
npm run changeset
```

Choisissez le type de version (patch / minor / major) et décrivez le changement.
Au merge sur `main`, la CI ouvre une PR « Version Packages » ; merger cette PR publie la release.

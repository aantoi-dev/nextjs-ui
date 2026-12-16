"use client";

import { Button } from "@obsidian/ui";

export function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => {
        const root = document.documentElement;
        const isDark =
          root.dataset.theme === "dark" ||
          (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
        root.dataset.theme = isDark ? "light" : "dark";
      }}
    >
      Changer de thème
    </Button>
  );
}

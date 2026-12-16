import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@obsidian/ui/styles.css";

export const metadata: Metadata = {
  title: "@obsidian/ui — playground",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

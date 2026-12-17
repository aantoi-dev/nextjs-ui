import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@vulcan/ui/styles.css";
import "./fonts.css";
import "./layout.css";
import { fontVariables } from "./fonts";
import { SiteNavbar } from "./site-navbar";

export const metadata: Metadata = {
  title: "@vulcan/ui — playground",
};

// viewport-fit=cover lets the navbar handle notches via safe-area insets (landscape phones).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontVariables}>
      <body>
        <SiteNavbar />
        {children}
      </body>
    </html>
  );
}

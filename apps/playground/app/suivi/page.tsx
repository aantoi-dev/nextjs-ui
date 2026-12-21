import type { Metadata } from "next";
import { ProgressScreen } from "./progress-screen";

export const metadata: Metadata = { title: "Suivi — @vulcan/ui playground" };

export default function Page() {
  return (
    <main>
      <ProgressScreen />
    </main>
  );
}

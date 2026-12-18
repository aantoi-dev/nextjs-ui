import type { Metadata } from "next";
import { ProgramScreen } from "./program-screen";

export const metadata: Metadata = { title: "Programmes — @vulcan/ui playground" };

export default function Page() {
  return (
    <main>
      <ProgramScreen />
    </main>
  );
}

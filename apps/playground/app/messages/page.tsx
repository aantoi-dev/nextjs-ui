import type { Metadata } from "next";
import { ChatScreen } from "./chat-screen";

export const metadata: Metadata = { title: "Messages — @vulcan/ui playground" };

export default function Page() {
  return (
    <main>
      <ChatScreen />
    </main>
  );
}

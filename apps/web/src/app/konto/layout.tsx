import { AppMessages } from "@/components/app-messages";
import { BackColumn } from "@/components/tab-nav";

// This part of the app uses more texts than the public pages (src/components/app-messages.tsx).
// On iPhone Duo, Back in the side column, as in the portals (TabNav).
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppMessages>
      <BackColumn />
      {children}
    </AppMessages>
  );
}

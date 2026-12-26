import { OrgShell } from "@/components/org/org-shell";
import { AppMessages } from "@/components/app-messages";

// No page title here: a signed-out visitor is sent to login first. OrgShell sets the title once
// access is confirmed.
export default function OrgAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppMessages>
      <OrgShell>{children}</OrgShell>
    </AppMessages>
  );
}

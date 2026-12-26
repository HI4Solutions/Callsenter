import { AppMessages } from "@/components/app-messages";

// This part of the app uses more texts than the public pages (src/components/app-messages.tsx).
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppMessages>{children}</AppMessages>;
}

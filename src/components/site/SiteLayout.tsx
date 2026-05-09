import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";

export function SiteLayout({ children, transparentHeader = false }: { children: ReactNode; transparentHeader?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header transparent={transparentHeader} />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

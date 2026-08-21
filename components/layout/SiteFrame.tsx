import type { ReactNode } from "react";

import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";

// header e footer stanno fuori da main: i ruoli banner e contentinfo valgono
// soltanto all'esterno del contenuto principale.
export function SiteFrame({ children, current }: { children: ReactNode; current?: string }) {
  return (
    <div className="v3-shell">
      <Header current={current} />
      <main className="v3-main" id="contenuto">
        {children}
      </main>
      <Footer />
    </div>
  );
}

import type { ReactNode } from "react";

import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";

// header e footer stanno fuori da main: i ruoli banner e contentinfo valgono
// soltanto all'esterno del contenuto principale.
//
// stacked: le fasce si impilano scorrendo e la testata mostra il pulsante del
// movimento. Solo la home: le pagine interne si leggono, non si sfogliano.
export function SiteFrame({
  children,
  current,
  stacked = false,
}: {
  children: ReactNode;
  current?: string;
  stacked?: boolean;
}) {
  return (
    <div className="v3-shell">
      <a className="skip-link" href="#contenuto">
        Vai al contenuto
      </a>
      <Header current={current} motion={stacked} />
      <main className={stacked ? "v3-main v3-main--stack" : "v3-main"} id="contenuto">
        {children}
      </main>
      <Footer />
    </div>
  );
}

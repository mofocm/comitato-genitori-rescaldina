import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type PageFrameProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly children: ReactNode;
};

export function PageFrame({ eyebrow, title, intro, children }: PageFrameProps) {
  return <><Header /><main className="v2-inner"><header className="v2-inner__intro"><p className="v2-kicker">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></header>{children}</main><Footer /></>;
}

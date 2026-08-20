"use client";

import { useEffect, useRef, useState } from "react";
import type { NavigationLink } from "../../config/navigation";

const MENU_ID = "menu-mobile";

export function MobileMenu({ links }: { links: readonly NavigationLink[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeAndRestoreFocus() { setOpen(false); buttonRef.current?.focus(); }
    function onKeyDown(event: KeyboardEvent) { if (event.key === "Escape") closeAndRestoreFocus(); }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="v2-mobile" ref={rootRef}>
      <button aria-controls={MENU_ID} aria-expanded={open} aria-label={open ? "Chiudi il menu" : "Apri il menu"} className="v2-mobile__toggle" onClick={() => setOpen((value) => !value)} ref={buttonRef} type="button">
        <span aria-hidden="true" /><span aria-hidden="true" />
      </button>
      <nav aria-label="Navigazione mobile" hidden={!open} id={MENU_ID}>
        {links.map(({ href, label }) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </div>
  );
}

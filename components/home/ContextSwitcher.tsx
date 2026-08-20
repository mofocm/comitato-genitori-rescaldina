"use client";

import { useState } from "react";

interface ContextSwitcherProps {
  onSelect?: (context: "all" | "dante" | "manzoni") => void;
}

export default function ContextSwitcher({ onSelect }: ContextSwitcherProps) {
  const [active, setActive] = useState<"all" | "dante" | "manzoni">("all");

  const handleSelect = (context: "all" | "dante" | "manzoni") => {
    setActive(context);
    onSelect?.(context);
  };

  return (
    <div className="context-switcher-container" id="comitati">
      <div className="context-switcher" role="tablist" aria-label="Filtra per istituto o vedi tutti i temi">
        <span className="context-switcher__label">Ambito:</span>
        <button
          type="button"
          role="tab"
          aria-selected={active === "all"}
          className={`context-tab ${active === "all" ? "context-tab--active" : ""}`}
          onClick={() => handleSelect("all")}
        >
          <span className="context-tab__dot context-tab__dot--all" aria-hidden="true" />
          Tutti i temi
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={active === "dante"}
          className={`context-tab ${active === "dante" ? "context-tab--active" : ""}`}
          onClick={() => handleSelect("dante")}
        >
          <span className="context-tab__dot context-tab__dot--dante" aria-hidden="true" />
          I.C. Dante Alighieri
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={active === "manzoni"}
          className={`context-tab ${active === "manzoni" ? "context-tab--active" : ""}`}
          onClick={() => handleSelect("manzoni")}
        >
          <span className="context-tab__dot context-tab__dot--manzoni" aria-hidden="true" />
          I.C. Manzoni
        </button>
      </div>
    </div>
  );
}

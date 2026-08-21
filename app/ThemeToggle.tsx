"use client";

import { useCallback, useSyncExternalStore } from "react";

/*
 * Il selettore del tema.
 *
 * Il tema scuro esisteva gia nei token, ma era raggiungibile solo cambiando
 * l'impostazione del sistema operativo: chi ha il telefono in chiaro non lo
 * ha mai visto, e chi legge di sera con il sistema in scuro non poteva
 * tornare al chiaro nemmeno volendo. Meta del lavoro sul colore era invisibile
 * per costruzione.
 *
 * Tre stati e non due. "Automatico" e il valore di partenza e non e un
 * ripiego: e la scelta giusta per quasi tutti, perche segue il telefono che
 * di sera passa allo scuro da solo. Un interruttore a due posizioni
 * costringerebbe invece a decidere per sempre alla prima visita.
 *
 * La preferenza sta in localStorage e non altrove: e una scelta di chi legge,
 * su quel dispositivo, e non riguarda il Comitato. Non viene mai spedita da
 * nessuna parte, e per questo non tocca l'informativa privacy.
 */

const STORAGE_KEY = "tema";
const ORDER = ["auto", "light", "dark"] as const;
type Theme = (typeof ORDER)[number];

const LABELS: Record<Theme, string> = {
  auto: "Tema: automatico",
  light: "Tema: chiaro",
  dark: "Tema: scuro",
};

const NEXT_LABELS: Record<Theme, string> = {
  auto: "Passa al tema chiaro",
  light: "Passa al tema scuro",
  dark: "Segui le impostazioni del dispositivo",
};

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "auto") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

function read(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return ORDER.includes(stored as Theme) ? (stored as Theme) : "auto";
  } catch {
    // Navigazione privata, o memoria del sito disattivata: si resta su auto.
    return "auto";
  }
}

/**
 * La preferenza come sorgente esterna.
 *
 * useSyncExternalStore e non uno stato aggiornato dentro un effetto: il
 * server non puo leggere localStorage, e scriverlo in un effetto significa
 * disegnare due volte e far lampeggiare l'etichetta. Cosi React legge il
 * valore vero quando puo e "auto" quando non puo, senza passaggi intermedi.
 */
function subscribe(onChange: () => void) {
  // "storage" arriva dalle altre schede: chi cambia tema in una finestra se
  // lo ritrova cambiato anche nelle altre.
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const CHANGE_EVENT = "tema:cambiato";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "auto" as Theme);

  const cycle = useCallback(() => {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
    apply(next);
    try {
      if (next === "auto") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // La scelta vale per questa visita e basta. Meglio che non funzioni il
      // ricordo che non funzioni il pulsante.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, [theme]);

  return (
    <button
      className="v3-theme"
      type="button"
      onClick={cycle}
      aria-label={`${LABELS[theme]}. ${NEXT_LABELS[theme]}`}
      title={NEXT_LABELS[theme]}
    >
      {/* aria-hidden: il senso sta nell'etichetta, e leggere "A" o un disegno
          non aiuterebbe nessuno. */}
      <span aria-hidden="true" className="v3-theme__mark" data-theme-state={theme}>
        {theme === "auto" ? "A" : theme === "light" ? "\u2600" : "\u263e"}
      </span>
    </button>
  );
}

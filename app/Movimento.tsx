"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
 * Il movimento della home: fasce che si impilano e livelli illustrati che
 * scorrono a profondita diverse. Il componente e il pulsante che lo spegne;
 * il lavoro vero sta nell'effetto, che scrive solo variabili CSS.
 *
 * Senza JavaScript la pagina resta intera: le fasce si impilano comunque
 * (e CSS), i livelli stanno fermi.
 *
 * Portato dal prototipo della direzione A (../prototipo-a-evoluto/motion.js),
 * dove e passato per tre giri di revisione: i commenti sui difetti evitati
 * vengono da li.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const query = matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function Movimento() {
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => matchMedia(REDUCED).matches,
    () => false,
  );
  const [requested, setRequested] = useState(true);
  const enabled = requested && !reduced;
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    window.dispatchEvent(new Event("movimento:cambiato"));
  }, [enabled]);

  useEffect(() => {
    const touch = matchMedia("(max-width: 760px)");
    const main = document.querySelector<HTMLElement>(".v3-main--stack");
    if (!main) return;
    const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"));
    const layers = Array.from(main.querySelectorAll<HTMLElement>("[data-depth]"));
    let queued = false;
    let frame = 0;

    function draw() {
      queued = false;
      for (const layer of layers) {
        if (!enabledRef.current) {
          layer.style.removeProperty("--layer-y");
          layer.style.removeProperty("--layer-r");
          continue;
        }
        const section = layer.closest("section");
        if (!section) continue;
        // Base memorizzata da layout(): niente letture di geometria dentro il
        // fotogramma, quindi niente ricalcolo di layout a ogni scorrimento.
        const relative = scrollY - Number(section.dataset.base || 0);
        const hero = section.classList.contains("v3-open");
        const progress = hero
          ? Math.max(0, Math.min(1.5, relative / 420))
          : Math.max(-1, Math.min(1, (relative + innerHeight * 0.5) / 500));
        const amplitude = hero ? 2.4 : 1.65;
        const amount = Number(layer.dataset.depth) * progress * amplitude * (touch.matches ? 0.55 : 1);
        layer.style.setProperty("--layer-y", `${amount.toFixed(2)}px`);
        // data-sway="0" blocca la rotazione: un edificio che si inclina
        // sembra storto. Senza l'attributo il livello si inclina appena, in
        // proporzione allo spostamento.
        const turn = "sway" in layer.dataset ? 0 : amount * 0.025;
        layer.style.setProperty("--layer-r", `${turn.toFixed(2)}deg`);
      }
    }

    function schedule() {
      if (!queued) {
        queued = true;
        frame = requestAnimationFrame(draw);
      }
    }

    function layout() {
      // offsetTop di un elemento appuntato segue lo scorrimento, non il
      // flusso: letto mentre la fascia e ferma vale sempre quanto scrollY.
      // Lo sticky viene sospeso per la durata della misura, cosi la base e la
      // posizione vera nel documento.
      const restore = sections.map((section) => section.style.position);
      for (const section of sections) section.style.position = "static";
      const bases = sections.map((section) => section.getBoundingClientRect().top + scrollY);
      sections.forEach((section, i) => {
        section.style.position = restore[i];
        section.dataset.base = String(bases[i]);
        section.style.setProperty("--pin-top", `${Math.min(0, innerHeight - section.offsetHeight)}px`);
      });
      schedule();
    }

    // Un comando raggiunto con Tab puo stare in una fascia gia coperta dalla
    // successiva: lo scroll automatico del browser lo porta nel viewport, non
    // fuori dalla copertura. Qui la pagina scorre fino al punto in cui quella
    // fascia non e coperta.
    //
    // Solo per il focus arrivato dalla tastiera. Un pulsante cliccato sul
    // bordo ancora visibile puo avere il centro coperto, e il controllo lo
    // scambierebbe per un comando da recuperare: la pagina salterebbe proprio
    // durante il clic. Puntatore e tastiera si distinguono dall'ultimo gesto.
    let focusFromPointer = false;
    const onPointer = () => { focusFromPointer = true; };
    const onKey = () => { focusFromPointer = false; };
    const onFocus = (event: FocusEvent) => {
      if (focusFromPointer || !enabledRef.current) return;
      const el = event.target as HTMLElement;
      const section = el.closest?.<HTMLElement>(".v3-main--stack > section");
      if (!section || section.dataset.base === undefined) return;
      requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        const hit = cy >= 0 && cy <= innerHeight ? document.elementFromPoint(r.left + r.width / 2, cy) : null;
        if (hit && (hit === el || el.contains(hit))) return;
        // Posizione del comando dentro la sua fascia: non cambia con lo scroll.
        const off = r.top - section.getBoundingClientRect().top;
        const pinTop = Math.min(0, innerHeight - section.offsetHeight);
        // Margine dal bordo alto: abbastanza da non far appuntare la fascia,
        // non tanto da far uscire il comando dal fondo del viewport.
        const low = Math.max(0, off + pinTop);
        const high = Math.max(low, innerHeight - r.height);
        const margin = Math.min(Math.max(innerHeight * 0.3, low), high);
        window.scrollTo({ top: Number(section.dataset.base) + off - margin });
      });
    };

    const observer = new ResizeObserver(layout);
    observer.observe(main);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout);
    window.addEventListener("movimento:cambiato", layout);
    touch.addEventListener("change", layout);
    document.addEventListener("pointerdown", onPointer, { capture: true, passive: true });
    document.addEventListener("keydown", onKey, { capture: true });
    document.addEventListener("focusin", onFocus);
    document.fonts?.ready.then(layout);
    layout();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
      window.removeEventListener("movimento:cambiato", layout);
      touch.removeEventListener("change", layout);
      document.removeEventListener("pointerdown", onPointer, { capture: true });
      document.removeEventListener("keydown", onKey, { capture: true });
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  const label = reduced
    ? "Movimento ridotto per impostazione di sistema"
    : enabled
      ? "Disattiva il movimento"
      : "Attiva il movimento";

  return (
    <button
      className="v3-motion"
      type="button"
      aria-pressed={enabled}
      aria-label={label}
      title={label}
      disabled={reduced}
      onClick={() => setRequested((value) => !value)}
    >
      <span aria-hidden="true">{enabled ? "≈" : "–"}</span>
    </button>
  );
}

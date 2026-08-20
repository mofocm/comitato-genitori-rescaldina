"use client";

import { useEffect } from "react";

export default function ParallaxController() {
  useEffect(() => {
    // Rispetta rigorosamente le preferenze di movimento ridotto dell'utente
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId: number | null = null;
    const elements = document.querySelectorAll<HTMLElement>("[data-parallax]");

    const updateParallax = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const viewportHeight = window.innerHeight;

      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-parallax") || "0.1");
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top + scrollY;
        
        // Calcola l'offset solo se l'elemento è vicino al viewport per massima efficienza
        if (scrollY + viewportHeight > elementTop - 100 && scrollY < elementTop + rect.height + 100) {
          const relativeY = scrollY - (elementTop - viewportHeight / 2);
          const translateY = Math.round(relativeY * speed * 10) / 10;
          el.style.setProperty("--parallax-y", `${translateY}px`);
        }
      });

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    // Esegui al caricamento e aggancia listener passivo
    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return null;
}

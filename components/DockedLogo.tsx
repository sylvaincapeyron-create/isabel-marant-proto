"use client";

import { useEffect, useRef } from "react";

/**
 * Pilote la visibilité du logo docké : ajoute la classe `hpt-logo-hidden` sur <html>
 * quand on scrolle vers le bas, la retire quand on scrolle vers le haut.
 * Le logo lui-même est rendu dans chaque hero (voir la page), qui lui sert de masque.
 */
export function DockedLogoScroll() {
  const lastY = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) < 4) return; // ignore les micro-mouvements
      root.classList.toggle("hpt-logo-hidden", delta > 0 && y > 0);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("hpt-logo-hidden");
    };
  }, []);

  return null;
}

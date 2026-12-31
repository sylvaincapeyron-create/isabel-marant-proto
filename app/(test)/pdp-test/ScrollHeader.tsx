"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Header fixe : sort de l'écran au scroll vers le bas, revient au scroll vers le haut. */
export function ScrollHeader({ menu, menuCopy, children }: { menu: ReactNode; menuCopy: ReactNode; children: [ReactNode, ReactNode] }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Position bornée à la page : le rebond de Safari ne compte pas comme un changement de sens.
    const position = () => Math.min(Math.max(window.scrollY, 0), document.documentElement.scrollHeight - window.innerHeight);
    let last = position();
    const onScroll = () => {
      const y = position();
      if (y > 0 && Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 0);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mêmes trois couches que le bloc produit ; le vrai bouton de menu n'est que dans la dernière.
  return [1, 2, 3].map((layer) => {
    const live = layer === 3;
    const Tag = live ? "header" : "div";
    return (
      <Tag key={layer} className={`pdt-head pdt-ink pdt-ink--${layer}${hidden ? " pdt-head--hidden" : ""}`} aria-hidden={!live} inert={!live}>
        <div className="pdt-head__side">
          {live ? menu : menuCopy}
          {children[0]}
        </div>
        {children[1]}
      </Tag>
    );
  });
}

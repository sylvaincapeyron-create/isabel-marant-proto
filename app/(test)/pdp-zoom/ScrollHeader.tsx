"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Header fixe : sort de l'écran au scroll vers le bas, revient au scroll vers le haut. */
export function ScrollHeader({ menu, menuCopy, children }: { menu: ReactNode; menuCopy: ReactNode; children: [ReactNode, ReactNode] }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const height = () => document.documentElement.scrollHeight;
    // Position bornée à la page : le rebond de Safari ne compte pas comme un changement de sens.
    const position = () => Math.min(Math.max(window.scrollY, 0), height() - window.innerHeight);
    let last = position();
    let lastHeight = height();
    const onScroll = () => {
      const y = position();
      // La page a changé de hauteur (zoom) : le saut de position n'est pas un scroll de l'utilisateur.
      if (height() !== lastHeight) {
        lastHeight = height();
        last = y;
        return;
      }
      if (y > 0 && Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 0);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trois couches superposées pour un texte noir ou blanc selon le visuel (voir pdp-zoom.css). Seule la dernière est active.
  return [1, 2, 3].map((layer) => {
    const live = layer === 3;
    const Tag = live ? "header" : "div";
    return (
      <Tag key={layer} className={`pdz-head pdz-ink pdz-ink--${layer}${hidden ? " pdz-head--hidden" : ""}`} aria-hidden={!live} inert={!live}>
        <div className="pdz-head__side">
          {live ? menu : menuCopy}
          {children[0]}
        </div>
        {children[1]}
      </Tag>
    );
  });
}

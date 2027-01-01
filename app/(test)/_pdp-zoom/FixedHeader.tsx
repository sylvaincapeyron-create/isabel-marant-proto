import { type ReactNode } from "react";

/** Header fixe, toujours affiché en haut de l'écran. */
export function FixedHeader({ menu, menuCopy, children }: { menu: ReactNode; menuCopy: ReactNode; children: [ReactNode, ReactNode] }) {
  // Trois couches superposées pour un texte noir ou blanc selon le visuel (voir pdp-zoom.css). Seule la dernière est active.
  return [1, 2, 3].map((layer) => {
    const live = layer === 3;
    const Tag = live ? "header" : "div";
    return (
      <Tag key={layer} className={`pdz-head pdz-ink pdz-ink--${layer}`} aria-hidden={!live} inert={!live}>
        <div className="pdz-head__side">
          {live ? menu : menuCopy}
          {children[0]}
        </div>
        {children[1]}
      </Tag>
    );
  });
}

import type { ReactNode } from "react";
import { NavPanel } from "@/components/NavPanel";

// Icônes 12 × 12 du Design System, en SVG inline (couleur du texte).
// Traits horizontaux calés sur la grille de pixels (décalage de 0,5 px) pour rester nets sur un écran non Retina.
const icons = {
  burger: <path d="M1 3.5H11M1 8.5H11" />,
  search: <><circle cx="5" cy="5" r="4" /><path d="M11 11L8 8" /></>,
  account: <path transform="translate(0 -.5)" strokeLinejoin="round" d="M8.83457 3.77778C8.83457 4.81144 8.25843 5.71324 7.40368 6.1916C9.18492 6.69002 10.5681 8.11327 10.9778 9.89756C11.1153 10.4962 10.5946 11 9.96839 11H2.03161C1.40541 11 0.884736 10.4962 1.02221 9.89756C1.43194 8.11327 2.81508 6.69002 4.59632 6.1916C3.74157 5.71324 3.16543 4.81144 3.16543 3.77778C3.16543 2.24365 4.43451 1 6 1C7.56549 1 8.83457 2.24365 8.83457 3.77778Z" />,
  cart: <g transform="translate(0 -.5)"><path d="M8 3C8 1.89543 7.10457 1 6 1C4.89543 1 4 1.89543 4 3" /><path d="M2 4H10L11 11H1L2 4Z" /></g>,
};

function Item({ icon, children }: { icon: keyof typeof icons; children: ReactNode }) {
  return (
    <>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden focusable="false">{icons[icon]}</svg>
      <span>{children}</span>
    </>
  );
}

/** Header fixe : logo toujours noir, hors des couches ; menus en deux couches superposées, pour un rendu noir ou blanc
    selon le visuel (voir le CSS). Seule la seconde couche est active. */
export function FixedHeader() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/pdp-50-50/wordmark.svg" alt="Isabel Marant" width={221} height={48} className="pdz-logo" />
      <HeaderLayers />
    </>
  );
}

function HeaderLayers() {
  return [1, 2].map((layer) => {
    const live = layer === 2;
    const Tag = live ? "header" : "div";
    const menu = <Item icon="burger">Menu</Item>;
    return (
      <Tag key={layer} className={`pdz-head pdz-ink pdz-ink--${layer}`} aria-hidden={!live} inert={!live}>
        <div className="pdz-head__side">
          {live ? <NavPanel buttonClassName="pdz-head__item">{menu}</NavPanel> : <span className="pdz-head__item">{menu}</span>}
          <span className="pdz-head__item"><Item icon="search">Search</Item></span>
        </div>
        <div className="pdz-head__side pdz-head__side--right">
          <span className="pdz-head__item pdz-head__item--end"><Item icon="account">Login</Item></span>
          <span className="pdz-head__item pdz-head__item--end"><Item icon="cart">Cart</Item></span>
        </div>
      </Tag>
    );
  });
}

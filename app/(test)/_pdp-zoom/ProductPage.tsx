import type { CSSProperties } from "react";
import { NavPanel } from "@/components/NavPanel";
import { ProductZoom } from "./ProductZoom";
import { FixedHeader } from "./FixedHeader";
import "./pdp-zoom.css";

// PDP de test d'après la maquette Figma (IM — Design System, 4058:1309 et 4058:1372), partagée par /pdp-50-50 et /pdp-75-25.
// Au clic sur un visuel : visuels à 100 % et buybox réduite.
const product = {
  name: "Sweatshirt Moby",
  price: "350€",
  description: "vinyl print cotton sweatshirt",
  color: "Black",
  sizes: ["32", "34", "36", "38", "40", "42", "44"],
  visuals: [
    { src: "/pdp-zoom/vinyle-look.webp", alt: "full look" },
    { src: "/pdp-zoom/vinyle-face.webp", alt: "front" },
    { src: "/pdp-zoom/vinyle-detail.webp", alt: "print detail" },
    { src: "/pdp-zoom/vinyle-dos.webp", alt: "back" },
  ],
};

function Icon({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/pdp-zoom/${name}.svg`} alt="" width={12} height={12} />;
}

/** `images` : largeur des visuels par défaut, en % de l'écran. La buybox fait toujours 25 %.
    `centered` : buybox à mi-hauteur en haut de page, elle descend en bas dès qu'on scrolle. */
export function ProductPage({ images, centered }: { images: 50 | 75; centered?: boolean }) {
  return (
    <div className="pdz" style={{ "--images": `${images}%` } as CSSProperties}>
      <ProductZoom {...product} centered={centered} />
      <FixedHeader
        menu={<NavPanel buttonClassName="pdz-head__item"><Icon name="burger" /><span>Menu</span></NavPanel>}
        menuCopy={<span className="pdz-head__item"><Icon name="burger" /><span>Menu</span></span>}
      >
        <span className="pdz-head__item"><Icon name="search" /><span>Search</span></span>
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pdp-zoom/wordmark.svg" alt="Isabel Marant" width={221} height={48} className="pdz-head__logo" />
          <div className="pdz-head__side pdz-head__side--right">
            <span className="pdz-head__item"><span>Login</span><Icon name="account" /></span>
            <span className="pdz-head__item"><span>Cart</span><Icon name="cart" /></span>
          </div>
        </>
      </FixedHeader>
    </div>
  );
}

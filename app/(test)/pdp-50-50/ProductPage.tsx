import { ProductZoom } from "./ProductZoom";
import { FixedHeader } from "./FixedHeader";
import { sweatshirt, type TestProduct } from "./products";
import "./pdp-50-50.css";

// PDP de test d'après la maquette Figma (IM — Design System, 4058:1309 ; menu de tailles 4068:1691).
// Visuels à 50 %, buybox à 31,1 % (448px en 1440) en bas à droite ; au clic sur un visuel : visuels à 100 % et buybox réduite.

/** `split` : en 100 %, le nom passe en bas à gauche, seuls le menu de tailles et le CTA restent à droite (maquette 4065:1444). */
export function ProductPage({ product = sweatshirt, split = false }: { product?: TestProduct; split?: boolean }) {
  return (
    <div className={split ? "pdz pdz--split" : "pdz"}>
      <ProductZoom {...product} split={split} />
      <FixedHeader />
    </div>
  );
}

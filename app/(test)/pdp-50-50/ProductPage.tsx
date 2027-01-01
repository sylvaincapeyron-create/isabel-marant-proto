import { ProductZoom } from "./ProductZoom";
import { FixedHeader } from "./FixedHeader";
import "./pdp-50-50.css";

// PDP de test d'après la maquette Figma (IM — Design System, 4058:1309 et 4058:1372).
// Visuels à 50 %, buybox à 25 % en bas à droite ; au clic sur un visuel : visuels à 100 % et buybox réduite.
const product = {
  name: "Sweatshirt Moby",
  price: "350€",
  description: "vinyl print cotton sweatshirt",
  color: "Black",
  sizes: ["32", "34", "36", "38", "40", "42", "44"],
  visuals: [
    { src: "/pdp-50-50/vinyle-look.webp", alt: "full look" },
    { src: "/pdp-50-50/vinyle-face.webp", alt: "front" },
    { src: "/pdp-50-50/vinyle-detail.webp", alt: "print detail" },
    { src: "/pdp-50-50/vinyle-dos.webp", alt: "back" },
  ],
};

/** `split` : en 100 %, nom et prix passent en bas à gauche, seuls les CTA restent à droite (maquettes 4065:1422 et 4065:1444). */
export function ProductPage({ split = false }: { split?: boolean }) {
  return (
    <div className={split ? "pdz pdz--split" : "pdz"}>
      <ProductZoom {...product} split={split} />
      <FixedHeader />
    </div>
  );
}

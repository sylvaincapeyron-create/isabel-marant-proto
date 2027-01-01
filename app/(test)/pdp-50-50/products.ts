export type TestProduct = {
  name: string;
  price: string;
  description: string;
  color: string;
  sizes: string[];
  soldOut: string[];
  visuals: { src: string; thumb: string; alt: string }[];
};

const visuals = (prefix: string, views: Record<string, string>) =>
  Object.entries(views).map(([file, alt]) => ({ src: `/pdp-50-50/${prefix}-${file}.webp`, thumb: `/pdp-50-50/mini/${prefix}-${file}.webp`, alt }));

export const sweatshirt: TestProduct = {
  name: "Sweatshirt Moby",
  price: "350€",
  description: "vinyl print cotton sweatshirt",
  color: "Black",
  sizes: ["32", "34", "36", "38", "40", "42", "44"],
  soldOut: ["44"], // Exemple, pour montrer l'état épuisé du Design System.
  visuals: visuals("vinyle", { look: "full look", face: "front", detail: "print detail", dos: "back" }),
};

/** Mêmes pages avec d'autres produits : /pdp-50-50/robe, /pdp-50-50/chaussures, /pdp-50-50/jean.
    Prix, coloris et tailles relevés sur isabelmarant.com ; descriptions courtes écrites pour le test. */
export const products: Record<string, TestProduct> = {
  robe: {
    name: "Albini dress",
    price: "990€",
    description: "floral print silk midi dress",
    color: "Blue",
    sizes: ["34", "36", "38", "40", "42", "44", "46"],
    soldOut: [],
    visuals: visuals("robe", { look: "full look", face: "packshot", detail: "neckline detail", dos: "back" }),
  },
  chaussures: {
    name: "Edrik Low boots",
    price: "990€",
    description: "suede kitten heel ankle boots",
    color: "Cognac",
    sizes: ["35", "36", "37", "38", "39", "40", "41", "42"],
    soldOut: [],
    visuals: visuals("chaussures", { paire: "pair", portees: "worn", face: "front", dos: "back" }),
  },
  jean: {
    name: "Oriane jean",
    price: "350€",
    description: "faded cotton denim barrel jeans",
    color: "Airy Blue",
    sizes: ["34", "36", "38", "40", "42", "44"],
    soldOut: ["44"],
    visuals: visuals("jean", { look: "full look", face: "front", detail: "pocket detail", dos: "back" }),
  },
};

// Données factices, à remplacer plus tard par le catalogue réel (API, CMS, etc.).

export type Category = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  category: string; // slug de catégorie
  price: number; // en euros
  colors: string[];
  sizes: string[];
  description: string;
  details: string[];
  images: number; // nombre de visuels factices
  isNew?: boolean;
};

export const categories: Category[] = [
  { slug: "robes", name: "Robes" },
  { slug: "hauts", name: "Hauts" },
  { slug: "pantalons", name: "Pantalons" },
  { slug: "vestes", name: "Vestes" },
  { slug: "chaussures", name: "Chaussures" },
  { slug: "accessoires", name: "Accessoires" },
];

const sizesClothing = ["34", "36", "38", "40", "42"];
const sizesShoes = ["36", "37", "38", "39", "40", "41"];
const colorPool = ["Noir", "Écru", "Camel", "Bleu nuit", "Kaki", "Rouille"];
const adjectives = ["Alba", "Brune", "Cassia", "Dune", "Elma", "Fauve", "Gaïa", "Hira", "Iris", "Jade"];

export const products: Product[] = categories.flatMap((cat, ci) =>
  adjectives.slice(0, 8).map((adj, i) => {
    const n = ci * 8 + i;
    const singular = cat.name.replace(/s$/, "").toLowerCase();
    return {
      slug: `${cat.slug}-${adj.toLowerCase()}`,
      name: `${singular.charAt(0).toUpperCase() + singular.slice(1)} ${adj}`,
      category: cat.slug,
      price: 90 + ((n * 37) % 12) * 45,
      colors: [colorPool[n % colorPool.length], colorPool[(n + 2) % colorPool.length]],
      sizes: cat.slug === "chaussures" ? sizesShoes : cat.slug === "accessoires" ? ["Taille unique"] : sizesClothing,
      description:
        "Texte de description factice. Il servira à valider la mise en page de la fiche produit : longueur, rythme, hiérarchie typographique.",
      details: ["Composition : à définir", "Entretien : à définir", "Fabrication : à définir", `Réf. PROTO-${1000 + n}`],
      images: 4,
      isNew: i < 2,
    };
  }),
);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return slug === "tout" ? products : products.filter((p) => p.category === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);
}

// Données factices, à remplacer plus tard par le catalogue réel (API, CMS, etc.).
import { getNavEntry } from "./navigation";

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

// Catégories portant les produits factices (slugs = entrées de la navigation).
export const categories: (Category & { key: string; singular: string })[] = [
  { key: "robes", singular: "Robe", slug: "femme-pret-a-porter-robes", name: "Robes" },
  { key: "hauts", singular: "Chemise", slug: "femme-pret-a-porter-tops-et-chemises", name: "Tops & Chemises" },
  { key: "pantalons", singular: "Pantalon", slug: "femme-pret-a-porter-pantalons-et-shorts", name: "Pantalons & Shorts" },
  { key: "vestes", singular: "Veste", slug: "femme-pret-a-porter-vestes", name: "Vestes" },
  { key: "chaussures", singular: "Basket", slug: "chaussures-chaussures-baskets", name: "Baskets" },
  { key: "accessoires", singular: "Ceinture", slug: "accessoires-accessoires-ceintures", name: "Ceintures" },
];

const sizesClothing = ["34", "36", "38", "40", "42"];
const sizesShoes = ["36", "37", "38", "39", "40", "41"];
const colorPool = ["Noir", "Écru", "Camel", "Bleu nuit", "Kaki", "Rouille"];
const adjectives = ["Alba", "Brune", "Cassia", "Dune", "Elma", "Fauve", "Gaïa", "Hira", "Iris", "Jade"];

export const products: Product[] = categories.flatMap((cat, ci) =>
  adjectives.slice(0, 8).map((adj, i) => {
    const n = ci * 8 + i;
    return {
      slug: `${cat.key}-${adj.toLowerCase()}`,
      name: `${cat.singular} ${adj}`,
      category: cat.slug,
      price: 90 + ((n * 37) % 12) * 45,
      colors: [colorPool[n % colorPool.length], colorPool[(n + 2) % colorPool.length]],
      sizes: cat.key === "chaussures" ? sizesShoes : cat.key === "accessoires" ? ["Taille unique"] : sizesClothing,
      description:
        "Texte de description factice. Il servira à valider la mise en page de la fiche produit : longueur, rythme, hiérarchie typographique.",
      details: ["Composition : à définir", "Entretien : à définir", "Fabrication : à définir", `Réf. PROTO-${1000 + n}`],
      images: 4,
      isNew: i < 2,
    };
  }),
);

export function getCategory(slug: string): Category | undefined {
  const entry = getNavEntry(slug);
  return entry ? { slug: entry.slug, name: entry.title } : undefined;
}

function hash(str: string) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** Produits d'une PLP. Pour les entrées sans produits dédiés, une sélection factice stable. */
export function getProductsByCategory(slug: string) {
  if (slug === "tout") return products;
  const own = products.filter((p) => p.category === slug);
  if (own.length) return own;
  const h = hash(slug);
  const count = 8 + (h % 3) * 4; // 8, 12 ou 16 produits
  const start = h % products.length;
  return Array.from({ length: count }, (_, i) => products[(start + i * 5) % products.length]).filter(
    (p, i, arr) => arr.indexOf(p) === i,
  );
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);
}

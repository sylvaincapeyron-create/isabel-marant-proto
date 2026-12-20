// Catalogue : noms, prix, couleurs et tailles relevés sur le site de la marque (lib/catalog.json).
// Aucun visuel ni texte de description : les images restent des emplacements neutres.
import catalog from "./catalog.json";
import { getNavEntry, navEntries } from "./navigation";

export type Category = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  category: string; // slug de la première PLP où le produit apparaît
  price: number; // en euros
  colors: string[];
  sizes: string[];
  description: string;
  details: string[];
  images: number; // nombre de visuels factices
  isNew?: boolean;
};

type RawProduct = { name: string; price: number; category: string; colors: string[]; sizes: string[] };
const raw = catalog as { products: Record<string, RawProduct>; categories: Record<string, string[]> };

const newIn = new Set([...(raw.categories["femme-nouveautes"] ?? []), ...(raw.categories["homme-nouveautes"] ?? [])]);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const products: Product[] = Object.entries(raw.products).map(([slug, p]) => ({
  slug,
  name: p.name,
  category: p.category,
  price: p.price,
  colors: p.colors.map(cap),
  sizes: p.sizes.length ? p.sizes : ["Taille unique"],
  description:
    "Texte de description factice. Il servira à valider la mise en page de la fiche produit : longueur, rythme, hiérarchie typographique.",
  details: ["Composition : à définir", "Entretien : à définir", "Fabrication : à définir"],
  images: 4,
  isNew: newIn.has(slug),
}));

const bySlug = new Map(products.map((p) => [p.slug, p]));

// Catégories mises en avant sur la page d'accueil.
export const categories: Category[] = [
  "femme-pret-a-porter-robes",
  "femme-pret-a-porter-manteaux",
  "femme-pret-a-porter-maille",
  "chaussures-chaussures-baskets",
  "sacs-sacs-tout",
  "accessoires-bijoux-tout",
]
  .map((slug) => getCategory(slug))
  .filter((c): c is Category => Boolean(c));

export function getCategory(slug: string): Category | undefined {
  const entry = getNavEntry(slug);
  return entry ? { slug: entry.slug, name: entry.title } : undefined;
}

/** Produits d'une PLP (36 premiers du site). Les entrées éditoriales sans produits renvoient une liste vide. */
export function getProductsByCategory(slug: string): Product[] {
  if (slug === "tout") return products;
  return (raw.categories[slug] ?? []).map((h) => bySlug.get(h)).filter((p): p is Product => Boolean(p));
}

export function getProduct(slug: string) {
  return bySlug.get(slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);
}

export { navEntries };

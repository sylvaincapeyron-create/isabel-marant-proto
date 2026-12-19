// Arborescence de navigation : catégories relevées sur le site de la marque (18/12/2026).
// Les liens pointent vers des PLP factices (/categorie/[slug]).

export type NavLink = { label: string; slug: string };
export type NavGroup = { title?: string; links: NavLink[] };
export type NavSection = { label: string; slug: string; groups: NavGroup[] };

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "et")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type RawGroup = [title: string | null, labels: string[]];
type RawSection = [label: string, groups: RawGroup[]];

const raw: RawSection[] = [
  ["Ventes privées", [
    ["Femme", ["Manteaux & Vestes", "Robes", "Maille", "Sweatshirts", "T-shirts", "Hauts & chemises", "Pantalons & shorts", "Jupes", "Denim", "Tout"]],
    ["Chaussures", ["Bottes & bottines", "Baskets", "Autres styles de chaussures", "Tout"]],
    [null, ["Sacs", "Accessoires", "Bijoux"]],
    ["Homme", ["Manteaux & Vestes", "Maille", "Sweatshirts", "T-shirts", "Chemises", "Pantalons & shorts", "Denim", "Accessoires", "Tout"]],
    [null, ["All Woman", "All Man"]],
  ]],
  ["Femme", [
    [null, ["Nouveautés", "Cadeaux pour elle", "Tenues de soirée", "Essentiels de l'hiver"]],
    ["Prêt-à-porter", ["Manteaux", "Vestes", "Robes", "Maille", "Sweatshirts", "Denim", "Pantalons & Shorts", "Jupes", "Tops & Chemises", "T-shirts", "Ensembles", "Tout"]],
  ]],
  ["Chaussures", [
    [null, ["Bekett Réédition"]],
    ["Chaussures", ["Baskets compensées", "Baskets", "Bottes & Bottines", "Mocassins & Ballerines", "Escarpins", "Sandales & Mules", "Tout"]],
  ]],
  ["Sacs", [
    ["Collections", ["Collection Oskan", "Collection Oskan Soft", "Collection Bolton", "Sacs iconiques"]],
    ["Sacs", ["Sacs porté épaule", "Sacs bandoulière", "Sacs cabas", "Sacs banane", "Pochettes & Petite Maroquinerie", "Tout"]],
  ]],
  ["Accessoires", [
    ["Accessoires", ["Ceintures", "Pochettes & Petite Maroquinerie", "Écharpes & Foulards", "Bonnets & Casquettes", "Chaussettes & Collants", "Porte-clés & Accessoires de Sacs", "Lunettes de soleil", "Maillots de bain", "Tout"]],
    ["Bijoux", ["Boucles d'oreilles", "Colliers & Bracelets", "Montres", "Tout"]],
  ]],
  ["Homme", [
    [null, ["Nouveautés", "Cadeaux pour lui", "Baskets compensées Homme"]],
    ["Prêt-à-porter", ["Manteaux & Vestes", "Maille", "Sweat-shirts", "T-shirts & Polos", "Chemises", "Pantalons & Shorts", "Denim", "Tout"]],
    ["Accessoires", ["Chaussures", "Accessoires", "Bijoux"]],
  ]],
  ["Maison", [
    [null, ["Journal", "Histoire", "Chronologie", "Manifesto"]],
    ["Collections Femme", ["Collection Automne 2026", "Défilé Hiver 2026", "Marant Etoile Automne-Hiver 2026"]],
    ["Collections Homme", ["Collection Automne 2026"]],
    ["Campagnes", ["Hiver 2026"]],
    ["Icônes de maison", ["Baskets Bekett", "Famille Oskan"]],
  ]],
  ["Vintage", [
    [null, ["Nouveautés", "Sélection Cadeaux", "Sélection Hivernale", "Tenues de soirée", "Notre engagement"]],
    ["Prêt-à-porter Femme", ["Vestes & Manteaux", "Robes", "Pantalons", "Mailles", "Hauts & Tee-shirts", "Sweatshirts", "Jupes", "Tout"]],
    [null, ["Chaussures", "Sacs"]],
  ]],
];

export const navigation: NavSection[] = raw.map(([label, groups]) => ({
  label,
  slug: slugify(label),
  groups: groups.map(([title, labels]) => ({
    title: title ?? undefined,
    links: labels.map((l) => ({
      label: l,
      // Slug unique : section + groupe + libellé ("femme-pret-a-porter-robes").
      slug: [label, title, l].filter(Boolean).map((p) => slugify(p as string)).join("-"),
    })),
  })),
}));

/** Toutes les entrées de navigation, avec leur fil d'Ariane. */
export const navEntries = navigation.flatMap((section) =>
  section.groups.flatMap((g) =>
    g.links.map((link) => ({
      ...link,
      trail: [section.label, g.title, link.label].filter(Boolean) as string[],
      title: link.label === "Tout" ? `${g.title ?? section.label} : tout` : link.label,
    })),
  ),
);

export function getNavEntry(slug: string) {
  return navEntries.find((e) => e.slug === slug);
}

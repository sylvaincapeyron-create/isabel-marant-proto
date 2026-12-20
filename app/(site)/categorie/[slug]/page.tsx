import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { navEntries, navigation } from "@/lib/navigation";
import { getProductsByCategory } from "@/lib/products";

export function generateStaticParams() {
  return [{ slug: "tout" }, ...navEntries.map((e) => ({ slug: e.slug }))];
}

/** Liens du même groupe de navigation que la catégorie courante (pour les filtres rapides). */
function siblingsOf(slug: string) {
  for (const s of navigation) for (const g of s.groups) if (g.links.some((l) => l.slug === slug)) return g.links;
  return [];
}

// PLP : fil d'Ariane, titre, catégories voisines, filtres (non fonctionnels pour l'instant), grille produits.
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = navEntries.find((e) => e.slug === slug);
  if (slug !== "tout" && !entry) notFound();
  const title = entry?.title ?? "Tout voir";
  const trail = entry?.trail ?? ["Tout voir"];
  const items = getProductsByCategory(slug);
  const siblings = siblingsOf(slug);

  return (
    <>
      <div className="plp__head">
        <nav className="breadcrumb">
          <Link href="/">Accueil</Link>
          {trail.map((t, i) => <span key={i}> / {t}</span>)}
        </nav>
        <h1>{title}</h1>
        <p>{items.length} produits</p>
      </div>
      <div className="plp__toolbar">
        <div className="chips">
          {siblings.map((l) => (
            <Link key={l.slug} href={`/categorie/${l.slug}`} className={slug === l.slug ? "chip chip--on" : "chip"}>{l.label}</Link>
          ))}
        </div>
        <div className="plp__sort">
          <span>Filtrer</span>
          <span>Trier</span>
        </div>
      </div>
      {items.length ? (
        <div className="grid grid--4">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : (
        <p className="plp__empty">Page éditoriale : pas de produits dans cette rubrique pour le moment.</p>
      )}
    </>
  );
}

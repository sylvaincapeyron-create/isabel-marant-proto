import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { categories, getCategory, getProductsByCategory } from "@/lib/products";

export function generateStaticParams() {
  return [{ slug: "tout" }, ...categories.map((c) => ({ slug: c.slug }))];
}

// PLP : en-tête, filtres (non fonctionnels pour l'instant), grille produits.
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = slug === "tout" ? { slug, name: "Tout voir" } : getCategory(slug);
  if (!category) notFound();
  const items = getProductsByCategory(slug);

  return (
    <>
      <div className="plp__head">
        <nav className="breadcrumb"><Link href="/">Accueil</Link> / {category.name}</nav>
        <h1>{category.name}</h1>
        <p>{items.length} produits</p>
      </div>
      <div className="plp__toolbar">
        <div className="chips">
          <Link href="/categorie/tout" className={slug === "tout" ? "chip chip--on" : "chip"}>Tout</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/categorie/${c.slug}`} className={slug === c.slug ? "chip chip--on" : "chip"}>{c.name}</Link>
          ))}
        </div>
        <div className="plp__sort">
          <span>Filtrer</span>
          <span>Trier</span>
        </div>
      </div>
      <div className="grid grid--4">
        {items.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </>
  );
}

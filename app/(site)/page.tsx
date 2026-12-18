import Link from "next/link";
import { Placeholder } from "@/components/Placeholder";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

// HP : squelette neutre (hero, catégories, sélection produits, bloc éditorial).
export default function HomePage() {
  const selection = products.filter((p) => p.isNew).slice(0, 8);
  return (
    <>
      <section className="hero">
        <Placeholder label="Visuel hero" ratio="16 / 7" />
        <div className="hero__text">
          <h1>Titre de campagne</h1>
          <Link href="/categorie/tout" className="button">Découvrir</Link>
        </div>
      </section>

      <section className="section">
        <h2>Catégories</h2>
        <div className="grid grid--3">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categorie/${c.slug}`} className="tile">
              <Placeholder ratio="4 / 5" />
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Nouveautés</h2>
        <div className="grid grid--4">
          {selection.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section className="section editorial">
        <Placeholder label="Visuel éditorial" ratio="1 / 1" />
        <div>
          <h2>Bloc éditorial</h2>
          <p>Texte factice pour un récit de collection ou un contenu de marque.</p>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/Placeholder";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice, getCategory, getProduct, getProductsByCategory, products } from "@/lib/products";

// Plus de 1 000 fiches : générées à la demande puis mises en cache, plutôt qu'au build.
export function generateStaticParams() {
  return products.slice(0, 50).map((p) => ({ slug: p.slug }));
}

// PDP : galerie, infos, sélecteurs couleur / taille, ajout panier, détails, produits liés.
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category) ?? { slug: "tout", name: "Tout voir" };
  const related = getProductsByCategory(product.category).filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <>
      <nav className="breadcrumb">
        <Link href="/">Accueil</Link> / <Link href={`/categorie/${category.slug}`}>{category.name}</Link> / {product.name}
      </nav>
      <div className="pdp">
        <div className="pdp__gallery">
          {Array.from({ length: product.images }, (_, i) => (
            <Placeholder key={i} label={`Visuel ${i + 1}`} />
          ))}
        </div>
        <div className="pdp__info">
          <h1>{product.name}</h1>
          <p className="pdp__price">{formatPrice(product.price)}</p>
          <div className="pdp__block">
            <p>Couleur</p>
            <div className="chips">{product.colors.map((c) => <span key={c} className="chip">{c}</span>)}</div>
          </div>
          <div className="pdp__block">
            <p>Taille</p>
            <div className="chips">{product.sizes.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
          <button type="button" className="button button--full">Ajouter au panier</button>
          <p>{product.description}</p>
          <details open>
            <summary>Détails</summary>
            <ul>{product.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </details>
          <details>
            <summary>Livraison et retours</summary>
            <p>Texte factice.</p>
          </details>
        </div>
      </div>
      <section className="section">
        <h2>Vous aimerez aussi</h2>
        <div className="grid grid--4">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
    </>
  );
}

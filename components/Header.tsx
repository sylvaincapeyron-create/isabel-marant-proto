import Link from "next/link";
import { categories } from "@/lib/products";

export function Header() {
  return (
    <header className="header">
      <Link href="/" className="header__brand">MARQUE</Link>
      <nav className="header__nav">
        {categories.map((c) => (
          <Link key={c.slug} href={`/categorie/${c.slug}`}>{c.name}</Link>
        ))}
      </nav>
      <div className="header__actions">
        <span>Recherche</span>
        <span>Compte</span>
        <span>Panier (0)</span>
      </div>
    </header>
  );
}

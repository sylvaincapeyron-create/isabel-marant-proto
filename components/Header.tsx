import Link from "next/link";
import { NavPanel } from "./NavPanel";

export function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <NavPanel />
      </div>
      <Link href="/" className="header__brand">MARQUE</Link>
      <div className="header__actions">
        <span>Recherche</span>
        <span>Compte</span>
        <span>Panier (0)</span>
      </div>
    </header>
  );
}

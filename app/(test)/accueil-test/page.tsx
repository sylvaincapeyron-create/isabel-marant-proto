import Image from "next/image";
import Link from "next/link";
import { DockedLogoScroll } from "@/components/DockedLogo";
import { NavPanel } from "@/components/NavPanel";
import "./accueil-test.css";

export const metadata = { title: "Accueil (test)" };

// Page d'accueil de test d'après la maquette Figma (IM — Design System).
const heroes = [
  { src: "/hp-test/cc5ff703a15cad34.webp", position: "center 0%", title: "Tenues de soirée", href: "/categorie/femme-tenues-de-soiree" },
  { src: "/hp-test/c2f804014de82831.webp", position: "center 0%", title: "Tenues de soirée", href: "/categorie/femme-tenues-de-soiree" },
  { src: "/hp-test/12e6393432dcd9f8.webp", position: "center 20.4%", title: "Tenues de soirée", href: "/categorie/femme-tenues-de-soiree" },
];

export default function HomeTestPage() {
  return (
    <div className="hpt">
      <header className="hpt-head">
        <NavPanel buttonClassName="hpt-menu">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hp-test/3b346da64f379bf4.svg" alt="" width={16} height={16} />
          <span>Menu</span>
        </NavPanel>
        <div className="hpt-head__right">
          <span>Login</span>
          <span>Cart</span>
        </div>
      </header>

      <main>
        {heroes.map((h, i) => (
          <section key={i} className="hpt-section">
            <div className="hpt-hero">
              <Image src={h.src} alt="" fill unoptimized priority={i === 0} style={{ objectFit: "cover", objectPosition: h.position }} />
              {/* Logo fixe, découpé par le hero (clip-path) : visible seulement par-dessus les visuels. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hp-test/logo-isabel-marant-noir.svg" alt={i === 0 ? "Isabel Marant" : ""} className="hpt-logo" />
            </div>
            <div className="hpt-title">
              <p className="hpt-title__name">{h.title}</p>
              <Link href={h.href} className="hpt-title__link">Découvrir</Link>
            </div>
          </section>
        ))}
      </main>

      <DockedLogoScroll />
    </div>
  );
}

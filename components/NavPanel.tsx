"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { navigation } from "@/lib/navigation";

/** Bouton MENU + panneau de navigation à gauche ; le 2e niveau s'ouvre dans un panneau supplémentaire. */
export function NavPanel({ buttonClassName = "menu-button", children }: { buttonClassName?: string; children?: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const pathname = usePathname();
  const current = navigation.find((s) => s.slug === section);

  // Ferme le panneau à chaque changement de page.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) setSection(null);
  }, [open]);

  // Échap pour fermer, scroll de la page bloqué quand le panneau est ouvert.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className={buttonClassName} aria-expanded={open} aria-controls="nav-panel" onClick={() => setOpen(true)} aria-label="Ouvrir le menu">
        {children ?? (
          <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden focusable="false">
            <rect y="0" width="20" height="1.5" fill="currentColor" />
            <rect y="6.25" width="20" height="1.5" fill="currentColor" />
            <rect y="12.5" width="20" height="1.5" fill="currentColor" />
          </svg>
        )}
      </button>
      {/* Panneaux rendus dans <body> : ils ne subissent pas les effets du header (mix-blend-mode, etc.). */}
      {mounted &&
        createPortal(
          <>
      <div className={open ? "nav-overlay nav-overlay--open" : "nav-overlay"} onClick={() => setOpen(false)} aria-hidden />
      <aside id="nav-panel" className={open ? "nav-panel nav-panel--open" : "nav-panel"} aria-hidden={!open} inert={!open}>
        <div className="nav-panel__head">
          <button type="button" className="nav-panel__close" onClick={() => setOpen(false)}>Fermer</button>
        </div>
        <nav>
          <ul className="nav-panel__sections">
            {navigation.map((s) => (
              <li key={s.slug}>
                <button
                  type="button"
                  className={section === s.slug ? "nav-panel__section nav-panel__section--on" : "nav-panel__section"}
                  aria-expanded={section === s.slug}
                  aria-controls="nav-subpanel"
                  onClick={() => setSection(section === s.slug ? null : s.slug)}
                >
                  <span>{s.label}</span>
                  <span aria-hidden>→</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Deuxième niveau : panneau supplémentaire à droite du premier (par-dessus sur mobile). */}
      <aside
        id="nav-subpanel"
        className={open && current ? "nav-subpanel nav-subpanel--open" : "nav-subpanel"}
        aria-hidden={!(open && current)}
        inert={!(open && current)}
      >
        {current && (
          <>
            <div className="nav-panel__head">
              <button type="button" className="nav-panel__close" onClick={() => setSection(null)}>← Retour</button>
            </div>
            <p className="nav-subpanel__title">{current.label}</p>
            <div className="nav-panel__groups">
              {current.groups.map((g, gi) => (
                <div key={gi} className="nav-panel__group">
                  {g.title && <p className="nav-panel__group-title">{g.title}</p>}
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.slug}>
                        <Link href={`/categorie/${l.slug}`}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>
          </>,
          document.body,
        )}
    </>
  );
}

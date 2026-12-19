"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/navigation";

/** Bouton MENU + panneau de navigation à gauche (sections dépliables). */
export function NavPanel() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const pathname = usePathname();

  // Ferme le panneau à chaque changement de page.
  useEffect(() => setOpen(false), [pathname]);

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
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="nav-panel" onClick={() => setOpen(true)}>
        Menu
      </button>
      <div className={open ? "nav-overlay nav-overlay--open" : "nav-overlay"} onClick={() => setOpen(false)} aria-hidden />
      <aside id="nav-panel" className={open ? "nav-panel nav-panel--open" : "nav-panel"} aria-hidden={!open} inert={!open}>
        <div className="nav-panel__head">
          <button type="button" className="nav-panel__close" onClick={() => setOpen(false)}>Fermer</button>
        </div>
        <nav>
          <ul className="nav-panel__sections">
            {navigation.map((s) => {
              const expanded = section === s.slug;
              return (
                <li key={s.slug}>
                  <button
                    type="button"
                    className="nav-panel__section"
                    aria-expanded={expanded}
                    onClick={() => setSection(expanded ? null : s.slug)}
                  >
                    <span>{s.label}</span>
                    <span aria-hidden>{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded && (
                    <div className="nav-panel__groups">
                      {s.groups.map((g, gi) => (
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
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

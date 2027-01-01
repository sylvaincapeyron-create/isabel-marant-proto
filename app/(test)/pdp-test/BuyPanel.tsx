"use client";

import { useEffect, useState } from "react";

/** Nom, prix, description, taille et CTA : bloc collé en bas de l'écran pendant tout le défilement des visuels. */
export function BuyPanel({ name, price, description, sizes }: { name: string; price: string; description: string; sizes: string[] }) {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="pdt-buy" aria-label={name}>
      {/* Trois couches superposées pour un texte noir ou blanc selon le visuel (voir pdp-test.css). Seule la dernière est active. */}
      {[1, 2, 3].map((layer) => {
        const live = layer === 3;
        const Title = live ? "h1" : "p";
        return (
          <div key={layer} className={`pdt-buy__info pdt-ink pdt-ink--${layer}`} aria-hidden={!live} inert={!live}>
            <div className="pdt-buy__head">
              <Title className="pdt-buy__name">{name}</Title>
              <p className="pdt-buy__price">{price}</p>
            </div>
            <p className="pdt-buy__desc">{description}</p>
            <div id={live ? "pdt-sizes" : undefined} className={open ? "pdt-sizes pdt-sizes--open" : "pdt-sizes"} inert={!open}>
              <div className="pdt-sizes__clip">
                <div className="pdt-sizes__list">
                  {sizes.map((s) => (
                    <button key={s} type="button" className="pdt-size" aria-pressed={size === s}
                      onClick={() => { setSize(s); setOpen(false); }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <div className="pdt-buy__actions">
        <button type="button" className="pdt-cta" aria-expanded={open} aria-controls="pdt-sizes" onClick={() => setOpen(!open)}>
          {size ? `Size ${size}` : "Select size"}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pdp-test/chevron.svg" alt="" width={12} height={12} className="pdt-cta__chevron" />
        </button>
        {/* Sans taille choisie, le CTA ouvre le choix de taille. */}
        <button type="button" className="pdt-cta pdt-cta--primary" onClick={() => (size ? setAdded(true) : setOpen(true))}>
          <span aria-live="polite">{added ? "Added" : "Add to cart"}</span>
        </button>
      </div>
    </section>
  );
}

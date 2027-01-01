"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { flushSync } from "react-dom";

type Product = {
  name: string;
  price: string;
  description: string;
  color: string;
  sizes: string[];
  soldOut: string[];
  visuals: { src: string; alt: string }[];
  split: boolean;
};

const INK = [1, 2];

function Details({ description, color }: Pick<Product, "description" | "color">) {
  return (
    <>
      <p className="pdz-desc">{description}</p>
      <div className="pdz-color">
        <p><span>Color :</span> {color}</p>
        {/* Vignettes des autres coloris : aplats gris, comme dans la maquette. */}
        <div className="pdz-color__list" aria-hidden><i /><i /><i /></div>
      </div>
    </>
  );
}

/** Galerie à 50 % + buybox complète ; au clic sur un visuel, galerie à 100 % + buybox réduite (et inversement). */
export function ProductZoom({ name, price, description, color, sizes, soldOut, visuals, split }: Product) {
  const gallery = useRef<HTMLDivElement>(null);
  const cursors = useRef<(HTMLDivElement | null)[]>([]);
  const animation = useRef<Animation | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  /** Change d'état en gardant à la même hauteur d'écran le point situé à `y`. */
  const toggle = useCallback((y: number) => {
    const el = gallery.current;
    // Sur mobile, les visuels occupent déjà toute la largeur.
    if (!el || window.matchMedia("(max-width: 767px)").matches) return;
    // Visuel de référence : celui qui est sous `y` (l'espace de 4px entre visuels, lui, ne change pas d'échelle).
    const items = [...el.querySelectorAll<HTMLElement>(".pdz-visual")];
    const target = items.find((v) => v.getBoundingClientRect().bottom > y) ?? items[items.length - 1];
    const before = target.getBoundingClientRect();
    animation.current?.cancel();
    flushSync(() => { setZoomed((z) => !z); setOpen(false); });
    const after = target.getBoundingClientRect();
    const ratio = after.width / before.width;
    window.scrollTo({ top: window.scrollY + after.top + (y - before.top) * ratio - y, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // La mise en page est déjà finale : on n'anime qu'un transform, depuis l'ancienne taille et l'ancienne position.
    const top = el.getBoundingClientRect().top;
    const shift = before.top - top - (target.getBoundingClientRect().top - top) / ratio;
    animation.current = el.animate(
      [{ transform: `translateY(${shift}px) scale(${1 / ratio})` }, { transform: "none" }],
      { duration: 700, easing: "cubic-bezier(.7,0,.2,1)" },
    );
  }, []);

  useEffect(() => {
    if (!open && !zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector(".nav-panel--open")) return;
      if (open) setOpen(false);
      else toggle(window.innerHeight / 2);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, zoomed, toggle]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(t);
  }, [added]);

  const moveCursor = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cursors.current.forEach((c) => { if (c) c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; });
    setHover(true);
  };

  return (
    <main className={zoomed ? "pdz-main pdz-main--zoomed" : "pdz-main"}>
      <div ref={gallery} className="pdz-gallery" onPointerMove={moveCursor} onPointerLeave={() => setHover(false)}>
        {visuals.map((v, i) => (
          <Fragment key={v.src}>
            {/* Au clavier (detail = 0), le zoom se centre sur le milieu de l'écran. */}
            <button type="button" className="pdz-visual" aria-label={`${name}, ${v.alt}`} aria-pressed={zoomed}
              onClick={(e) => toggle(e.detail ? e.clientY : window.innerHeight / 2)}>
              <Image src={v.src} alt="" fill unoptimized priority={i < 2} style={{ objectFit: "cover" }} />
            </button>
            {/* Mobile : description et coloris dans la page, sous le premier visuel. */}
            {i === 0 && <div className="pdz-inline"><Details description={description} color={color} /></div>}
          </Fragment>
        ))}
      </div>

      <div className="pdz-bar" aria-hidden />
      {/* Nom en deux couches (noir ou blanc selon le visuel), puis le bloc actif. Toutes ont la même structure. */}
      {[...INK, 0].map((layer) => {
        const live = layer === 0;
        const Title = live ? "h1" : "p";
        return (
          <section key={layer} className={`pdz-buy ${live ? "pdz-buy--live" : `pdz-buy--ink pdz-ink pdz-ink--${layer}`}`}
            aria-label={live ? name : undefined} aria-hidden={!live} inert={!live}>
            <div className="pdz-buy__head">
              <Title className="pdz-buy__name">{name}</Title>
            </div>
            <div className="pdz-fold pdz-fold--details">
              <div><Details description={description} color={color} /></div>
            </div>
            {/* Menu de tailles : s'ouvre vers le haut, la buybox étant ancrée en bas. */}
            <div className={open ? "pdz-drop pdz-drop--open" : "pdz-drop"}>
              <button type="button" className="pdz-drop__toggle" aria-expanded={open} aria-controls="pdz-sizes" onClick={() => setOpen(!open)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pdp-50-50/chevron.svg" alt="" width={12} height={12} />
                <span>{open ? "Select size" : size ? `Size ${size}` : "Size"}</span>
              </button>
              <span className="pdz-drop__guide">Size guide</span>
              <div id={live ? "pdz-sizes" : undefined} className={open ? "pdz-fold pdz-fold--open" : "pdz-fold"}>
                <div>
                  <div className="pdz-sizes">
                    {sizes.map((s) => (
                      <button key={s} type="button" className="pdz-size" disabled={soldOut.includes(s)} aria-pressed={size === s}
                        onClick={() => { setSize(s); setOpen(false); }}>{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Sans taille choisie, le CTA ouvre le choix de taille. */}
            <button type="button" className="pdz-cta" onClick={() => (size ? setAdded(true) : setOpen(true))}>
              <span aria-live="polite">{added ? "Added" : "Add to cart"}</span>
              <span>{price}</span>
            </button>
          </section>
        );
      })}

      {/* Version `split` : nom en grand, en bas à gauche, affichés seulement en 100 %. */}
      {split && INK.map((layer) => (
        <div key={layer} className={`pdz-title pdz-ink pdz-ink--${layer}`} aria-hidden>
          <p className="pdz-title__name">{name}</p>
        </div>
      ))}

      {/* Curseur « + » (agrandir) ou « − » (réduire). */}
      {INK.map((layer, i) => (
        <div key={layer} ref={(el) => { cursors.current[i] = el; }} aria-hidden
          className={`pdz-cursor pdz-ink pdz-ink--${layer}${hover ? " pdz-cursor--on" : ""}`} />
      ))}
    </main>
  );
}

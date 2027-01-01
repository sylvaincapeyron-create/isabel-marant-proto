"use client";

import { useEffect, useState, type RefObject } from "react";
import type { TestProduct } from "./products";

/** Repère de lecture : avance du haut vers le bas de l'écran avec le défilement, pour que la première
    et la dernière image soient toujours atteintes, même quand plusieurs visuels tiennent dans l'écran. */
function measure(gallery: HTMLElement) {
  const height = document.documentElement.scrollHeight;
  const max = Math.max(1, height - window.innerHeight);
  const items = [...gallery.querySelectorAll<HTMLElement>(".pdz-visual")].map((el) => ({ top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight }));
  return { height, max, items };
}

/** Miniatures empilées en bas à gauche : indiquent le visuel en cours ; au clic, défilement jusqu'au visuel. */
export function Thumbnails({ gallery, visuals }: { gallery: RefObject<HTMLDivElement | null>; visuals: TestProduct["visuals"] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = gallery.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { height, max, items } = measure(el);
      const line = (Math.min(Math.max(window.scrollY, 0), max) / max) * height;
      const index = items.findIndex((item) => item.bottom >= line);
      setActive(index < 0 ? items.length - 1 : index);
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    // La taille de la galerie change aussi au zoom et au redimensionnement.
    const observer = new ResizeObserver(request);
    observer.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", request); cancelAnimationFrame(frame); };
  }, [gallery]);

  const goTo = (index: number) => {
    if (!gallery.current) return;
    const { height, max, items } = measure(gallery.current);
    const { top, bottom } = items[index];
    // Haut du visuel en haut de l'écran, sans dépasser le point où le visuel suivant deviendrait actif.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.min(top, (bottom / height) * max - 1), behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <nav className="pdz-thumbs" aria-label="Product images">
      {visuals.map((v, i) => (
        <button key={v.src} type="button" aria-label={v.alt} aria-current={i === active} onClick={() => goTo(i)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.thumb} alt="" width={192} height={256} />
        </button>
      ))}
    </nav>
  );
}

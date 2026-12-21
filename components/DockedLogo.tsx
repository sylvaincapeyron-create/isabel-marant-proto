"use client";

import { useEffect, useRef, useState } from "react";

/** Logo docké en bas au centre, immobile : reste quand on scrolle vers le bas, disparaît (fondu) quand on scrolle vers le haut, revient en haut de page. */
export function DockedLogo({ src, alt }: { src: string; alt: string }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) < 4) return; // ignore les micro-mouvements
      setHidden(delta < 0 && y > 0);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={hidden ? "hpt-logo hpt-logo--hidden" : "hpt-logo"} />
  );
}

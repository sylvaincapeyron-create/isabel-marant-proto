"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Header fixe : sort de l'écran au scroll vers le bas, revient au scroll vers le haut. */
export function ScrollHeader({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Position bornée à la page : le rebond de Safari ne compte pas comme un changement de sens.
    const position = () => Math.min(Math.max(window.scrollY, 0), document.documentElement.scrollHeight - window.innerHeight);
    let last = position();
    const onScroll = () => {
      const y = position();
      if (y > 0 && Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 0);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <header className={hidden ? "pdt-head pdt-head--hidden" : "pdt-head"}>{children}</header>;
}

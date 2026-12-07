"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Monte `children` seulement quand le bloc approche du viewport.
 *
 * Sert à sortir du chargement initial le JS d'animation d'une section basse
 * (ex. la séquence « rapport envoyé » de l'estimation, qui tire framer-motion).
 * Le placeholder garde la hauteur pour éviter tout décalage de mise en page.
 * Ajouté le 2026-12-07 (performance mobile de l'accueil).
 */
export function WhenVisible({
  children,
  minHeight,
  rootMargin = "600px 0px",
}: {
  children: ReactNode;
  minHeight: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setShow(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show ? children : null}
    </div>
  );
}

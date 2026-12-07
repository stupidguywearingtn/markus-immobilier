"use client";

import { useEffect } from "react";

/**
 * Défilement adouci (Lenis) — chargé APRÈS le rendu, jamais sur écran tactile.
 *
 * PERFORMANCE (2026-12-07) : Lenis était importé dans le bundle initial de
 * toutes les pages et faisait tourner une boucle requestAnimationFrame
 * permanente, y compris sur mobile où il n'adoucit rien (smoothWheel = molette
 * seulement). Désormais :
 *   - écran tactile (pointer: coarse) ou prefers-reduced-motion → pas de Lenis ;
 *   - sinon, la librairie est importée quand le navigateur est inactif (ou à la
 *     première molette), hors du chemin critique du chargement.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let cancelled = false;
    let rafId = 0;
    let destroy: (() => void) | undefined;
    let idleId: number | undefined;
    let timerId: number | undefined;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const start = () => {
      window.removeEventListener("wheel", start);
      if (destroy || cancelled) return;
      destroy = () => {}; // verrou : un seul import
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        destroy = () => {
          cancelAnimationFrame(rafId);
          lenis.destroy();
        };
      });
    };

    window.addEventListener("wheel", start, { once: true, passive: true });
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(start, { timeout: 3000 });
    else timerId = window.setTimeout(start, 1500);

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", start);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      destroy?.();
    };
  }, []);

  return <>{children}</>;
}

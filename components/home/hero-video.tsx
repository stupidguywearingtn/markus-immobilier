"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vidéo de fond du hero — responsive desktop/mobile.
 *
 * /public/videos :
 *   hero-desktop.mp4   (16:9, ≥ 768px)
 *   hero-mobile.mp4    (9:16, < 768px)
 *   hero-poster.jpg    (frame statique pendant le chargement / fallback)
 *
 * Si la vidéo échoue (404, codec, autoplay bloqué) → onError remonte au parent
 * qui masque la balise et laisse apparaître le dégradé ken-burns.
 *
 * Respecte prefers-reduced-motion : pause si l'utilisateur le demande
 * (design-system §6).
 *
 * PERFORMANCE (2026-12-07) — Lighthouse mobile mesurait 2,6 Mo de vidéo
 * téléchargés pendant le chargement de la page. Désormais :
 *   1. l'affiche (hero-poster.webp / hero-poster-mobile.webp, 22 à 75 Ko) est
 *      rendue côté serveur et s'affiche dès le premier rendu ;
 *   2. la balise <video> n'est montée qu'à la PREMIÈRE INTERACTION (toucher,
 *      clic, molette, défilement, clavier) ; sur ordinateur, aussi quand le
 *      navigateur est inactif après le chargement complet de la page ;
 *   3. jamais de vidéo si « économiseur de données » / réseau 2G, ni si
 *      prefers-reduced-motion : l'affiche reste seule ;
 *   4. la vidéo apparaît en fondu par-dessus l'affiche quand elle joue.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [reduce, setReduce] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  // La vidéo n'est montée qu'après interaction ou inactivité (voir en-tête).
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    if (
      nav.connection?.saveData ||
      /(^|-)2g$/.test(nav.connection?.effectiveType ?? "")
    ) {
      return; // affiche seule
    }
    const mobile = window.matchMedia("(max-width: 767.98px)").matches;
    let done = false;
    let idleId: number | undefined;
    let timerId: number | undefined;
    const events = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"] as const;
    const arm = () => {
      if (done) return;
      done = true;
      setArmed(true);
      cleanup();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const onIdle = () => {
      timerId = window.setTimeout(arm, 0);
    };
    const afterLoad = () => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(onIdle, { timeout: 4000 });
      else timerId = window.setTimeout(onIdle, 1500);
    };
    function cleanup() {
      events.forEach((e) => window.removeEventListener(e, arm));
      window.removeEventListener("load", afterLoad);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    }
    events.forEach((e) => window.addEventListener(e, arm, { once: true, passive: true }));
    // Mobile : interaction seulement (2,6 Mo + décodage vidéo pendant le
    // chargement faisaient exploser le temps de blocage mesuré).
    // Ordinateur : aussi après chargement + inactivité.
    if (!mobile) {
      if (document.readyState === "complete") afterLoad();
      else window.addEventListener("load", afterLoad, { once: true });
    }
    return cleanup;
  }, []);

  // Choix du fichier selon la largeur écran (mobile-first : < 768px = portrait)
  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 767.98px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // ?v= sert de cache-buster : à bumper à chaque nouvelle génération vidéo
    const v = "4";
    const apply = () => {
      setSrc(
        mqMobile.matches
          ? `/videos/hero-mobile.mp4?v=${v}`
          : `/videos/hero-desktop.mp4?v=${v}`,
      );
      setReduce(mqReduce.matches);
    };
    apply();

    mqMobile.addEventListener("change", apply);
    mqReduce.addEventListener("change", apply);
    return () => {
      mqMobile.removeEventListener("change", apply);
      mqReduce.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Safari : la prop JSX `muted` n'est pas fiablement appliquée au DOM par
    // React → l'autoplay est bloqué (NotAllowedError) et la vidéo disparaît.
    // On force la propriété impérativement AVANT play().
    v.muted = true;
    v.defaultMuted = true;
    // playsInline impératif aussi (iOS Safari l'exige pour ne pas passer en
    // plein écran / bloquer l'autoplay).
    v.setAttribute("playsinline", "");

    if (reduce) {
      v.pause();
      return;
    }

    const tryPlay = () => v.play().catch(() => { /* on réessaie au canplay */ });
    tryPlay();
    // Filet : si la 1re tentative échoue (vidéo pas encore prête sur Safari),
    // on retente quand le navigateur signale qu'il peut lire.
    v.addEventListener("canplay", tryPlay, { once: true });

    // Fallback gradient UNIQUEMENT sur vraie erreur média (codec/réseau),
    // pas sur un simple rejet d'autoplay.
    const onMediaError = () => {
      if (v.error) setFailed(true);
    };
    v.addEventListener("error", onMediaError, true);

    // Safari en mode économie d'énergie (Mac portable sur batterie) bloque
    // parfois l'autoplay même muet, sans jamais lever d'erreur média : la
    // vidéo reste juste en pause. Si elle n'a toujours pas démarré après un
    // court délai, on propose un bouton de lecture manuel plutôt que de
    // laisser l'utilisateur face à une image figée sans recours.
    const checkStalled = window.setTimeout(() => {
      if (v.paused) setNeedsTap(true);
    }, 1200);

    const onPlaying = () => {
      setNeedsTap(false);
      setPlaying(true);
    };
    v.addEventListener("playing", onPlaying);

    return () => {
      v.removeEventListener("canplay", tryPlay);
      v.removeEventListener("error", onMediaError, true);
      v.removeEventListener("playing", onPlaying);
      window.clearTimeout(checkStalled);
    };
  }, [reduce, src, armed]);

  const handleTapPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play()
      .then(() => setNeedsTap(false))
      .catch(() => { /* toujours bloqué : on garde le bouton visible */ });
  };

  // Affiche : rendue dès le serveur, reste dessous si la vidéo échoue.
  const poster = (
    <picture>
      <source media="(max-width: 767.98px)" srcSet="/videos/hero-poster-mobile.webp" type="image/webp" />
      <source srcSet="/videos/hero-poster.webp" type="image/webp" />
      <img
        src="/videos/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="z-[1]"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
    </picture>
  );

  if (failed || !src || reduce || !armed) return poster;

  return (
    <>
      {poster}
      <video
        key={src}
        ref={videoRef}
        className="z-[1]"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          opacity: playing ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        // Pas de onError → setFailed ici : Safari émet parfois un error transitoire
        // sur <video> (pas sur <source>) ; on ne veut pas masquer définitivement.
        aria-hidden="true"
      >
        <source src={src} type="video/mp4" />
      </video>

      {needsTap && !reduce && (
        <button
          type="button"
          onClick={handleTapPlay}
          aria-label="Lancer la vidéo"
          className="absolute z-[4] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-blanc/70 bg-anthracite/40 backdrop-blur-md text-blanc grid place-items-center transition hover:bg-anthracite/60 hover:scale-105"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}
    </>
  );
}

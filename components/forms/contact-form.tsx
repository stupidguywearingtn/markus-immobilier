"use client";

import dynamic from "next/dynamic";

/**
 * Point d'entrée du formulaire de contact — chargé à la demande.
 *
 * PERFORMANCE (2026-12-07) : le formulaire tire zod + react-hook-form (~95 Ko
 * compressés). Importé statiquement par la section « Formulaire de contact »
 * de l'éditeur de pages, il était embarqué dans le JS de TOUTES les pages
 * servies par l'éditeur, accueil compris, même sans formulaire affiché.
 * L'import dynamique ne le charge que là où il est rendu. Le rendu serveur
 * (ssr) est conservé : le HTML de /contact est inchangé.
 * Le formulaire lui-même vit dans ./contact-form-impl.tsx.
 */
export const ContactForm = dynamic(
  () => import("./contact-form-impl").then((m) => m.ContactForm),
  { ssr: true },
);

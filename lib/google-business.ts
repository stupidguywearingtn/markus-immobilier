/**
 * FICHE GOOGLE BUSINESS PROFILE de l'agence — source unique des deux liens.
 *
 * Fiche « Markus Immobilier - Agence immobilière à Villeurbanne »,
 * 87 Rue Edouard Vaillant, 69100 Villeurbanne (17 avis au 09/12/2026).
 * Identifiants relevés le 09/12/2026 dans la réponse de Google Maps
 * (recherche « Markus Immobilier 87 rue Édouard Vaillant Villeurbanne ») :
 *   - Place ID : ChIJcYtH5CbB9EcRn4uehth9ylI
 *   - CID      : 5965719025330588575 (= 0x52ca7dd8869e8b9f, le même lieu :
 *                le Place ID décodé contient 0x47f4c126e4478b71:0x52ca7dd8869e8b9f)
 *
 * Utilisés par : `sameAs` + `hasMap` du JSON-LD (app/layout.tsx) et le pied de
 * page (adresse cliquable + bouton « Laisser un avis Google »).
 * Si la fiche est recréée un jour, ces deux valeurs changent : les relever à
 * nouveau, ne jamais les deviner.
 */
export const GOOGLE_PLACE_ID = "ChIJcYtH5CbB9EcRn4uehth9ylI";

/** Lien stable vers la fiche (forme `?cid=`, ne dépend pas du nom affiché). */
export const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps?cid=5965719025330588575";

/** Ouvre directement la fenêtre « Écrire un avis » (connexion Google requise). */
export const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

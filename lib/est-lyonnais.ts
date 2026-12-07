/**
 * PRIX DE VENTE RÉELS — MEYZIEU ET EST LYONNAIS (DVF 2025)
 *
 * Source : « Demandes de valeurs foncières géolocalisées » (DGFiP / Etalab),
 * millésime 2025, fichiers par commune
 * https://files.data.gouv.fr/geo-dvf/latest/csv/2025/communes/69/<INSEE>.csv,
 * téléchargés le 2026-12-07.
 *
 * Recette (identique à lib/quartiers.ts, voir l'index « Techniques apprises »
 * de SEO-JOURNAL.md) : mutations de nature « Vente » comportant EXACTEMENT un
 * local Maison ou Appartement (dépendances ignorées), surface réelle bâtie
 * ≥ 10 m², 800 ≤ valeur foncière / surface ≤ 12 000 €/m², MÉDIANE.
 * Contrôle de non-régression joué le même jour, même code : Villeurbanne 2025
 * = 1 876 ventes d'appartements, 3 567 €/m², 195 000 €, 62 m² — identique aux
 * chiffres publiés de lib/quartiers.ts.
 *
 * Règle de publication : une médiane n'est publiée que sur 30 ventes ou plus
 * (Jonage, appartements = 8 ventes : non publié).
 * ⚠️ Aucun chiffre en dur dans les pages : tout passe par ce fichier.
 */

export const EST_DVF_ANNEE = 2025;
export const EST_DVF_TELECHARGE = "2026-12-07";
export const EST_DVF_SOURCE =
  "DVF géolocalisées (DGFiP / Etalab), ventes 2025, fichiers communaux téléchargés le 7 décembre 2026";
export const SEUIL_PUBLICATION = 30;

export type Mediane = { n: number; m2: number; prix: number; surface: number };

export type CommuneEst = {
  insee: string;
  nom: string;
  /** Mot à chercher dans le titre d'un bien vendu (galerie). */
  cle: string;
  appartements: Mediane;
  maisons: Mediane;
};

export const COMMUNES_EST: CommuneEst[] = [
  {
    insee: "69282",
    nom: "Meyzieu",
    cle: "Meyzieu",
    appartements: { n: 159, m2: 3333, prix: 200000, surface: 63 },
    maisons: { n: 160, m2: 3755, prix: 339500, surface: 91 },
  },
  {
    insee: "69275",
    nom: "Décines-Charpieu",
    cle: "Décines",
    appartements: { n: 215, m2: 3125, prix: 185000, surface: 64 },
    maisons: { n: 65, m2: 3793, prix: 350000, surface: 96 },
  },
  {
    insee: "69279",
    nom: "Jonage",
    cle: "Jonage",
    appartements: { n: 8, m2: 4357, prix: 228000, surface: 57.5 },
    maisons: { n: 33, m2: 3774, prix: 359000, surface: 92 },
  },
  {
    insee: "69029",
    nom: "Bron",
    cle: "Bron",
    appartements: { n: 357, m2: 2788, prix: 171500, surface: 65 },
    maisons: { n: 68, m2: 4271, prix: 423150, surface: 99.5 },
  },
  {
    insee: "69256",
    nom: "Vaulx-en-Velin",
    cle: "Vaulx",
    appartements: { n: 236, m2: 2824, prix: 148400, surface: 63 },
    maisons: { n: 59, m2: 3110, prix: 305000, surface: 95 },
  },
];

/** Référence : Villeurbanne, même recette, même jour (= lib/quartiers.ts). */
export const VILLEURBANNE_REF = {
  appartements: { n: 1876, m2: 3567, prix: 195000, surface: 62 },
  maisons: { n: 85, m2: 4186, prix: 372300, surface: 87 },
};

/** Meyzieu par typologie — les types de biens que l'agence y a vendus. */
export const MEYZIEU_TYPOLOGIES: { label: string; med: Mediane }[] = [
  { label: "Appartement 2 pièces", med: { n: 44, m2: 3622, prix: 162750, surface: 44.5 } },
  { label: "Appartement 3 pièces", med: { n: 69, m2: 3333, prix: 220000, surface: 65 } },
  { label: "Appartement 4 pièces", med: { n: 33, m2: 2838, prix: 229000, surface: 81 } },
  { label: "Maison 5 pièces", med: { n: 64, m2: 3633, prix: 345500, surface: 94 } },
];

export const MEYZIEU = COMMUNES_EST[0];

export const publiable = (m: Mediane) => m.n >= SEUIL_PUBLICATION;

/** Écart en % arrondi au dixième. */
export const ecart = (a: number, ref: number) =>
  Math.round((a / ref - 1) * 1000) / 10;

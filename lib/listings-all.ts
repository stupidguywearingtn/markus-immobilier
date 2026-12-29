import {
  LISTINGS,
  CONTACT_TONY,
  type Listing,
  type ListingType,
  type ListingTransaction,
  type DpeLettre,
} from "@/lib/listings";
import { serverSupabase } from "@/lib/supabase/server";
import { SITE_ID } from "@/lib/backoffice/config";
import {
  IMPORT_FLAG_SECTION,
  IMPORT_FLAG_FIELD,
} from "@/lib/listings-import-flag";

/**
 * Annonces du site : la base Supabase (back-office) est la SOURCE DE VÉRITÉ.
 *
 * Les biens historiques de `lib/listings.ts` ont été importés dans la base
 * (automatique à l'ouverture de /admin/annonces) pour que Tony puisse les
 * modifier, dépublier ou supprimer comme les autres. Depuis :
 *   - une ligne en base avec le même slug qu'un bien statique ÉCRASE les champs
 *     éditables (titre, prix, photos…) ; les champs riches que le formulaire ne
 *     gère pas (composition, avant/après, mention de prix…) restent repris du
 *     fichier statique ;
 *   - un bien statique dépublié ou supprimé dans le back-office disparaît du site.
 * Filet de sécurité : si Supabase est injoignable, ou tant que l'import n'a pas
 * eu lieu, les biens statiques s'affichent comme avant.
 */

type DbPhoto = { url: string; alt: string; isProjection?: boolean };

type DbListingRow = {
  id: string;
  slug: string;
  status: string;
  titre: string;
  type: string;
  transaction: string;
  prix: number;
  prix_suffixe: string | null;
  adresse: string | null;
  quartier: string | null;
  ville: string;
  code_postal: string;
  surface: number | null;
  pieces: number | null;
  dpe: string | null;
  ges: string | null;
  description: string;
  atouts: string[] | null;
  photos: DbPhoto[] | null;
  mise_en_avant: boolean;
  created_at: string;
  published_at: string | null;
};

/** Colonnes lues pour l'affichage public. */
const DB_COLS =
  "id, slug, status, titre, type, transaction, prix, prix_suffixe, adresse, quartier, ville, code_postal, surface, pieces, dpe, ges, description, atouts, photos, mise_en_avant, created_at, published_at";

function rowToListing(r: DbListingRow): Listing {
  const photos = (Array.isArray(r.photos) ? r.photos : [])
    .filter((p) => p && typeof p.url === "string" && p.url)
    .map((p) => ({
      src: p.url,
      alt: p.alt || `${r.titre} — ${r.ville}`,
      ...(p.isProjection ? { isProjection: true } : {}),
    }));

  return {
    id: r.id,
    slug: r.slug,
    titre: r.titre,
    type: r.type as ListingType,
    transaction: r.transaction as ListingTransaction,
    statut: "disponible",
    prix: r.prix,
    prixSuffixe: r.prix_suffixe ?? undefined,
    adresse: r.adresse ?? "",
    quartier: r.quartier ?? "",
    ville: r.ville,
    codePostal: r.code_postal,
    surface: r.surface ?? undefined,
    pieces: r.pieces ?? undefined,
    dpe: (r.dpe as DpeLettre) ?? undefined,
    ges: (r.ges as DpeLettre) ?? undefined,
    miseEnAvant: r.mise_en_avant,
    description: r.description,
    atouts: r.atouts ?? [],
    // Pas de photo -> tableau vide (jamais un src="" qui ferait planter next/image).
    photos,
    contact: CONTACT_TONY,
    seo: {
      title: `${r.titre} | Markus Immobilier`,
      description: (r.description || "").replace(/\s+/g, " ").trim().slice(0, 160),
      h1: r.titre,
    },
    publishedAt: (r.published_at ?? r.created_at ?? new Date().toISOString()).slice(
      0,
      10,
    ),
  };
}

/**
 * Fusionne une annonce de la base avec le bien statique de même slug :
 * la base gagne sur tout ce que Tony édite, le statique fournit le reste.
 */
function mergeWithStatic(db: Listing): Listing {
  const statik = LISTINGS.find((l) => l.slug === db.slug);
  if (!statik) return db;
  // Le SEO rédigé à la main cite le titre et le prix : on ne le garde que
  // tant que Tony n'a modifié ni l'un ni l'autre (sinon il serait faux).
  const seoIntact = db.titre === statik.titre && db.prix === statik.prix;
  return {
    ...statik,
    ...db,
    id: statik.id,
    statut: statik.statut,
    publishedAt: statik.publishedAt,
    seo: seoIntact ? statik.seo : db.seo,
    // Détail loyer HC + charges : faux dès que le loyer change.
    ...(db.prix !== statik.prix
      ? { loyerHorsCharges: undefined, chargesMensuelles: undefined }
      : {}),
  };
}

type DbRead = { listings: Listing[]; ok: boolean; imported: boolean };

async function readDb(): Promise<DbRead> {
  // ISR court : une annonce publiée apparaît sous ~10 s, sans rendre les pages
  // dynamiques (l'accueil, les fiches et le sitemap restent générés statiquement).
  const supabase = serverSupabase(10);
  if (!supabase) return { listings: [], ok: false, imported: false };
  try {
    const [res, flag] = await Promise.all([
      supabase.from("listings").select(DB_COLS).eq("status", "published"),
      supabase
        .from("site_content_fields")
        .select("content_value")
        .eq("site_id", SITE_ID)
        .eq("section_key", IMPORT_FLAG_SECTION)
        .eq("field_key", IMPORT_FLAG_FIELD)
        .maybeSingle(),
    ]);
    if (res.error) {
      console.error("[listings-all] erreur lecture listings :", res.error.message);
      return { listings: [], ok: false, imported: false };
    }
    return {
      listings: ((res.data ?? []) as DbListingRow[])
        .map(rowToListing)
        .map(mergeWithStatic),
      ok: true,
      imported: !flag.error && !!flag.data,
    };
  } catch (e) {
    // Next signale « route dynamique » via une erreur de contrôle interne :
    // il faut la laisser remonter, pas la traiter comme un échec de lecture.
    if (
      e &&
      typeof e === "object" &&
      "digest" in e &&
      String((e as { digest?: unknown }).digest).startsWith("DYNAMIC_SERVER_USAGE")
    ) {
      throw e;
    }
    console.error(
      "[listings-all] exception lecture listings :",
      e instanceof Error ? e.message : e,
    );
    return { listings: [], ok: false, imported: false };
  }
}

export async function getPublishedDbListings(): Promise<Listing[]> {
  return (await readDb()).listings;
}

/** Toutes les annonces publiées, dédoublonnées par slug. */
export async function getAllListings(): Promise<Listing[]> {
  const { listings, ok, imported } = await readDb();
  const bySlug = new Map<string, Listing>();
  for (const l of listings) bySlug.set(l.slug, l);
  // Statiques seulement en secours (base HS) ou avant l'import.
  if (!ok || !imported) {
    for (const l of LISTINGS) if (!bySlug.has(l.slug)) bySlug.set(l.slug, l);
  }
  return [...bySlug.values()];
}

/** Annonces en vitrine (disponibles, puis sous compromis) : mises en avant d'abord, puis plus récentes d'abord. */
export async function getAllAvailableListings(): Promise<Listing[]> {
  const all = await getAllListings();
  return all
    .filter((l) => l.statut === "disponible" || l.statut === "compromis")
    .sort((a, b) => {
      // Sous compromis : encore visible, mais après les biens disponibles.
      if (a.statut !== b.statut) return a.statut === "compromis" ? 1 : -1;
      if (!!a.miseEnAvant !== !!b.miseEnAvant) return a.miseEnAvant ? -1 : 1;
      return a.publishedAt < b.publishedAt ? 1 : -1;
    });
}

export async function getListingBySlug(
  slug: string,
): Promise<Listing | undefined> {
  return (await getAllListings()).find((l) => l.slug === slug);
}

/** Slugs de toutes les annonces (pour generateStaticParams / sitemap). */
export async function getAllListingSlugs(): Promise<string[]> {
  const all = await getAllListings();
  return all.map((l) => l.slug);
}

/**
 * Biens les plus proches d'une annonce donnée, pour le bloc « Biens similaires »
 * de la fiche (`<ListingDetail />`).
 *
 * Pourquoi ce bloc existe : mesuré le 22/11/2026 sur le HTML de production, les
 * 7 fiches `/annonces/<slug>` n'émettaient AUCUN lien vers une autre fiche —
 * leurs seuls liens sortants étaient l'en-tête, le pied de page et les deux CTA.
 * C'était le plus gros trou du maillage interne du site.
 *
 * Tri par proximité décroissante : même transaction (vente/location) d'abord,
 * puis même type de bien, puis même quartier. À score égal, l'ordre de
 * `getAllAvailableListings()` est conservé (mises en avant, puis plus récentes).
 */
export async function getSimilarListings(
  current: Listing,
  limit = 3,
): Promise<Listing[]> {
  const autres = (await getAllAvailableListings()).filter(
    (l) => l.slug !== current.slug && l.statut === "disponible",
  );

  const score = (l: Listing) =>
    (l.transaction === current.transaction ? 4 : 0) +
    (l.type === current.type ? 2 : 0) +
    (l.quartier === current.quartier ? 1 : 0);

  // `sort` est stable depuis ES2019 : à score égal, l'ordre d'entrée tient.
  return [...autres].sort((a, b) => score(b) - score(a)).slice(0, limit);
}

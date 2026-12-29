"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { LISTINGS } from "@/lib/listings";
import { SITE_ID } from "@/lib/backoffice/config";
import {
  IMPORT_FLAG_SECTION,
  IMPORT_FLAG_FIELD,
} from "@/lib/listings-import-flag";

/**
 * Import unique des biens historiques (codés en dur dans lib/listings.ts) dans
 * la table `listings`, pour qu'ils deviennent modifiables dans le back-office.
 *
 * Lancé automatiquement à l'ouverture de /admin/annonces par un admin connecté
 * (RLS : seul un admin peut écrire). Ne tourne qu'une fois grâce au marqueur :
 * si Tony supprime ensuite un de ces biens, il ne revient pas.
 * Renvoie le nombre d'annonces créées (0 si déjà fait).
 */
export async function importStaticListingsOnce(
  supabase: SupabaseClient,
): Promise<number> {
  const flag = await supabase
    .from("site_content_fields")
    .select("id")
    .eq("site_id", SITE_ID)
    .eq("section_key", IMPORT_FLAG_SECTION)
    .eq("field_key", IMPORT_FLAG_FIELD)
    .maybeSingle();
  if (flag.error) throw flag.error;
  if (flag.data) return 0;

  const { data: existing, error: exErr } = await supabase
    .from("listings")
    .select("slug");
  if (exErr) throw exErr;
  const taken = new Set((existing ?? []).map((r: { slug: string }) => r.slug));

  const rows = LISTINGS.filter((l) => !taken.has(l.slug)).map((l) => ({
    slug: l.slug,
    status:
      l.statut === "disponible" || l.statut === "compromis" ? "published" : "draft",
    titre: l.titre,
    type: l.type,
    transaction: l.transaction,
    prix: Math.round(l.prix),
    prix_suffixe: l.prixSuffixe ?? null,
    adresse: l.adresse || null,
    quartier: l.quartier || null,
    ville: l.ville,
    code_postal: l.codePostal,
    surface: l.surface ?? null,
    pieces: l.pieces ?? null,
    dpe: l.dpe ?? null,
    ges: l.ges ?? null,
    description: l.description,
    atouts: l.atouts,
    photos: l.photos.map((p) => ({
      url: p.src,
      alt: p.alt,
      ...(p.isProjection ? { isProjection: true } : {}),
    })),
    mise_en_avant: !!l.miseEnAvant,
    created_at: `${l.publishedAt}T09:00:00Z`,
    published_at: `${l.publishedAt}T09:00:00Z`,
  }));

  if (rows.length > 0) {
    const { error } = await supabase.from("listings").insert(rows);
    if (error) throw error;
  }

  const { error: flagErr } = await supabase.from("site_content_fields").insert({
    site_id: SITE_ID,
    section_key: IMPORT_FLAG_SECTION,
    field_key: IMPORT_FLAG_FIELD,
    content_type: "text",
    content_value: new Date().toISOString(),
  });
  if (flagErr) throw flagErr;

  return rows.length;
}

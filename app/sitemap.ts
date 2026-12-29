import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";
import { getAllListings } from "@/lib/listings-all";
import { PAGE_LASTMOD } from "@/lib/seo/lastmod";
import { getPublishedPage, getPublishedPagesForSitemap } from "@/lib/page-builder/db";

const BASE = "https://www.markusimmobilier.fr";

/**
 * Rendu à la demande : généré statiquement, le sitemap restait figé au dernier
 * déploiement (29/12/2026 : 2 annonces et 2 pages publiées par Tony absentes).
 * Les lectures en base restent mises en cache (voir serverSupabase()).
 */
export const dynamic = "force-dynamic";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/** Priorités et fréquences inchangées depuis l'origine du fichier. */
const STATIC_PAGES: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/estimation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/vendre", priority: 0.9, changeFrequency: "monthly" },
  { path: "/acheter", priority: 0.9, changeFrequency: "monthly" },
  { path: "/gestion-locative", priority: 0.85, changeFrequency: "monthly" },
  { path: "/estimation-immobiliere-lyon", priority: 0.85, changeFrequency: "monthly" },
  { path: "/estimation-immobiliere-villeurbanne", priority: 0.9, changeFrequency: "monthly" },
  { path: "/agence-immobiliere-villeurbanne", priority: 0.85, changeFrequency: "monthly" },
  { path: "/agence-immobiliere-gratte-ciel", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agence-immobiliere-charpennes", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agence-immobiliere-cusset", priority: 0.8, changeFrequency: "monthly" },
  { path: "/vendre-meyzieu", priority: 0.8, changeFrequency: "monthly" },
  { path: "/annonces", priority: 0.8, changeFrequency: "daily" },
  { path: "/faire-gerer", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/recrutement", priority: 0.6, changeFrequency: "monthly" },
  { path: "/equipe", priority: 0.6, changeFrequency: "monthly" },
  { path: "/honoraires", priority: 0.6, changeFrequency: "yearly" },
  { path: "/mentions-legales", priority: 0.2, changeFrequency: "yearly" },
  { path: "/confidentialite", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
];

/**
 * Deux pages affichent le catalogue : leur contenu change aussi quand une
 * annonce est publiée depuis le back-office. Leur `lastmod` est donc la plus
 * récente des deux dates (page elle-même / dernière annonce en ligne).
 */
const LISTING_DRIVEN = new Set(["/", "/annonces"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [allListings, builtPages, builtHome] = await Promise.all([
    getAllListings(), // statiques + annonces publiées
    getPublishedPagesForSitemap(), // pages créées dans l'éditeur (/admin/pages)
    getPublishedPage(""),
  ]);
  // Accueil republié depuis l'éditeur → sa date de publication compte comme
  // une vraie modification de contenu.
  const homePublished = builtHome?.publishedAt ? new Date(builtHome.publishedAt).getTime() : 0;

  const listingTimes = allListings
    .map((l) => new Date(l.publishedAt).getTime())
    .filter((t) => Number.isFinite(t));
  const latestListing = listingTimes.length ? Math.max(...listingTimes) : 0;

  const staticPages: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => {
    const own = new Date(PAGE_LASTMOD[p.path]).getTime();
    let stamp = LISTING_DRIVEN.has(p.path) ? Math.max(own, latestListing) : own;
    if (p.path === "/") stamp = Math.max(stamp, homePublished);
    return {
      url: p.path === "/" ? BASE : `${BASE}${p.path}`,
      lastModified: new Date(stamp),
      priority: p.priority,
      changeFrequency: p.changeFrequency,
    };
  });

  // Biens RÉELS (statiques + annonces publiées depuis le back-office).
  // Les 10 biens de démonstration de `lib/mock-properties.ts` ne sont
  // volontairement PAS listés ici : ce sont des biens fictifs (« Loft
  // d'exception sur Bellecour », « Villa familiale à Écully »…), ils ne sont
  // liés depuis aucune page du site, et les soumettre à Google revenait à
  // faire indexer de fausses annonces au nom de l'agence. Leurs pages portent
  // désormais un `noindex` (voir `app/annonces/[id]/page.tsx`).
  const listingPages: MetadataRoute.Sitemap = allListings.map((l) => ({
    url: `${BASE}/annonces/${l.slug}`,
    lastModified: new Date(l.publishedAt),
    priority: 0.9,
    changeFrequency: "weekly",
  }));
  const blogPages: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${BASE}/blog/${a.slug}`,
    // date de dernière vraie mise à jour du contenu, sinon date de publication
    lastModified: new Date(a.updated ?? a.date),
    priority: 0.7,
    changeFrequency: "monthly",
  }));
  const builderPages: MetadataRoute.Sitemap = builtPages.map((p) => ({
    url: `${BASE}/${p.slug}`,
    lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
    priority: 0.7,
    changeFrequency: "monthly",
  }));
  return [...staticPages, ...listingPages, ...blogPages, ...builderPages];
}

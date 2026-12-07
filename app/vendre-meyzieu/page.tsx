import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { shareMeta } from "@/lib/seo/share";
import { SeoLanding } from "@/components/layout/seo-landing";
import {
  JsonLd,
  breadcrumbLd,
  faqLd,
  serviceLd,
  webPageLd,
} from "@/components/seo/json-ld";
import { FaqBlock, type FaqItem } from "@/components/seo/faq-block";
import { KeysIllust } from "@/components/illustrations/keys";
import { DrawOnScroll } from "@/components/illustrations/draw-on-scroll";
import { lastmodOf } from "@/lib/seo/lastmod";
import { getSoldItems } from "@/lib/content-db";
import { soldAlt, type SoldItem } from "@/lib/sold-gallery";
import { fmtEur, fmtM2, fmtPct, honorairesVente } from "@/lib/quartiers";
import {
  COMMUNES_EST,
  EST_DVF_ANNEE,
  EST_DVF_SOURCE,
  MEYZIEU,
  MEYZIEU_TYPOLOGIES,
  SEUIL_PUBLICATION,
  VILLEURBANNE_REF,
  ecart,
  publiable,
  type Mediane,
} from "@/lib/est-lyonnais";

/**
 * Page « Vendre à Meyzieu » — créée le 2026-12-07 (session Yanis).
 *
 * Pourquoi Meyzieu : 5 des 9 ventes réelles de la galerie « Nos biens vendus »
 * (lib/sold-gallery.ts, table Supabase sold_items) y sont situées ; aucune page
 * du site (code ou éditeur, sitemap vérifié le 07/12) ne visait cette
 * recherche ; la tâche GEO la recommande depuis le 02/11 (GEO-SUIVI.md).
 *
 * Ce que la page publie, et rien d'autre :
 *   - les ventes RÉELLES de la galerie (lues en base, pas recopiées) ;
 *   - les médianes DVF 2025 de lib/est-lyonnais.ts (source et date dedans) ;
 *   - le barème public de /honoraires appliqué aux prix médians.
 * Aucun délai de vente, aucun prix de nos ventes (non fournis), aucun avis.
 */

const PATH = "/vendre-meyzieu";
const UPDATED = lastmodOf(PATH);
const TITLE = "Vendre à Meyzieu : prix réels 2025 et nos ventes";

const A =
  "text-anthracite font-semibold underline underline-offset-2 hover:text-sauge";

const APP = MEYZIEU.appartements;
const MAI = MEYZIEU.maisons;
const ECART_APP = ecart(APP.m2, VILLEURBANNE_REF.appartements.m2);
const ECART_MAI = ecart(MAI.m2, VILLEURBANNE_REF.maisons.m2);
const HONO_APP = honorairesVente(APP.prix)!;
const HONO_MAI = honorairesVente(MAI.prix)!;
const T5 = MEYZIEU_TYPOLOGIES.find((t) => t.label === "Maison 5 pièces")!.med;
const HONO_T5 = honorairesVente(T5.prix)!;

/** Rang de Meyzieu (1 = le plus cher), sur les médianes publiables. */
const rang = (k: "appartements" | "maisons") => {
  const pub = COMMUNES_EST.filter((c) => publiable(c[k])).sort((a, b) => b[k].m2 - a[k].m2);
  return { rang: pub.findIndex((c) => c.insee === MEYZIEU.insee) + 1, sur: pub.length };
};
const RANG_APP = rang("appartements");
const RANG_MAI = rang("maisons");

const surf = (s: number) =>
  `${s.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} m²`;

export const metadata: Metadata = {
  title: TITLE,
  description: `Meyzieu, ventes ${EST_DVF_ANNEE} (DVF) : appartements ${fmtM2(APP.m2)}, maisons ${fmtM2(MAI.m2)} en médiane. Les biens que Markus Immobilier y a vendus, et ce qu'il reste au vendeur.`,
  alternates: { canonical: PATH },
  ...shareMeta({
    title: `${TITLE} — Markus Immobilier`,
    description: `Prix médians DVF ${EST_DVF_ANNEE} à Meyzieu et les ventes réelles de l'agence dans l'Est lyonnais.`,
    path: PATH,
  }),
};

const faq = (nM: number, nTotal: number, autresCommunes: string[]): FaqItem[] => [
  {
    q: `Quel est le prix au m² à Meyzieu en ${EST_DVF_ANNEE} ?`,
    a: `${fmtM2(APP.m2)} pour un appartement et ${fmtM2(MAI.m2)} pour une maison, en médiane, sur les ${APP.n} ventes d'appartements et les ${MAI.n} ventes de maisons enregistrées à Meyzieu en ${EST_DVF_ANNEE} (base DVF publiée par l'État). Le prix médian d'un appartement vendu est de ${fmtEur(APP.prix)} pour ${surf(APP.surface)}, celui d'une maison de ${fmtEur(MAI.prix)} pour ${surf(MAI.surface)}.`,
  },
  {
    q: "Combien vaut une maison de 5 pièces à Meyzieu ?",
    a: `En ${EST_DVF_ANNEE}, les ${T5.n} maisons de 5 pièces vendues à Meyzieu se sont signées ${fmtEur(T5.prix)} en médiane, pour ${surf(T5.surface)}, soit ${fmtM2(T5.m2)}. C'est une médiane : l'état, le terrain et l'emplacement dans la commune font varier le prix d'un bien à l'autre, d'où l'intérêt d'une estimation à l'adresse.`,
  },
  {
    q: "Une agence de Villeurbanne peut-elle vendre un bien à Meyzieu ?",
    a: `Oui. Markus Immobilier est installée au 87 rue Édouard Vaillant à Villeurbanne et intervient dans tout l'Est lyonnais : ${nM} des ${nTotal} ventes présentées dans notre galerie « Nos biens vendus » sont situées à Meyzieu${autresCommunes.length ? `, d'autres à ${autresCommunes.join(", ")}` : ""}.`,
  },
  {
    q: "Combien coûtent les honoraires d'agence pour vendre à Meyzieu ?",
    a: `Notre barème public s'applique partout de la même façon, à la charge du vendeur. Au prix médian d'un appartement à Meyzieu (${fmtEur(APP.prix)}), la tranche est de ${HONO_APP.label}, soit ${fmtEur(HONO_APP.montant)} TTC ; au prix médian d'une maison (${fmtEur(MAI.prix)}), elle est de ${HONO_MAI.label}, soit ${fmtEur(HONO_MAI.montant)} TTC. Le barème complet est publié sur la page honoraires.`,
  },
  {
    q: "Comment estimer gratuitement son bien à Meyzieu ?",
    a: "Notre outil d'estimation en ligne compare votre bien aux ventes réellement enregistrées autour de votre adresse (base DVF) et vous envoie un rapport par e-mail en moins de deux minutes. Il est gratuit et sans engagement ; un rendez-vous sur place affine ensuite le prix.",
  },
];

function cell(m: Mediane, key: "m2" | "prix") {
  if (!publiable(m)) return "—";
  return key === "m2" ? fmtM2(m.m2) : fmtEur(m.prix);
}

function Gallery({ items }: { items: SoldItem[] }) {
  if (!items.length) return null;
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
      {items.map((it, i) => (
        <li key={`${it.src}-${i}`} className="relative">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] shadow-[0_6px_20px_rgba(56,62,66,0.12)]">
            <Image
              src={it.src}
              alt={soldAlt(it)}
              fill
              sizes="(max-width: 1024px) 50vw, 280px"
              className="object-cover"
            />
            <span className="absolute top-2 left-2 bg-sauge text-blanc text-[11px] font-semibold uppercase tracking-[0.08em] px-2 py-1 rounded-[6px]">
              Vendu
            </span>
          </div>
          <p className="text-[13.5px] font-medium text-anthracite mt-2">{it.titre}</p>
        </li>
      ))}
    </ul>
  );
}

const TH =
  "px-4 py-3 font-semibold text-anthracite text-[12.5px] uppercase tracking-[0.06em]";
const TD = "px-4 py-3 text-right tabular-nums text-[#3d4347]";

export default async function VendreMeyzieuPage() {
  const sold = await getSoldItems();
  const countFor = (cle: string) => sold.filter((s) => s.titre.includes(cle)).length;
  const meyzieu = sold.filter((s) => s.titre.includes(MEYZIEU.cle));
  const autres = sold.filter(
    (s) => !s.titre.includes(MEYZIEU.cle) && COMMUNES_EST.some((c) => s.titre.includes(c.cle)),
  );
  const nM = meyzieu.length;
  const nTotal = sold.length;
  const autresCommunes = COMMUNES_EST.filter(
    (c) => c.insee !== MEYZIEU.insee && countFor(c.cle) > 0,
  ).map((c) => c.nom);
  const FAQ = faq(nM, nTotal, autresCommunes);

  return (
    <>
      <JsonLd
        data={webPageLd({
          path: PATH,
          name: TITLE,
          description: `Prix médians DVF ${EST_DVF_ANNEE} à Meyzieu et ventes réelles de Markus Immobilier dans l'Est lyonnais.`,
          dateModified: UPDATED,
        })}
      />
      <JsonLd
        data={serviceLd({
          name: "Vente immobilière à Meyzieu",
          serviceType: "Vente de biens immobiliers",
          description:
            "Estimation et vente d'appartements et de maisons à Meyzieu et dans l'Est lyonnais par Markus Immobilier, agence indépendante de Villeurbanne.",
          path: PATH,
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Vendre", path: "/vendre" },
          { name: "Vendre à Meyzieu", path: PATH },
        ])}
      />
      <JsonLd data={faqLd(FAQ)} />
      <SeoLanding
        eyebrow="Est lyonnais"
        title={
          <>
            Vendre <span className="grad-light">à Meyzieu.</span>
          </>
        }
        subtitle="Les prix signés, et nos ventes."
        lead={`Les prix auxquels les biens se sont réellement vendus à Meyzieu en ${EST_DVF_ANNEE}, et les biens que nous y avons vendus. Pas d'estimation au doigt mouillé : des ventes enregistrées.`}
        illustration={
          <DrawOnScroll>
            <KeysIllust size={320} className="illust-on-dark" />
          </DrawOnScroll>
        }
        updated={UPDATED}
        intro={
          <>
            Markus Immobilier est une agence indépendante installée à
            Villeurbanne, au 87 rue Édouard Vaillant. Sur les {nTotal} ventes
            présentées dans notre galerie « Nos biens vendus », {nM} sont à
            Meyzieu. Cette page réunit ce que ces ventes et les{" "}
            {APP.n + MAI.n} ventes de logements retenues dans la commune en{" "}
            {EST_DVF_ANNEE} disent du marché, pour un propriétaire qui
            réfléchit à vendre.
          </>
        }
        sections={[
          {
            eyebrow: "Les prix",
            h2: `À quel prix se vendent les logements à Meyzieu en ${EST_DVF_ANNEE} ?`,
            body: (
              <>
                <p>
                  <strong>
                    {fmtM2(APP.m2)} pour un appartement et {fmtM2(MAI.m2)} pour
                    une maison, en médiane.
                  </strong>{" "}
                  Le calcul porte sur les {APP.n} ventes d&apos;appartements et
                  les {MAI.n} ventes de maisons enregistrées à Meyzieu en{" "}
                  {EST_DVF_ANNEE}. Un appartement s&apos;y est vendu{" "}
                  {fmtEur(APP.prix)} en médiane, pour {surf(APP.surface)} ; une
                  maison {fmtEur(MAI.prix)}, pour {surf(MAI.surface)}.
                </p>
                <p>
                  Par rapport à Villeurbanne, calculée de la même façon, le
                  mètre carré d&apos;appartement est {fmtPct(ECART_APP)} et
                  celui de maison {fmtPct(ECART_MAI)}. Les deux marchés ne se
                  ressemblent pas : à Meyzieu, il se vend autant de maisons que
                  d&apos;appartements, quand Villeurbanne est presque
                  entièrement un marché d&apos;appartements (
                  {VILLEURBANNE_REF.maisons.n} maisons pour{" "}
                  {VILLEURBANNE_REF.appartements.n.toLocaleString("fr-FR")}{" "}
                  appartements).
                </p>
                <p className="text-[13px] text-[#6b7276]">
                  Source : {EST_DVF_SOURCE}. Ventes d&apos;un seul logement,
                  surface bâtie d&apos;au moins 10 m², médiane.
                </p>
              </>
            ),
          },
          {
            eyebrow: "Par type de bien",
            h2: "Combien vaut un T2, un T3, un T4 ou une maison de 5 pièces à Meyzieu ?",
            body: (
              <>
                <p>
                  Ce sont les types de biens que nous avons vendus à Meyzieu.
                  Le prix au mètre carré baisse quand la surface augmente :
                  c&apos;est le T2 qui se paie le plus cher au m², le T4 le
                  moins cher.
                </p>
                <figure className="my-5">
                  <div className="overflow-x-auto rounded-[12px] border border-[var(--bordure)]">
                    <table className="w-full border-collapse text-[14.5px] min-w-[520px]">
                      <caption className="caption-top text-left text-[13px] text-[#6b7276] px-4 pt-3 pb-2">
                        Ventes {EST_DVF_ANNEE} à Meyzieu, par type de bien (médianes DVF)
                      </caption>
                      <thead>
                        <tr className="bg-gris">
                          <th scope="col" className={`${TH} text-left`}>Type</th>
                          <th scope="col" className={`${TH} text-right`}>Prix médian</th>
                          <th scope="col" className={`${TH} text-right`}>€/m²</th>
                          <th scope="col" className={`${TH} text-right`}>Surface</th>
                          <th scope="col" className={`${TH} text-right`}>Ventes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MEYZIEU_TYPOLOGIES.map((t) => (
                          <tr key={t.label} className="border-t border-[var(--bordure)]">
                            <th scope="row" className="px-4 py-3 text-left font-medium text-anthracite">
                              {t.label}
                            </th>
                            <td className={TD}>{fmtEur(t.med.prix)}</td>
                            <td className={TD}>{fmtM2(t.med.m2)}</td>
                            <td className={TD}>{surf(t.med.surface)}</td>
                            <td className={TD}>{t.med.n}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </figure>
              </>
            ),
          },
          {
            eyebrow: "Nos ventes",
            h2: "Quels biens Markus Immobilier a-t-elle vendus à Meyzieu ?",
            body: (
              <>
                <p>
                  <strong>
                    {nM} biens, présentés dans notre galerie « Nos biens
                    vendus » :
                  </strong>{" "}
                  {meyzieu.map((s) => s.titre.replace(/\s*—\s*Meyzieu$/, "")).join(", ")}.
                  Les photos ci-dessous sont celles des biens vendus.
                </p>
                <Gallery items={meyzieu} />
                {autres.length > 0 && (
                  <>
                    <p className="mt-6">
                      Dans le reste de l&apos;Est lyonnais, nous avons aussi
                      vendu : {autres.map((s) => s.titre).join(", ")}.
                    </p>
                    <Gallery items={autres} />
                  </>
                )}
              </>
            ),
          },
          {
            eyebrow: "L'Est lyonnais",
            h2: "Meyzieu, Décines, Jonage, Bron, Vaulx : comment se situent les prix ?",
            body: (
              <>
                <p>
                  Parmi ces cinq communes, Meyzieu se classe{" "}
                  <strong>{RANG_APP.rang}ᵉ sur {RANG_APP.sur}</strong>{" "}
                  pour le prix au m² des appartements et{" "}
                  <strong>{RANG_MAI.rang}ᵉ sur {RANG_MAI.sur}</strong>{" "}
                  pour celui des maisons (du plus cher au moins cher). Une médiane
                  n&apos;est affichée qu&apos;à partir de {SEUIL_PUBLICATION}{" "}
                  ventes : en dessous, un seul bien atypique la déplace.
                </p>
                <figure className="my-5">
                  <div className="overflow-x-auto rounded-[12px] border border-[var(--bordure)]">
                    <table className="w-full border-collapse text-[14.5px] min-w-[600px]">
                      <caption className="caption-top text-left text-[13px] text-[#6b7276] px-4 pt-3 pb-2">
                        Médianes {EST_DVF_ANNEE} au m² (DVF) et ventes de l&apos;agence, par commune
                      </caption>
                      <thead>
                        <tr className="bg-gris">
                          <th scope="col" className={`${TH} text-left`}>Commune</th>
                          <th scope="col" className={`${TH} text-right`}>Appartements</th>
                          <th scope="col" className={`${TH} text-right`}>Maisons</th>
                          <th scope="col" className={`${TH} text-right`}>Ventes DVF</th>
                          <th scope="col" className={`${TH} text-right`}>Nos ventes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {COMMUNES_EST.map((c) => {
                          const on = c.insee === MEYZIEU.insee;
                          return (
                            <tr
                              key={c.insee}
                              className={`border-t border-[var(--bordure)] ${on ? "bg-sauge/12" : ""}`}
                            >
                              <th
                                scope="row"
                                className={`px-4 py-3 text-left text-anthracite ${on ? "font-bold" : "font-medium"}`}
                              >
                                {c.nom}
                              </th>
                              <td className={TD}>{cell(c.appartements, "m2")}</td>
                              <td className={TD}>{cell(c.maisons, "m2")}</td>
                              <td className={TD}>{c.appartements.n + c.maisons.n}</td>
                              <td className={TD}>{countFor(c.cle)}</td>
                            </tr>
                          );
                        })}
                        <tr className="border-t-2 border-anthracite/25 bg-gris">
                          <th scope="row" className="px-4 py-3 text-left font-bold text-anthracite">
                            Villeurbanne (référence)
                          </th>
                          <td className={TD}>{fmtM2(VILLEURBANNE_REF.appartements.m2)}</td>
                          <td className={TD}>{fmtM2(VILLEURBANNE_REF.maisons.m2)}</td>
                          <td className={TD}>
                            {(
                              VILLEURBANNE_REF.appartements.n + VILLEURBANNE_REF.maisons.n
                            ).toLocaleString("fr-FR")}
                          </td>
                          <td className={TD}>—</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <figcaption className="text-[12.5px] text-[#6b7276] mt-2">
                    « — » : moins de {SEUIL_PUBLICATION} ventes, médiane non
                    publiée. Source : {EST_DVF_SOURCE}.
                  </figcaption>
                </figure>
                <p>
                  Pour les prix quartier par quartier à Villeurbanne, voir{" "}
                  <Link href="/agence-immobiliere-villeurbanne" className={A}>
                    notre page agence immobilière à Villeurbanne
                  </Link>
                  .
                </p>
              </>
            ),
          },
          {
            eyebrow: "Ce qu'il reste",
            h2: "Combien coûte une agence pour vendre à Meyzieu, et que reste-t-il au vendeur ?",
            body: (
              <>
                <p>
                  <strong>
                    Au prix médian d&apos;un appartement ({fmtEur(APP.prix)}),
                    nos honoraires sont de {fmtEur(HONO_APP.montant)} TTC (
                    {HONO_APP.label}) ; au prix médian d&apos;une maison (
                    {fmtEur(MAI.prix)}), de {fmtEur(HONO_MAI.montant)} TTC (
                    {HONO_MAI.label}).
                  </strong>{" "}
                  Pour une maison de 5 pièces au prix médian (
                  {fmtEur(T5.prix)}), c&apos;est {fmtEur(HONO_T5.montant)} TTC.
                  Ils sont à la charge du vendeur, selon notre{" "}
                  <Link href="/honoraires" className={A}>
                    barème public
                  </Link>
                  , le même à Meyzieu qu&apos;à Villeurbanne.
                </p>
                <p>
                  Ce que le vendeur doit encore retrancher du prix (diagnostics,
                  mainlevée, remboursement anticipé du crédit, éventuel impôt
                  sur la plus-value) est détaillé, poste par poste, sur{" "}
                  <Link href="/vendre" className={A}>
                    vendre : ce qu&apos;il reste vraiment au vendeur
                  </Link>
                  . Pour partir d&apos;un prix et non d&apos;une médiane,{" "}
                  <Link href="/estimation" className={A}>
                    l&apos;estimation en ligne gratuite
                  </Link>{" "}
                  compare votre bien aux ventes enregistrées autour de votre
                  adresse.
                </p>
              </>
            ),
          },
        ]}
        afterSections={<FaqBlock items={FAQ} />}
        ctaTitle={
          <>
            Vous vendez <span className="grad-light">à Meyzieu ?</span>
          </>
        }
        ctaText="Estimez votre bien en moins de deux minutes, puis parlons-en : rendez-vous sur place, sans engagement."
      />
    </>
  );
}

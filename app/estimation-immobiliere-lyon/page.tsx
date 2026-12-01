import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo/share";
import Link from "next/link";
import { SeoLanding } from "@/components/layout/seo-landing";
import {
  JsonLd,
  breadcrumbLd,
  faqLd,
  howToLd,
  serviceLd,
  webPageLd,
} from "@/components/seo/json-ld";
import { FaqBlock, type FaqItem } from "@/components/seo/faq-block";
import { KeysIllust } from "@/components/illustrations/keys";
import { DrawOnScroll } from "@/components/illustrations/draw-on-scroll";
import { lastmodOf } from "@/lib/seo/lastmod";

/**
 * Page « estimation immobilière Lyon ».
 *
 * Angle volontairement DISTINCT des pages voisines, pour ne pas créer de doublon :
 *  - /estimation                                = l'outil (formulaire), transactionnel ;
 *  - /estimation-immobiliere-villeurbanne       = même service, échelle Villeurbanne,
 *    repères par QUARTIER de la commune ;
 *  - /blog/prix-immobilier-villeurbanne-2026    = l'analyse du marché villeurbannais ;
 *  - /blog/investir-locatif-lyon                = l'écart prix affichés / prix signés ;
 *  - cette page                                 = les repères par ARRONDISSEMENT de Lyon,
 *    et la dispersion INTERNE à chaque arrondissement.
 *
 * ⚠️ TOUS les chiffres de cette page viennent d'un calcul propre, refait le
 * 2026-12-01 sur la même population que le reste du site (voir METHODE ci-dessous).
 * Le contrôle imposé par le journal (reproduire une statistique DÉJÀ publiée
 * avant d'en publier une neuve depuis la même source) a été joué AVANT d'écrire :
 * la même population appliquée à la commune 69266 rend n = 1 876, médiane
 * 3 566,8 €/m², surface médiane 62 m², prix médian 195 000 € — soit exactement
 * les valeurs publiées sur /estimation-immobiliere-villeurbanne et dans
 * /blog/prix-immobilier-villeurbanne-2026. Les deux jeux sont donc solidaires.
 *
 * ⚠️ `latest` est un millésime RAFRAÎCHI (la DGFiP corrige après publication) :
 * si on republie, TOUT recalculer, jamais patcher un chiffre isolé.
 *
 * ⛔ Ne touche pas à l'outil d'estimation (formulaire, lib/dvf.ts, lib/estimation.ts).
 */

const UPDATED = lastmodOf("/estimation-immobiliere-lyon");

/** Population exacte des calculs, affichée telle quelle au lecteur. */
const METHODE =
  "Calcul Markus Immobilier, extraction du 1er décembre 2026 de la base DVF " +
  "(demandes de valeurs foncières, Etalab / data.gouv.fr, millésime 2025, " +
  "fichiers communaux géolocalisés des neuf arrondissements de Lyon). " +
  "Population retenue : mutations de nature « Vente », une seule ligne " +
  "« Appartement » par mutation, surface réelle bâtie d'au moins 10 m², prix " +
  "au m² compris entre 800 et 12 000 €/m². Médiane, jamais moyenne. " +
  "C'est la population utilisée partout sur ce site : appliquée à Villeurbanne, " +
  "elle redonne les 3 567 €/m² publiés sur nos autres pages.";

export const metadata: Metadata = {
  title: "Estimation immobilière à Lyon — gratuite en 2 min",
  description:
    "Estimation immobilière gratuite à Lyon, basée sur les ventes réelles (DVF) : médiane 4 470 €/m² sur 6 689 ventes 2025, repères par arrondissement, valeur de vente, loyer et rendement en moins de 2 minutes.",
  alternates: { canonical: "/estimation-immobiliere-lyon" },
  ...shareMeta({
    title: "Estimation immobilière à Lyon — gratuite en 2 min",
    description:
      "Combien vaut votre bien à Lyon ? Repères par arrondissement calculés sur les ventes réelles de 2025, et estimation gratuite en moins de 2 minutes.",
    path: "/estimation-immobiliere-lyon",
  }),
};

/** Étapes affichées ET reprises à l'identique dans le JSON-LD HowTo. */
const ETAPES = [
  {
    name: "Renseignez l'adresse du bien",
    text: "Indiquez l'adresse exacte de votre appartement ou maison à Lyon. C'est elle qui détermine les ventes de référence retenues autour de votre logement, et non la moyenne de l'arrondissement.",
  },
  {
    name: "Décrivez le logement",
    text: "Surface, nombre de pièces, étage, état général, DPE, balcon, terrasse ou parking : à Lyon, ce sont ces critères qui expliquent l'essentiel des écarts de prix à l'intérieur d'un même arrondissement.",
  },
  {
    name: "Recevez le rapport",
    text: "L'outil calcule une fourchette de prix de vente, un loyer estimé et un rendement, puis vous envoie le rapport détaillé par e-mail. Comptez moins de deux minutes, gratuitement et sans engagement.",
  },
];

/** FAQ visible — le JSON-LD FAQPage est généré depuis ce même tableau. */
const FAQ: FaqItem[] = [
  {
    q: "Combien vaut un appartement à Lyon en 2026 ?",
    a: "La médiane est de 4 470 €/m², calculée sur les 6 689 ventes d'appartements réellement signées dans les neuf arrondissements de Lyon en 2025 (base DVF, dernière année complète publiée). Selon l'arrondissement, elle va de 3 707 €/m² dans le 5e à 5 473 €/m² dans le 6e. Le prix médian d'un appartement vendu à Lyon est de 242 600 €, pour une surface médiane de 61 m².",
  },
  {
    q: "Quel est l'arrondissement le plus cher de Lyon, et le moins cher ?",
    a: "Le plus cher est Lyon 6e, à 5 473 €/m² de médiane en 2025 ; le moins cher est Lyon 5e, à 3 707 €/m². L'écart entre les deux atteint 48 %. Mais la hiérarchie des médianes ne dit pas tout : le 5e est aussi l'arrondissement le plus hétérogène de Lyon, avec un rapport de 1,58 entre le premier et le troisième quartile de ses ventes, contre 1,33 dans le 3e.",
  },
  {
    q: "Combien vaut un T3 à Lyon ?",
    a: "Un T3 s'est vendu 300 000 € en médiane à Lyon en 2025, pour une surface médiane de 69 m², sur 1 836 ventes. L'écart entre arrondissements est de 177 000 € : le T3 médian se négocie 239 000 € dans le 8e et 416 000 € dans le 6e. Un T2 lyonnais, lui, s'est vendu 215 520 € en médiane pour 48 m².",
  },
  {
    q: "Les prix de l'immobilier ont-ils baissé à Lyon en 2025 ?",
    a: "Non, ils ont cessé de baisser sans repartir : la médiane lyonnaise passe de 4 485 €/m² en 2024 à 4 470 €/m² en 2025, soit - 0,3 %. Ce qui a vraiment bougé, c'est le volume : 6 689 ventes d'appartements contre 5 759 l'année précédente, soit + 16 %. Autrement dit le marché s'est débloqué avant que les prix ne remontent.",
  },
  {
    q: "Pourquoi les prix au m² annoncés pour Lyon varient-ils autant d'un site à l'autre ?",
    a: "Parce que quatre choses changent d'une page à l'autre, et qu'elles sont rarement écrites : l'année (une médiane 2023 n'est pas une médiane 2025), la nature du prix (prix demandé dans les annonces ou prix réellement signé chez le notaire), le périmètre (un arrondissement, la commune, la métropole) et la typologie (appartements seuls ou appartements et maisons mélangés). Nos chiffres sont des prix signés, sur les appartements, année 2025, arrondissement par arrondissement.",
  },
  {
    q: "Estimez-vous aussi les biens situés hors de Lyon ?",
    a: "Oui. Nous sommes installés 87 rue Édouard Vaillant à Villeurbanne et nous estimons sur toute la métropole lyonnaise : Villeurbanne, Caluire, Bron, Vénissieux, Vaulx-en-Velin. L'écart de prix est réel et mesuré sur la même extraction : la médiane villeurbannaise est de 3 567 €/m² en 2025, soit 25 % de moins que la médiane lyonnaise.",
  },
];

/**
 * Repères par arrondissement — médiane €/m² et prix médians T2 / T3 RÉELLEMENT
 * observés (et non la médiane multipliée par une surface, comme sur la page
 * villeurbannaise : ici l'échantillon par arrondissement le permet).
 */
const REPERES: string[][] = [
  ["Lyon 6e", "644", "5 473 €", "269 000 €", "416 000 €"],
  ["Lyon 2e", "429", "5 011 €", "250 000 €", "358 000 €"],
  ["Lyon 4e", "489", "4 818 €", "228 585 €", "330 000 €"],
  ["Lyon 1er", "411", "4 808 €", "230 000 €", "345 750 €"],
  ["Lyon 7e", "1 227", "4 507 €", "215 000 €", "307 030 €"],
  ["Lyon 3e", "1 351", "4 500 €", "218 080 €", "310 000 €"],
  ["Lyon 8e", "921", "3 967 €", "188 000 €", "239 000 €"],
  ["Lyon 9e", "648", "3 728 €", "179 000 €", "264 875 €"],
  ["Lyon 5e", "569", "3 707 €", "205 000 €", "240 000 €"],
];

/** Dispersion interne — 1er et 3e quartile du prix au m², par arrondissement. */
const DISPERSION: string[][] = [
  ["Lyon 5e", "2 919 €", "4 612 €", "1,58"],
  ["Lyon 9e", "2 917 €", "4 478 €", "1,54"],
  ["Lyon 8e", "3 133 €", "4 799 €", "1,53"],
  ["Lyon 1er", "4 057 €", "5 705 €", "1,41"],
  ["Lyon 2e", "4 300 €", "5 953 €", "1,38"],
  ["Lyon 4e", "4 145 €", "5 640 €", "1,36"],
  ["Lyon 6e", "4 678 €", "6 286 €", "1,34"],
  ["Lyon 7e", "3 811 €", "5 121 €", "1,34"],
  ["Lyon 3e", "3 870 €", "5 152 €", "1,33"],
];

const A = "text-anthracite font-semibold underline underline-offset-2 hover:text-sauge";

function DataTable({
  headers,
  rows,
  caption,
  footnote,
}: {
  headers: string[];
  rows: string[][];
  caption: string;
  footnote: React.ReactNode;
}) {
  return (
    <figure className="my-5">
      {/* le tableau scrolle dans son cadre : jamais de scroll horizontal de page */}
      <div className="overflow-x-auto rounded-[12px] border border-[var(--bordure)]">
        <table className="w-full border-collapse text-[14.5px] min-w-[480px]">
          <caption className="caption-top text-left text-[13px] text-[#6b7276] px-4 pt-3 pb-2">
            {caption}
          </caption>
          <thead>
            <tr className="bg-gris">
              {headers.map((h, j) => (
                <th
                  key={j}
                  scope="col"
                  className={`px-4 py-3 font-semibold text-anthracite text-[12.5px] uppercase tracking-[0.06em] ${
                    j === 0 ? "text-left" : "text-right"
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, j) => (
              <tr key={j} className="border-t border-[var(--bordure)]">
                {row.map((cell, k) => (
                  <td
                    key={k}
                    className={`px-4 py-3 text-[#3d4347] ${
                      k === 0
                        ? "text-left font-medium text-anthracite"
                        : "text-right tabular-nums"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-[12.5px] text-[#6b7276] leading-relaxed">
        {footnote}
      </figcaption>
    </figure>
  );
}

export default function EstimationLyonPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          path: "/estimation-immobiliere-lyon",
          name: "Estimation immobilière à Lyon",
          description:
            "Estimation gratuite en 2 minutes, appuyée sur les ventes réelles enregistrées dans les neuf arrondissements de Lyon : médiane 4 470 €/m² sur 6 689 ventes d'appartements en 2025.",
          dateModified: UPDATED,
        })}
      />
      <JsonLd
        data={serviceLd({
          name: "Estimation immobilière à Lyon",
          serviceType: "Estimation de bien immobilier",
          description:
            "Estimation gratuite de la valeur de vente, du loyer et du rendement d'un bien à Lyon, basée sur les ventes réelles enregistrées par les notaires (base DVF), avec rapport détaillé en moins de 2 minutes.",
          path: "/estimation-immobiliere-lyon",
        })}
      />
      <JsonLd
        data={howToLd({
          name: "Comment estimer un bien immobilier à Lyon",
          description:
            "Obtenir gratuitement une fourchette de prix de vente, un loyer estimé et un rendement pour un appartement ou une maison à Lyon, à partir des ventes réelles de l'arrondissement.",
          totalTime: "PT2M",
          steps: ETAPES,
        })}
      />
      <JsonLd data={faqLd(FAQ)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Estimation immobilière Lyon", path: "/estimation-immobiliere-lyon" },
        ])}
      />
      <SeoLanding
        updated={UPDATED}
        eyebrow="Estimation · Lyon"
        title={<>Estimation immobilière à <span className="grad-light">Lyon.</span></>}
        lead="Combien vaut votre bien à Lyon ? La médiane s'établit à 4 470 €/m² sur les ventes de 2025 — mais elle va de 3 707 €/m² dans le 5e à 5 473 €/m² dans le 6e. Obtenez votre fourchette précise, gratuitement, en moins de 2 minutes."
        illustration={
          <DrawOnScroll>
            <KeysIllust size={340} className="illust-on-dark" />
          </DrawOnScroll>
        }
        intro="Estimer un bien à Lyon demande mieux qu'une moyenne de ville : d'un arrondissement à l'autre, l'écart de médiane atteint 48 %. Voici les repères réels par arrondissement, calculés sur les 6 689 ventes d'appartements signées en 2025, la dispersion à l'intérieur de chacun, et ce qu'une estimation peut — ou ne peut pas — vous dire."
        sections={[
          {
            eyebrow: "Les repères du marché",
            h2: "Combien vaut un appartement à Lyon en 2026 ?",
            body: (
              <>
                <p>
                  Le prix médian d&apos;un appartement à Lyon est de{" "}
                  <strong>4 470 €/m²</strong>, calculé sur les{" "}
                  <strong>6 689 ventes réellement signées en 2025</strong> dans
                  les neuf arrondissements (base DVF, dernière année complète
                  publiée). Le bien médian s&apos;est vendu{" "}
                  <strong>242 600 €</strong> pour <strong>61 m²</strong>. Selon
                  l&apos;arrondissement, la médiane va de{" "}
                  <strong>3 707 €/m²</strong> dans le 5e à{" "}
                  <strong>5 473 €/m²</strong> dans le 6e, soit{" "}
                  <strong>48 % d&apos;écart</strong>.
                </p>
                <DataTable
                  headers={["Arrondissement", "Ventes", "Médiane €/m²", "T2 médian", "T3 médian"]}
                  rows={REPERES}
                  caption="Appartements vendus à Lyon en 2025, par arrondissement, du plus cher au moins cher"
                  footnote={
                    <>
                      {METHODE} Les colonnes « T2 médian » et « T3 médian » sont
                      le prix médian réellement observé pour cette typologie dans
                      l&apos;arrondissement (et non une médiane au m²
                      multipliée par une surface) : la surface médiane est de
                      48 m² pour un T2 lyonnais et de 69 m² pour un T3. Ce sont
                      des ordres de grandeur de comparaison, pas
                      l&apos;estimation de votre logement.
                    </>
                  }
                />
                <p>
                  Pour une maison, la médiane lyonnaise est de{" "}
                  <strong>5 278 €/m²</strong> — mais sur{" "}
                  <strong>177 ventes seulement</strong> dans toute la ville en
                  2025 : à Lyon, la maison est un marché de niche, et une
                  médiane calculée sur un échantillon aussi mince se lit comme
                  une indication, pas comme une référence.
                </p>
              </>
            ),
          },
          {
            eyebrow: "L'écart qu'on ne lit nulle part",
            h2: "Le prix au m² de mon arrondissement suffit-il à estimer mon appartement ?",
            body: (
              <>
                <p>
                  Non, et la raison est mesurable :{" "}
                  <strong>
                    l&apos;écart de prix À L&apos;INTÉRIEUR d&apos;un
                    arrondissement lyonnais est plus grand que l&apos;écart
                    entre les médianes des arrondissements
                  </strong>
                  . Dans Lyon 5e, la moitié centrale des appartements vendus en
                  2025 s&apos;est conclue entre <strong>2 919 et 4 612 €/m²</strong> :
                  cette seule fourchette couvre presque tout l&apos;éventail
                  lyonnais, du 5e (3 707 €/m²) au 6e (5 473 €/m²). Sur
                  l&apos;ensemble de Lyon, la moitié centrale va de{" "}
                  <strong>3 667 à 5 267 €/m²</strong>, soit près de{" "}
                  <strong>97 600 € d&apos;écart</strong> sur 61 m² — la surface
                  médiane vendue dans la ville.
                </p>
                <DataTable
                  headers={["Arrondissement", "1er quartile", "3e quartile", "Rapport"]}
                  rows={DISPERSION}
                  caption="Dispersion interne du prix au m², du plus hétérogène au plus homogène"
                  footnote={
                    <>
                      Même population et même extraction que le tableau
                      précédent. Le 1er quartile est le prix au m² en dessous
                      duquel s&apos;est conclu un quart des ventes de
                      l&apos;arrondissement, le 3e quartile celui en dessous
                      duquel s&apos;en sont conclues trois quarts. Le
                      « rapport » est le 3e quartile divisé par le 1er : plus il
                      est élevé, plus les biens de l&apos;arrondissement se
                      vendent à des prix dispersés, et moins la médiane de cet
                      arrondissement renseigne sur un bien en particulier.
                    </>
                  }
                />
                <p>
                  Ce tableau se lit dans les deux sens.{" "}
                  <strong>
                    Un arrondissement homogène rend la médiane utile
                  </strong>{" "}
                  — dans le 3e (rapport 1,33) ou le 7e (1,34), partir du prix au
                  m² du secteur donne un ordre de grandeur honnête.{" "}
                  <strong>Un arrondissement dispersé la rend trompeuse</strong>{" "}
                  : dans le 5e (1,58), le 9e (1,54) ou le 8e (1,53), deux
                  appartements de même surface et de même rue peuvent se vendre
                  à 1 500 €/m² d&apos;écart. Ces trois arrondissements ont en
                  commun d&apos;être les plus étendus et les plus contrastés de
                  la ville — collines et bords de Saône pour le 5e, pentes et
                  Vaise pour le 9e, quartiers très différents du Bachut à
                  Mermoz pour le 8e. La base DVF ne dit rien de
                  l&apos;état du bien, de l&apos;étage, de l&apos;exposition ni
                  du DPE, et c&apos;est précisément ce qui sépare deux ventes du
                  même secteur. Nous avons mesuré, sur la commune voisine,{" "}
                  <Link href="/blog/estimation-en-ligne-ou-agence" className={A}>
                    de combien un prix au m² de quartier peut se tromper
                  </Link>
                  .
                </p>
              </>
            ),
          },
          {
            eyebrow: "Ce qu'a fait le marché",
            h2: "Les prix de l'immobilier ont-ils baissé à Lyon en 2025 ?",
            body: (
              <>
                <p>
                  Non : ils ont cessé de baisser sans repartir. La médiane
                  lyonnaise passe de <strong>4 485 €/m² en 2024</strong> à{" "}
                  <strong>4 470 €/m² en 2025</strong>, soit{" "}
                  <strong>- 0,3 %</strong> — une variation qui n&apos;a pas de
                  signification à cette échelle. Ce qui a vraiment bougé, c&apos;est
                  le volume : <strong>6 689 ventes d&apos;appartements contre
                  5 759</strong> l&apos;année précédente, soit{" "}
                  <strong>+ 16 %</strong>.
                </p>
                <p>
                  C&apos;est la lecture qui compte pour un vendeur :{" "}
                  <strong>
                    le marché lyonnais s&apos;est débloqué avant que les prix ne
                    remontent
                  </strong>
                  . Il y a de nouveau des acheteurs, nettement plus qu&apos;en
                  2024, mais ils n&apos;acceptent pas des prix plus élevés. Et
                  la moyenne de la ville cache deux mouvements opposés : le{" "}
                  <strong>2e perd 6,2 %</strong> et le{" "}
                  <strong>1er 3,6 %</strong>, quand le{" "}
                  <strong>6e gagne 4,6 %</strong>, le{" "}
                  <strong>9e 1,7 %</strong> et le <strong>7e 1,4 %</strong>. Les
                  hausses de volume les plus fortes sont, elles, dans les
                  arrondissements les moins chers : <strong>+ 28 % de ventes
                  dans le 9e</strong>, + 20 % dans le 8e, + 18 % dans le 7e.
                  Les acheteurs sont revenus par le bas du marché.
                </p>
                <p>
                  Une précision de méthode, parce qu&apos;elle change
                  l&apos;interprétation : la base DVF est{" "}
                  <strong>rafraîchie après publication</strong> — la DGFiP
                  corrige des mutations plusieurs mois plus tard. Les volumes
                  2025 peuvent donc encore augmenter légèrement, ce qui
                  renforcerait la hausse constatée plutôt que l&apos;inverse.
                  Les deux années sont ici comparées sur la même extraction, le
                  même jour et avec la même population, pour que l&apos;écart
                  mesure bien le marché et non un changement de méthode.
                </p>
              </>
            ),
          },
          {
            eyebrow: "La marche à suivre",
            h2: "Comment estimer son bien à Lyon en 2 minutes ?",
            body: (
              <>
                <p>
                  Estimer un bien à Lyon prend moins de deux minutes en ligne et
                  demande trois informations : l&apos;adresse du bien, ses
                  caractéristiques et votre e-mail. L&apos;outil renvoie une
                  fourchette de prix de vente, un loyer estimé et un taux de
                  rendement, dans un rapport détaillé envoyé par e-mail.
                  C&apos;est gratuit et sans engagement.
                </p>
                <ol className="mt-3 space-y-3">
                  {ETAPES.map((e, i) => (
                    <li key={e.name} className="flex items-start gap-3">
                      <span className="w-6 h-6 shrink-0 rounded-full bg-sauge/20 grid place-items-center text-[12px] font-bold text-anthracite">
                        {i + 1}
                      </span>
                      <span className="text-[15.5px] leading-relaxed text-[#3d4347]">
                        <strong className="text-anthracite">{e.name}.</strong>{" "}
                        {e.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </>
            ),
          },
          {
            eyebrow: "Nos sources",
            h2: "Sur quelles données repose cette estimation ?",
            body: (
              <>
                <p>
                  Sur les <strong>ventes réellement conclues</strong>, pas sur
                  les prix affichés dans les annonces. Nous utilisons la base{" "}
                  <strong>DVF (demandes de valeurs foncières)</strong> publiée
                  par l&apos;État sur data.gouv.fr, qui recense le prix inscrit
                  chez le notaire pour chaque vente, avec sa localisation. Les
                  prix d&apos;annonce, eux, intègrent une marge de négociation :
                  nous avons mesuré l&apos;écart source par source dans notre{" "}
                  <Link href="/blog/investir-locatif-lyon" className={A}>
                    comparaison des prix affichés et des prix signés
                  </Link>
                  .
                </p>
                <p>
                  Voici la population exacte, pour que n&apos;importe qui puisse
                  refaire le calcul : mutations de nature{" "}
                  <strong>« Vente »</strong>, une seule ligne{" "}
                  <strong>« Appartement »</strong> par mutation — ce qui écarte
                  les ventes de lots multiples et les immeubles entiers —,
                  surface réelle bâtie d&apos;au moins <strong>10 m²</strong>,
                  prix au m² compris entre <strong>800 et 12 000 €/m²</strong>{" "}
                  pour écarter les valeurs aberrantes, et{" "}
                  <strong>médiane plutôt que moyenne</strong>, parce qu&apos;une
                  moyenne se laisse tirer par quelques ventes extrêmes. Nous
                  ajustons ensuite selon les critères précis de votre logement.
                </p>
                <p>
                  C&apos;est la même population que celle de nos pages
                  villeurbannaises, et c&apos;est vérifiable :{" "}
                  <strong>
                    appliquée à la commune de Villeurbanne, elle redonne les
                    3 567 €/m² publiés sur notre page d&apos;
                  </strong>
                  <Link href="/estimation-immobiliere-villeurbanne" className={A}>
                    estimation immobilière à Villeurbanne
                  </Link>{" "}
                  et dans notre analyse des{" "}
                  <Link href="/blog/prix-immobilier-villeurbanne-2026" className={A}>
                    prix au m² par quartier de Villeurbanne
                  </Link>
                  . Les chiffres lyonnais et villeurbannais de ce site sont donc
                  comparables entre eux, ce qui n&apos;est pas le cas de deux
                  pages tirées de deux sources différentes.
                </p>
              </>
            ),
          },
          {
            eyebrow: "Pourquoi ça ne colle pas",
            h2: "Pourquoi les prix au m² annoncés pour Lyon varient-ils autant d'un site à l'autre ?",
            body: (
              <p>
                Parce que quatre paramètres changent d&apos;une page à
                l&apos;autre, et qu&apos;ils sont rarement écrits.{" "}
                <strong>L&apos;année</strong> : une médiane 2023 n&apos;est pas
                une médiane 2025, et beaucoup de pages ne datent pas leur
                chiffre. <strong>La nature du prix</strong> : prix demandé dans
                les annonces, ou prix réellement signé chez le notaire — le
                premier est structurellement plus haut.{" "}
                <strong>Le périmètre</strong> : un arrondissement, la commune de
                Lyon, ou « Lyon » au sens de la métropole, ce qui fait entrer
                Villeurbanne, Bron ou Vénissieux dans le calcul et tire la
                médiane vers le bas. <strong>La typologie</strong> :
                appartements seuls, ou appartements et maisons additionnés — à
                Lyon, l&apos;écart entre les deux est de plus de 800 €/m². Quand
                un chiffre ne précise pas ces quatre points, il n&apos;est pas
                comparable à un autre. Les nôtres sont : prix signés,
                appartements, année 2025, arrondissement par arrondissement, et
                la population de calcul est écrite plus haut.
              </p>
            ),
          },
          {
            eyebrow: "Avant de vendre",
            h2: "Faut-il faire estimer son bien avant de le mettre en vente à Lyon ?",
            body: (
              <p>
                Oui, et le marché de 2025 explique pourquoi : les acheteurs sont
                revenus en nombre (+ 16 % de ventes) sans accepter de payer plus
                cher (- 0,3 % de médiane). Autrement dit{" "}
                <strong>
                  il y a de la demande, mais elle compare
                </strong>
                . Un bien affiché 10 % au-dessus de sa valeur ne trouve pas
                preneur en attendant que le marché monte : il stagne, puis se
                vend en dessous de son prix réel après plusieurs baisses
                successives. L&apos;estimation en ligne vous donne la fourchette
                en deux minutes ; la visite d&apos;un conseiller, gratuite elle
                aussi, sert à la resserrer avec ce qu&apos;aucune donnée
                publique ne voit — la luminosité réelle, le calme, la qualité de
                la copropriété, les travaux votés. Nous sommes installés{" "}
                <Link href="/agence-immobiliere-villeurbanne" className={A}>
                  87 rue Édouard Vaillant à Villeurbanne
                </Link>
                , à dix minutes de Lyon 3e et de Lyon 6e, et nous intervenons
                sur les neuf arrondissements. Une fois la fourchette connue,
                notre page{" "}
                <Link href="/vendre" className={A}>vendre son bien</Link>{" "}
                détaille l&apos;accompagnement jusqu&apos;à la signature, et nos{" "}
                <Link href="/honoraires" className={A}>honoraires</Link>{" "}
                sont publiés au barème, sans fourchette négociable.
              </p>
            ),
          },
        ]}
        afterSections={<FaqBlock items={FAQ} />}
        ctaTitle={<>Estimez votre bien à <span className="grad-light">Lyon.</span></>}
        ctaText="Gratuit, sans engagement, en moins de 2 minutes : valeur de vente, loyer estimé et rendement."
        primaryHref="/estimation"
        primaryLabel="Lancer mon estimation gratuite"
      />
    </>
  );
}

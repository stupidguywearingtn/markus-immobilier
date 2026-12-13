import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo/share";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/layout/page-hero";
import { Button, ArrowRight } from "@/components/ui/button";
import { EstimationForm } from "@/components/forms/estimation-form";
import { KeysIllust } from "@/components/illustrations/keys";
import { DrawOnScroll } from "@/components/illustrations/draw-on-scroll";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Estimation immobilière en ligne gratuite — rapport en 2 min",
  description:
    "Notre outil d'estimation en ligne, gratuit et sans engagement : valeur de vente, loyer mensuel et taux de rendement de votre bien. Rapport détaillé envoyé par email en moins de 2 minutes.",
  alternates: { canonical: "/estimation" },
  ...shareMeta({
    title: "Estimation immobilière en ligne gratuite — rapport en 2 min",
    description:
      "Valeur de vente, loyer, rendement : votre rapport d'estimation en moins de 2 minutes. Gratuit, sans engagement.",
    path: "/estimation",
  }),
};

// JSON-LD : Service (l'outil d'estimation, différenciateur) + fil d'Ariane.
const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Estimation immobilière en ligne",
  serviceType: "Estimation de bien immobilier",
  description:
    "Estimation gratuite de la valeur de vente, du loyer et du rendement d'un bien à Lyon et Villeurbanne, avec rapport détaillé en moins de 2 minutes.",
  areaServed: ["Villeurbanne", "Lyon", "Métropole de Lyon"],
  url: "https://www.markusimmobilier.fr/estimation",
  provider: {
    "@type": "RealEstateAgent",
    name: "Markus Immobilier",
    telephone: "+33478371367",
    address: {
      "@type": "PostalAddress",
      streetAddress: "87 rue Édouard Vaillant",
      addressLocality: "Villeurbanne",
      postalCode: "69100",
      addressCountry: "FR",
    },
  },
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
};

const LNK =
  "text-anthracite font-semibold underline underline-offset-2 hover:text-sauge";

const BENEFITS = [
  "Estimation de vente",
  "Estimation de location",
  "Taux de rendement",
  "Rapport PDF en moins de 2 min",
  "Gratuit & sans engagement",
];

export default function EstimationPage() {
  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Estimation", path: "/estimation" },
        ])}
      />
      <PageHero
        eyebrow="★ Outil n°1"
        title={
          <>
            Estimation immobilière en ligne{" "}
            <span className="grad-light">gratuite.</span>
          </>
        }
        subtitle="Votre bien estimé en moins de 2 minutes."
        lead={
          <>
            Un outil complet, sur-mesure, qui vous envoie un rapport PDF
            détaillé sur votre mail.{" "}
            <b className="text-blanc">Gratuit</b>,{" "}
            <b className="text-blanc">sans engagement</b>, et conçu par notre
            équipe locale.
          </>
        }
        illustration={
          <DrawOnScroll>
            <KeysIllust size={340} className="illust-on-dark" />
          </DrawOnScroll>
        }
        actions={
          <Button href="#formulaire" variant="cta">
            Estimer mon bien
            <ArrowRight />
          </Button>
        }
      />

      {/* BÉNÉFICES — bandeau juste sous le hero.
          flex-wrap + whitespace-nowrap sur chaque item : chaque libellé reste
          sur UNE seule ligne ; c'est l'item entier qui passe à la ligne suivante
          si besoin (jamais un libellé coupé en deux). */}
      <section className="bg-anthracite text-blanc pb-[40px] lg:pb-[60px] -mt-2 border-b border-white/[0.06]">
        <div className="max-w-content mx-auto px-8 max-md:px-5">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 justify-center md:justify-between">
            {BENEFITS.map((b, i) => (
              <li
                key={i}
                className="flex items-center gap-2.5 text-[14px] text-white/90 whitespace-nowrap"
              >
                <span className="w-6 h-6 shrink-0 rounded-full bg-sauge/20 grid place-items-center">
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="var(--color-sauge)"
                    strokeWidth="2.6"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5L20 6" />
                  </svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FORMULAIRE / RÉSULTAT */}
      <section
        id="formulaire"
        className="relative bg-anthracite py-[100px] max-md:py-[72px] overflow-hidden"
      >
        <DrawOnScroll className="absolute bottom-[40px] right-[2%] z-0 pointer-events-none opacity-50 max-md:hidden">
          <KeysIllust size={200} className="illust-on-dark" />
        </DrawOnScroll>

        <div className="relative z-[1] max-w-content mx-auto px-8 max-md:px-5">
          <Reveal className="text-center mb-12 text-blanc">
            <Eyebrow className="mb-3">3 étapes simples</Eyebrow>
            <h2 className="text-[clamp(30px,4vw,46px)] font-bold tracking-[-0.01em] text-blanc">
              Votre rapport en{" "}
              <span className="grad-light">3 étapes.</span>
            </h2>
            <p className="text-white/65 max-w-[520px] mx-auto mt-3">
              Votre bien · sa localisation · vos coordonnées. C&apos;est tout.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <EstimationForm />
          </Reveal>
        </div>
      </section>

      {/* SUR QUOI REPOSE L'ESTIMATION — contenu statique, SOUS le formulaire.
          29/10/2026 — arbitrage cannibalisation : le tableau des médianes par
          quartier de Villeurbanne vivait ici ET sur
          /estimation-immobiliere-villeurbanne. Une seule page doit porter
          « estimation Villeurbanne » : c'est /estimation-immobiliere-villeurbanne
          (repères par quartier, méthode, FAQ). /estimation reste la page de
          L'OUTIL (« estimation en ligne gratuite ») et renvoie vers elle.
          Ne pas remettre QuartierPrixTable ici.
          ⚠️ NE TOUCHE PAS au bloc résultat de l'outil (consigne client
          « il faut juste rien casser ») : cette section est purement statique
          et vit en dehors de <EstimationForm />. */}
      <section className="bg-blanc py-[100px] max-md:py-[64px]">
        <div className="max-w-[860px] mx-auto px-8 max-md:px-5">
          <Reveal>
            <Eyebrow className="mb-3">La méthode</Eyebrow>
            <h2
              className="font-bold tracking-[-0.01em] text-anthracite mb-4 leading-[1.15]"
              style={{ fontSize: "clamp(22px, 2.6vw, 30px)" }}
            >
              Sur quoi repose l&apos;estimation ?
            </h2>
            <div className="text-[15.5px] leading-relaxed text-[#3d4347] space-y-3">
              <p>
                Sur les ventes réellement signées autour de votre bien, pas sur
                une moyenne d&apos;annonces. L&apos;outil interroge la base DVF
                publiée par l&apos;État — les prix inscrits aux actes notariés —
                puis pondère les comparables selon leur distance et leur
                ancienneté.
              </p>
              <p>
                Un prix au m² de quartier ne remplace pas une estimation :
                l&apos;étage, l&apos;ascenseur, le DPE, l&apos;extérieur et
                l&apos;état déplacent facilement la valeur de 10 à 20 % autour de
                la médiane. C&apos;est précisément ce que le formulaire ci-dessus
                intègre.
              </p>
              <p>
                Pour les repères de prix quartier par quartier, voir notre page{" "}
                <Link href="/estimation-immobiliere-villeurbanne" className={LNK}>
                  estimation immobilière à Villeurbanne
                </Link>{" "}
                ou, pour un bien à Lyon,{" "}
                <Link href="/estimation-immobiliere-lyon" className={LNK}>
                  estimation immobilière à Lyon
                </Link>
                . Nous détaillons aussi le marché sur nos pages{" "}
                <Link href="/agence-immobiliere-gratte-ciel" className={LNK}>
                  Gratte-Ciel
                </Link>
                ,{" "}
                <Link href="/agence-immobiliere-charpennes" className={LNK}>
                  Charpennes
                </Link>{" "}
                et{" "}
                <Link href="/agence-immobiliere-cusset" className={LNK}>
                  Cusset
                </Link>
                , et dans l&apos;Est lyonnais sur{" "}
                <Link href="/vendre-meyzieu" className={LNK}>
                  vendre à Meyzieu
                </Link>
                , où se trouvent la plupart de nos ventes récentes. La méthode
                complète est dans notre analyse des{" "}
                <Link href="/blog/prix-immobilier-villeurbanne-2026" className={LNK}>
                  prix au m² réels par quartier de Villeurbanne
                </Link>
                .
              </p>
              <p>
                Pour refaire ce travail vous-même, étape par étape, et connaître
                les quatre limites que la base DVF documente elle-même — sa date
                d&apos;arrêt, son prix net vendeur, sa surface et l&apos;étage
                absent —, notre guide{" "}
                <Link
                  href="/blog/comment-estimer-son-bien-immobilier-lyon-villeurbanne"
                  className={LNK}
                >
                  comment estimer son bien immobilier soi-même
                </Link>{" "}
                détaille la méthode et ce qu&apos;elle ne peut pas voir.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

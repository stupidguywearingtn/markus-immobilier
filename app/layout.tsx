import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LenisProvider } from "@/components/lenis-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProviderTree } from "@/components/backoffice/ProviderTree";
import { getPublishedFields } from "@/lib/supabase/content";
import { AGENCY_ID } from "@/components/seo/json-ld";
import { GOOGLE_BUSINESS_URL } from "@/lib/google-business";
import "./globals.css";

// Domaine canonique de production (www). Une seule version en canonique.
const SITE_URL = "https://www.markusimmobilier.fr";
// ID Umami Cloud — à définir dans Vercel : NEXT_PUBLIC_UMAMI_WEBSITE_ID
const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Markus Immobilier — Vente, achat, location et gestion à Lyon & Villeurbanne",
    template: "%s · Markus Immobilier",
  },
  description:
    "Agence indépendante à Villeurbanne. Vente, location, gestion. Estimez votre bien gratuitement en moins de 2 minutes.",
  metadataBase: new URL(SITE_URL),
  // PAS de `alternates.canonical` ici : dans l'App Router, les metadata du
  // layout sont héritées par toute page qui ne les surcharge pas. Un canonical
  // « / » posé à ce niveau se retrouvait servi sur /mentions-legales,
  // /confidentialite, /cookies et /espace-client, qui se déclaraient donc
  // comme des doublons de la home. Chaque page pose son propre canonical
  // (la home le fait dans app/page.tsx).
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Markus Immobilier",
    title: "Markus Immobilier — Vente, achat, location et gestion à Lyon & Villeurbanne",
    description:
      "Agence indépendante à Villeurbanne. Vente, location, gestion. Estimez votre bien gratuitement en moins de 2 minutes.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Markus Immobilier",
    description:
      "Vente, achat, location et gestion à Lyon & Villeurbanne. Estimation gratuite en 2 minutes.",
  },
  // Favicons : auto-détectés par Next via app/favicon.ico, app/icon.png (onglet)
  // et app/apple-icon.png (apple-touch-icon / écran d'accueil iOS) — même recette
  // que TEL & CASH. Pas de metadata.icons explicite (évite les balises en double).
  // Vérification Google Search Console — pose le code dans la var d'env
  // GOOGLE_SITE_VERIFICATION (Vercel) → <meta name="google-site-verification">.
  // BING_SITE_VERIFICATION (Vercel, ajouté le 2026-12-07, vide tant que Yanis
  // n'a pas créé la propriété Bing Webmaster Tools) → <meta name="msvalidate.01">.
  // Aucune balise n'est rendue tant que la variable est absente.
  ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.GOOGLE_SITE_VERIFICATION
            ? { google: process.env.GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.BING_SITE_VERIFICATION
            ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#383E42",
  width: "device-width",
  initialScale: 1,
};

// JSON-LD RealEstateAgent — pour Google Knowledge Panel & rich results.
// C'est la description COMPLÈTE de l'agence ; les autres pages ne font que la
// référencer par son `@id` (AGENCY_ID) au lieu de la redécrire à moitié.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": AGENCY_ID,
  name: "Markus Immobilier",
  description:
    "Agence immobilière indépendante à Villeurbanne. Vente, location, gestion, syndic.",
  url: SITE_URL,
  telephone: "+33478371367",
  email: "villeurbanne@markusimmobilier.fr",
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/agence-markus-villeurbanne.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "87 rue Édouard Vaillant",
    addressLocality: "Villeurbanne",
    postalCode: "69100",
    addressCountry: "FR",
  },
  // Coordonnées du 87 rue Édouard Vaillant, géocodées via la Base Adresse
  // Nationale (api-adresse.data.gouv.fr) — correspondance exacte au numéro,
  // score 0,98. Ne pas les remplacer par des coordonnées relevées à la main.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.77238,
    longitude: 4.880949,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "19:00",
      description: "sur rendez-vous",
    },
  ],
  areaServed: ["Villeurbanne", "Lyon", "Métropole de Lyon"],
  // Fiche Google Business Profile (relevée le 09/12/2026, voir lib/google-business.ts).
  hasMap: GOOGLE_BUSINESS_URL,
  sameAs: [
    GOOGLE_BUSINESS_URL,
    "https://www.instagram.com/markusimmobilier/",
    "https://www.tiktok.com/@markusimmobilier",
    "https://x.com/markusimmo_",
    "https://www.youtube.com/@markusimmobilier",
    "https://www.facebook.com/profile.php?id=61566295948630",
    "https://www.linkedin.com/company/markusimmobilier/",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const publishedFields = await getPublishedFields();

  return (
    <html lang="fr" className={`${montserrat.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Skip-link a11y — sr-only par défaut, visible uniquement au focus clavier */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1000] focus:px-5 focus:py-3 focus:bg-anthracite focus:text-blanc focus:font-semibold focus:text-[13px] focus:uppercase focus:tracking-[0.08em] focus:rounded-lg focus:no-underline focus:shadow-lg"
        >
          Aller au contenu
        </a>
        <ProviderTree publishedFields={publishedFields}>
          <LenisProvider>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </LenisProvider>
        </ProviderTree>
        {/* Umami — analytics cookieless / RGPD-friendly (pas de bandeau cookies).
            Ne se charge que si NEXT_PUBLIC_UMAMI_WEBSITE_ID est défini. */}
        {UMAMI_ID && (
          <Script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={UMAMI_ID}
            strategy="afterInteractive"
          />
        )}
        {/* Vercel Speed Insights — Core Web Vitals, cookieless.
            À activer aussi dans Vercel : projet → Speed Insights → Enable. */}
        <SpeedInsights />
      </body>
    </html>
  );
}

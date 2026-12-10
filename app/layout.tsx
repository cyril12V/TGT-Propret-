import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Jost } from "next/font/google";
import AdsTracking from "@/components/AdsTracking";
import CookieBanner from "@/components/CookieBanner";
import { SITE } from "@/lib/constants";
import { buildMetadata, localBusinessJsonLd, webSiteJsonLd } from "@/lib/seo";
import { StickyCTA } from "@/components/layout/StickyCTA";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...buildMetadata({
    // Mot-clé en tête, marque en fin : c'est la partie gauche du title que
    // Google tronque le moins et que l'utilisateur lit en premier.
    title: `${SITE.tagline} | ${SITE.name}`,
    description: SITE.description,
    path: "/",
    keywords: [
      "entreprise de nettoyage Paris",
      "entreprise de nettoyage 93",
      "société de nettoyage Paris",
      "nettoyage bureaux Paris",
      "nettoyage bureaux Île-de-France",
      "nettoyage restaurant Paris",
      "nettoyage commerce Paris",
      "nettoyage copropriété Paris",
      "nettoyage Paris",
      "devis nettoyage Paris",
      "nettoyage de fin de chantier",
      "ménage à domicile Paris",
      "nettoyage Île-de-France",
      "TGT Propreté",
    ],
  }),
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  verification: {
    // Renseigner le code de vérification Google Search Console après ajout de la propriété
    // google: "XXXXXXXXXXXXXXXXXXXXXX",
  },
};

/** Balise Google Ads. Identifiant public, pas un secret. */
const AW_ID = "AW-18577521755";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0D2244",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-[var(--color-navy)] focus:text-white focus:px-4 focus:py-2"
        >
          Aller au contenu principal
        </a>

        {/* ── Google Ads : consentement refusé par défaut ───────────────────
            Ce script doit rester AVANT celui de googletagmanager.com : le
            mode consentement v2 ne vaut que si l'état « denied » est posé
            avant que la balise ne se charge. Dans l'autre ordre, un cookie
            publicitaire part avant tout accord.

            `wait_for_update: 500` laisse une demi-seconde au bandeau pour
            remonter un accord déjà donné lors d'une visite précédente, sinon
            la première page vue d'un visiteur consentant ne serait pas
            attribuée.

            `ads_data_redaction` masque les identifiants tant que le refus
            tient ; `url_passthrough` fait suivre le gclid dans l'URL quand
            les cookies sont refusés, pour ne pas perdre toute attribution. */}
        <Script id="google-consent-config" strategy="afterInteractive">{`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied',
    ad_personalization: 'denied', analytics_storage: 'denied',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);
  try {
    var c = JSON.parse(localStorage.getItem('tgt-consent') || 'null');
    if (c && c.ads && Date.now() - c.ts < 182 * 864e5) {
      gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted',
        ad_personalization: 'granted', analytics_storage: 'granted' });
    }
  } catch (e) {}
  gtag('js', new Date());
  gtag('config', '${AW_ID}', { allow_enhanced_conversions: true });
`}</Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${AW_ID}`}
          strategy="afterInteractive"
        />

        {children}
        <StickyCTA />
        {/* Clics sur les liens tel: du site entier, et mémorisation du gclid. */}
        <AdsTracking />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd()),
          }}
        />
        {/* Entité `#website`, citée par le `isPartOf` de chaque WebPage. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd()),
          }}
        />
      </body>
    </html>
  );
}
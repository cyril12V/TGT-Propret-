import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Jost } from "next/font/google";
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
        {children}
        <StickyCTA />
        {/* ── Google Ads (gtag.js) ──────────────────────────────────────────
            `afterInteractive` est le bon choix : le script part après
            l'hydratation, il ne retarde donc ni le premier affichage ni le
            LCP. C'est le seul script tiers du site.

            Les cookies publicitaires qu'il dépose sont décrits dans la
            section « Cookies » de /politique-confidentialite — les deux
            doivent rester en accord.

            ⚠ La balise seule ne mesure aucune conversion. Il faut créer les
              actions de conversion dans Google Ads (« Demande de devis »,
              « Appel téléphonique ») et câbler leur libellé sur l'envoi du
              formulaire et le clic téléphone, sinon on paie des clics sans
              savoir lesquels rapportent. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18577521755"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18577521755');

            function gtagSendEvent(url) {
              var callback = function () {
                if (typeof url === 'string') {
                  window.location = url;
                }
              };
              gtag('event', 'ads_conversion_Request_quote_1', {
                'event_callback': callback,
                'event_timeout': 2000,
              });
              return false;
            }
          `}
        </Script>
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
import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CandidatureForm } from "@/components/sections/CandidatureForm";
import { SITE } from "@/lib/constants";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

// La section de candidature occupait le bas de la page d'accueil, où arrivent
// les annonces Google : un prospect qui descendait jusqu'au bout tombait sur
// « postuler » au lieu d'une demande de devis. Elle vit ici, sur sa propre
// page, telle quelle — même composant, même envoi, même traitement du CV.
export const metadata: Metadata = buildMetadata({
  title: "Recrutement — TGT Propreté",
  description:
    "Rejoignez l'équipe TGT Propreté : agents de nettoyage en Île-de-France. Envoyez votre candidature et votre CV.",
  path: "/recrutement",
});

export default function RecrutementPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <header className="bg-[var(--color-navy)] px-5 pb-10 pt-32 text-white md:px-10 md:pt-36">
          <div className="container-tgt">
            <nav aria-label="Fil d'Ariane" className="text-xs text-white/55">
              <Link href="/" className="hover:text-[var(--color-gold)]">
                Accueil
              </Link>
              <span aria-hidden="true"> / </span>
              <span className="text-white">Recrutement</span>
            </nav>
          </div>
        </header>

        <CandidatureForm />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Accueil", url: SITE.url },
              { name: "Recrutement", url: `${SITE.url}/recrutement` },
            ]),
          ),
        }}
      />
    </>
  );
}

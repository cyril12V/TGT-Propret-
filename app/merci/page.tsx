import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CONTACT, OPENING_HOURS } from "@/lib/constants";

// `noindex` : c'est une page de confirmation, atteinte seulement après l'envoi
// d'un formulaire. Indexée, elle apparaîtrait dans les résultats sans contexte
// et fausserait le comptage des conversions si un visiteur y arrivait par
// Google. Elle est aussi exclue du sitemap.
export const metadata: Metadata = {
  title: "Demande envoyée — TGT Propreté",
  robots: { index: false, follow: false },
};

export default function MerciPage() {
  const phone = CONTACT.phones[0];

  return (
    <>
      <Nav />
      <main id="main">
        <section className="bg-[var(--color-navy)] px-5 pb-20 pt-36 text-white md:px-10 md:pb-28 md:pt-44">
          <div className="container-tgt max-w-3xl text-center">
            <SectionLabel onDark centered>
              Demande reçue
            </SectionLabel>

            <h1 className="mt-4 font-serif text-[clamp(34px,5vw,62px)] font-light leading-[1.05]">
              Merci, votre demande est bien{" "}
              <em className="italic text-[var(--color-gold)]">envoyée</em>
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-40"
              style={{
                background:
                  "linear-gradient(to right, transparent, var(--color-gold), transparent)",
              }}
            />

            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Nous revenons vers vous sous 24&nbsp;heures avec un devis
              détaillé, gratuit et sans engagement. Pour aller plus vite, un
              appel direct reste le plus efficace.
            </p>

            {phone && (
              <a
                href={`tel:${phone.tel}`}
                className="mt-10 inline-flex items-center gap-3 bg-[var(--color-gold)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-navy)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-gold-2)]"
              >
                <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
                {phone.label}
              </a>
            )}

            <p className="mt-5 text-sm text-white/55">{OPENING_HOURS.label}</p>

            <p className="mt-12">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)] hover:underline"
              >
                Retour à l&apos;accueil{" "}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// components/CookieBanner.tsx
//
// Obligatoire en France : la CNIL exige un consentement préalable au dépôt de
// cookies publicitaires, et Google l'impose aussi en Europe via le mode
// consentement v2.
//
// « Accepter » et « Refuser » ont exactement le même style et le même poids
// visuel : un bouton de refus moins visible que celui d'acceptation est
// précisément ce que la CNIL sanctionne.
//
// Le choix est conservé 6 mois, puis le bandeau revient.
// ─────────────────────────────────────────────────────────────────────────────

"use client";

import { useEffect, useState } from "react";
import { saveClickIdsFromUrl } from "@/lib/ads";

const KEY = "tgt-consent";
const SIX_MOIS = 182 * 864e5;

export default function CookieBanner() {
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    // Lecture après montage : `localStorage` n'existe pas au rendu serveur, et
    // y toucher pendant le rendu provoquerait une divergence d'hydratation.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initialisation unique au montage, pas de rendu en cascade
    setOuvert(() => {
      try {
        const c = JSON.parse(localStorage.getItem(KEY) || "null") as
          | { ads?: boolean; ts?: number }
          | null;
        return !c || !c.ts || Date.now() - c.ts > SIX_MOIS;
      } catch {
        // Stockage bloqué : on demande, on ne suppose pas un accord.
        return true;
      }
    });

    // Le lien « Gérer les cookies » du pied de page rouvre le bandeau.
    const reouvrir = () => setOuvert(true);
    window.addEventListener("tgt:cookies", reouvrir);
    return () => window.removeEventListener("tgt:cookies", reouvrir);
  }, []);

  const choisir = (accepte: boolean) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ads: accepte, ts: Date.now() }));
    } catch {
      // Sans stockage, le choix ne survivra pas au rechargement : on l'applique
      // quand même pour la visite en cours.
    }

    const v = accepte ? "granted" : "denied";
    window.gtag?.("consent", "update", {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });

    // L'identifiant de clic n'est mémorisé qu'après accord : jusqu'ici
    // `saveClickIdsFromUrl()` sortait sans rien écrire.
    if (accepte) saveClickIdsFromUrl();

    setOuvert(false);
  };

  if (!ouvert) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      // `bottom-20` sur mobile : la barre fixe « Appeler » occupe le bas de
      // l'écran et doit rester visible. `z-[95]` la dépasse (elle est en
      // z-[90]) pour que le bandeau ne puisse jamais passer dessous.
      className="fixed inset-x-3 bottom-20 z-[95] mx-auto max-w-xl border border-[var(--color-navy)]/15 bg-white p-5 text-sm leading-relaxed text-[var(--color-muted)] shadow-[0_16px_48px_rgba(13,34,68,0.18)] md:bottom-4 md:p-6"
    >
      <p>
        Nous utilisons des cookies pour mesurer l&apos;efficacité de nos
        publicités Google. Vous pouvez accepter ou refuser, et changer
        d&apos;avis à tout moment avec «&nbsp;Gérer les cookies&nbsp;» en bas de
        page.{" "}
        <a
          href="/politique-confidentialite"
          className="text-[var(--color-gold-text)] underline hover:text-[var(--color-navy)]"
        >
          En savoir plus
        </a>
      </p>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choisir(false)}
          className="flex-1 border border-[var(--color-navy)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-navy)] transition-colors hover:bg-[var(--color-navy)] hover:text-white"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choisir(true)}
          className="flex-1 border border-[var(--color-navy)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-navy)] transition-colors hover:bg-[var(--color-navy)] hover:text-white"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}

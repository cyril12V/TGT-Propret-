// ─────────────────────────────────────────────────────────────────────────────
// components/AdsTracking.tsx
//
// Un seul écouteur pour TOUS les liens `tel:` du site : en-tête, pied de page,
// barre mobile « Appeler », pages services, pages villes, formulaire de devis.
// Les liens eux-mêmes ne sont pas modifiés — ajouter un `onClick` sur chacun
// aurait voulu dire toucher une dizaine de composants et oublier le prochain.
// ─────────────────────────────────────────────────────────────────────────────

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { saveClickIdsFromUrl, trackPhoneClick } from "@/lib/ads";

export default function AdsTracking() {
  const pathname = usePathname();

  // À chaque changement de page : on relit la query, car un visiteur peut
  // arriver d'une annonce sur n'importe quelle page du site.
  useEffect(() => {
    saveClickIdsFromUrl();
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const cible = e.target as HTMLElement | null;
      if (cible?.closest?.('a[href^="tel:"]')) trackPhoneClick();
    };
    // `capture: true` : l'événement est vu avant qu'un gestionnaire de la page
    // puisse l'arrêter, et avant que le navigateur ne quitte la page.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// lib/ads.ts — Suivi des conversions Google Ads
//
// Rien ne part vers Google avant que le visiteur ait accepté les cookies dans
// le bandeau (voir components/CookieBanner.tsx). Le consentement est posé en
// « denied » par défaut dans app/layout.tsx, et `gtag` respecte ce réglage de
// lui-même : les appels ci-dessous sont donc sûrs même sans accord, Google se
// contente de ne rien enregistrer.
//
// `window.gtag` est typé plutôt que forcé en `any` : la règle ESLint du projet
// refuse `any`, et un typage explicite documente ce que la balise attend.
// ─────────────────────────────────────────────────────────────────────────────

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

/** Libellés des actions de conversion, créés dans l'interface Google Ads. */
export const SEND_TO = {
  devis: "AW-18577521755/U_fBCKH8tMkdENv4uZpF", // conversion « Demande de devis »
  telephone: "AW-18577521755/7h50CKT8tMkdENv4uZpF", // conversion « Clic sur le téléphone »
};

const gtag: GtagFn = (...args) => {
  if (typeof window !== "undefined" && window.gtag) window.gtag(...args);
};

/** 06 12 34 56 78 → +33612345678 (format exigé par Google). */
export function toE164FR(phone: string) {
  const d = phone.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) return d;
  if (d.startsWith("0033")) return "+" + d.slice(2);
  if (d.startsWith("0")) return "+33" + d.slice(1);
  return d;
}

const KEYS = ["gclid", "gbraid", "wbraid"] as const;
const STORE = "tgt-click-ids";
const CONSENT = "tgt-consent";

type ConsentRecord = { ads?: boolean; ts?: number };

function readConsent(): ConsentRecord | null {
  try {
    return JSON.parse(localStorage.getItem(CONSENT) || "null") as ConsentRecord | null;
  } catch {
    return null;
  }
}

const hasAdsConsent = () => Boolean(readConsent()?.ads);

/**
 * Garde l'identifiant du clic Google 90 jours, et seulement si le visiteur a
 * accepté les cookies. C'est lui qui permet d'attribuer une demande de devis
 * à l'annonce qui l'a amenée, même si le formulaire est envoyé plus tard.
 */
export function saveClickIdsFromUrl() {
  try {
    if (!hasAdsConsent()) return;
    const p = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    KEYS.forEach((k) => {
      const v = p.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) {
      localStorage.setItem(STORE, JSON.stringify({ ...found, ts: Date.now() }));
    }
  } catch {
    // localStorage indisponible (navigation privée stricte, cookies bloqués) :
    // on perd l'attribution, pas la demande de devis.
  }
}

export function getClickIds(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const p = new URLSearchParams(window.location.search);
    KEYS.forEach((k) => {
      const v = p.get(k);
      if (v) out[k] = v;
    });
    if (Object.keys(out).length) return out;

    const raw = JSON.parse(localStorage.getItem(STORE) || "null") as
      | (Record<string, string> & { ts: number })
      | null;
    if (raw && Date.now() - raw.ts < 90 * 864e5) {
      const { ts: _ts, ...ids } = raw;
      return ids;
    }
  } catch {
    // idem : pas d'attribution, mais rien de cassé.
  }
  return out;
}

/**
 * Conversion « Demande de devis », avec l'e-mail et le téléphone pour les
 * conversions améliorées. Google les hache lui-même côté navigateur et ne les
 * transmet que si le visiteur a accepté — ils ne quittent jamais la page en
 * clair.
 *
 * `done` est appelé quand l'envoi est parti, ou au bout de 800 ms au plus
 * tard : sans ce garde-fou, une redirection immédiate couperait la requête, et
 * un visiteur dont le bloqueur empêche l'appel resterait bloqué sur le
 * formulaire.
 */
export function trackLead(
  lead: { email?: string; phone?: string; id?: string },
  done?: () => void,
) {
  let called = false;
  const finish = () => {
    if (!called) {
      called = true;
      done?.();
    }
  };

  gtag("set", "user_data", {
    ...(lead.email ? { email: lead.email.trim().toLowerCase() } : {}),
    ...(lead.phone ? { phone_number: toE164FR(lead.phone) } : {}),
  });
  gtag("event", "conversion", {
    send_to: SEND_TO.devis,
    ...(lead.id ? { transaction_id: lead.id } : {}),
    event_callback: finish,
  });

  setTimeout(finish, 800);
}

/** Conversion « Clic sur le téléphone ». */
export function trackPhoneClick() {
  gtag("event", "conversion", { send_to: SEND_TO.telephone });
}

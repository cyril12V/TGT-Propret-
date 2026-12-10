import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Star } from "lucide-react";
import {
  CONTACT,
  GOOGLE_MAPS_URL,
  IDF_DEPARTMENTS,
  OPENING_HOURS,
  SITE,
  formatRating,
} from "@/lib/constants";
import { getGooglePlaceData } from "@/lib/google-reviews";
import { SERVICES } from "@/lib/services";
import { PARIS_ARRONDISSEMENTS, ordinalFr } from "@/lib/zones-paris";
import { ZONES } from "@/lib/zones";
import { SocialIcon } from "@/components/ui/SocialIcon";
import ManageCookiesButton from "@/components/ManageCookiesButton";
import { ScrollTopLogo } from "@/components/ui/ScrollTopLogo";

// Composant serveur asynchrone : la note Google est lue au rendu. L'appel est
// mis en cache 24h par Next et dédupliqué, donc une seule requête couvre tout
// le build malgré les 79 pages qui affichent ce pied de page.
export async function Footer() {
  const year = new Date().getFullYear();
  const { rating, reviewCount } = await getGooglePlaceData();

  return (
    <footer className="bg-[var(--color-navy)] px-5 pb-7 pt-15 text-white md:px-10 md:pt-16">
      <div className="container-tgt">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="font-serif text-3xl font-light tracking-[0.15em] text-white">
              TGT<span className="text-[var(--color-gold)]">Propreté</span>{" "}
              <span className="text-sm tracking-wider text-white/65">Soigné</span>
              <div className="mt-6 w-24 h-[2px] bg-gradient-to-r from-transparent to-[#c9a84c]"></div>
            </div>

            <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-white/70">
              Entreprise de nettoyage professionnel à Paris et en Île-de-France.
              Devis gratuit sous 24h.
            </p>

            {/* Note lue sur la fiche Google au rendu, mise en cache 24h. Elle
                était recopiée à la main (« 5,0 sur 16 avis ») et avait dérivé :
                la fiche affichait 4,8 sur 17 au 24/11/2026. Si Google ne
                répond pas, le badge disparaît au lieu d'afficher une valeur
                de remplacement. */}
            {rating !== null && reviewCount !== null && (
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 border border-white/15 px-4 py-2.5 transition-colors hover:border-[var(--color-gold)]"
              >
                <span
                  className="flex gap-0.5 text-[var(--color-gold)]"
                  aria-hidden="true"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <span className="text-xs text-white/70">
                  <strong className="font-semibold text-white">
                    {formatRating(rating)}/5
                  </strong>{" "}
                  · {reviewCount} avis Google
                </span>
              </a>
            )}
            <ul className="mt-6 flex gap-3" aria-label="Réseaux sociaux">
              {CONTACT.socials.map((s, i) => {
                // On vérifie si c'est le deuxième élément (index === 1)
                const isSecond = i === 1;

                return (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      aria-label={s.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-[5px] flex h-10 w-10 items-center justify-center border transition-all
            ${isSecond
                          ? "border-[#ceb774] text-[#ceb774] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                          : "border-white text-white hover:border-[#ceb774] hover:text-[#ceb774]"
                        }`}
                    >
                      <SocialIcon name={s.name} size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>

            <ScrollTopLogo />

          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Services
            </h2>
            <Link
              href="/services"
              className="mb-3 inline-flex min-h-11 items-center text-sm font-semibold text-white/80 transition-colors hover:text-[var(--color-gold)]"
            >
              Toutes nos prestations →
            </Link>
            <ul className="space-y-2.5 text-sm text-white/75">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="transition-colors hover:text-[var(--color-gold)]"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Ressources
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-[var(--color-gold)]"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/devis"
                  className="transition-colors hover:text-[var(--color-gold)]"
                >
                  Demander un devis
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Paris
            </h2>
            <Link
              href="/zones/paris"
              className="mb-3 inline-flex min-h-11 items-center text-sm font-semibold text-white/80 transition-colors hover:text-[var(--color-gold)]"
            >
              Tous arrondissements →
            </Link>
            <ul className="columns-2 gap-x-4 text-[13px] text-white/60 sm:columns-2">
              {[...PARIS_ARRONDISSEMENTS]
                .sort((a, b) => a.number - b.number)
                .map((a) => (
                  <li key={a.slug} className="break-inside-avoid">
                    <Link
                      href={`/zones/paris/${a.slug}`}
                      className="block py-1.5 transition-colors hover:text-[var(--color-gold)]"
                    >
                      Paris {ordinalFr(a.number)}
                    </Link>
                  </li>
                ))}
            </ul>

            <h2 className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Île-de-France
            </h2>
            <Link
              href="/zones"
              className="mb-3 inline-flex min-h-11 items-center text-sm font-semibold text-white/80 transition-colors hover:text-[var(--color-gold)]"
            >
              Toutes nos zones →
            </Link>
            <ul className="columns-2 gap-x-4 text-[13px] text-white/60">
              {ZONES.map((z) => (
                <li key={z.slug} className="break-inside-avoid">
                  <Link
                    href={`/zones/${z.slug}`}
                    className="block py-1.5 transition-colors hover:text-[var(--color-gold)]"
                  >
                    {z.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/65">
              Départements desservis :{" "}
              {IDF_DEPARTMENTS.map((d) => d.code).join(" · ")}
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-white/75">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-gold)]"
                  >
                    <Phone size={13} strokeWidth={1.8} aria-hidden="true" />
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-gold)]"
                >
                  <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin
                  size={13}
                  strokeWidth={1.8}
                  className="mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {CONTACT.address.street}
                  <br />
                  {CONTACT.address.postalCode} {CONTACT.address.city}
                </span>
              </li>
              {/* Horaires visibles : ils doivent être lisibles sur le site, pas
                  seulement déclarés en JSON-LD. Google croise le site, la
                  fiche et les annuaires — les trois doivent dire la même
                  chose, et c'est la fiche qui fait foi (voir OPENING_HOURS). */}
              <li className="inline-flex items-start gap-2">
                <Clock
                  size={13}
                  strokeWidth={1.8}
                  className="mt-0.5"
                  aria-hidden="true"
                />
                <span>{OPENING_HOURS.label}</span>
              </li>
            </ul>
            <h2 className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Légal
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-[var(--color-gold)]"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="transition-colors hover:text-[var(--color-gold)]"
                >
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                {/* Même style que les liens voisins : la CNIL demande que
                    retirer son consentement soit aussi simple que le donner. */}
                <ManageCookiesButton className="transition-colors hover:text-[var(--color-gold)]" />
              </li>
              <li>
                <Link
                  href="/recrutement"
                  className="transition-colors hover:text-[var(--color-gold)]"
                >
                  Recrutement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 pt-7 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <span>© {year} {SITE.name} — Tous droits réservés</span>
          <span>
            Siège : {CONTACT.address.city}, {CONTACT.address.postalCode} ·{" "}
            {CONTACT.address.region}
          </span>
        </div>
      </div>
    </footer >
  );
}

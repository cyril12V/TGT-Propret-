// Le pied de page est un composant serveur : ce petit bouton client lui permet
// de rouvrir le bandeau de consentement sans passer tout le Footer en client.

"use client";

export default function ManageCookiesButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("tgt:cookies"))}
    >
      Gérer les cookies
    </button>
  );
}

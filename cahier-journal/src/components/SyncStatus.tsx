/**
 * Bandeau de synchronisation visible
 * -----------------------------------
 * Petit indicateur discret, présent en haut de toutes les vues, qui montre
 * l'heure de la dernière synchro avec le cahier « maître » (journal.json) et
 * permet de forcer une actualisation en un clic. Objectif : ne plus jamais se
 * demander « est-ce que je vois bien la dernière version ? ».
 *
 * La synchro est aussi automatique (au démarrage et à chaque retour sur
 * l'appli) ; ce bandeau rend l'état visible et offre un bouton manuel.
 */
import { useState } from "react";
import { useStore } from "../lib/store";

export function SyncStatus() {
  const { lastCloudSync, syncCloud } = useStore();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const heure = lastCloudSync
    ? new Date(lastCloudSync).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  const actualiser = async () => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await syncCloud(false);
      setMsg(
        r.added > 0 || r.updated > 0
          ? `Contenu mis à jour ✓ (${r.added + r.updated})`
          : "Déjà à jour ✓",
      );
    } catch {
      setMsg("Hors ligne — réessaie plus tard");
    } finally {
      setBusy(false);
      window.setTimeout(() => setMsg(null), 5000);
    }
  };

  return (
    <div className="mb-3 flex items-center justify-end gap-2 text-xs text-slate-500">
      {msg && (
        <span className="font-semibold text-ink-700 dark:text-ink-200">
          {msg}
        </span>
      )}
      <span className="hidden sm:inline">
        Synchro&nbsp;: <b>{heure}</b>
      </span>
      <button
        type="button"
        onClick={actualiser}
        disabled={busy}
        title="Récupérer la dernière version du cahier"
        className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 font-semibold text-ink-700 shadow-sm transition hover:border-ink-400 hover:text-ink-900 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-ink-200"
      >
        <span className={busy ? "inline-block animate-spin" : ""}>🔄</span>
        <span>{busy ? "Synchro…" : "Actualiser"}</span>
      </button>
    </div>
  );
}

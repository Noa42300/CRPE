/**
 * Français — Atelier d'écriture « Mon personnage » (réinvestir les adjectifs).
 * Chaque élève reçoit UN personnage différent (PDF 24 personnages, 1 par page)
 * et écrit 4 à 5 lignes pour le décrire avec des adjectifs, sur le cahier gris.
 * Ici : un support à PROJETER (consigne + méthode + exemple + boîte à adjectifs).
 */
const FR = "#1d4ed8";

export function DescriptionPersoConsigne() {
  return (
    <div className="w-[92vw] max-w-[900px] rounded-2xl bg-white p-6 shadow-2xl sm:p-8" style={{ fontFamily: "'Lexend','Nunito',sans-serif", color: "#1f2937" }}>
      <div className="flex items-center gap-3">
        <span className="rounded-xl px-3 py-1 text-sm font-extrabold uppercase tracking-wide text-white" style={{ background: FR }}>Atelier d'écriture</span>
        <h2 className="text-2xl font-extrabold sm:text-3xl" style={{ color: FR }}>Mon personnage</h2>
      </div>

      <p className="mt-4 text-lg">👀 J'observe <b>mon personnage</b> (chacun le sien). Sur mon <b>cahier gris</b>, j'écris <b>4 à 5 lignes</b> pour le décrire avec des <b>adjectifs</b>.</p>

      <div className="mt-4 rounded-xl border-2 p-4" style={{ borderColor: "#bfdbfe", background: "#eff6ff" }}>
        <p className="font-extrabold" style={{ color: FR }}>Pour écrire, je pense à :</p>
        <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[17px]">
          <li>la <b>forme</b> de sa tête (carrée, ronde, pointue…) ;</li>
          <li>ses <b>couleurs</b> et ses <b>vêtements</b> (un pull rayé, rouge…) ;</li>
          <li>ce qu'il <b>porte</b> ou ce qu'il <b>tient</b> (un chapeau, une fleur…) ;</li>
          <li>son <b>caractère</b> (il a l'air joyeux, rigolo, gentil…).</li>
        </ul>
      </div>

      <div className="mt-4 rounded-xl border-2 border-dashed p-4" style={{ borderColor: "#94a3b8" }}>
        <p className="text-sm font-extrabold uppercase tracking-wide text-slate-500">Exemple (à lire ensemble)</p>
        <p className="mt-1 text-[17px] italic">« Mon personnage a une <b>grande</b> tête <b>carrée</b> et <b>verte</b>. Il porte un pull <b>jaune</b> à <b>petits</b> pois et un <b>joli</b> chapeau <b>noir</b>. Il tient un <b>gros</b> ballon <b>rouge</b>. Il a l'air <b>joyeux</b> et très <b>rigolo</b> ! »</p>
      </div>

      <div className="mt-4 rounded-xl p-3 text-[15px]" style={{ background: "#f1f5f9", color: "#334155" }}>
        <b style={{ color: "#0f172a" }}>Boîte à adjectifs :</b> grand · petit · rond · carré · pointu · gigantesque · minuscule · rayé · à pois · coloré · joyeux · souriant · rigolo · élégant · gentil · drôle · bleu · rouge · vert · doux
      </div>
    </div>
  );
}

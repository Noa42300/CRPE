/**
 * Rituel du matin — « Le problème du jour » (à PROJETER + RECOPIER).
 * -----------------------------------------------------------------
 * Un problème écrit projeté le matin : les élèves le recopient dans le cahier
 * gris, puis le résolvent. Préparé d'avance (plusieurs jours) → rien à écrire au
 * tableau le matin. Énoncés différenciés CE1 / CE2 ; correction côté maître.
 * (À ne pas confondre avec ProblemeRituel.tsx = encadrés à découper/coller.)
 */
import { useState } from "react";

const MA = "#0e7490";
const FONT = "'Lexend','Nunito',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

interface Prob { titre: string; ce1: string; ce2: string; rep1: string; rep2: string }
const PROBLEMES: Prob[] = [
  { titre: "Les billes",
    ce1: "Léa a 14 billes. Son frère lui en donne 8. Combien de billes a-t-elle maintenant ?",
    ce2: "Léa a 36 billes. Son frère lui en donne 27, puis elle en perd 9. Combien lui en reste-t-il ?",
    rep1: "14 + 8 = 22 billes.", rep2: "36 + 27 = 63 ; 63 − 9 = 54 billes." },
  { titre: "La récré",
    ce1: "Dans la cour, il y a 13 CE1 et 11 CE2. Combien d'élèves jouent en tout ?",
    ce2: "Dans la cour, 24 élèves jouent. On veut faire des équipes de 4. Combien d'équipes peut-on faire ?",
    rep1: "13 + 11 = 24 élèves.", rep2: "24 ÷ 4 = 6 équipes." },
  { titre: "Les gâteaux",
    ce1: "Maman a fait 20 gâteaux. On en mange 7. Combien reste-t-il de gâteaux ?",
    ce2: "Le boulanger range 8 boîtes de 6 gâteaux. Combien de gâteaux range-t-il ?",
    rep1: "20 − 7 = 13 gâteaux.", rep2: "8 × 6 = 48 gâteaux." },
  { titre: "Pair ou impair ?",
    ce1: "Il y a 12 enfants. Peut-on les mettre deux par deux sans qu'il en reste un seul ? Pourquoi ?",
    ce2: "Il y a 17 enfants. Peut-on les mettre deux par deux ? Combien d'équipes de 2, et combien reste-t-il ?",
    rep1: "Oui : 12 est pair (6 paires, 0 reste).", rep2: "Non : 17 est impair → 8 paires et il reste 1 enfant." },
  { titre: "Les images",
    ce1: "Tom a 15 images. Il en colle 6 dans son cahier. Combien lui en reste-t-il ?",
    ce2: "Tom a 3 paquets de 10 images et 8 images seules. Combien a-t-il d'images en tout ?",
    rep1: "15 − 6 = 9 images.", rep2: "3 × 10 = 30 ; 30 + 8 = 38 images." },
];

export function ProblemeDuJour() {
  const [i, setI] = useState(0);
  const [rep, setRep] = useState(false);
  const p = PROBLEMES[i];
  return (
    <div className="w-[92vw] max-w-[920px] rounded-2xl bg-white p-6 shadow-2xl sm:p-8" style={{ fontFamily: FONT, color: "#1f2937" }}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-xl px-3 py-1 text-sm font-extrabold uppercase tracking-wide text-white" style={{ background: MA }}>Rituel · Le problème du jour</span>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">✏️ Je recopie dans le cahier gris, puis je résous</span>
        <div className="ml-auto flex gap-1.5">
          {PROBLEMES.map((_, k) => (
            <button key={k} onClick={() => { setI(k); setRep(false); }} className="h-7 w-7 rounded-full text-xs font-bold" style={{ background: k === i ? MA : "#e2e8f0", color: k === i ? "#fff" : "#475569" }}>{k + 1}</button>
          ))}
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-extrabold" style={{ color: MA }}>{p.titre}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border-2 p-4" style={{ borderColor: "#bae6fd", background: "#f0f9ff" }}>
          <div className="text-xs font-extrabold uppercase tracking-wide" style={{ color: MA }}>CE1</div>
          <p className="mt-1 text-xl" style={{ fontFamily: CURSIVE }}>{p.ce1}</p>
        </div>
        <div className="rounded-2xl border-2 p-4" style={{ borderColor: "#bfdbfe", background: "#eff6ff" }}>
          <div className="text-xs font-extrabold uppercase tracking-wide" style={{ color: "#1d4ed8" }}>CE2</div>
          <p className="mt-1 text-xl" style={{ fontFamily: CURSIVE }}>{p.ce2}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button onClick={() => setRep((r) => !r)} className="rounded-full px-5 py-2 font-bold text-white" style={{ background: MA }}>{rep ? "Cacher la correction" : "Correction (maître)"}</button>
        {rep && (
          <div className="text-sm text-stone-600"><b>CE1 :</b> {p.rep1} &nbsp;·&nbsp; <b>CE2 :</b> {p.rep2}</div>
        )}
      </div>
      <p className="mt-3 text-xs text-stone-400">Méthode : je relis, je souligne la question, je choisis mon calcul, j'écris une phrase réponse.</p>
    </div>
  );
}

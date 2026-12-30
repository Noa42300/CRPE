/**
 * Rituel P3 — PROBLÈMES CONCRETS (contextes qui parlent aux élèves : squishies,
 * Ligamis, foot, gym, récré…). Double niveau : CE1 additions/soustractions,
 * CE2 multiplication (les CE1 regardent à la correction, vers la multiplication).
 * On montre PLUSIEURS TECHNIQUES pour résoudre (schéma en barres, dessin de
 * paquets, calcul + phrase réponse). À projeter + recopier dans le cahier gris.
 */
import { useState } from "react";

const MA = "#0e7490";
const BLEU = "#1d4ed8";
const BRUN = "#b45309";

type Pb = {
  theme: string; emoji: string;
  ce1: string; ce1op: string; ce1rep: string; ce1tech: string;
  ce2: string; ce2op: string; ce2rep: string; ce2tech: string;
};
const PBS: Pb[] = [
  {
    theme: "Les squishies", emoji: "🧸",
    ce1: "Léa a 18 squishies. Son amie lui en donne 7. Combien de squishies a-t-elle maintenant ?",
    ce1op: "18 + 7 = 25", ce1rep: "Léa a 25 squishies.",
    ce1tech: "Schéma en barres : [18] et [7] réunis → on cherche le tout. Technique : 18 + 2 = 20, puis + 5 = 25.",
    ce2: "Un paquet contient 6 squishies. Le maître achète 4 paquets. Combien de squishies en tout ?",
    ce2op: "6 × 4 = 24", ce2rep: "Il y a 24 squishies.",
    ce2tech: "Je dessine 4 paquets de 6 (paquets égaux → multiplication). Technique : 6 × 4 = 6 + 6 + 6 + 6, ou le double de 6×2 (12→24).",
  },
  {
    theme: "Le foot à la récré", emoji: "⚽",
    ce1: "À la récré, 24 enfants jouent au foot. La cloche sonne : 9 rentrent en classe. Combien restent dans la cour ?",
    ce1op: "24 − 9 = 15", ce1rep: "Il reste 15 enfants.",
    ce1tech: "Schéma en barres : [24] au total, j'enlève [9]. Technique : 24 − 10 = 14, puis + 1 = 15.",
    ce2: "On forme 4 équipes de 5 joueurs pour le tournoi. Combien de joueurs au total ?",
    ce2op: "4 × 5 = 20", ce2rep: "Il y a 20 joueurs.",
    ce2tech: "Je dessine 4 équipes de 5 (paquets égaux). Technique : 4 × 5 = 2 × 10 = 20.",
  },
  {
    theme: "La gymnastique", emoji: "🤸",
    ce1: "En salle de gym, il y a 13 enfants. 8 autres arrivent. Combien d'enfants font de la gym ?",
    ce1op: "13 + 8 = 21", ce1rep: "Il y a 21 enfants.",
    ce1tech: "Schéma en barres : [13] et [8] réunis. Technique : 13 + 7 = 20, puis + 1 = 21.",
    ce2: "Il y a 5 tapis. Sur chaque tapis, 3 enfants font la roue. Combien d'enfants en tout ?",
    ce2op: "5 × 3 = 15", ce2rep: "Il y a 15 enfants.",
    ce2tech: "Je dessine 5 tapis avec 3 enfants chacun. Technique : 5 × 3 = 15 (table de 5).",
  },
  {
    theme: "Les Ligamis", emoji: "🧩",
    ce1: "Hugo a 7 Ligamis. Pour son anniversaire, il en gagne 8. Combien de Ligamis a-t-il ?",
    ce1op: "7 + 8 = 15", ce1rep: "Hugo a 15 Ligamis.",
    ce1tech: "Schéma en barres : [7] et [8] réunis. Technique : 7 + 3 = 10, puis + 5 = 15 (ou le double de 7, + 1).",
    ce2: "Une boîte contient 7 Ligamis. Hugo a 6 boîtes. Combien de Ligamis en tout ?",
    ce2op: "6 × 7 = 42", ce2rep: "Hugo a 42 Ligamis.",
    ce2tech: "Je dessine 6 boîtes de 7. Technique : 6 × 7 = 6 × 5 + 6 × 2 = 30 + 12 = 42.",
  },
  {
    theme: "Le goûter", emoji: "🍪",
    ce1: "Il y a 30 cookies. Les enfants en mangent 16. Combien de cookies reste-t-il ?",
    ce1op: "30 − 16 = 14", ce1rep: "Il reste 14 cookies.",
    ce1tech: "Schéma en barres : [30] au total, j'enlève [16]. Technique : 30 − 10 = 20, puis − 6 = 14.",
    ce2: "Le maître partage 24 cookies dans 4 assiettes, autant dans chaque. Combien par assiette ?",
    ce2op: "24 : 4 = 6", ce2rep: "Il y a 6 cookies par assiette.",
    ce2tech: "Je partage en 4 paquets égaux (dessin). Technique : je cherche 4 × …… = 24 → 6.",
  },
];

export function ProblemesConcretsDiapo() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const p = PBS[i];
  const last = PBS.length - 1;
  return (
    <div className="flex w-[92vw] max-w-[940px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: MA }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Rituel · Le problème du jour {p.emoji} {p.theme}</span>
        <span className="ml-2 text-xs font-bold text-white/80">Je recopie dans le cahier gris, je cherche, j'écris une phrase réponse.</span>
        <div className="ml-auto flex gap-1.5">{PBS.map((_, k) => <button key={k} onClick={() => { setI(k); setRev(false); }} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[54vh] place-items-center p-6">
        <div className="w-full grid grid-cols-2 gap-6">
          {[{ niv: "CE1", en: p.ce1, op: p.ce1op, rp: p.ce1rep, te: p.ce1tech, c: BLEU }, { niv: "CE2", en: p.ce2, op: p.ce2op, rp: p.ce2rep, te: p.ce2tech, c: BRUN }].map((b) => (
            <div key={b.niv} className="rounded-2xl p-5" style={{ background: "#f8fafc", border: `2px solid ${b.c}22` }}>
              <div className="text-sm font-extrabold uppercase tracking-wide" style={{ color: b.c }}>{b.niv}</div>
              <p className="mt-2 text-xl" style={{ color: "#1f3a63", lineHeight: 1.4 }}>{b.en}</p>
              {rev && (
                <div className="mt-4 rounded-xl p-3" style={{ background: "#ecfeff" }}>
                  <div className="text-2xl font-black" style={{ color: "#16a34a" }}>{b.op}</div>
                  <div className="mt-1 text-base font-semibold" style={{ color: "#1f3a63" }}>→ {b.rp}</div>
                  <div className="mt-2 text-sm" style={{ color: MA }}>🧰 <b>Techniques :</b> {b.te}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => { setI((n) => Math.max(0, n - 1)); setRev(false); }} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: MA, color: MA }}>◀</button>
        <button onClick={() => setRev((r) => !r)} className="rounded-full px-7 py-2 font-bold text-white" style={{ background: MA }}>{rev ? "Cacher la correction" : "Correction"}</button>
        <button onClick={() => { setI((n) => Math.min(last, n + 1)); setRev(false); }} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: MA }}>▶</button>
      </div>
    </div>
  );
}

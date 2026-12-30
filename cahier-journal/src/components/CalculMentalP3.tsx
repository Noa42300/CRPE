/**
 * Rituel P3 — CALCUL MENTAL (double niveau).
 *  • CE1 : additions et soustractions qui « passent la dizaine ».
 *  • CE2 : les tables de multiplication.
 * Toujours une CASE MÉTHODE : la technique à donner aux élèves pour aller vite.
 *  - Diaporama à projeter (les élèves répondent sur l'ardoise, on révèle).
 *  - Fiches CE1 / CE2 avec une case « Méthode » illustrée.
 */
import { useState } from "react";
import { FicheModele, SectionBar } from "./ficheModele";

const MA = "#0e7490";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

type Slide = { ce1: string; r1: string; ce2: string; r2: string; methode: string };
const SLIDES: Slide[] = [
  { ce1: "23 + 9", r1: "32", ce2: "6 × 7", r2: "42", methode: "+9 = +10 puis −1 (23+10=33, −1=32). · 6×7 = 6×5 + 6×2 = 30+12." },
  { ce1: "45 − 7", r1: "38", ce2: "8 × 4", r2: "32", methode: "−7 = −10 puis +3 (45−10=35, +3=38). · ×4 = le double du double (8→16→32)." },
  { ce1: "38 + 6", r1: "44", ce2: "7 × 7", r2: "49", methode: "38+6 : d'abord +2 pour aller à 40, puis +4. · 7×7 = 7×5 + 7×2 = 35+14." },
  { ce1: "52 − 8", r1: "44", ce2: "9 × 6", r2: "54", methode: "−8 = −10 puis +2 (52−10=42, +2=44). · 9×6 = 10×6 − 6 = 60−6." },
  { ce1: "27 + 9", r1: "36", ce2: "6 × 8", r2: "48", methode: "+9 = +10 −1. · 6×8 = le double de 3×8 (24→48)." },
  { ce1: "64 − 5", r1: "59", ce2: "7 × 8", r2: "56", methode: "64−5 : −4 pour aller à 60, puis −1. · 7×8 = 7×4 ×2 = 28×2." },
  { ce1: "19 + 9", r1: "28", ce2: "9 × 7", r2: "63", methode: "+9 = +10 −1 (19+10=29, −1=28). · 9×7 = 10×7 − 7 = 70−7." },
  { ce1: "70 − 6", r1: "64", ce2: "8 × 8", r2: "64", methode: "70−6 : je recule de 6 sous 70. · 8×8 = le double de 4×8 (32→64)." },
];

export function CalculMentalDiapo() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const s = SLIDES[i];
  const last = SLIDES.length - 1;
  return (
    <div className="flex w-[92vw] max-w-[920px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: MA }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Rituel · Calcul mental</span>
        <span className="ml-2 text-xs font-bold text-white/80">Ardoise : j'écris ma réponse, on vérifie !</span>
        <div className="ml-auto flex gap-1.5">{SLIDES.map((_, k) => <button key={k} onClick={() => { setI(k); setRev(false); }} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[52vh] place-items-center p-6">
        <div className="w-full">
          <div className="grid grid-cols-2 gap-6">
            {[{ niv: "CE1", calc: s.ce1, rep: s.r1, c: "#1d4ed8" }, { niv: "CE2", calc: s.ce2, rep: s.r2, c: "#b45309" }].map((b) => (
              <div key={b.niv} className="rounded-2xl p-6 text-center" style={{ background: "#f8fafc", border: `2px solid ${b.c}22` }}>
                <div className="text-sm font-extrabold uppercase tracking-wide" style={{ color: b.c }}>{b.niv}</div>
                <div className="mt-3 text-6xl font-black" style={{ color: "#1f3a63" }}>{b.calc}</div>
                <div className="mt-4 text-5xl font-black" style={{ color: rev ? "#16a34a" : "#cbd5e1" }}>{rev ? `= ${b.rep}` : "= ?"}</div>
              </div>
            ))}
          </div>
          {rev && (
            <div className="mt-5 rounded-xl px-5 py-3 text-center text-lg" style={{ background: "#ecfeff", color: MA, fontWeight: 600 }}>
              🧰 <b>Méthode :</b> {s.methode}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => { setI((n) => Math.max(0, n - 1)); setRev(false); }} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: MA, color: MA }}>◀</button>
        <button onClick={() => setRev((r) => !r)} className="rounded-full px-7 py-2 font-bold text-white" style={{ background: MA }}>{rev ? "Cacher" : "On vérifie !"}</button>
        <button onClick={() => { setI((n) => Math.min(last, n + 1)); setRev(false); }} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: MA }}>▶</button>
      </div>
    </div>
  );
}

function MethodeBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ border: `2px solid ${MA}`, background: "#ecfeff", borderRadius: "3mm", padding: "3mm 4mm", margin: "1mm 0 2mm" }}>
      <div style={{ fontSize: "12px", fontWeight: 800, color: MA, fontFamily: CONSIGNE, marginBottom: "1mm" }}>🧰 MÉTHODE — pour aller plus vite</div>
      <div style={{ fontSize: "13px", lineHeight: 1.5 }}>{children}</div>
    </div>
  );
}
function Colonne({ calculs }: { calculs: string[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 8mm", fontFamily: CURSIVE, fontSize: "22px", marginTop: "1mm" }}>
      {calculs.map((c, i) => <div key={i} style={{ borderBottom: "1.4px dotted #94a3b8", paddingBottom: "1mm" }}>{c} = ……</div>)}
    </div>
  );
}

export function FicheCalculMentalCE1() {
  return (
    <FicheModele matiere="Calcul mental" titre="Additions & soustractions" couleur={MA} dotActif={1} page="Calcul mental · CE1">
      <SectionBar couleur={MA}>J'ajoute en passant la dizaine</SectionBar>
      <MethodeBox><b>+9 = +10 puis −1.</b> Exemple : 23 + 9 → 23 + 10 = 33, puis −1 = <b>32</b>. &nbsp; Pour +6, +7 : je complète d'abord à la dizaine (27 + 6 → 27 + 3 = 30, puis + 3 = 33).</MethodeBox>
      <Colonne calculs={["23 + 9", "27 + 9", "38 + 6", "45 + 7", "56 + 8", "19 + 9", "34 + 7", "48 + 6"]} />
      <SectionBar couleur={MA}>Je retire en passant la dizaine</SectionBar>
      <MethodeBox><b>−9 = −10 puis +1.</b> Exemple : 45 − 7 → 45 − 10 = 35, puis + 3 = <b>38</b>. &nbsp; Astuce : je peux aussi reculer sur la file numérique.</MethodeBox>
      <Colonne calculs={["45 − 7", "52 − 8", "64 − 5", "70 − 6", "43 − 9", "81 − 7", "35 − 8", "90 − 6"]} />
    </FicheModele>
  );
}

export function FicheCalculMentalCE2() {
  return (
    <FicheModele matiere="Calcul mental" titre="Les tables de multiplication" couleur={MA} dotActif={2} page="Calcul mental · CE2">
      <SectionBar couleur={MA}>Je calcule un produit</SectionBar>
      <MethodeBox><b>Je m'appuie sur ce que je connais.</b> 6 × 7 = 6 × 5 + 6 × 2 = 30 + 12 = <b>42</b>. &nbsp; ×9 = ×10 − le nombre (9 × 6 = 60 − 6 = 54). &nbsp; ×4 = le double du double (8 → 16 → 32). &nbsp; Et 6 × 7 = 7 × 6 (je peux retourner !).</MethodeBox>
      <Colonne calculs={["6 × 7", "8 × 4", "7 × 7", "9 × 6", "6 × 8", "7 × 8", "9 × 7", "8 × 8"]} />
      <SectionBar couleur={MA}>Je trouve le nombre qui manque</SectionBar>
      <MethodeBox><b>Je cherche « combien de fois ».</b> …… × 7 = 42 → je récite la table de 7 jusqu'à 42 → <b>6</b>.</MethodeBox>
      <Colonne calculs={["…… × 7 = 42", "6 × …… = 48", "…… × 8 = 56", "9 × …… = 63"]} />
    </FicheModele>
  );
}

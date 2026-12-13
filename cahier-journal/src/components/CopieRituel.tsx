/**
 * Rituel — Copie chronométrée (10 min, « le plus loin possible, sans faute »).
 * -----------------------------------------------------------------
 * Le maître projette un TEXTE LONG. En 10 minutes, chaque élève copie le plus
 * loin possible, en soignant (zéro faute = bonus). On compte les MOTS bien
 * copiés = le score. Une grille de score suit les progrès.
 * Texte ORIGINAL (libre de droits), thème de l'hiver / Noël.
 *   • Texte à projeter · Fiche de copie (réglure Seyès) + grille de score.
 */
const INK = "#1f3a63";
const FONT = "'Lexend','Nunito',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

// Texte long et original (hiver), laïque. Volontairement long : on ne le finit pas.
const TEXTE =
  "Ce matin, la neige est tombée pendant toute la nuit. Le jardin est tout blanc et le silence est très doux. " +
  "Les enfants mettent leur bonnet, leur écharpe et leurs gros gants, puis ils sortent en courant dans la cour. " +
  "Ils roulent une grosse boule de neige, puis une autre plus petite, et ils construisent un beau bonhomme. " +
  "Ils lui donnent une carotte pour le nez, deux cailloux noirs pour les yeux et un vieux chapeau troué. " +
  "Un peu plus loin, deux amis se lancent des boules de neige en riant et en glissant sur le sol gelé. " +
  "Les oiseaux, eux, se cachent dans les arbres et cherchent quelques graines pour ne pas avoir faim. " +
  "Sur l'étang, la glace est si solide qu'on pourrait presque marcher dessus sans tomber dans l'eau froide. " +
  "Les plus grands fabriquent une longue piste et se laissent glisser très vite, les uns derrière les autres. " +
  "Une petite fille dessine un bonhomme dans la neige avec son doigt, puis elle souffle un nuage de buée dans l'air. " +
  "On entend des rires partout dans le quartier, et les traces de pas se croisent dans toutes les directions. " +
  "Quand le soleil se couche derrière les toits blancs, tout le monde rentre à la maison, les joues toutes rouges, boire une boisson bien chaude et se réchauffer les mains près du feu.";

export function CopieRituelDiapo() {
  return (
    <div className="w-[92vw] max-w-[960px] rounded-2xl bg-white p-6 shadow-2xl sm:p-8" style={{ fontFamily: FONT, color: "#1f2937" }}>
      <div className="flex items-center gap-3">
        <span className="rounded-xl px-3 py-1 text-sm font-extrabold uppercase tracking-wide text-white" style={{ background: INK }}>Rituel · Copie</span>
        <h2 className="text-2xl font-extrabold sm:text-3xl" style={{ color: INK }}>Je copie le plus loin possible</h2>
        <span className="ml-auto rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">⏱️ 10 min</span>
      </div>
      <p className="mt-3 text-base text-stone-600">En <b>10 minutes</b>, je copie ce texte <b>le plus loin possible</b>, sans faute et en soignant mon écriture. On comptera les <b>mots bien copiés</b> : c'est mon <b>score</b> !</p>
      <div className="mt-4 rounded-2xl border-2 p-5 text-[22px] leading-relaxed sm:text-[26px]" style={{ borderColor: "#cbd5e1", background: "#fbfcfe", fontFamily: CURSIVE }}>
        {TEXTE}
      </div>
      <p className="mt-3 text-sm text-stone-500">💡 On n'a pas besoin de finir : l'important, c'est d'aller <b>plus loin</b> que la fois d'avant, <b>sans faire de fautes</b>.</p>
    </div>
  );
}

export function FicheCopieScore() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", padding: "7mm", fontFamily: FONT }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "283mm", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "2mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "26px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Ma copie chronométrée</h1>
          <span style={{ fontSize: "12px", fontWeight: 700 }}>Prénom : ................. Date : ........</span>
        </div>
        <div style={{ fontSize: "12.5px", marginBottom: "2mm" }}>Je copie le texte projeté <b>le plus loin possible en 10 minutes</b>, sans faute et en soignant mon écriture.</div>
        {/* zone de copie Seyès */}
        <div className="seyes" style={{ ["--il" as string]: "20px", flex: 1, minHeight: "190mm", border: "1px solid #cbd5e1", borderRadius: "2mm", padding: "3mm 4mm" }} />
        {/* score du jour */}
        <div style={{ display: "flex", gap: "4mm", marginTop: "3mm" }}>
          <div style={{ flex: 1, border: "2px solid #111", borderRadius: "2mm", padding: "2mm 3mm", fontSize: "13px" }}>
            Mots bien copiés : <b>..........</b> &nbsp;·&nbsp; Fautes : <b>..........</b><br />
            <span style={{ fontSize: "15px", fontWeight: 800 }}>MON SCORE = ................ mots justes</span>
          </div>
        </div>
        {/* grille de score */}
        <div style={{ marginTop: "3mm" }}>
          <div style={{ fontSize: "12px", fontWeight: 800, color: INK, marginBottom: "1mm" }}>📈 Ma grille de score</div>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <tbody>
              <tr>
                <td style={{ border: "1.3px solid #94a3b8", background: "#f1f5f9", fontWeight: 800, fontSize: "11px", padding: "1mm", width: "20mm" }}>Date</td>
                {Array.from({ length: 8 }).map((_, i) => <td key={i} style={{ border: "1.3px solid #94a3b8", height: "8mm" }} />)}
              </tr>
              <tr>
                <td style={{ border: "1.3px solid #94a3b8", background: "#f1f5f9", fontWeight: 800, fontSize: "11px", padding: "1mm" }}>Score</td>
                {Array.from({ length: 8 }).map((_, i) => <td key={i} style={{ border: "1.3px solid #94a3b8", height: "10mm" }} />)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

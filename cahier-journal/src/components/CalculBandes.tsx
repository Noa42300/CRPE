/**
 * Maths — « La bande de calcul mental » (P ou M ?)
 * -----------------------------------------------------------------
 * Pour chaque calcul, l'élève choisit : il le fait dans sa TÊTE (M = mental)
 * ou il le POSE (P = posé). Il coche, écrit le résultat, compte ses points.
 * Réussi en M = 2 points · réussi en P = 1 point → encourage le calcul mental.
 * Une grille de score suit les progrès de semaine en semaine (cahier gris).
 * Fiche par niveau (CE1 / CE2), une seule A4.
 */
const MA = "#0e7490";
const FONT = "'Nunito','Lexend',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

function Bande({ niveau, calculs }: { niveau: "CE1" | "CE2"; calculs: string[] }) {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#141414", boxSizing: "border-box", padding: "7mm", fontFamily: FONT }}>
      {/* en-tête */}
      <div style={{ display: "flex", alignItems: "stretch", gap: "3mm", marginBottom: "3mm" }}>
        <div style={{ background: MA, color: "#fff", borderRadius: "3mm", padding: "2mm 5mm", display: "flex", flexDirection: "column", justifyContent: "center", fontWeight: 800 }}>
          <div style={{ fontSize: "10px", opacity: 0.85 }}>CALCUL MENTAL</div>
          <div style={{ fontSize: "15px" }}>P ou M&nbsp;?</div>
        </div>
        <div style={{ flex: 1, borderBottom: `3px solid ${MA}`, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: "1mm" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <span style={{ fontSize: "24px", fontWeight: 900, color: MA, textTransform: "uppercase" }}>Ma bande de calcul</span>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#555" }}>{niveau} · Prénom : ............... Date : ........</span>
          </div>
        </div>
      </div>

      {/* règle du jeu */}
      <div style={{ border: `2px solid ${MA}`, background: "#ecfeff", borderRadius: "3mm", padding: "3mm 4mm", fontSize: "13px", marginBottom: "3mm" }}>
        <b style={{ color: MA }}>La règle :</b> pour chaque calcul, je choisis&nbsp;: je le fais <b>dans ma tête</b> (je coche <b>M</b>) ou je le <b>pose</b> (je coche <b>P</b>). J'écris le résultat.
        <div style={{ marginTop: "1.5mm" }}>👉 Réponse juste <b>en M = 2 points</b> · réponse juste <b>en P = 1 point</b> · faux = 0. <b style={{ color: MA }}>Objectif : un maximum en M&nbsp;!</b></div>
      </div>

      {/* tableau des calculs */}
      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
        <thead>
          <tr>
            {["N°", "Calcul", "P", "M", "Mon résultat", "Points"].map((h, i) => (
              <th key={i} style={{ border: `1.5px solid ${MA}`, background: MA, color: "#fff", fontSize: "12px", fontWeight: 800, padding: "1.5mm", width: i === 1 ? "28%" : i === 4 ? "26%" : i === 0 ? "8%" : "12%" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {calculs.map((c, i) => (
            <tr key={i}>
              <td style={{ border: "1.5px solid #94a3b8", textAlign: "center", fontWeight: 800, fontSize: "13px", height: "11mm" }}>{i + 1}</td>
              <td style={{ border: "1.5px solid #94a3b8", textAlign: "center", fontFamily: CURSIVE, fontSize: "24px", fontWeight: 700 }}>{c}</td>
              <td style={{ border: "1.5px solid #94a3b8", textAlign: "center" }}><span style={{ display: "inline-block", width: "6mm", height: "6mm", border: "1.6px solid #475569", borderRadius: "1.5mm" }} /></td>
              <td style={{ border: "1.5px solid #94a3b8", textAlign: "center" }}><span style={{ display: "inline-block", width: "6mm", height: "6mm", border: `1.6px solid ${MA}`, borderRadius: "1.5mm" }} /></td>
              <td style={{ border: "1.5px solid #94a3b8" }} />
              <td style={{ border: "1.5px solid #94a3b8" }} />
            </tr>
          ))}
          <tr>
            <td colSpan={5} style={{ border: "1.5px solid #94a3b8", textAlign: "right", fontWeight: 800, fontSize: "13px", padding: "1.5mm 3mm" }}>MON SCORE DU JOUR →</td>
            <td style={{ border: `2px solid ${MA}`, background: "#ecfeff" }} />
          </tr>
        </tbody>
      </table>

      {/* grille de score (suivi) */}
      <div style={{ marginTop: "4mm" }}>
        <div style={{ fontSize: "13px", fontWeight: 800, color: MA, marginBottom: "1.5mm" }}>📈 Ma grille de score (je note mon score à chaque fois)</div>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <tbody>
            <tr>
              <td style={{ border: "1.5px solid #94a3b8", background: "#f1f5f9", fontWeight: 800, fontSize: "11px", padding: "1mm 2mm", width: "22mm" }}>Date</td>
              {Array.from({ length: 7 }).map((_, i) => <td key={i} style={{ border: "1.5px solid #94a3b8", height: "9mm" }} />)}
            </tr>
            <tr>
              <td style={{ border: "1.5px solid #94a3b8", background: "#f1f5f9", fontWeight: 800, fontSize: "11px", padding: "1mm 2mm" }}>Score</td>
              {Array.from({ length: 7 }).map((_, i) => <td key={i} style={{ border: "1.5px solid #94a3b8", height: "11mm" }} />)}
            </tr>
          </tbody>
        </table>
        <div style={{ fontSize: "11px", color: "#64748b", marginTop: "1.5mm" }}>Mon record : .......... points. La prochaine fois, j'essaie de faire plus de calculs <b>dans ma tête</b> !</div>
      </div>
    </div>
  );
}

export function CalculBandeCE1() {
  return <Bande niveau="CE1" calculs={["24 + 13", "36 − 12", "45 + 27", "52 − 18", "30 + 40", "60 − 25", "2 × 5", "5 × 3"]} />;
}
export function CalculBandeCE2() {
  return <Bande niveau="CE2" calculs={["3 × 4", "5 × 6", "4 × 7", "2 × 9", "5 × 8", "6 × 3", "4 × 5", "5 × 9", "3 × 8", "7 × 4"]} />;
}

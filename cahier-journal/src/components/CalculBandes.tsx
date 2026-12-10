/**
 * Maths — Calcul mental : « bandes à découper » (P ou M ?).
 * -----------------------------------------------------------------
 * Une A4 = 3 BANDES à découper (traits pointillés). Sur chaque bande, une
 * rangée de calculs. Protocole : 1 min pour choisir P (posé, sur l'ardoise si
 * on veut) ou M (mental) · 5 min pour calculer. Épuré, peu d'infos.
 * CE1 et CE2 différents (CE2 = multiplications).
 */
const MA = "#0e7490";
const FONT = "'Nunito','Lexend',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

function Bande({ lettre, calculs }: { lettre: string; calculs: string[] }) {
  return (
    <div style={{ border: `2px solid ${MA}`, borderRadius: "3mm", padding: "3mm 4mm", background: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "3mm", marginBottom: "2mm" }}>
        <span style={{ background: MA, color: "#fff", fontWeight: 800, fontSize: "13px", borderRadius: "2mm", padding: "1mm 3mm" }}>Bande {lettre}</span>
        <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#334155" }}>⏱️ 1 min pour choisir <b>P</b> ou <b>M</b> · 5 min pour calculer · <b>P</b> = je pose (ardoise) · <b>M</b> = dans ma tête</span>
        <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: 700, color: "#64748b" }}>Prénom : ............</span>
      </div>
      <div style={{ display: "flex", gap: "2mm" }}>
        {calculs.map((c, i) => (
          <div key={i} style={{ flex: 1, border: "1.3px solid #94a3b8", borderRadius: "2mm", textAlign: "center", padding: "1mm" }}>
            <div style={{ fontFamily: CURSIVE, fontSize: "21px", fontWeight: 700 }}>{c}</div>
            <div style={{ fontSize: "10px", fontWeight: 800, color: "#475569", margin: "0.5mm 0" }}>
              P <span style={{ display: "inline-block", width: "3.5mm", height: "3.5mm", border: "1.3px solid #475569", borderRadius: "0.8mm", verticalAlign: "middle" }} />
              &nbsp; M <span style={{ display: "inline-block", width: "3.5mm", height: "3.5mm", border: `1.3px solid ${MA}`, borderRadius: "0.8mm", verticalAlign: "middle" }} />
            </div>
            <div style={{ borderTop: "1px dashed #cbd5e1", paddingTop: "1mm", fontSize: "11px", color: "#94a3b8" }}>= ........</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Scissors() {
  return <div style={{ textAlign: "center", color: "#94a3b8", fontSize: "11px", borderTop: "1.5px dashed #94a3b8", margin: "4mm 0", lineHeight: 0 }}><span style={{ background: "#fff", padding: "0 3mm", position: "relative", top: "-7px" }}>✂ — — — — — — — — — — — — — — — — — — — — — — — —</span></div>;
}

function Page({ niveau, bandes }: { niveau: "CE1" | "CE2"; bandes: { lettre: string; calculs: string[] }[] }) {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#141414", boxSizing: "border-box", padding: "9mm 7mm", fontFamily: FONT }}>
      <div style={{ textAlign: "center", marginBottom: "4mm" }}>
        <span style={{ fontSize: "20px", fontWeight: 900, color: MA }}>Calcul mental — bandes {niveau}</span>
        <div style={{ fontSize: "11px", color: "#64748b" }}>Je découpe les 3 bandes. Pour chaque calcul, je coche P (posé) ou M (mental), puis j'écris le résultat.</div>
      </div>
      {bandes.map((b, i) => (
        <div key={b.lettre}>
          <Bande lettre={b.lettre} calculs={b.calculs} />
          {i < bandes.length - 1 && <Scissors />}
        </div>
      ))}
    </div>
  );
}

export function CalculBandeCE1() {
  return <Page niveau="CE1" bandes={[
    { lettre: "A", calculs: ["24 + 13", "36 − 12", "45 + 27", "52 − 18", "2 × 5", "5 × 3"] },
    { lettre: "B", calculs: ["30 + 40", "60 − 25", "48 + 15", "70 − 24", "2 × 8", "5 × 4"] },
    { lettre: "C", calculs: ["27 + 36", "54 − 19", "40 + 35", "63 − 28", "2 × 9", "5 × 6"] },
  ]} />;
}
export function CalculBandeCE2() {
  return <Page niveau="CE2" bandes={[
    { lettre: "A", calculs: ["3 × 4", "5 × 6", "4 × 7", "2 × 9", "6 × 3", "5 × 8"] },
    { lettre: "B", calculs: ["4 × 5", "7 × 3", "5 × 9", "6 × 4", "3 × 8", "7 × 2"] },
    { lettre: "C", calculs: ["6 × 6", "4 × 8", "7 × 5", "3 × 9", "8 × 2", "5 × 7"] },
  ]} />;
}

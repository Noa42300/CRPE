/**
 * Histoire — Égypte · PRODUCTION D'ÉCRIT (tâche finale de la séquence).
 * Les élèves racontent par écrit ce qu'ils ont appris sur l'Égypte ancienne.
 * Aide : banque de mots + amorces de phrases (CE1) ; les CE2 écrivent plus.
 * Une seule A4 (lignes d'écriture + cadre dessin).
 */
const HIST = "#b45309";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

function Lignes({ n }: { n: number }) {
  return (
    <div style={{ marginTop: "1.5mm" }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ borderBottom: "1.5px solid #cbd5e1", height: "8mm" }} />
      ))}
    </div>
  );
}

export function ProductionEcritEgypte() {
  const MOTS = ["le Nil", "un pharaon", "une pyramide", "les dieux", "Osiris", "Anubis", "Cléopâtre", "les hiéroglyphes", "un scribe", "le désert", "une momie", "le papyrus"];
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "265mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "2.5mm" }}>
          <h1 style={{ fontSize: "22px", margin: 0, fontWeight: 700, fontFamily: CURSIVE, color: HIST }}>Je raconte l'Égypte ancienne</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ..................</span>
        </div>

        <div style={{ fontSize: "13.5px", fontWeight: 700, fontFamily: CONSIGNE_FONT, marginBottom: "2mm" }}>
          <b>Écris</b> ce que tu as appris sur l'Égypte ancienne (le Nil, les pharaons, les dieux, les hiéroglyphes, Cléopâtre…). Fais des phrases avec une majuscule et un point.
        </div>

        {/* Banque de mots */}
        <div style={{ border: `2px dashed ${HIST}`, borderRadius: "3mm", padding: "2mm 4mm", background: "#fff7ed", marginBottom: "2.5mm" }}>
          <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "12px", color: HIST, marginBottom: "1mm" }}>Ma banque de mots</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1mm 5mm", fontFamily: CURSIVE, fontSize: "16px" }}>
            {MOTS.map((m) => <span key={m}>• {m}</span>)}
          </div>
        </div>

        {/* Amorces (aide CE1) */}
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "11.5px", color: "#475569", marginBottom: "1mm" }}>
          Pour m'aider, je peux commencer par : « L'Égypte ancienne, c'est… » · « Le Nil est… » · « Le pharaon… » · « J'ai appris que… »
        </div>

        <Lignes n={11} />

        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>Je dessine quelque chose de l'Égypte (une pyramide, un dieu, Cléopâtre…).</div>
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "42mm", marginTop: "1.5mm" }} />

        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "10px", color: "#94a3b8", marginTop: "2mm" }}>
          CE1 : j'écris 2 ou 3 phrases en m'aidant des amorces. CE2 : j'écris 4 à 5 phrases et je fais attention aux accords.
        </div>
      </div>
    </div>
  );
}

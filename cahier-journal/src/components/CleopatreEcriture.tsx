/**
 * Histoire — Expression écrite « Je m'appelle Cléopâtre » (tâche finale Égypte).
 * L'élève se met dans la peau de Cléopâtre et raconte à la 1re personne (réinvestit
 * la leçon + les adjectifs). Consigne à projeter + fiche élève (amorces + banque
 * de mots + lignes). Différenciation CE1 / CE2.
 */
import { LignesModele } from "./ficheModele";

const HIST = "#b45309";
const FONT = "'Lexend','Nunito',system-ui,sans-serif";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

const BANQUE = ["la reine", "l'Égypte", "le Nil", "un palais", "une pyramide", "un pharaon", "les hiéroglyphes", "un trésor", "puissante", "intelligente", "belle", "célèbre"];

export function CleopatreEcritureConsigne() {
  return (
    <div className="w-[92vw] max-w-[880px] rounded-2xl bg-white p-6 shadow-2xl sm:p-8" style={{ fontFamily: FONT, color: "#1f2937" }}>
      <div className="flex items-center gap-3">
        <span className="rounded-xl px-3 py-1 text-sm font-extrabold uppercase tracking-wide text-white" style={{ background: HIST }}>Histoire · Écriture</span>
        <h2 className="text-2xl font-extrabold sm:text-3xl" style={{ color: HIST }}>« Je m'appelle Cléopâtre »</h2>
      </div>
      <p className="mt-4 text-lg">👑 Je me mets dans la peau de <b>Cléopâtre</b>. J'écris à la <b>première personne</b> (« je ») pour me présenter et raconter des choses sur moi et sur l'Égypte.</p>
      <div className="mt-4 rounded-xl border-2 p-4" style={{ borderColor: "#f6d9b0", background: "#fff7ed" }}>
        <p className="font-extrabold" style={{ color: HIST }}>Pour m'aider, je commence par :</p>
        <p className="mt-1 text-[17px] italic" style={{ fontFamily: CURSIVE, fontSize: "20px" }}>« Je m'appelle Cléopâtre. Je suis la reine d'Égypte. J'habite dans un grand palais, au bord du Nil… »</p>
      </div>
      <div className="mt-3 rounded-xl p-3 text-[15px]" style={{ background: "#f1f5f9", color: "#334155" }}>
        <b style={{ color: "#0f172a" }}>Banque de mots :</b> {BANQUE.join(" · ")}
      </div>
    </div>
  );
}

export function FicheCleopatreEcriture() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", padding: "7mm", fontFamily: FONT }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "283mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "2mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "26px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Je m'appelle Cléopâtre</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ................. Date : ........</span>
        </div>

        <div style={{ fontSize: "13px", fontFamily: CONSIGNE_FONT, marginBottom: "2mm" }}>
          Je me mets dans la peau de <b>Cléopâtre</b> et je me présente à la <b>première personne</b> (« je »). J'utilise des <b>adjectifs</b> pour me décrire.
        </div>

        {/* banque de mots */}
        <div style={{ border: `1.5px solid ${HIST}`, background: "#fff7ed", borderRadius: "2mm", padding: "2mm 3mm", fontSize: "13px", marginBottom: "3mm" }}>
          <b style={{ color: HIST }}>Banque de mots :</b> {BANQUE.join(" · ")}
        </div>

        {/* amorces + lignes */}
        <div style={{ fontFamily: CURSIVE, fontSize: "19px" }}>
          <div>Je m'appelle Cléopâtre. Je suis ..............................................</div>
          <LignesModele n={1} />
          <div style={{ marginTop: "1mm" }}>J'habite .......................................................................</div>
          <LignesModele n={1} />
          <div style={{ marginTop: "1mm" }}>Autour de moi, il y a ................................................</div>
          <LignesModele n={1} />
          <div style={{ marginTop: "1mm" }}>J'aime .........................................................................</div>
          <LignesModele n={1} />
          <div style={{ marginTop: "1mm" }}>Je suis une reine ..................................................... (adjectifs)</div>
          <LignesModele n={2} />
        </div>

        <div style={{ fontSize: "11.5px", fontFamily: CONSIGNE_FONT, color: "#64748b", marginTop: "3mm" }}>
          ✏️ <b>CE1</b> : je complète les phrases commencées. &nbsp; <b>CE2</b> : j'ajoute 2 phrases à moi pour raconter ma vie de reine.
        </div>

        {/* dessin */}
        <div style={{ fontSize: "13px", fontFamily: CONSIGNE_FONT, fontWeight: 800, marginTop: "3mm" }}>Je me dessine en Cléopâtre :</div>
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "48mm", marginTop: "1.5mm" }} />
      </div>
    </div>
  );
}

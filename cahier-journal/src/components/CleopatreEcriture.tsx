/**
 * Histoire — Expression écrite « Je m'appelle Cléopâtre » (tâche finale Égypte).
 * L'élève se met dans la peau de Cléopâtre et raconte à la 1re personne (réinvestit
 * la leçon + les adjectifs). Consigne à projeter + fiche élève (amorces + banque
 * de mots + lignes). Différenciation CE1 / CE2.
 */
import { LignesModele } from "./ficheModele";
import { WikiImage } from "./WikiImage";

const HIST = "#b45309";
const FONT = "'Lexend','Nunito',system-ui,sans-serif";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

const BANQUE = ["la reine", "l'Égypte", "le Nil", "un palais", "une pyramide", "un pharaon", "les hiéroglyphes", "un trésor", "puissante", "intelligente", "belle", "célèbre"];

export function CleopatreEcritureConsigne() {
  return (
    <div className="w-[92vw] max-w-[860px] overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: FONT, color: "#1f2937" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: HIST }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">👑 Histoire · Expression écrite</span>
      </div>
      <div className="grid place-items-center p-6 text-center sm:p-9">
        <div className="flex justify-center">
          <WikiImage title="Cléopâtre VII" alt="portrait de Cléopâtre, reine d'Égypte" accent={HIST} height="clamp(170px, 34vh, 300px)" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl" style={{ color: HIST, fontFamily: CURSIVE }}>Je m'appelle Cléopâtre.</h1>
        <p className="mt-3 text-2xl font-semibold text-stone-700 sm:text-3xl">Et je vais vous raconter une journée<br />en tant que <b style={{ color: HIST }}>reine d'Égypte</b>…</p>
        <p className="mt-5 text-base text-stone-500">✍️ À toi d'écrire la suite à la première personne (« je »), avec des adjectifs.</p>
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
          Je regarde le portrait de <b>Cléopâtre</b>. Je me mets dans sa peau et j'écris la suite à la <b>première personne</b> (« je »), avec des <b>adjectifs</b>.
        </div>

        {/* image de Cléopâtre + banque de mots côte à côte */}
        <div style={{ display: "flex", gap: "4mm", marginBottom: "3mm", alignItems: "stretch" }}>
          <div style={{ flex: "0 0 48mm" }}>
            <WikiImage title="Cléopâtre VII" alt="portrait de Cléopâtre, reine d'Égypte" accent={HIST} height="46mm" />
          </div>
          <div style={{ flex: 1, border: `1.5px solid ${HIST}`, background: "#fff7ed", borderRadius: "2mm", padding: "2mm 3mm", fontSize: "13px" }}>
            <b style={{ color: HIST }}>Banque de mots :</b> {BANQUE.join(" · ")}
          </div>
        </div>

        {/* amorce + lignes libres */}
        <div style={{ fontFamily: CURSIVE, fontSize: "21px", marginBottom: "1mm" }}>Je m'appelle Cléopâtre, et je vais vous raconter une journée en tant que reine d'Égypte…</div>
        <LignesModele n={10} />

        <div style={{ fontSize: "11.5px", fontFamily: CONSIGNE_FONT, color: "#64748b", marginTop: "3mm" }}>
          ✏️ <b>CE1</b> : j'écris 3 ou 4 phrases sur ma journée (ce que je fais, où je vais, ce que je vois). &nbsp; <b>CE2</b> : j'en écris 5 ou 6 et je raconte toute ma journée de reine.
        </div>
      </div>
    </div>
  );
}

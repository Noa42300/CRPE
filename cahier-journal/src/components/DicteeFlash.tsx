/**
 * Dictée « au cas où » — mots flash (projection) + feuille de dictée élève.
 * Thème de l'hiver (cohérent avec la poésie et l'anglais). Le maître flashe les
 * mots à mémoriser, puis dicte. CE2 = mots CE1 + quelques mots en plus.
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";

const BLEU = "#2563eb";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

const MOTS_CE1 = ["l'hiver", "la neige", "le froid", "un flocon", "un bonnet", "une écharpe", "des gants", "un manteau"];
const MOTS_CE2 = [...MOTS_CE1, "la montagne", "glisser", "la température"];
// Dictée en texte suivi (3-4 lignes), thème de l'hiver. CE2 = texte CE1 + 2 phrases.
const TEXTE_CE1 = "C'est l'hiver. La neige tombe sur le jardin. Je mets mon bonnet, mon écharpe et mes gants. Dehors, les flocons dansent dans le ciel froid.";
const TEXTE_CE2_EN_PLUS = "À la montagne, les enfants glissent sur la neige. La température descend, mais nous aimons jouer dehors.";

/**
 * Base commune des diaporamas de mots flash : on fait défiler les mots, et la
 * DERNIÈRE diapo affiche LA DICTÉE (côté maître) — le texte à lire.
 */
interface DictTexte { label?: string; ce1: string; plus: string }
function MotsFlashDiapoBase({ titre, couleur, mots, textes, consigne }: {
  titre: string; couleur: string; mots: string[]; textes: DictTexte[]; consigne: string;
}) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const total = mots.length + 1;         // +1 = la diapo « dictée (maître) »
  const last = total - 1;
  const surDictee = i === mots.length;
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[900px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: couleur }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Mots flash · {titre}</span>
        <span className="ml-2 text-xs font-bold text-white/80">{i + 1}/{total}</span>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/30">Plein écran</button>
      </div>
      <div className="grid min-h-[48vh] place-items-center p-6">
        {surDictee ? (
          <div className="w-full max-w-2xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-2xl">✍️</span>
              <span className="text-lg font-extrabold" style={{ color: couleur }}>La dictée — pour le maître</span>
            </div>
            <div className="mb-3 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">👀 À lire par le maître — ne pas laisser projeté aux élèves.</div>
            <div className="space-y-3">
              {textes.map((t, k) => (
                <div key={k} className="rounded-xl border p-3" style={{ borderColor: `${couleur}55` }}>
                  {t.label && <div className="mb-1 text-xs font-bold uppercase tracking-wide" style={{ color: couleur }}>{t.label}</div>}
                  <div className="text-base leading-snug text-stone-800"><b>CE1 :</b> {t.ce1}</div>
                  <div className="mt-1 text-base leading-snug text-stone-800"><b>CE2 :</b> {t.ce1} <span className="font-semibold">{t.plus}</span></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-6xl font-extrabold sm:text-7xl" style={{ color: couleur, fontFamily: CURSIVE }}>{mots[i]}</div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 text-lg font-bold disabled:opacity-30" style={{ borderColor: couleur, color: couleur }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{surDictee ? "Dictée (maître)" : consigne}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 text-lg font-bold text-white disabled:opacity-30" style={{ background: couleur }}>▶</button>
      </div>
    </div>
  );
}

export function MotsFlashDiapo() {
  return <MotsFlashDiapoBase titre="dictée de l'hiver" couleur={BLEU} mots={MOTS_CE2}
    textes={[{ ce1: TEXTE_CE1, plus: TEXTE_CE2_EN_PLUS }]} consigne="Je lis, je mémorise, je cache." />;
}

/* ---- Dictée flash n° — thème « Noël » (de saison, avant les vacances) ---- */
const ROUGE = "#c0392b";
const MOTS_NOEL_CE1 = ["Noël", "un sapin", "un cadeau", "une étoile", "le Père Noël", "une boule", "un renne", "la magie"];
const MOTS_NOEL_CE2 = [...MOTS_NOEL_CE1, "décorer", "la cheminée", "offrir"];
const TEXTE_NOEL_CE1 = "C'est bientôt Noël. Dans le salon, le sapin brille de mille étoiles. Les cadeaux attendent sous les branches. Ce soir, toute la famille est heureuse.";
const TEXTE_NOEL_CE2_EN_PLUS = "On décore la maison et on accroche des boules colorées. Le Père Noël passera peut-être par la cheminée cette nuit.";
export function MotsFlashNoelDiapo() {
  return <MotsFlashDiapoBase titre="dictée de Noël" couleur={ROUGE} mots={MOTS_NOEL_CE2}
    textes={[{ ce1: TEXTE_NOEL_CE1, plus: TEXTE_NOEL_CE2_EN_PLUS }]} consigne="Je lis, je mémorise, je cache." />;
}

function Lignes({ n }: { n: number }) { return <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ borderBottom: "1.8px solid #9aa4b2", height: "8mm" }} />)}</>; }

/* ======================================================================
 * Dictée n°2 — thème « les vêtements » (les mots d'hiver reviennent).
 * Objectif orthographe : « c'est » et le verbe METTRE (je mets / il met).
 * ==================================================================== */
const VERT = "#16a34a"; // couleur du cahier de dictée (vert)
const MOTS_VET_CE1 = ["un manteau", "un bonnet", "une écharpe", "des gants", "un pull", "des bottes", "un pantalon", "je mets"];
const MOTS_VET_CE2 = [...MOTS_VET_CE1, "des chaussettes", "un blouson", "il met"];
const TEXTE_VET_CE1 = "C'est l'hiver, il fait froid. Je mets mon manteau, mon bonnet et mon écharpe. Il met ses gants et ses bottes. C'est l'heure de sortir !";
const TEXTE_VET_CE2_EN_PLUS = "Dans la cour, les enfants mettent leur pull et leur blouson. Comme c'est bien d'être au chaud !";

export function MotsFlashVetementsDiapo() {
  return <MotsFlashDiapoBase titre="les vêtements" couleur={VERT} mots={MOTS_VET_CE2}
    textes={[{ ce1: TEXTE_VET_CE1, plus: TEXTE_VET_CE2_EN_PLUS }]} consigne="J'écris sur mon ardoise, puis j'efface." />;
}

export function DicteeVetementsFiche() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "272mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Dictée — les vêtements</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : .................. &nbsp; Date : ............</span>
        </div>
        <div style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT, color: VERT, marginBottom: "2mm" }}>Je fais bien attention : <b>c'est</b> · le verbe <b>mettre</b> (je <b>mets</b>, il <b>met</b>).</div>
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>Les mots</div>
        <Lignes n={4} />
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>La dictée</div>
        <Lignes n={10} />
        <div style={{ marginTop: "5mm", fontSize: "10px", color: "#64748b", fontFamily: CONSIGNE_FONT, lineHeight: 1.6 }}>
          <b>Réservé à l'enseignant</b> — Mots CE1 : {MOTS_VET_CE1.join(" · ")}. Mots CE2 (en plus) : {MOTS_VET_CE2.slice(MOTS_VET_CE1.length).join(" · ")}.<br />
          <b>Texte CE1 :</b> {TEXTE_VET_CE1}<br />
          <b>Texte CE2 :</b> {TEXTE_VET_CE1} <span style={{ fontWeight: 700, color: "#111" }}>{TEXTE_VET_CE2_EN_PLUS}</span>
          <br /><span style={{ fontStyle: "italic" }}>(Le texte reste côté enseignant ; l'élève écrit sur sa feuille. Cahier de dictée vert.)</span>
        </div>
      </div>
    </div>
  );
}

export function DicteeHiverFiche() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "272mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Dictée — l'hiver</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : .................. &nbsp; Date : ............</span>
        </div>
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>Les mots</div>
        <Lignes n={4} />
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>La dictée</div>
        <Lignes n={10} />
        <div style={{ marginTop: "5mm", fontSize: "10px", color: "#64748b", fontFamily: CONSIGNE_FONT, lineHeight: 1.6 }}>
          <b>Réservé à l'enseignant</b> — Mots CE1 : {MOTS_CE1.join(" · ")}. Mots CE2 (en plus) : {MOTS_CE2.slice(MOTS_CE1.length).join(" · ")}.<br />
          <b>Texte CE1 :</b> {TEXTE_CE1}<br />
          <b>Texte CE2 :</b> {TEXTE_CE1} <span style={{ fontWeight: 700, color: "#111" }}>{TEXTE_CE2_EN_PLUS}</span>
          <br /><span style={{ fontStyle: "italic" }}>(Le texte reste côté enseignant ; l'élève écrit sur sa feuille. Cahier de dictée vert.)</span>
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
 * Dictée n°3 — thème « les animaux en hiver » (lien avec The Mitten).
 * Les mots d'hiver reviennent ; mots flash sur l'ardoise puis dictée.
 * ==================================================================== */
const MOTS_ANI_CE1 = ["un renard", "une souris", "un lapin", "un ours", "la forêt", "la neige", "le froid", "une patte"];
const MOTS_ANI_CE2 = [...MOTS_ANI_CE1, "un hérisson", "la fourrure", "se cacher"];
// Même corpus, 2 dictées sur 2 jours. On retravaille « c'est » et les accords.
const TEXTE_ANI = {
  1: {
    ce1: "C'est l'hiver dans la forêt. Le renard et le lapin ont froid. La petite souris se cache sous la neige.",
    plus: "L'ours dort dans sa tanière. Le hérisson roule en boule pour avoir chaud.",
  },
  2: {
    ce1: "Dans la forêt, le renard court vite sur ses pattes. La souris et le lapin se cachent sous la neige. C'est le froid de l'hiver.",
    plus: "L'ours a une épaisse fourrure. Le hérisson pique quand on le touche.",
  },
} as const;

export function MotsFlashAnimauxDiapo() {
  return <MotsFlashDiapoBase titre="les animaux" couleur={VERT} mots={MOTS_ANI_CE2}
    textes={[{ label: "Jour 1", ...TEXTE_ANI[1] }, { label: "Jour 2", ...TEXTE_ANI[2] }]}
    consigne="J'écris sur mon ardoise, puis j'efface." />;
}

export function DicteeAnimauxFiche({ jour = 1 }: { jour?: 1 | 2 }) {
  const t = TEXTE_ANI[jour];
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "272mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Dictée — les animaux <span style={{ fontSize: "16px" }}>(jour {jour})</span></h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : .................. &nbsp; Date : ............</span>
        </div>
        <div style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT, color: VERT, marginBottom: "2mm" }}>Je fais attention : <b>c'est</b> et les <b>accords</b> (le / les, s au pluriel).</div>
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>Les mots</div>
        <Lignes n={4} />
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>La dictée</div>
        <Lignes n={9} />
        <div style={{ marginTop: "5mm", fontSize: "10px", color: "#64748b", fontFamily: CONSIGNE_FONT, lineHeight: 1.6 }}>
          <b>Réservé à l'enseignant</b> — Mots (mêmes sur les 2 jours) CE1 : {MOTS_ANI_CE1.join(" · ")}. Mots CE2 (en plus) : {MOTS_ANI_CE2.slice(MOTS_ANI_CE1.length).join(" · ")}.<br />
          <b>Texte CE1 (jour {jour}) :</b> {t.ce1}<br />
          <b>Texte CE2 (jour {jour}) :</b> {t.ce1} <span style={{ fontWeight: 700, color: "#111" }}>{t.plus}</span>
          <br /><span style={{ fontStyle: "italic" }}>(Même corpus de mots les 2 jours ; texte différent. Le texte reste côté enseignant ; l'élève écrit sur sa feuille. Cahier de dictée vert.)</span>
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
 * Dictée n°4 — thème « le sport » (lien avec l'EPS jeux collectifs).
 * Même corpus sur 2 jours (lundi + mardi), 2 textes différents.
 * ==================================================================== */
const MOTS_SPO_CE1 = ["le ballon", "courir", "sauter", "l'équipe", "le terrain", "gagner", "le match", "lancer"];
const MOTS_SPO_CE2 = [...MOTS_SPO_CE1, "attraper", "le joueur", "marquer un but"];
const TEXTE_SPO = {
  1: {
    ce1: "Sur le terrain, l'équipe court et saute. Les joueurs lancent le ballon pour gagner le match.",
    plus: "Léo attrape le ballon et marque un but. Toute l'équipe est contente.",
  },
  2: {
    ce1: "Le match commence. Je cours vite sur le terrain et je saute pour attraper le ballon.",
    plus: "Les joueurs lancent fort. Mon équipe gagne et marque un but : quelle joie !",
  },
} as const;

export function MotsFlashSportDiapo() {
  return <MotsFlashDiapoBase titre="le sport" couleur={VERT} mots={MOTS_SPO_CE2}
    textes={[{ label: "Jour 1", ...TEXTE_SPO[1] }, { label: "Jour 2", ...TEXTE_SPO[2] }]}
    consigne="J'écris sur mon ardoise, puis j'efface." />;
}

export function DicteeSportFiche({ jour = 1 }: { jour?: 1 | 2 }) {
  const t = TEXTE_SPO[jour];
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "272mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Dictée — le sport <span style={{ fontSize: "16px" }}>(jour {jour})</span></h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : .................. &nbsp; Date : ............</span>
        </div>
        <div style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT, color: VERT, marginBottom: "2mm" }}>Je fais attention : le <b>pluriel</b> (les joueurs, des buts) et les <b>verbes</b> (court, lancent).</div>
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>Les mots</div>
        <Lignes n={4} />
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>La dictée</div>
        <Lignes n={9} />
        <div style={{ marginTop: "5mm", fontSize: "10px", color: "#64748b", fontFamily: CONSIGNE_FONT, lineHeight: 1.6 }}>
          <b>Réservé à l'enseignant</b> — Mots (mêmes sur les 2 jours) CE1 : {MOTS_SPO_CE1.join(" · ")}. Mots CE2 (en plus) : {MOTS_SPO_CE2.slice(MOTS_SPO_CE1.length).join(" · ")}.<br />
          <b>Texte CE1 (jour {jour}) :</b> {t.ce1}<br />
          <b>Texte CE2 (jour {jour}) :</b> {t.ce1} <span style={{ fontWeight: 700, color: "#111" }}>{t.plus}</span>
          <br /><span style={{ fontStyle: "italic" }}>(Même corpus les 2 jours ; texte différent. Cahier de dictée vert.)</span>
        </div>
      </div>
    </div>
  );
}

/* ===================== Thème : LA MAISON (les pièces de la maison) ===================== */
const MOTS_MAI_CE1 = ["la maison", "la cuisine", "la chambre", "le salon", "la porte", "la fenêtre", "le jardin", "le toit"];
const MOTS_MAI_CE2 = [...MOTS_MAI_CE1, "l'escalier", "le grenier", "ranger"];
const TEXTE_MAI = {
  1: {
    ce1: "Dans ma maison, il y a une cuisine, un salon et une chambre. Par la fenêtre, je vois le jardin.",
    plus: "Je monte l'escalier jusqu'au grenier. Papa range les affaires et ferme la porte.",
  },
  2: {
    ce1: "Ma chambre est à côté du salon. Je ferme la porte et j'ouvre la fenêtre sur le jardin.",
    plus: "Dans la cuisine, maman prépare le repas. Le soir, toute la famille range la maison.",
  },
} as const;

export function MotsFlashMaisonDiapo() {
  return <MotsFlashDiapoBase titre="la maison" couleur={VERT} mots={MOTS_MAI_CE2}
    textes={[{ label: "Jour 1", ...TEXTE_MAI[1] }, { label: "Jour 2", ...TEXTE_MAI[2] }]}
    consigne="J'écris sur mon ardoise, puis j'efface." />;
}

export function DicteeMaisonFiche({ jour = 1 }: { jour?: 1 | 2 }) {
  const t = TEXTE_MAI[jour];
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "272mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Dictée — la maison <span style={{ fontSize: "16px" }}>(jour {jour})</span></h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : .................. &nbsp; Date : ............</span>
        </div>
        <div style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT, color: VERT, marginBottom: "2mm" }}>Je fais attention : les <b>déterminants</b> (la, le, une, un) et les <b>verbes</b> (je vois, il ferme, ils rangent).</div>
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>Les mots</div>
        <Lignes n={4} />
        <div style={{ fontSize: "13px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>La dictée</div>
        <Lignes n={9} />
        <div style={{ marginTop: "5mm", fontSize: "10px", color: "#64748b", fontFamily: CONSIGNE_FONT, lineHeight: 1.6 }}>
          <b>Réservé à l'enseignant</b> — Mots (mêmes sur les 2 jours) CE1 : {MOTS_MAI_CE1.join(" · ")}. Mots CE2 (en plus) : {MOTS_MAI_CE2.slice(MOTS_MAI_CE1.length).join(" · ")}.<br />
          <b>Texte CE1 (jour {jour}) :</b> {t.ce1}<br />
          <b>Texte CE2 (jour {jour}) :</b> {t.ce1} <span style={{ fontWeight: 700, color: "#111" }}>{t.plus}</span>
          <br /><span style={{ fontStyle: "italic" }}>(Même corpus les 2 jours ; texte différent. Cahier de dictée vert.)</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Français — L'ADJECTIF : 2 jeux de cartes à découper (grosses étiquettes
 * illustrées, 2 par page) + feuille d'autocorrection.
 *  • Jeu 1 « Les contraires » : on associe les adjectifs contraires.
 *  • Jeu 2 « Le bon accord » : on associe une carte nom à l'adjectif accordé.
 * Style « très illustré » (gros emoji, gros mot), pensé pour des CE1-CE2.
 */
import { Fragment } from "react";

const VIOLET = "#7c3aed";
const BLEU = "#1d4ed8";
const MA = "#0e7490";
const ROND = "'Nunito','Baloo 2','Segoe UI',sans-serif";

type Carte = { mot: string; emoji: string; tag: string; c: string };

const CONTRAIRES: [string, string][] = [
  ["grand", "🐘"], ["petit", "🐭"], ["chaud", "☀️"], ["froid", "❄️"],
  ["content", "😀"], ["triste", "😢"], ["rapide", "🐆"], ["lent", "🐌"],
  ["propre", "✨"], ["sale", "🧦"], ["plein", "🫙"], ["vide", "🕳️"],
  ["clair", "🌞"], ["sombre", "🌙"], ["dur", "🪨"], ["mou", "🧽"],
];
const PAIRES_C: [string, string][] = [
  ["grand", "petit"], ["chaud", "froid"], ["content", "triste"], ["rapide", "lent"],
  ["propre", "sale"], ["plein", "vide"], ["clair", "sombre"], ["dur", "mou"],
];
const NOMS: [string, string][] = [
  ["un chat", "🐱"], ["une fleur", "🌸"], ["des oiseaux", "🐦"], ["une tortue", "🐢"],
  ["des gâteaux", "🍰"], ["une pomme", "🍎"], ["un ballon", "⚽"], ["des étoiles", "⭐"],
];
const ADJ = ["noir", "jolie", "gris", "verte", "sucrés", "ronde", "rouge", "brillantes"];

function CarteEtiquette({ ca }: { ca: Carte }) {
  return (
    <div style={{ flex: 1, minHeight: "128mm", border: `4px dashed ${ca.c}`, borderRadius: "8mm", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", gap: "5mm" }}>
      <span style={{ position: "absolute", top: "6mm", left: "6mm", background: ca.c, color: "#fff", fontSize: "12px", fontWeight: 900, textTransform: "uppercase", padding: "1.5mm 4mm", borderRadius: "20mm", letterSpacing: "0.5px" }}>{ca.tag}</span>
      <span style={{ fontSize: "120px", lineHeight: 1 }}>{ca.emoji}</span>
      <span style={{ fontSize: "64px", fontWeight: 900, color: ca.c }}>{ca.mot}</span>
    </div>
  );
}

function Deck({ cartes }: { cartes: Carte[] }) {
  const pages: Carte[][] = [];
  for (let i = 0; i < cartes.length; i += 2) pages.push(cartes.slice(i, i + 2));
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#1a1a1a", fontFamily: ROND, padding: "10mm", display: "flex", flexDirection: "column" }}>
      {pages.map((pair, idx) => (
        <Fragment key={idx}>
          {idx > 0 && <div className="fiche-pagebreak" style={{ breakBefore: "page", height: 0 }} />}
          <div style={{ display: "flex", flexDirection: "column", gap: "8mm", minHeight: "277mm" }}>
            {pair.map((ca, k) => <CarteEtiquette key={k} ca={ca} />)}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function JeuAdjectifsContraires() {
  return <Deck cartes={CONTRAIRES.map(([mot, emoji]) => ({ mot, emoji, tag: "Jeu 1 · contraires", c: VIOLET }))} />;
}

export function JeuAdjectifsAccord() {
  const noms: Carte[] = NOMS.map(([mot, emoji]) => ({ mot, emoji, tag: "Jeu 2 · le nom", c: BLEU }));
  const adjs: Carte[] = ADJ.map((mot) => ({ mot, emoji: "✏️", tag: "Jeu 2 · l'adjectif", c: MA }));
  // on alterne nom / adjectif pour que chaque page montre une paire possible
  const melange: Carte[] = [];
  for (let i = 0; i < noms.length; i++) { melange.push(noms[i]); melange.push(adjs[i]); }
  return <Deck cartes={melange} />;
}

export function AutocorrectionAdjectifs() {
  const Ligne = ({ g, sep, d, cg, cd }: { g: string; sep: string; d: string; cg: string; cd: string }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "6mm", fontSize: "26px", fontWeight: 800, margin: "3mm 0", padding: "2.5mm 6mm", background: "#f8fafc", borderRadius: "3mm" }}>
      <span style={{ minWidth: "58mm", color: cg }}>{g}</span>
      <span style={{ color: "#94a3b8", fontSize: "22px" }}>{sep}</span>
      <span style={{ color: cd }}>{d}</span>
    </div>
  );
  const H2 = ({ t, c }: { t: string; c: string }) => (
    <div style={{ display: "inline-block", background: c, color: "#fff", fontSize: "20px", fontWeight: 900, padding: "2.5mm 6mm", borderRadius: "3mm", margin: "6mm 0 4mm" }}>{t}</div>
  );
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#1a1a1a", fontFamily: ROND, display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: "28px", fontWeight: 900 }}>✅ Autocorrection — Les adjectifs</div>
      <div style={{ fontSize: "15px", color: "#64748b", marginBottom: "3mm" }}>Je vérifie mes paires et mes associations. (Coin autocorrection)</div>
      <H2 t="JEU 1 — Les contraires" c={VIOLET} />
      {PAIRES_C.map(([a, b], i) => <Ligne key={i} g={a} sep="↔" d={b} cg={VIOLET} cd={VIOLET} />)}
      <H2 t="JEU 2 — Le bon accord" c={BLEU} />
      {NOMS.map(([nom], i) => <Ligne key={i} g={nom} sep="→" d={ADJ[i]} cg="#1a1a1a" cd={MA} />)}
    </div>
  );
}

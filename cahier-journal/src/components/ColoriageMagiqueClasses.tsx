/**
 * Coloriage magique — les CLASSES DE MOTS (déterminant · nom · adjectif).
 * Fiche « s'ils ont fini » (occupation autonome) qui consolide l'adjectif en le
 * distinguant du nom et du déterminant. On colorie chaque case selon la classe
 * du mot ; un dessin surprise apparaît (un sapin de Noël 🎄).
 * Fiche 100 % maison (aucune image externe), une seule A4.
 */
const BLEU = "#2563eb", VERT = "#16a34a", ROUGE = "#dc2626";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";
const CURSIVE = "'Caveat','Comic Neue',cursive";

// d = déterminant (bleu) · n = nom (vert) · a = adjectif (rouge · étoile/boules).
const PATTERN = [
  "dddddaddddd", // étoile
  "dddddnddddd",
  "ddddnnndddd",
  "ddddnandddd",
  "dddnnnnnddd",
  "dddnananddd",
  "ddnnnnnnndd",
  "dddddnddddd", // tronc
  "dddddnddddd",
];

const POOLS: Record<string, string[]> = {
  d: ["le", "la", "les", "un", "une", "des", "mon", "ma", "mes", "ton", "ta", "tes", "son", "sa", "ses", "ce", "cet", "cette", "notre", "nos", "votre", "leur", "du", "au", "quatre", "plusieurs", "chaque", "cette"],
  n: ["chat", "maison", "arbre", "école", "fleur", "ami", "livre", "table", "chien", "jardin", "soleil", "ballon", "maître", "oiseau", "cahier", "porte", "étoile", "forêt", "cadeau", "neige", "hiver", "sapin", "boule", "lumière", "enfant", "main", "route", "ville"],
  a: ["grand", "petit", "rouge", "joli", "gentil", "vert", "rond", "doux", "beau", "noir", "long", "chaud", "brillant", "jaune", "neuf", "froid", "léger", "sucré", "géant", "sombre"],
};
const COLORS: Record<string, string> = { d: BLEU, n: VERT, a: ROUGE };

function buildGrid() {
  const counters: Record<string, number> = { d: 0, n: 0, a: 0 };
  return PATTERN.map((row) =>
    row.split("").map((c) => {
      const pool = POOLS[c];
      const word = pool[counters[c] % pool.length];
      counters[c]++;
      return { c, word };
    }),
  );
}

export function FicheColoriageClasses() {
  const grid = buildGrid();
  const Legende = ({ c, label }: { c: string; label: string }) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "2mm", fontFamily: CONSIGNE_FONT, fontSize: "12px", fontWeight: 700 }}>
      <span style={{ width: "6mm", height: "6mm", borderRadius: "1.5mm", background: COLORS[c], display: "inline-block" }} /> {label}
    </span>
  );
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "265mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "2.5mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Coloriage magique — les classes de mots</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ..................</span>
        </div>

        <div style={{ fontSize: "13.5px", fontWeight: 700, fontFamily: CONSIGNE_FONT, marginBottom: "2mm" }}>
          <b>Colorie</b> chaque case selon la <b>classe</b> du mot. Un dessin surprise va apparaître ! 🎁
        </div>
        <div style={{ display: "flex", gap: "8mm", marginBottom: "3mm", flexWrap: "wrap", alignItems: "center" }}>
          <Legende c="d" label="déterminant → BLEU" />
          <Legende c="n" label="nom → VERT" />
          <Legende c="a" label="adjectif → ROUGE" />
        </div>
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "11px", color: "#475569", marginBottom: "2mm" }}>
          Exemple : <b>une</b> (déterminant → bleu) · <b>maison</b> (nom → vert) · <b>jolie</b> (adjectif → rouge).
        </div>

        <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
          <tbody>
            {grid.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} style={{ border: "1.2px solid #111", width: "16mm", height: "16mm", textAlign: "center", verticalAlign: "middle", fontFamily: CURSIVE, fontSize: "15px" }}>
                    {cell.word}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: "3mm", fontFamily: CONSIGNE_FONT, fontSize: "11.5px", color: "#475569", textAlign: "center" }}>
          🔎 Pour trouver l'<b style={{ color: ROUGE }}>adjectif</b>, je me demande : « comment est le nom ? » — Pour le <b style={{ color: BLEU }}>déterminant</b>, c'est le petit mot devant le nom.
        </div>
      </div>
    </div>
  );
}

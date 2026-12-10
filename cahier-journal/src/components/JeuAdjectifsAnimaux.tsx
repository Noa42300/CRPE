/**
 * Français — Jeu de manipulation sur l'adjectif : « Qui est-ce ? » (animaux).
 * Des étiquettes rectangulaires (noms d'animaux) à découper. On décrit un animal
 * avec des ADJECTIFS, les autres devinent. Compétition en points CE1 vs CE2.
 * Fiche A4 : règles + score CE1/CE2 + étiquettes à découper.
 */
const FR = "#1d4ed8";
const VIOLET = "#7c3aed";
const FONT = "'Nunito','Lexend',system-ui,sans-serif";

const ANIMAUX = [
  "le lion", "l'éléphant", "la girafe", "le crocodile",
  "le singe", "l'ours brun", "le renard", "le hibou",
  "le dauphin", "la tortue", "le kangourou", "le pingouin",
  "le serpent", "le hérisson", "le papillon", "la grenouille",
  "le loup", "le cheval", "la souris", "le lapin",
];

export function JeuAdjectifsAnimaux() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#141414", boxSizing: "border-box", padding: "8mm 7mm", fontFamily: FONT }}>
      {/* titre */}
      <div style={{ display: "flex", alignItems: "center", gap: "3mm", marginBottom: "3mm" }}>
        <span style={{ background: VIOLET, color: "#fff", borderRadius: "3mm", padding: "2mm 4mm", fontWeight: 800, fontSize: "13px" }}>🎲 JEU</span>
        <h1 style={{ fontSize: "24px", fontWeight: 900, color: VIOLET, margin: 0 }}>« Qui est-ce ? » — les adjectifs</h1>
      </div>

      {/* règles */}
      <div style={{ border: `2px solid ${VIOLET}`, background: "#f5f3ff", borderRadius: "3mm", padding: "3mm 4mm", fontSize: "12.5px", marginBottom: "3mm" }}>
        <div style={{ fontWeight: 800, color: VIOLET, marginBottom: "1mm" }}>Comment on joue :</div>
        <ol style={{ margin: 0, paddingLeft: "5mm", lineHeight: 1.5 }}>
          <li>On découpe les étiquettes d'animaux et on les pose au centre, face cachée.</li>
          <li>Un élève tire une étiquette en secret et décrit l'animal <b>avec des adjectifs</b> (« il est grand, féroce, rayé… ») <b>sans dire son nom</b>.</li>
          <li>L'équipe qui devine l'animal gagne <b>1 point</b>. On joue <b>CE1 contre CE2</b> !</li>
          <li>Variante « Qui est-ce ? » : on pose des questions (« Est-il grand ? A-t-il des poils ? Est-il rapide ? ») et on élimine les animaux jusqu'à trouver.</li>
        </ol>
      </div>

      {/* score CE1 vs CE2 */}
      <div style={{ display: "flex", gap: "4mm", marginBottom: "4mm" }}>
        {["ÉQUIPE CE1", "ÉQUIPE CE2"].map((e, i) => (
          <div key={e} style={{ flex: 1, border: `2px solid ${i === 0 ? FR : "#0e7490"}`, borderRadius: "3mm", padding: "2mm 3mm", textAlign: "center" }}>
            <div style={{ fontWeight: 800, fontSize: "13px", color: i === 0 ? FR : "#0e7490" }}>{e}</div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>Points : <b>................</b></div>
          </div>
        ))}
      </div>

      {/* étiquettes à découper */}
      <div style={{ fontSize: "12px", fontWeight: 800, color: "#475569", marginBottom: "2mm" }}>✂ Les étiquettes à découper :</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3mm" }}>
        {ANIMAUX.map((a) => (
          <div key={a} style={{ border: "1.5px dashed #94a3b8", borderRadius: "2mm", height: "15mm", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "19px", fontWeight: 800 }}>{a}</div>
        ))}
      </div>
    </div>
  );
}

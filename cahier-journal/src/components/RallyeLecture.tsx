/**
 * Rallye lecture — fiches « texte + questions » (compréhension), CE1 et CE2.
 * Textes ORIGINAUX (libres de droits). Autocorrection : le corrigé est en bas,
 * en petit (le maître le découpe ou le cache). Atelier différencié : CE1 d'un
 * côté, CE2 de l'autre.
 */
const FR = "#1d4ed8";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

function Cadre({ children }: { children: React.ReactNode }) {
  return <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", padding: "7mm", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
    <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "283mm", boxSizing: "border-box" }}>{children}</div>
  </div>;
}
function Entete({ titre, sous }: { titre: string; sous: string }) {
  return <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: "2mm", marginBottom: "3mm" }}>
    <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE, color: FR }}>🏁 {titre}</h1>
    <span style={{ fontSize: "11px", fontWeight: 700, fontFamily: CONSIGNE }}>{sous} · Prénom : ............ Score : …/…</span>
  </div>;
}
// Texte à LIRE : écriture claire et bien lisible (type tableau), grande et aérée,
// pas de cursive (les élèves la déchiffrent mal). Police « scolaire » lisible.
const LISIBLE = "'Andika','Lexend','Verdana',system-ui,sans-serif";
function Texte({ children }: { children: React.ReactNode }) {
  return <div style={{ border: "1.5px solid #cbd5e1", borderRadius: "3mm", background: "#f8fafc", padding: "5mm 6mm", fontSize: "18px", lineHeight: 1.95, letterSpacing: "0.2px", fontFamily: LISIBLE }}>{children}</div>;
}
function Q({ n, children, lignes = 1 }: { n: number; children: React.ReactNode; lignes?: number }) {
  return <div style={{ marginTop: "3mm" }}>
    <div style={{ fontSize: "13px", fontWeight: 700, fontFamily: CONSIGNE }}><span style={{ color: FR }}>{n}.</span> {children}</div>
    {Array.from({ length: lignes }).map((_, i) => <div key={i} style={{ borderBottom: "1.6px solid #9aa4b2", height: "7mm", marginTop: "1.5mm" }} />)}
  </div>;
}
function Corrige({ children }: { children: React.ReactNode }) {
  return <div style={{ marginTop: "4mm", borderTop: "1px dashed #94a3b8", paddingTop: "2mm", fontSize: "10px", color: "#94a3b8", fontFamily: CONSIGNE }}>
    ✂ <b>Réponses (maître / autocorrection)</b> : {children}
  </div>;
}

export function RallyeLectureCE1() {
  return (
    <Cadre>
      <Entete titre="Rallye lecture" sous="CE1" />
      <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE, marginBottom: "1.5mm" }}>Le petit renard — <span style={{ fontWeight: 600 }}>Je lis, puis je réponds.</span></div>
      <Texte>
        C'est l'hiver dans la forêt. Un petit renard roux a très faim. Il cherche à manger sous la neige.
        Soudain, il voit un lapin blanc qui court entre les arbres. Le renard le suit, mais le lapin se cache
        vite dans un trou. Fatigué et un peu triste, le renard rentre dans sa tanière et s'endort au chaud.
      </Texte>
      <Q n={1}>En quelle saison se passe l'histoire ? &nbsp; (l'été / l'hiver / le printemps)</Q>
      <Q n={2}>De quelle couleur est le renard ?</Q>
      <Q n={3}>Pourquoi le renard cherche-t-il à manger ?</Q>
      <Q n={4}>Qui court entre les arbres ?</Q>
      <Q n={5}>Où le renard s'endort-il à la fin ?</Q>
      <Q n={6} lignes={2}>Dessine le renard dans la neige (ou écris ce qu'il ressent).</Q>
      <Corrige>1. l'hiver · 2. roux · 3. il a faim · 4. un lapin blanc · 5. dans sa tanière · 6. (réponse libre)</Corrige>
    </Cadre>
  );
}

export function RallyeLectureCE2() {
  return (
    <Cadre>
      <Entete titre="Rallye lecture" sous="CE2" />
      <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE, marginBottom: "1.5mm" }}>Le bonhomme de neige — <span style={{ fontWeight: 600 }}>Je lis, puis je réponds (en faisant des phrases).</span></div>
      <Texte>
        Ce matin-là, une grosse tempête de neige avait recouvert tout le village pendant la nuit. En ouvrant
        les volets, Camille poussa un cri de joie : le jardin ressemblait à un gâteau couvert de sucre glace !
        Avec son frère Noah, elle décida de construire le plus grand bonhomme de neige du quartier. Bien
        emmitouflés dans leurs manteaux, les enfants roulèrent trois énormes boules de neige et les empilèrent
        l'une sur l'autre, de la plus grosse à la plus petite. Pour le visage, ils trouvèrent deux boutons noirs
        pour les yeux et une longue carotte orange pour le nez. Deux branches tordues feraient de très beaux bras.
        Mais quand ils cherchèrent une écharpe, ils n'en trouvèrent aucune. Noah courut alors jusqu'à la maison
        et revint, tout essoufflé, avec la vieille écharpe rouge de leur grand-père. Le bonhomme était enfin
        terminé : il souriait de toutes ses dents sous son grand chapeau ! Très fiers d'eux, les enfants
        rentrèrent boire un chocolat chaud, les joues toutes rouges de froid, en se promettant de recommencer
        dès le lendemain.
      </Texte>
      <Q n={1}>Quel temps fait-il ce matin-là ?</Q>
      <Q n={2}>Comment s'appellent les deux enfants ?</Q>
      <Q n={3}>Que décident-ils de faire ?</Q>
      <Q n={4}>Comment empilent-ils les trois boules ?</Q>
      <Q n={5}>Qu'utilisent-ils pour les yeux, le nez et les bras ?</Q>
      <Q n={6}>À qui appartient l'écharpe rouge ?</Q>
      <Q n={7}>Pourquoi Noah revient-il « tout essoufflé » de la maison ?</Q>
      <Q n={8} lignes={2}>À la fin, pourquoi les enfants sont-ils fiers ? Explique.</Q>
      <Corrige>1. une (grosse) tempête de neige · 2. Camille et Noah · 3. construire le plus grand bonhomme de neige du quartier · 4. de la plus grosse à la plus petite · 5. 2 boutons noirs (yeux), une carotte (nez), 2 branches (bras) · 6. au grand-père · 7. parce qu'il a couru (vite) jusqu'à la maison et il est revenu en courant · 8. (ils ont réussi / terminé leur grand bonhomme)</Corrige>
    </Cadre>
  );
}

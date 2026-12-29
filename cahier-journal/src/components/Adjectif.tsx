/**
 * Français — grammaire · L'ADJECTIF (introduction / découverte).
 * Mardi 1er décembre (matin). Première rencontre avec l'adjectif qualificatif :
 * le petit mot qui DIT COMMENT EST le nom (sa qualité).
 * Trio validé :
 *   • Diaporama de découverte à projeter (vraies photos Wikimedia).
 *   • DÉCOUVERTE : double page CE1 (gauche) / CE2 (droite), « je découvre ».
 *   • Leçon à coller (imagée, mémorisable).
 *   • Fiches d'exercices CE1 et CE2 (format « Je m'entraîne »).
 * CE1 : repérer et choisir l'adjectif (comment est le nom ?).
 * CE2 : + l'adjectif s'ACCORDE avec le nom (genre et nombre).
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";
import { FicheModele, SectionBar, Exo, Choix, ListeIntrus, LignesModele, Defi } from "./ficheModele";
import { EvalFrame, GrilleLSU } from "./EvalEcritureLettres";

const FR = "#1d4ed8";
const VIOLET = "#7c3aed";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

/* Petit mot = adjectif mis en évidence dans une phrase projetée. */
const A = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: VIOLET, fontWeight: 800 }}>{children}</span>
);

/* ---------- Diaporama (découverte projetée) ---------- */
const ET = ["L'adjectif", "Il dit comment c'est", "Des exemples", "Où se place l'adjectif ?", "Je cherche l'adjectif", "Je retiens"];
export function AdjectifDiapo() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const last = ET.length - 1;
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[980px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: FR }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Grammaire · L'adjectif</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{ET.map((t, k) => <button key={t} onClick={() => setI(k)} title={t} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/30">Plein écran</button>
      </div>
      <div className="grid min-h-[62vh] place-items-center p-5 sm:p-8">
        {i === 0 && (
          <div className="text-center">
            <div className="flex justify-center"><WikiImage title="Chat" alt="un petit chat" accent={FR} height="clamp(170px, 34vh, 300px)" /></div>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl" style={{ color: FR }}>L'adjectif</h1>
            <p className="mt-2 text-2xl font-semibold text-stone-600">un <A>petit</A> chat … un <A>gros</A> chat … un chat <A>noir</A> : le petit mot qui dit <b>comment est</b> le chat !</p>
          </div>
        )}
        {i === 1 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: FR }}>Il dit comment c'est</h2>
            <p className="mt-4 text-2xl text-stone-600">Je dis « un chat ». Mais <b>comment</b> est ce chat ?</p>
            <p className="mt-3 text-3xl font-bold text-stone-800">un <A>petit</A> chat · un chat <A>gris</A> · un chat <A>doux</A></p>
            <p className="mt-3 text-2xl text-stone-600">L'<b style={{ color: VIOLET }}>adjectif</b> donne une <b>qualité</b> au nom : il le <b>décrit</b>.</p>
          </div>
        )}
        {i === 2 && (
          <div className="w-full max-w-3xl text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: FR }}>Des exemples</h2>
            <div className="mt-3 grid grid-cols-3 gap-4">
              <div><WikiImage title="Pomme" alt="une pomme rouge" accent={FR} height="clamp(110px, 22vh, 180px)" /><p className="mt-1 text-xl font-bold">une pomme <A>rouge</A></p></div>
              <div><WikiImage title="Maison" alt="une grande maison" accent={FR} height="clamp(110px, 22vh, 180px)" /><p className="mt-1 text-xl font-bold">une <A>grande</A> maison</p></div>
              <div><WikiImage title="Ballon de football" alt="un ballon rond" accent={FR} height="clamp(110px, 22vh, 180px)" /><p className="mt-1 text-xl font-bold">un <A>nouveau</A> ballon</p></div>
            </div>
          </div>
        )}
        {i === 3 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: FR }}>Où se place l'adjectif ?</h2>
            <p className="mt-4 text-2xl text-stone-600">Juste <b>à côté du nom</b> : souvent <b>avant</b>, parfois <b>après</b>.</p>
            <div className="mt-4 space-y-2 text-3xl font-bold text-stone-800">
              <p>une <A>jolie</A> ↙ fleur</p>
              <p>une fleur ↘ <A>jaune</A></p>
            </div>
            <p className="mt-3 text-2xl text-stone-600">Le nom et son adjectif <b>vont ensemble</b>.</p>
          </div>
        )}
        {i === 4 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: FR }}>Je cherche l'adjectif</h2>
            <p className="mt-4 text-2xl text-stone-600">Je me demande : <b style={{ color: VIOLET }}>« Comment est le nom ? »</b></p>
            <div className="mt-4 text-3xl font-bold text-stone-800">« un <u>chien</u> <A>méchant</A> »</div>
            <p className="mt-2 text-2xl text-stone-600">Comment est le chien ? → <A>méchant</A>. C'est l'adjectif ! 🔎</p>
          </div>
        )}
        {i === 5 && (
          <div className="text-center">
            <div className="mb-2 text-5xl">🔎✨</div>
            <h1 className="text-4xl font-extrabold" style={{ color: FR }}>Je retiens</h1>
            <p className="mt-3 text-2xl font-semibold text-stone-600">L'<b style={{ color: VIOLET }}>adjectif</b> est le petit mot qui dit <b>comment est</b> le nom. Il donne une <b>qualité</b> : un <A>petit</A> chat, une fleur <A>jaune</A>.</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 text-lg font-bold disabled:opacity-30" style={{ borderColor: FR, color: FR }}>◀</button>
        <span className="text-sm font-bold uppercase tracking-wide text-stone-500">{i + 1}/{ET.length} · {ET[i]}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 text-lg font-bold text-white disabled:opacity-30" style={{ background: FR }}>▶</button>
      </div>
    </div>
  );
}

/* ---------- DÉCOUVERTE : double page CE1 (gauche) / CE2 (droite) ---------- */
export function AdjectifDecouverte() {
  const Num = ({ n }: { n: number }) => <span style={{ display: "inline-flex", width: "6mm", height: "6mm", borderRadius: "50%", background: FR, color: "#fff", fontSize: "12px", fontWeight: 800, alignItems: "center", justifyContent: "center", marginRight: "1.5mm", flexShrink: 0 }}>{n}</span>;
  const C = ({ children }: { children: React.ReactNode }) => <div style={{ fontSize: "12.5px", fontWeight: 700, fontFamily: CONSIGNE_FONT, marginBottom: "0.8mm", display: "flex", alignItems: "flex-start", lineHeight: 1.25 }}>{children}</div>;
  const ph = { fontFamily: CURSIVE, fontSize: "15px", lineHeight: 1.6 } as const;
  return (
    <div className="fiche-a4 fiche-a4-landscape" style={{ width: "297mm", background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ height: "210mm", boxSizing: "border-box", padding: "6mm 7mm" }}>
        <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "3mm 4mm", height: "198mm", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
          {/* en-tête */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1.5px solid #111", paddingBottom: "1.5mm", gap: "4mm" }}>
            <h1 style={{ fontSize: "22px", margin: 0, fontWeight: 700, fontFamily: CURSIVE, color: FR, whiteSpace: "nowrap" }}>L'adjectif — je découvre</h1>
            <span style={{ fontSize: "11px", fontWeight: 700, fontFamily: CONSIGNE_FONT, whiteSpace: "nowrap" }}>Prénom : ..................</span>
          </div>
          {/* bandeau JE DÉCOUVRE */}
          <div style={{ border: `2.5px solid ${FR}`, borderRadius: "3mm", background: "#eff6ff", margin: "2mm 0", padding: "2mm 4mm", display: "flex", alignItems: "center", gap: "4mm" }}>
            <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "13px", color: FR, whiteSpace: "nowrap", borderRight: `1.5px solid ${FR}`, paddingRight: "4mm" }}>Je<br />découvre</div>
            <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "12.5px", lineHeight: 1.5 }}>
              Dans « un <b style={{ color: VIOLET }}>petit</b> chat <b style={{ color: VIOLET }}>noir</b> », le mot <b>chat</b> est le <b>nom</b>. Les mots <b style={{ color: VIOLET }}>petit</b> et <b style={{ color: VIOLET }}>noir</b> disent <b>comment est</b> le chat : ce sont des <b style={{ color: VIOLET }}>adjectifs</b>. Pour trouver un adjectif, je demande : <b style={{ color: VIOLET }}>« Comment est le nom ? »</b>
            </div>
          </div>
          {/* corps CE1 | CE2 */}
          <div style={{ flex: 1, display: "flex", gap: "4mm", minHeight: 0 }}>
            {/* CE1 */}
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "1.6mm" }}>
              <div style={{ display: "inline-block", background: "#e0920a", color: "#fff", fontWeight: 800, fontSize: "12px", padding: "0.5mm 5mm", borderRadius: "999px", width: "fit-content", fontFamily: CONSIGNE_FONT }}>CE1</div>
              <div><C><Num n={1} /><span>Dans chaque groupe, <b>entoure</b> l'adjectif (le mot qui dit comment c'est).</span></C>
                <div style={ph}>un <u>chat</u> noir &nbsp;·&nbsp; une <u>grande</u> maison<br />un <u>ballon</u> rouge &nbsp;·&nbsp; une jolie <u>fleur</u></div></div>
              <div><C><Num n={2} /><span><b>Relie</b> le nom à un adjectif qui va bien.</span></C>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: CURSIVE, fontSize: "16px", padding: "0 10mm", lineHeight: 2.1 }}>
                  <div><div>le soleil •</div><div>la neige •</div><div>le géant •</div></div>
                  <div style={{ textAlign: "right" }}><div>• blanche</div><div>• grand</div><div>• jaune</div></div>
                </div></div>
              <div><C><Num n={3} /><span><b>Choisis</b> un adjectif et <b>complète</b> (chaud · petite · verte).</span></C>
                <div style={ph}>une ............ souris &nbsp;·&nbsp; un café ............<br />une herbe ............</div></div>
              <div style={{ flex: 1 }}><C><Num n={4} /><span><b>Dessine</b> un monstre, puis écris 2 adjectifs qui le décrivent.</span></C>
                <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "30mm", marginTop: "0.5mm" }} /></div>
            </div>
            <div style={{ borderLeft: "2px dashed #94a3b8" }} />
            {/* CE2 */}
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "1.6mm" }}>
              <div style={{ display: "inline-block", background: "#2C6FB5", color: "#fff", fontWeight: 800, fontSize: "12px", padding: "0.5mm 5mm", borderRadius: "999px", width: "fit-content", fontFamily: CONSIGNE_FONT }}>CE2</div>
              <div><C><Num n={1} /><span><b>Souligne</b> le nom et <b>entoure</b> l'adjectif dans chaque groupe.</span></C>
                <div style={ph}>un grand jardin &nbsp;·&nbsp; des chaussures neuves<br />une histoire drôle &nbsp;·&nbsp; de gros nuages gris</div></div>
              <div><C><Num n={2} /><span><b>Observe</b> : que devient l'adjectif ? Écris ce que tu remarques.</span></C>
                <div style={ph}>un petit chat → une petit<b style={{ color: VIOLET }}>e</b> chatte → des petit<b style={{ color: VIOLET }}>s</b> chats</div><LignesModele n={2} /></div>
              <div><C><Num n={3} /><span><b>Accorde</b> l'adjectif <i>(vert)</i> avec le nom.</span></C>
                <div style={ph}>un pull vert → une veste ............<br />des yeux ............ → une porte ............</div></div>
              <div style={{ flex: 1 }}><C><Num n={4} /><span><b>Écris</b> un groupe du nom avec 2 adjectifs, puis <b>dessine</b>-le.</span></C>
                <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "11px", color: "#475569", marginBottom: "0.5mm" }}>Exemple : un <b style={{ color: VIOLET }}>grand</b> dragon <b style={{ color: VIOLET }}>vert</b>.</div>
                <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "26mm", marginTop: "0.5mm" }} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Leçon imagée (à coller, cahier bleu) ---------- */
export function AdjectifLecon() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <h1 style={{ fontSize: "38px", margin: "0 0 1mm", textAlign: "center", fontWeight: 700, color: FR, fontFamily: CURSIVE }}>L'adjectif</h1>
      <p style={{ textAlign: "center", fontFamily: CURSIVE, fontSize: "18px", margin: "0 0 3mm" }}>Le petit mot qui dit <b style={{ color: VIOLET }}>comment est</b> le nom.</p>

      <div style={{ display: "flex", gap: "5mm", alignItems: "stretch" }}>
        <div style={{ width: "62mm", flexShrink: 0 }}>
          <WikiImage title="Chat" alt="un petit chat noir" accent={FR} height="52mm" />
          <div style={{ textAlign: "center", fontFamily: CURSIVE, fontSize: "16px", marginTop: "1mm" }}>un <b style={{ color: VIOLET }}>petit</b> chat <b style={{ color: VIOLET }}>noir</b></div>
        </div>
        <div style={{ flex: 1, border: `2.5px solid ${FR}`, borderRadius: "4mm", padding: "3mm 5mm", background: "#eff6ff", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontFamily: CURSIVE, fontSize: "20px", lineHeight: 1.5 }}>
            L'<b style={{ color: VIOLET }}>adjectif</b> décrit le <b>nom</b> : il donne une <b>qualité</b> (grand, rouge, gentil, doux…).
          </div>
          <div style={{ fontFamily: CURSIVE, fontSize: "18px", marginTop: "2mm" }}>
            🔎 Pour le trouver, je demande : <b style={{ color: VIOLET }}>« Comment est le nom ? »</b>
          </div>
          <div style={{ fontFamily: CURSIVE, fontSize: "18px", marginTop: "2mm" }}>
            Il se place <b>à côté du nom</b> : une <b style={{ color: VIOLET }}>jolie</b> fleur · une fleur <b style={{ color: VIOLET }}>jaune</b>.
          </div>
        </div>
      </div>

      {/* Encadré CE2 — l'accord */}
      <div style={{ marginTop: "4mm", border: `2.5px dashed ${VIOLET}`, borderRadius: "4mm", padding: "3mm 5mm", background: "#f5f3ff" }}>
        <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "13px", color: VIOLET, textAlign: "center" }}>⭐ Pour les CE2 — l'adjectif s'accorde avec le nom</div>
        <div style={{ textAlign: "center", fontFamily: CURSIVE, fontSize: "20px", marginTop: "1.5mm", lineHeight: 1.6 }}>
          un petit chat → une petit<b style={{ color: VIOLET }}>e</b> chatte<br />
          un petit chat → des petit<b style={{ color: VIOLET }}>s</b> chats
        </div>
        <div style={{ textAlign: "center", fontFamily: CURSIVE, fontSize: "16px", marginTop: "1mm" }}>Il prend le <b>genre</b> (féminin → <b style={{ color: VIOLET }}>e</b>) et le <b>nombre</b> (pluriel → <b style={{ color: VIOLET }}>s</b>) du nom.</div>
      </div>
    </div>
  );
}

/* ---------- Fiche d'exercices CE1 ---------- */
export function FicheAdjectifCE1() {
  return (
    <FicheModele matiere="Grammaire" titre="L'adjectif" couleur={FR} dotActif={1} page="L'adjectif · CE1">
      <SectionBar couleur={FR}>Je repère l'adjectif</SectionBar>
      <Exo n={1} couleur={FR} consigne={<><b>Entoure</b> l'adjectif (le mot qui dit comment c'est).</>}>
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "12px", background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: "4px", padding: "0.5mm 3mm", width: "fit-content", marginBottom: "1mm" }}>Exemple : un chat <b>noir</b>.</div>
        <div style={{ fontSize: "14px", lineHeight: 2, fontFamily: CURSIVE }}>a) une grande maison &nbsp; b) un ballon rouge<br />c) une jolie fleur &nbsp; d) un gentil chien</div>
      </Exo>
      <Exo n={2} couleur={FR} consigne={<><b>Relie</b> le nom à l'adjectif qui va bien.</>}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: CURSIVE, fontSize: "15px", padding: "0 8mm", lineHeight: 2 }}>
          <div><div>le soleil •</div><div>la neige •</div><div>le sucre •</div></div>
          <div style={{ textAlign: "right" }}><div>• blanche</div><div>• sucré</div><div>• jaune</div></div>
        </div>
      </Exo>
      <SectionBar couleur={FR}>Je choisis le bon adjectif</SectionBar>
      <Exo n={3} couleur={FR} consigne={<><b>Colorie</b> l'adjectif qui convient.</>}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5mm", fontSize: "13px" }}>
          <div style={{ fontFamily: CURSIVE, fontSize: "15px" }}>une souris… <Choix options={["petite", "poli"]} /></div>
          <div style={{ fontFamily: CURSIVE, fontSize: "15px" }}>un glaçon… <Choix options={["chaud", "froid"]} /></div>
        </div>
      </Exo>
      <Exo n={4} couleur={FR} consigne={<><b>Complète</b> avec un adjectif de ton choix.</>}>
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "12px", background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: "4px", padding: "0.5mm 3mm", width: "fit-content", marginBottom: "1mm" }}>Exemple : un <b>grand</b> jardin.</div>
        <div style={{ fontSize: "14px", fontFamily: CURSIVE, lineHeight: 2 }}>un ............ chien &nbsp;·&nbsp; une pomme ............<br />une ............ voiture</div>
      </Exo>
      <Defi>Écris un groupe du nom avec un adjectif, puis dessine-le (ex. un <b>gros</b> dragon).</Defi>
    </FicheModele>
  );
}

/* ---------- Fiche d'exercices CE2 ---------- */
export function FicheAdjectifCE2() {
  return (
    <FicheModele matiere="Grammaire" titre="L'adjectif" couleur={FR} dotActif={2} page="L'adjectif · CE2">
      <SectionBar couleur={FR}>Je repère l'adjectif</SectionBar>
      <Exo n={1} couleur={FR} consigne={<><b>Souligne</b> le nom et <b>entoure</b> l'adjectif.</>}>
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "12px", background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: "4px", padding: "0.5mm 3mm", width: "fit-content", marginBottom: "1mm" }}>Exemple : une <u>histoire</u> <b>drôle</b>.</div>
        <div style={{ fontSize: "13px", lineHeight: 2, fontFamily: CURSIVE }}>a) un grand jardin &nbsp; b) des chaussures neuves<br />c) de gros nuages gris &nbsp; d) une longue journée</div>
      </Exo>
      <Exo n={2} couleur={FR} consigne={<><b>Barre</b> l'intrus : le mot qui n'est PAS un adjectif.</>}>
        <ListeIntrus mots={["rouge", "rapide", "maison", "joyeux"]} />
      </Exo>
      <SectionBar couleur={FR}>J'accorde l'adjectif</SectionBar>
      <Exo n={3} couleur={FR} consigne={<><b>Accorde</b> l'adjectif avec le nom (ajoute <b>e</b> ou <b>s</b> si besoin).</>}>
        <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "12px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: "4px", padding: "0.5mm 3mm", width: "fit-content", marginBottom: "1mm" }}>Exemple : un pull vert → une veste vert<b>e</b>.</div>
        <div style={{ fontSize: "13px", fontFamily: CURSIVE, lineHeight: 2 }}>a) un petit chat → une ............ souris<br />b) un mur gris → des murs ............<br />c) un chien méchant → une chienne ............</div>
      </Exo>
      <Exo n={4} couleur={FR} consigne={<><b>Récris</b> le groupe du nom au féminin.</>}>
        <div style={{ fontSize: "13px", fontFamily: CURSIVE }}>un grand garçon →</div><LignesModele n={1} />
        <div style={{ fontSize: "13px", fontFamily: CURSIVE }}>un vendeur poli →</div><LignesModele n={1} />
      </Exo>
      <Exo n={5} couleur={FR} consigne={<><b>Récris</b> le groupe du nom au pluriel.</>}>
        <div style={{ fontSize: "13px", fontFamily: CURSIVE }}>une fleur jaune →</div><LignesModele n={1} />
      </Exo>
      <Defi>Écris une phrase avec un nom et <b>deux</b> adjectifs bien accordés.</Defi>
    </FicheModele>
  );
}

/* ============================ ÉVALUATIONS ADJECTIF ============================ */
export function EvalAdjectifCE1() {
  return (
    <EvalFrame titre="L'adjectif" niveau="CE1" duree="~20 min" accent={FR} competence="Reconnaître l'adjectif et l'accorder (genre) ; enrichir un nom avec un adjectif.">
      <Exo n={1} couleur={FR} consigne={<><b>Souligne</b> l'adjectif dans chaque groupe.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "19px", lineHeight: 2 }}>un gros chat &nbsp;·&nbsp; une jolie fleur &nbsp;·&nbsp; un ballon rouge &nbsp;·&nbsp; une petite souris</div>
      </Exo>
      <Exo n={2} couleur={FR} consigne={<><b>Accorde</b> l'adjectif au féminin. <i>(Ex. : un petit garçon → une petite fille)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", lineHeight: 2.1 }}>un grand arbre → une grande ……………<br />un chat noir → une chatte ……………<br />un gentil garçon → une …………… fille</div>
      </Exo>
      <Exo n={3} couleur={FR} consigne={<><b>Choisis</b> et <b>écris</b> un adjectif qui convient pour chaque nom.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", lineHeight: 2.1 }}>un …………… chien &nbsp;·&nbsp; une …………… maison &nbsp;·&nbsp; un gâteau ……………</div>
      </Exo>
      <Exo n={4} couleur={FR} consigne={<><b>Barre</b> l'intrus (le mot qui n'est pas un adjectif).</>}>
        <ListeIntrus mots={["rouge", "manger", "grand", "doux"]} />
      </Exo>
      <div className="fiche-pagebreak" style={{ breakBefore: "page", height: 0 }} />
      <GrilleLSU accent={FR} competences={["Reconnaître l'adjectif dans un groupe nominal", "Accorder l'adjectif avec le nom (féminin)", "Enrichir un nom avec un adjectif qui convient"]} />
    </EvalFrame>
  );
}

export function EvalAdjectifCE2() {
  return (
    <EvalFrame titre="L'adjectif" niveau="CE2" duree="~20 min" accent={FR} competence="Reconnaître l'adjectif et l'accorder en genre et en nombre ; enrichir une phrase.">
      <Exo n={1} couleur={FR} consigne={<><b>Souligne</b> tous les adjectifs.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", lineHeight: 2 }}>De grands oiseaux noirs volent au-dessus d'une vieille maison abandonnée.</div>
      </Exo>
      <Exo n={2} couleur={FR} consigne={<><b>Accorde</b> l'adjectif entre parenthèses (genre <u>et</u> nombre).</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", lineHeight: 2.1 }}>des fleurs (blanc) → des fleurs ……………<br />une voiture (rapide) → ……………<br />des chats (gris) → ……………<br />une histoire (amusant) → ……………</div>
      </Exo>
      <Exo n={3} couleur={FR} consigne={<><b>Récris</b> le groupe du nom au pluriel.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "16px" }}>un petit chien noir →</div><LignesModele n={1} />
      </Exo>
      <Exo n={4} couleur={FR} consigne={<><b>Enrichis</b> la phrase : ajoute <b>2 adjectifs</b> bien accordés.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "16px" }}>Le chat dort sur le canapé. →</div><LignesModele n={2} />
      </Exo>
      <div className="fiche-pagebreak" style={{ breakBefore: "page", height: 0 }} />
      <GrilleLSU accent={FR} competences={["Reconnaître les adjectifs dans une phrase", "Accorder l'adjectif en genre et en nombre", "Récrire un groupe nominal au pluriel", "Enrichir une phrase avec des adjectifs"]} />
    </EvalFrame>
  );
}

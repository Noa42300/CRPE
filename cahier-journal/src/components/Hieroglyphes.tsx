/**
 * Histoire — Antiquité · L'Égypte · LES HIÉROGLYPHES (l'écriture égyptienne).
 * Le diaporama et la leçon montrent de VRAIES photos d'hiéroglyphes ; l'activité
 * « écris ton prénom » utilise un ALPHABET IMAGÉ (façon hiéroglyphes) qui plaît
 * aux enfants et s'imprime bien.
 *  • Diaporama à projeter (vraies photos) · Leçon à coller · Fiche « mon prénom ».
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";
import { LeconCahier, MotCle } from "./LeconCahier";

const HIST = "#b45309";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

/* Alphabet IMAGÉ façon hiéroglyphes (code pictural, pour jouer en classe). */
const ALPHABET: [string, string][] = [
  ["A", "🦅"], ["B", "🦶"], ["C", "🐈"], ["D", "✋"], ["E", "🌿"], ["F", "🐍"],
  ["G", "🪿"], ["H", "🏠"], ["I", "🪶"], ["J", "🫗"], ["K", "🧺"], ["L", "🦁"],
  ["M", "🦉"], ["N", "〰️"], ["O", "👁️"], ["P", "🪑"], ["Q", "🦆"], ["R", "👄"],
  ["S", "🧵"], ["T", "🍞"], ["U", "🐣"], ["V", "🐛"], ["W", "🌀"], ["X", "✖️"],
  ["Y", "🌱"], ["Z", "⚡"],
];

const ET = ["Les hiéroglyphes", "Une écriture en dessins", "Où les trouve-t-on ?", "Le secret retrouvé", "Je retiens"];
export function HieroglyphesDiapo() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const last = ET.length - 1;
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[980px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: HIST }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Histoire · Les hiéroglyphes</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{ET.map((t, k) => <button key={t} onClick={() => setI(k)} title={t} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/30">Plein écran</button>
      </div>
      <div className="grid min-h-[62vh] place-items-center p-5 sm:p-8">
        {i === 0 && (
          <div className="text-center">
            <div className="flex justify-center"><WikiImage title="Hiéroglyphe" alt="des hiéroglyphes égyptiens" accent={HIST} height="clamp(180px, 36vh, 330px)" /></div>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl" style={{ color: HIST }}>Les hiéroglyphes</h1>
            <p className="mt-2 text-2xl font-semibold text-stone-600">L'<b>écriture</b> des anciens Égyptiens… faite de petits <b>dessins</b> ! ✍️</p>
          </div>
        )}
        {i === 1 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: HIST }}>Une écriture en dessins</h2>
            <p className="mt-3 text-2xl text-stone-600">Chaque petit <b>dessin</b> (un oiseau, un œil, de l'eau…) représente un <b>son</b> ou un <b>mot</b>. En mettant les dessins ensemble, on écrit des mots.</p>
            <div className="mt-3 flex justify-center"><WikiImage title="Hiéroglyphe" alt="hiéroglyphes sur un mur" accent={HIST} height="clamp(150px, 28vh, 240px)" /></div>
          </div>
        )}
        {i === 2 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: HIST }}>Où les trouve-t-on ?</h2>
            <p className="mt-3 text-2xl text-stone-600">Sur les murs des <b>temples</b> et des <b>tombeaux</b>, et sur le <b>papyrus</b> (le papier des Égyptiens). Ce sont surtout les <b>scribes</b> qui savaient écrire.</p>
          </div>
        )}
        {i === 3 && (
          <div className="w-full max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold" style={{ color: HIST }}>Le secret retrouvé</h2>
            <div className="mt-2 flex items-center gap-5">
              <WikiImage title="Pierre de Rosette" alt="la pierre de Rosette" accent={HIST} height="clamp(150px, 30vh, 260px)" />
              <ul className="text-left text-xl text-stone-700" style={{ lineHeight: 1.5 }}>
                <li>• Pendant longtemps, plus personne ne savait les lire.</li>
                <li>• Grâce à la <b>pierre de Rosette</b>, un Français, <b>Champollion</b>, a réussi à les <b>déchiffrer</b>.</li>
                <li>• On a enfin pu comprendre l'histoire de l'Égypte !</li>
              </ul>
            </div>
          </div>
        )}
        {i === 4 && (
          <div className="text-center">
            <div className="mb-2 text-5xl">𓂀 𓃾 𓆣</div>
            <h1 className="text-4xl font-extrabold" style={{ color: HIST }}>Je retiens</h1>
            <p className="mt-3 text-2xl font-semibold text-stone-600">Les <b>hiéroglyphes</b> sont l'écriture des Égyptiens : des <b>dessins</b> qui représentent des sons ou des mots. <b>Champollion</b> a réussi à les lire.</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 text-lg font-bold disabled:opacity-30" style={{ borderColor: HIST, color: HIST }}>◀</button>
        <span className="text-sm font-bold uppercase tracking-wide text-stone-500">{i + 1}/{ET.length} · {ET[i]}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 text-lg font-bold text-white disabled:opacity-30" style={{ background: HIST }}>▶</button>
      </div>
    </div>
  );
}

export function HieroglyphesLecon() {
  return (
    <LeconCahier
      titre="Les hiéroglyphes" emojiL="𓂀" emojiR="✍️" accent={HIST} variant="cote"
      sousTitre="HISTOIRE · L'ANTIQUITÉ — L'ÉGYPTE DES PHARAONS"
      visuel={<WikiImage title="Hiéroglyphe" alt="des hiéroglyphes égyptiens" accent={HIST} height="140mm" />} visuelMaxH="150mm"
      legende="Des hiéroglyphes gravés sur la pierre."
      points={[
        { t: <>Les <MotCle accent={HIST}>hiéroglyphes</MotCle> sont l'<b>écriture</b> des anciens Égyptiens : chaque petit <b>dessin</b> représente un son ou un mot.</> },
        { t: <>On les trouve sur les murs des <MotCle accent={HIST}>temples</MotCle> et des <b>tombeaux</b>, et sur le <MotCle accent={HIST}>papyrus</MotCle>. Ce sont les <b>scribes</b> qui écrivaient.</> },
        { t: <>Grâce à la <MotCle accent={HIST}>pierre de Rosette</MotCle>, <b>Champollion</b> a réussi à les <b>déchiffrer</b> (à les lire).</> },
      ]}
      savaisTu={<>💡 <b style={{ color: HIST }}>Le savais-tu ?</b> Le mot « hiéroglyphe » veut dire « écriture sacrée ». On peut s'amuser à écrire son prénom en dessins !</>}
    />
  );
}

export function FicheHieroPrenom() {
  const Cle = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "1.5mm", marginTop: "1.5mm" }}>
      {ALPHABET.map(([l, s]) => (
        <div key={l} style={{ border: `1.5px solid ${HIST}`, borderRadius: "2mm", textAlign: "center", padding: "1mm 0", background: "#fff7ed" }}>
          <div style={{ fontSize: "19px", lineHeight: 1 }}>{s}</div>
          <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "13px", color: HIST }}>{l}</div>
        </div>
      ))}
    </div>
  );
  const Cases = ({ n }: { n: number }) => (
    <div style={{ display: "flex", gap: "2mm", marginTop: "1.5mm", flexWrap: "wrap" }}>
      {Array.from({ length: n }).map((_, k) => <div key={k} style={{ width: "14mm", height: "14mm", border: "1.5px solid #94a3b8", borderRadius: "2mm" }} />)}
    </div>
  );
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "265mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "2.5mm" }}>
          <h1 style={{ fontSize: "23px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Mon prénom en hiéroglyphes</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ..................</span>
        </div>

        <div style={{ fontSize: "13px", fontFamily: CONSIGNE_FONT, color: "#475569", marginBottom: "1mm" }}>
          Voici un alphabet imagé « façon hiéroglyphes » : à chaque lettre, son dessin.
        </div>
        <Cle />

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "4mm" }}>1. Écris ton <b>prénom</b> en hiéroglyphes (une case = un dessin).</div>
        <Cases n={9} />

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>2. Écris le mot <b>NIL</b>, puis le mot <b>ROI</b>, en hiéroglyphes.</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "15px", marginTop: "1mm" }}>NIL →</div><Cases n={3} />
        <div style={{ fontFamily: CURSIVE, fontSize: "15px", marginTop: "1mm" }}>ROI →</div><Cases n={3} />

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>3. Décode ce mot (écris les lettres sous les dessins) : &nbsp; 🐈 — 🏠 — 🦅 — 🍞</div>
        <div style={{ display: "flex", gap: "8mm", marginTop: "1mm", fontFamily: CURSIVE, fontSize: "18px" }}>
          <span>…… —</span><span>…… —</span><span>…… —</span><span>……</span>
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>4. Invente : écris un petit mot secret en hiéroglyphes pour ton voisin, il doit le décoder.</div>
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "22mm", marginTop: "1.5mm" }} />
      </div>
    </div>
  );
}

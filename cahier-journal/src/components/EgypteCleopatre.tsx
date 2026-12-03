/**
 * Histoire — Antiquité · L'Égypte · CLÉOPÂTRE, la dernière reine d'Égypte.
 * Un « personnage » qui captive : la dernière pharaonne, intelligente, qui
 * parlait plusieurs langues ; après elle, l'Égypte devient romaine.
 *  • Diaporama à projeter (vraies images) · Leçon à coller · Fiche d'exercices.
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";
import { LeconCahier, MotCle } from "./LeconCahier";

const HIST = "#b45309";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

const ET = ["Cléopâtre", "La dernière reine", "Une reine savante", "Cléopâtre et les Romains", "La fin de l'Égypte des pharaons", "Je retiens"];
export function CleopatreDiapo() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const last = ET.length - 1;
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[980px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: HIST }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Histoire · Cléopâtre</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{ET.map((t, k) => <button key={t} onClick={() => setI(k)} title={t} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/30">Plein écran</button>
      </div>
      <div className="grid min-h-[62vh] place-items-center p-5 sm:p-8">
        {i === 0 && (
          <div className="text-center">
            <div className="flex justify-center"><WikiImage title="Cléopâtre VII" alt="buste de Cléopâtre" accent={HIST} height="clamp(180px, 36vh, 330px)" /></div>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl" style={{ color: HIST }}>Cléopâtre</h1>
            <p className="mt-2 text-2xl font-semibold text-stone-600">La <b>dernière reine</b> de l'Égypte ancienne, il y a plus de <b>2000 ans</b>.</p>
          </div>
        )}
        {i === 1 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: HIST }}>La dernière reine</h2>
            <p className="mt-3 text-2xl text-stone-600">Cléopâtre était une <b>pharaonne</b> : c'est elle qui <b>gouvernait</b> l'Égypte. On l'appelle aussi une <b>reine</b>. 👑</p>
            <div className="mt-3 flex justify-center"><WikiImage title="Cléopâtre VII" alt="Cléopâtre, reine d'Égypte" accent={HIST} height="clamp(150px, 30vh, 260px)" /></div>
          </div>
        )}
        {i === 2 && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold" style={{ color: HIST }}>Une reine savante</h2>
            <p className="mt-3 text-2xl text-stone-600">Cléopâtre était très <b>intelligente</b> et très <b>cultivée</b> : elle parlait <b>plusieurs langues</b> et aimait les sciences. On raconte aussi qu'elle était très <b>élégante</b>.</p>
          </div>
        )}
        {i === 3 && (
          <div className="w-full max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold" style={{ color: HIST }}>Cléopâtre et les Romains</h2>
            <div className="mt-2 flex items-center gap-5">
              <WikiImage title="Jules César" alt="Jules César, chef romain" accent={HIST} height="clamp(150px, 28vh, 240px)" />
              <ul className="text-left text-xl text-stone-700" style={{ lineHeight: 1.5 }}>
                <li>• À cette époque, le peuple le plus puissant, ce sont les <b>Romains</b>.</li>
                <li>• Cléopâtre se lie d'amitié avec de grands chefs romains (<b>Jules César</b>, puis <b>Marc Antoine</b>).</li>
                <li>• Elle veut protéger son pays, l'<b>Égypte</b>.</li>
              </ul>
            </div>
          </div>
        )}
        {i === 4 && (
          <div className="text-center">
            <h2 className="text-3xl font-extrabold" style={{ color: HIST }}>La fin de l'Égypte des pharaons</h2>
            <p className="mt-3 text-2xl text-stone-600">Après Cléopâtre, l'Égypte est conquise par les <b>Romains</b>. C'est la <b>fin</b> de l'époque des <b>pharaons</b>. Cléopâtre reste le pharaon le plus <b>célèbre</b> de l'histoire. </p>
          </div>
        )}
        {i === 5 && (
          <div className="text-center">
            <div className="mb-2 text-5xl">👑</div>
            <h1 className="text-4xl font-extrabold" style={{ color: HIST }}>Je retiens</h1>
            <p className="mt-3 text-2xl font-semibold text-stone-600"><b>Cléopâtre</b> est la <b>dernière reine</b> (pharaonne) de l'Égypte ancienne. Très intelligente, elle a gouverné l'Égypte ; après elle, le pays devient <b>romain</b>.</p>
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

export function CleopatreLecon() {
  return (
    <LeconCahier
      titre="Cléopâtre" emojiL="👑" emojiR="𓆣" accent={HIST} variant="cote"
      sousTitre="HISTOIRE · L'ANTIQUITÉ — L'ÉGYPTE DES PHARAONS"
      visuel={<WikiImage title="Cléopâtre VII" alt="Cléopâtre, reine d'Égypte" accent={HIST} height="140mm" />} visuelMaxH="150mm"
      legende="Cléopâtre, la dernière reine d'Égypte."
      points={[
        { t: <><MotCle accent={HIST}>Cléopâtre</MotCle> est la <b>dernière reine</b> (pharaonne) de l'Égypte ancienne, il y a plus de <b>2000 ans</b>.</> },
        { t: <>C'était une reine très <MotCle accent={HIST}>intelligente</MotCle> : elle parlait <b>plusieurs langues</b> et aimait les sciences.</> },
        { t: <>Elle s'est alliée aux <MotCle accent={HIST}>Romains</MotCle> (Jules César, Marc Antoine) pour protéger l'Égypte. Après elle, l'Égypte devient <b>romaine</b> : c'est la fin des pharaons.</> },
      ]}
      savaisTu={<>💡 <b style={{ color: HIST }}>Le savais-tu ?</b> Cléopâtre vivait à <b>Alexandrie</b>, une ville d'Égypte avec une immense bibliothèque, célèbre dans toute l'Antiquité.</>}
    />
  );
}

export function CleopatreExos() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "265mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Cléopâtre, la dernière reine</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ..................</span>
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>1. Vrai ou faux ? Écris V ou F.</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", lineHeight: 1.9, marginTop: "1mm" }}>
          …… Cléopâtre était la dernière reine de l'Égypte ancienne.<br />
          …… Cléopâtre vivait il y a seulement 100 ans.<br />
          …… Cléopâtre était intelligente et parlait plusieurs langues.<br />
          …… Après Cléopâtre, l'Égypte devient romaine.
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>2. Complète avec : <i>reine · Romains · langues · Égypte</i>.</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", lineHeight: 2, marginTop: "1mm" }}>
          Cléopâtre était la dernière ...................... d'Égypte.<br />
          Elle parlait plusieurs ...................... .<br />
          Elle s'est alliée aux ...................... . Après elle, l'...................... devient romaine.
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>3. Relie.</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: CURSIVE, fontSize: "18px", marginTop: "2mm", padding: "0 8mm", lineHeight: 2.3 }}>
          <div><div>Cléopâtre •</div><div>un pharaon •</div><div>Alexandrie •</div></div>
          <div style={{ textAlign: "right" }}><div>• une ville d'Égypte</div><div>• la dernière reine d'Égypte</div><div>• le roi de l'Égypte ancienne</div></div>
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>4. Dessine Cléopâtre en reine d'Égypte (avec sa couronne) et écris une phrase sur elle.</div>
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "42mm", marginTop: "1.5mm" }} />
      </div>
    </div>
  );
}

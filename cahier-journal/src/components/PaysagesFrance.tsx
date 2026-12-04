/**
 * Géographie — LES PAYSAGES DE FRANCE (on reste en France).
 * Après les villes et les mers : découvrir les grands types de paysages —
 * la montagne, le bord de mer (littoral), la campagne, la ville.
 *  • Diaporama à projeter (vraies photos) · Leçon à coller · Fiche d'exercices.
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";
import { LeconCahier, MotCle } from "./LeconCahier";

const GEO = "#0e7490";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE_FONT = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

const PAYS = [
  { t: "Mont Pilat", alt: "la montagne (le Pilat)", nom: "la montagne", desc: "des sommets, des forêts, parfois de la neige", lieu: "le Pilat, tout près de chez nous" },
  { t: "Marseille", alt: "le bord de mer (Marseille)", nom: "le bord de mer", desc: "la mer, les plages, les ports", lieu: "Marseille, au bord de la mer Méditerranée" },
  { t: "Prairie", alt: "la campagne", nom: "la campagne", desc: "des champs, des prés, des fermes, des villages", lieu: "la campagne du Forez" },
  { t: "Saint-Étienne", alt: "la ville (Saint-Étienne)", nom: "la ville", desc: "des immeubles, des rues, beaucoup de monde", lieu: "Saint-Étienne, notre ville" },
];

const ET = ["Les paysages", "La montagne", "Le bord de mer", "La campagne", "La ville", "Je retiens"];
export function PaysagesDiapo() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const last = ET.length - 1;
  const Slide = ({ k }: { k: number }) => {
    const p = PAYS[k - 1];
    return (
      <div className="text-center">
        <h2 className="text-4xl font-extrabold capitalize" style={{ color: GEO }}>{p.nom}</h2>
        <div className="mt-3 flex justify-center"><WikiImage title={p.t} alt={p.alt} accent={GEO} height="clamp(160px, 32vh, 290px)" /></div>
        <p className="mt-3 text-2xl text-stone-600">On y voit : <b>{p.desc}</b>.</p>
        <p className="mt-1 text-xl font-semibold" style={{ color: GEO }}>📍 Exemple : {p.lieu}</p>
      </div>
    );
  };
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[980px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: GEO }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Géographie · Les paysages de France</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{ET.map((t, k) => <button key={t} onClick={() => setI(k)} title={t} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white/30">Plein écran</button>
      </div>
      <div className="grid min-h-[62vh] place-items-center p-5 sm:p-8">
        {i === 0 && (
          <div className="text-center">
            <div className="grid grid-cols-2 gap-3">{PAYS.map((p) => <WikiImage key={p.t} title={p.t} alt={p.alt} accent={GEO} height="clamp(90px, 18vh, 150px)" />)}</div>
            <h1 className="mt-3 text-4xl font-extrabold" style={{ color: GEO }}>Les paysages de France</h1>
            <p className="mt-2 text-2xl font-semibold text-stone-600">Un <b>paysage</b>, c'est tout ce qu'on voit autour de nous. En France, il y en a de <b>plusieurs sortes</b> !</p>
          </div>
        )}
        {i >= 1 && i <= 4 && <Slide k={i} />}
        {i === 5 && (
          <div className="text-center">
            <div className="mb-2 text-5xl">🏔️🌊🌾🏙️</div>
            <h1 className="text-4xl font-extrabold" style={{ color: GEO }}>Je retiens</h1>
            <p className="mt-3 text-2xl font-semibold text-stone-600">En France, il y a plusieurs <b>paysages</b> : la <b>montagne</b>, le <b>bord de mer</b>, la <b>campagne</b> et la <b>ville</b>.</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 text-lg font-bold disabled:opacity-30" style={{ borderColor: GEO, color: GEO }}>◀</button>
        <span className="text-sm font-bold uppercase tracking-wide text-stone-500">{i + 1}/{ET.length} · {ET[i]}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 text-lg font-bold text-white disabled:opacity-30" style={{ background: GEO }}>▶</button>
      </div>
    </div>
  );
}

export function PaysagesLecon() {
  return (
    <LeconCahier
      titre="Les paysages de France" emojiL="🏔️" emojiR="🏙️" accent={GEO} variant="cote"
      sousTitre="GÉOGRAPHIE · SE REPÉRER EN FRANCE"
      visuel={<WikiImage title="Mont Pilat" alt="le Pilat, paysage de montagne près de chez nous" accent={GEO} height="140mm" />} visuelMaxH="150mm"
      legende="La montagne : le Pilat, tout près de chez nous."
      points={[
        { t: <>Un <MotCle accent={GEO}>paysage</MotCle>, c'est tout ce qu'on voit autour de nous. En France, il y a plusieurs sortes de paysages.</> },
        { t: <>La <MotCle accent={GEO}>montagne</MotCle> (ex. le <b>Pilat</b>) · le <MotCle accent={GEO}>bord de mer</MotCle> (ex. <b>Marseille</b>, les plages) · la <MotCle accent={GEO}>campagne</MotCle> (des champs, des fermes).</> },
        { t: <>La <MotCle accent={GEO}>ville</MotCle> : beaucoup d'immeubles, de rues et de monde. <b>Saint-Étienne</b> et <b>Lyon</b> sont des villes.</> },
      ]}
      savaisTu={<>💡 <b style={{ color: GEO }}>Le savais-tu ?</b> Près de chez nous, il y a des <b>montagnes</b> (le Pilat, le Forez) et de la <b>campagne</b> : on peut voir plusieurs paysages tout près !</>}
    />
  );
}

export function PaysagesExos() {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", fontFamily: "'Lexend','Nunito',system-ui,sans-serif" }}>
      <div style={{ border: "2.5px solid #111", borderRadius: "2mm", padding: "5mm 6mm", minHeight: "265mm", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #111", paddingBottom: "1.5mm", marginBottom: "3mm" }}>
          <h1 style={{ fontSize: "24px", margin: 0, fontWeight: 700, fontFamily: CURSIVE }}>Les paysages de France</h1>
          <span style={{ fontSize: "12px", fontWeight: 700, fontFamily: CONSIGNE_FONT }}>Prénom : ..................</span>
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT }}>1. Relie chaque paysage à ce qu'on y voit.</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: CURSIVE, fontSize: "18px", marginTop: "2mm", padding: "0 8mm", lineHeight: 2.3 }}>
          <div><div>la montagne •</div><div>le bord de mer •</div><div>la campagne •</div><div>la ville •</div></div>
          <div style={{ textAlign: "right" }}><div>• des immeubles et des rues</div><div>• des sommets et de la neige</div><div>• des champs et des fermes</div><div>• la mer et les plages</div></div>
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>2. Classe les mots dans le bon paysage : <i>un sommet · une vague · un champ · un immeuble · une plage · une ferme</i>.</div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "2mm" }}>
          <thead><tr>{["🏔️ Montagne", "🌊 Bord de mer", "🌾 Campagne", "🏙️ Ville"].map((h) => <th key={h} style={{ border: `1.5px solid ${GEO}`, background: "#ecfeff", color: GEO, fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "11.5px", padding: "1.2mm" }}>{h}</th>)}</tr></thead>
          <tbody><tr>{[0, 1, 2, 3].map((k) => <td key={k} style={{ border: `1.5px solid ${GEO}`, height: "26mm", verticalAlign: "top" }} />)}</tr></tbody>
        </table>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>3. Complète avec : <i>paysage · montagne · ville · mer</i>.</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", lineHeight: 2, marginTop: "1mm" }}>
          Tout ce que je vois autour de moi, c'est un ...................... .<br />
          À la ...................... , il y a des sommets. Au bord de la ...................... , il y a des plages.<br />
          Dans une ...................... , il y a beaucoup d'immeubles.
        </div>

        <div style={{ fontSize: "14px", fontWeight: 800, fontFamily: CONSIGNE_FONT, marginTop: "3mm" }}>4. Dessine ton paysage préféré et écris une phrase pour le décrire.</div>
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "3mm", height: "40mm", marginTop: "1.5mm" }} />
      </div>
    </div>
  );
}

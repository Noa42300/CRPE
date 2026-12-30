/**
 * Histoire (Antiquité) — LES GAULOIS ET LES ROMAINS (mardi P3).
 *  • Diaporama à projeter, illustré de VRAIES photos (WikiImage).
 *  • Leçon à coller (modèle enfantin, illustrée).
 * Programme : Questionner le temps — l'Antiquité, Gaulois et Romains.
 */
import { useState } from "react";
import { WikiImage } from "./WikiImage";
import { LeconCahier, MotCle } from "./LeconCahier";

const HIST = "#b45309";

type Diapo = { emoji: string; titre: string; wiki?: string; alt?: string; points: string[] };
const DIAPOS: Diapo[] = [
  { emoji: "🛡️", titre: "Les Gaulois et les Romains", wiki: "Gaulois", alt: "Guerriers gaulois",
    points: ["Il y a très longtemps, il y a plus de 2000 ans…", "…avant même qu'on compte les années comme aujourd'hui.", "On va remonter le temps jusqu'à l'Antiquité !"] },
  { emoji: "🌾", titre: "Qui sont les Gaulois ?", wiki: "Gaule", alt: "La Gaule",
    points: ["Ils vivaient en GAULE (à peu près la France d'aujourd'hui).", "Ils habitaient dans des villages, en bois et en terre.", "Agriculteurs, artisans (forgerons !) et guerriers courageux.", "Les DRUIDES étaient leurs prêtres et leurs savants."] },
  { emoji: "🏛️", titre: "Les Romains arrivent", wiki: "Jules César", alt: "Jules César",
    points: ["Les Romains venaient de Rome, en Italie.", "Ils avaient une armée très puissante et très organisée.", "Leur chef, JULES CÉSAR, veut conquérir toute la Gaule.", "La guerre commence entre Gaulois et Romains."] },
  { emoji: "⚔️", titre: "Vercingétorix résiste", wiki: "Vercingétorix", alt: "Vercingétorix",
    points: ["VERCINGÉTORIX réunit les peuples gaulois contre César.", "Grande bataille à ALÉSIA (52 avant Jésus-Christ).", "Les Gaulois perdent : Vercingétorix se rend à César.", "La Gaule devient romaine."] },
  { emoji: "🌉", titre: "La Gaule romaine", wiki: "Pont du Gard", alt: "Le Pont du Gard (aqueduc romain)",
    points: ["Les Romains construisent des routes, des villes, des arènes.", "Ils apportent l'eau avec des AQUEDUCS (comme le Pont du Gard).", "On parle le latin : c'est l'ancêtre de notre français !", "Gaulois et Romains se mélangent : les Gallo-Romains."] },
];

export function GauleDiapo() {
  const [i, setI] = useState(0);
  const d = DIAPOS[i];
  const last = DIAPOS.length - 1;
  return (
    <div className="flex w-[92vw] max-w-[940px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: HIST }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Histoire · Les Gaulois et les Romains</span>
        <div className="ml-auto flex gap-1.5">{DIAPOS.map((_, k) => <button key={k} onClick={() => setI(k)} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[56vh] grid-cols-2 items-center gap-6 p-8">
        <div>
          <div className="text-6xl">{d.emoji}</div>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight" style={{ color: HIST }}>{d.titre}</h1>
          <ul className="mt-5 space-y-3">
            {d.points.map((p, k) => (
              <li key={k} className="flex items-start gap-2 text-xl text-stone-700"><span style={{ color: HIST }}>•</span><span>{p}</span></li>
            ))}
          </ul>
        </div>
        <div>{d.wiki && <WikiImage title={d.wiki} alt={d.alt || d.titre} accent={HIST} height="clamp(220px, 44vh, 420px)" />}
          <p className="mt-2 text-center text-xs text-stone-400">Photo : Wikimedia Commons (licences libres)</p>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: HIST, color: HIST }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{DIAPOS.length}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: HIST }}>▶</button>
      </div>
    </div>
  );
}

export function GauleLecon() {
  return (
    <LeconCahier
      titre="Les Gaulois et les Romains" emojiL="🛡️" emojiR="🏛️" accent={HIST} variant="haut"
      sousTitre="HISTOIRE · L'ANTIQUITÉ"
      visuel={<WikiImage title="Vercingétorix" alt="Vercingétorix, chef gaulois" accent={HIST} height="46mm" />}
      visuelMaxH="48mm"
      legende="Vercingétorix, le chef qui a réuni les Gaulois contre César."
      points={[
        { t: <>Il y a plus de 2000 ans, les <MotCle accent={HIST}>Gaulois</MotCle> vivaient en Gaule (la France d'aujourd'hui) : des villages, des paysans, des artisans et des guerriers.</> },
        { t: <>Les <MotCle accent={HIST}>Romains</MotCle>, menés par <b>Jules César</b>, conquièrent la Gaule.</> },
        { t: <><b>Vercingétorix</b> résiste mais perd la bataille d'<b>Alésia</b> (52 av. J.-C.).</> },
        { t: <>La Gaule devient romaine : routes, villes, <b>aqueducs</b>… et le <b>latin</b>, l'ancêtre du français.</> },
      ]}
      savaisTu={<>💡 <b style={{ color: HIST }}>Le sais-tu ?</b> Beaucoup de mots français viennent du latin des Romains. Et nos villes « -ac » ou « -y » datent souvent de cette époque gallo-romaine !</>}
    />
  );
}

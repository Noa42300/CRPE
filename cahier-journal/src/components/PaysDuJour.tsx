/**
 * « Le pays du jour » — fil géographique transversal (Autour du monde).
 * Courte découverte d'un pays, à projeter. Vraies photos (WikiImage).
 * Pour le 14 décembre : la TUNISIE et le BURKINA FASO (deux pays à présenter,
 * sélecteur en haut).
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";

const GEO = "#0e7490";

const PAYS = [
  {
    nom: "La Tunisie", drapeau: "🇹🇳",
    img: [["Sidi Bou Saïd", "Sidi Bou Saïd, village bleu et blanc en Tunisie"], ["Désert du Sahara", "le désert du Sahara"]],
    faits: [
      "📍 C'est un pays d'<b>Afrique du Nord</b>, de l'autre côté de la <b>mer Méditerranée</b>, au sud de la France.",
      "🏙️ Sa capitale est <b>Tunis</b>. On y parle l'<b>arabe</b>, et aussi le <b>français</b>.",
      "🌊 Il y a la <b>mer</b> et de belles plages, mais aussi un grand <b>désert</b> : le Sahara.",
      "☀️ Il y fait souvent chaud et le soleil brille beaucoup.",
    ],
    q: "La Tunisie est-elle au <b>nord</b> ou au <b>sud</b> de la mer Méditerranée ?",
  },
  {
    nom: "Le Burkina Faso", drapeau: "🇧🇫",
    img: [["Burkina Faso", "paysage de savane au Burkina Faso"], ["Ouagadougou", "Ouagadougou, la capitale du Burkina Faso"]],
    faits: [
      "📍 C'est un pays d'<b>Afrique de l'Ouest</b>, très loin au <b>sud</b> de la France.",
      "🏙️ Sa capitale est <b>Ouagadougou</b>. On y parle le <b>français</b> et d'autres langues.",
      "🌾 Le paysage est souvent de la <b>savane</b> : de grandes herbes, quelques arbres.",
      "🔥 Il y fait <b>très chaud</b> ; il n'y a pas la mer (le pays est entouré de terre).",
    ],
    q: "Fait-il plus <b>chaud</b> ou plus <b>froid</b> au Burkina Faso qu'en France ?",
  },
];

export function PaysDuJour14() {
  const [k, setK] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const p = PAYS[k];
  return (
    <div ref={ref} className="w-[92vw] max-w-[940px] overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: GEO }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">🌍 Le pays du jour</span>
        <div className="ml-2 flex gap-1.5">
          {PAYS.map((q, i) => (
            <button key={q.nom} onClick={() => setK(i)} className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: i === k ? "#fff" : "rgba(255,255,255,.25)", color: i === k ? GEO : "#fff" }}>{q.drapeau} {q.nom}</button>
          ))}
        </div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>
      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-2 gap-3">
          {p.img.map(([t, a]) => <WikiImage key={t} title={t} alt={a} accent={GEO} height="clamp(120px,22vh,200px)" />)}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold" style={{ color: GEO }}>{p.drapeau} {p.nom}</h1>
        <ul className="mt-2 space-y-1.5 text-xl text-stone-700">
          {p.faits.map((f, i) => <li key={i} dangerouslySetInnerHTML={{ __html: f }} />)}
        </ul>
        <p className="mt-3 text-sm text-stone-500">Question du jour : <span dangerouslySetInnerHTML={{ __html: p.q }} /></p>
      </div>
    </div>
  );
}

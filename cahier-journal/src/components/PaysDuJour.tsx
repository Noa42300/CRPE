/**
 * « Le pays du jour » — fil géographique transversal (Autour du monde).
 * Courte découverte d'un pays, à projeter en fin de journée. Vraies photos
 * libres de droits (WikiImage). Ici : la FINLANDE (la Laponie, le Père Noël) —
 * de saison, juste avant les vacances de Noël.
 */
import { useRef } from "react";
import { requestFullscreen } from "../lib/board";
import { WikiImage } from "./WikiImage";

const GEO = "#0e7490";

export function PaysDuJourFinlande() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="w-[92vw] max-w-[940px] overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-3 px-4 py-2" style={{ background: GEO }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">🌍 Le pays du jour</span>
        <span className="text-lg font-black text-white">· La Finlande 🇫🇮</span>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>
      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-2 gap-3">
          <WikiImage title="Laponie" alt="la Laponie, paysage de neige en Finlande" accent={GEO} height="clamp(120px,22vh,200px)" />
          <WikiImage title="Renne" alt="un renne, animal du Grand Nord" accent={GEO} height="clamp(120px,22vh,200px)" />
        </div>
        <h1 className="mt-4 text-3xl font-extrabold" style={{ color: GEO }}>La Finlande</h1>
        <ul className="mt-2 space-y-1.5 text-xl text-stone-700">
          <li>📍 C'est un pays du <b>nord de l'Europe</b>, très loin au-dessus de la France.</li>
          <li>❄️ Il y fait <b>très froid</b> et il y a beaucoup de <b>neige</b> et de forêts.</li>
          <li>🏙️ Sa capitale est <b>Helsinki</b>. On y parle le <b>finnois</b>.</li>
          <li>🎅 Dans le nord, en <b>Laponie</b>, on dit que le <b>Père Noël</b> habite… avec ses <b>rennes</b> !</li>
        </ul>
        <p className="mt-3 text-sm text-stone-500">Question du jour : « La Finlande est-elle plus au <b>nord</b> ou plus au <b>sud</b> que la France ? »</p>
      </div>
    </div>
  );
}

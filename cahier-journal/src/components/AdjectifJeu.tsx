/**
 * Français — Atelier « fun » sur l'adjectif (oral, projeté, sans papier).
 * 4 petits jeux pour réinvestir l'adjectif : le portrait mystère, les
 * contraires, la chaîne d'adjectifs, et « trouve 3 adjectifs ». À projeter.
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";

const FR = "#1d4ed8";
const VIOLET = "#7c3aed";

const MYSTERE = [
  { q: "Il est grand, gris, et il a une longue trompe.", r: "🐘 l'éléphant" },
  { q: "Elle est petite, rouge, et sucrée.", r: "🍓 la fraise" },
  { q: "Il est jaune, rond et très chaud.", r: "☀️ le soleil" },
  { q: "Elle est blanche, froide et légère.", r: "❄️ la neige" },
  { q: "Il est long, orange et croquant.", r: "🥕 la carotte" },
];
const CONTRAIRES = [
  ["grand", "petit"], ["chaud", "froid"], ["content", "triste"], ["rapide", "lent"],
  ["propre", "sale"], ["gentil", "méchant"], ["clair", "sombre"], ["dur", "mou"],
];
const NOMS = ["un chat", "une maison", "un dragon", "une forêt", "un gâteau", "un monstre"];

const ET = ["Le portrait mystère", "Les contraires", "La chaîne d'adjectifs", "Trouve 3 adjectifs"];

export function AdjectifJeu() {
  const [jeu, setJeu] = useState(0);
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const go = (n: number) => { setJeu(n); setI(0); setRev(false); };

  return (
    <div ref={ref} className="flex w-[92vw] max-w-[920px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex flex-wrap items-center gap-2 px-4 py-2" style={{ background: VIOLET }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">🎲 L'atelier des adjectifs</span>
        <div className="ml-2 flex flex-wrap gap-1">
          {ET.map((t, k) => (
            <button key={t} onClick={() => go(k)} className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: k === jeu ? "#fff" : "rgba(255,255,255,.25)", color: k === jeu ? VIOLET : "#fff" }}>{k + 1}</button>
          ))}
        </div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>

      <div className="grid min-h-[48vh] place-items-center p-6 text-center sm:p-10">
        {jeu === 0 && (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Qui suis-je ? (écoute les adjectifs)</p>
            <p className="mt-4 text-3xl font-extrabold sm:text-4xl" style={{ color: FR }}>{MYSTERE[i].q}</p>
            <p className="mt-6 text-4xl font-black" style={{ minHeight: "1.2em", color: VIOLET }}>{rev ? MYSTERE[i].r : "……"}</p>
          </div>
        )}
        {jeu === 1 && (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Quel est le contraire ?</p>
            <p className="mt-4 text-5xl font-black" style={{ color: FR }}>{CONTRAIRES[i][0]}</p>
            <p className="mt-2 text-3xl">↕️</p>
            <p className="text-5xl font-black" style={{ minHeight: "1.2em", color: VIOLET }}>{rev ? CONTRAIRES[i][1] : "……"}</p>
          </div>
        )}
        {jeu === 2 && (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Chacun ajoute un adjectif !</p>
            <p className="mt-4 text-5xl font-black" style={{ color: FR }}>{NOMS[i % NOMS.length]}…</p>
            <p className="mt-6 text-xl text-stone-500">Ex. : {NOMS[i % NOMS.length]} <b>noir</b>, <b>doux</b>, <b>rapide</b>, <b>rigolo</b>…</p>
            <p className="mt-2 text-lg text-stone-400">(On tourne : chaque élève dit le nom + tous les adjectifs déjà dits, puis en ajoute un.)</p>
          </div>
        )}
        {jeu === 3 && (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Trouve 3 adjectifs pour le décrire</p>
            <p className="mt-3 text-7xl">{["🎄", "🐶", "🏰", "🍰", "🐉", "⛄"][i % 6]}</p>
            <p className="mt-4 text-2xl text-stone-500">Je lève le doigt et je propose un adjectif : forme, couleur, taille, caractère…</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => { setI((n) => Math.max(0, n - 1)); setRev(false); }} className="rounded-full border-2 px-5 py-2 font-bold" style={{ borderColor: VIOLET, color: VIOLET }}>◀</button>
        {(jeu === 0 || jeu === 1) ? (
          <button onClick={() => setRev((r) => !r)} className="rounded-full px-6 py-2 font-bold text-white" style={{ background: VIOLET }}>{rev ? "Cacher" : "Réponse"}</button>
        ) : <span className="text-sm font-bold uppercase tracking-wide text-stone-400">{ET[jeu]}</span>}
        <button onClick={() => { setI((n) => n + 1); setRev(false); }} className="rounded-full px-6 py-2 font-bold text-white" style={{ background: FR }}>▶</button>
      </div>
    </div>
  );
}

/**
 * EMC — LE DÉBAT RÉGLÉ (fin de journée, mardi P3).
 * Déroulé : une courte vidéo → une question → un débat réglé (bâton de parole).
 * Thème P3 : « Respecter les différences — pourquoi c'est une richesse ? »
 * Support à projeter : règles du débat, question + relances, trace écrite.
 */
import { useState } from "react";

const EMC = "#be123c"; // rose-rouge EMC
const CURSIVE = "'Caveat','Comic Neue',cursive";

const PANNEAUX = [
  {
    emoji: "📜", titre: "Les règles de notre débat",
    corps: (
      <ul className="space-y-3 text-2xl text-stone-700">
        <li>🖐️ Je <b>lève la main</b> et j'attends d'avoir le <b>bâton de parole</b>.</li>
        <li>👂 J'<b>écoute</b> celui qui parle, sans le couper.</li>
        <li>🙂 J'ai le droit de <b>ne pas être d'accord</b>… poliment.</li>
        <li>🚫 Je ne me <b>moque</b> jamais de ce que dit un camarade.</li>
        <li>💬 Je dis « <i>je pense que…</i> », « <i>je ne suis pas d'accord parce que…</i> ».</li>
      </ul>
    ),
  },
  {
    emoji: "🤔", titre: "La question du jour",
    corps: (
      <div>
        <p className="text-3xl font-extrabold leading-snug" style={{ color: EMC }}>
          « Nous sommes tous différents. Pourquoi est-ce une richesse ? »
        </p>
        <p className="mt-6 text-lg font-bold uppercase tracking-wide text-stone-400">Pour relancer le débat :</p>
        <ul className="mt-2 space-y-2 text-xl text-stone-600">
          <li>• En quoi sommes-nous différents les uns des autres ?</li>
          <li>• Qu'est-ce qu'on aimerait si tout le monde était pareil ?</li>
          <li>• Comment se sent-on quand on se moque de nous ?</li>
          <li>• Que peut-on faire pour que chacun se sente bien en classe ?</li>
        </ul>
      </div>
    ),
  },
  {
    emoji: "✍️", titre: "Ce qu'on retient (trace écrite)",
    corps: (
      <div className="text-2xl text-stone-700" style={{ lineHeight: 1.6 }}>
        <p>Nous sommes tous <b>différents</b> : c'est normal et c'est une <b>chance</b>.</p>
        <p className="mt-3">Chacun a ses <b>qualités</b>. On apprend des autres.</p>
        <p className="mt-3">Dans la classe, on <b>respecte</b> tout le monde : <span style={{ fontFamily: CURSIVE, color: EMC }}>on ne se moque pas, on s'entraide.</span></p>
      </div>
    ),
  },
];

export function EmcDebatDiapo() {
  const [i, setI] = useState(0);
  const p = PANNEAUX[i];
  const last = PANNEAUX.length - 1;
  return (
    <div className="flex w-[92vw] max-w-[900px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: EMC }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">EMC · Le débat réglé</span>
        <span className="ml-2 text-xs font-bold text-white/80">1. On regarde la vidéo · 2. On réfléchit · 3. On débat</span>
        <div className="ml-auto flex gap-1.5">{PANNEAUX.map((_, k) => <button key={k} onClick={() => setI(k)} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[54vh] place-items-center p-8">
        <div className="w-full max-w-[720px]">
          <div className="text-6xl">{p.emoji}</div>
          <h1 className="mt-2 text-4xl font-extrabold" style={{ color: EMC }}>{p.titre}</h1>
          <div className="mt-6">{p.corps}</div>
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: EMC, color: EMC }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{PANNEAUX.length}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: EMC }}>▶</button>
      </div>
    </div>
  );
}

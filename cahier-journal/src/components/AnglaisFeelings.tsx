/**
 * Anglais — P3 Séquence 1 : « The feelings » (happy, angry, sleepy, hungry).
 * Diaporama projetable : flashcards (émoji + mot + prononciation), la question
 * « How do you feel? », et un jeu de mime. Lexique de base, oral surtout.
 */
import { useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";
import { LeconCahier, MotCle } from "./LeconCahier";

const ANG = "#7c3aed";
const FEELINGS = [
  { mot: "happy", fr: "content·e", emoji: "😃", pron: "“HA-pi”" },
  { mot: "angry", fr: "en colère", emoji: "😠", pron: "“AN-gri”" },
  { mot: "sleepy", fr: "fatigué·e / qui a sommeil", emoji: "😴", pron: "“SLII-pi”" },
  { mot: "hungry", fr: "qui a faim", emoji: "🍽️", pron: "“HUN-gri”" },
];
const ET = ["How do you feel?", ...FEELINGS.map((f) => f.mot), "On joue : le mime", "I am…"];

export function FeelingsDiapo() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const last = ET.length - 1;
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[900px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: ANG }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">English · The feelings</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{ET.map((t, k) => <button key={t} title={t} onClick={() => setI(k)} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>
      <div className="grid min-h-[56vh] place-items-center p-6 text-center sm:p-10">
        {i === 0 && (
          <div>
            <div className="text-7xl">😃 😠 😴 🍽️</div>
            <h1 className="mt-5 text-5xl font-extrabold" style={{ color: ANG }}>How do you feel?</h1>
            <p className="mt-3 text-2xl text-stone-500">« Comment te sens-tu ? » — On va apprendre à le dire en anglais !</p>
          </div>
        )}
        {i >= 1 && i <= 4 && (() => {
          const f = FEELINGS[i - 1];
          return (
            <div>
              <div className="text-[9rem] leading-none">{f.emoji}</div>
              <h1 className="mt-4 text-6xl font-extrabold" style={{ color: ANG }}>{f.mot}</h1>
              <p className="mt-2 text-2xl font-semibold text-stone-600">{f.pron}</p>
              <p className="mt-1 text-xl text-stone-400">= {f.fr}</p>
              <p className="mt-4 text-2xl text-stone-700">“I am <b>{f.mot}</b>.”</p>
            </div>
          );
        })()}
        {i === 5 && (
          <div>
            <p className="text-6xl">🎭</p>
            <h1 className="mt-3 text-4xl font-extrabold" style={{ color: ANG }}>Let's play: mime!</h1>
            <p className="mt-3 text-2xl text-stone-600">Un élève mime un feeling, les autres devinent : “Are you happy?” “Are you hungry?”</p>
            <p className="mt-2 text-xl text-stone-400">Réponse : “Yes, I am!” / “No, I'm not.”</p>
          </div>
        )}
        {i === 6 && (
          <div>
            <h1 className="text-5xl font-extrabold" style={{ color: ANG }}>I am…</h1>
            <div className="mt-5 flex flex-wrap justify-center gap-5 text-4xl">
              {FEELINGS.map((f) => <span key={f.mot} className="rounded-2xl bg-violet-50 px-5 py-3 font-bold" style={{ color: ANG }}>{f.emoji} {f.mot}</span>)}
            </div>
            <p className="mt-5 text-2xl text-stone-600">Chacun dit comment il se sent aujourd'hui : “I am happy!” 😃</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: ANG, color: ANG }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{ET.length}</span>
        <button onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: ANG }}>▶</button>
      </div>
    </div>
  );
}

/* Leçon à coller (cahier violet · anglais) — très illustrée, peu de texte. */
export function FeelingsLecon() {
  return (
    <LeconCahier
      titre="The feelings" emojiL="😃" emojiR="😠" accent={ANG} variant="cote"
      sousTitre="ANGLAIS · HOW DO YOU FEEL?"
      visuel={<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6mm", fontSize: "20px", fontWeight: 800, textAlign: "center" }}>
        {FEELINGS.map((f) => (
          <div key={f.mot} style={{ width: "40mm" }}>
            <div style={{ fontSize: "48px", lineHeight: 1 }}>{f.emoji}</div>
            <div style={{ color: ANG }}>{f.mot}</div>
          </div>
        ))}
      </div>} visuelMaxH="60mm"
      legende="I am happy. / I am angry. / I am sleepy. / I am hungry."
      points={[
        { t: <><MotCle accent={ANG}>happy</MotCle> 😃 = content · <MotCle accent={ANG}>angry</MotCle> 😠 = en colère</> },
        { t: <><MotCle accent={ANG}>sleepy</MotCle> 😴 = fatigué · <MotCle accent={ANG}>hungry</MotCle> 🍽️ = qui a faim</> },
        { t: <>Pour demander : <b>How do you feel?</b> → Pour répondre : <b>I am…</b></> },
      ]}
      savaisTu={<>💡 <b style={{ color: ANG }}>Game :</b> “Are you happy?” → “<b>Yes, I am!</b>” ou “<b>No, I'm not.</b>”</>}
    />
  );
}

/* Jeu interactif à projeter : on montre un emoji, les élèves disent le mot en
   anglais, puis on révèle. Bouton « autre » pour enchaîner. */
export function FeelingsJeu() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const f = FEELINGS[i];
  const autre = () => { setRev(false); setI((n) => (n + 1 + Math.floor(Math.random() * (FEELINGS.length - 1))) % FEELINGS.length); };
  return (
    <div ref={ref} className="flex w-[92vw] max-w-[820px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: ANG }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">English · Guess the feeling! 🎲</span>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>
      <div className="grid min-h-[56vh] place-items-center p-8 text-center">
        <div>
          <div className="text-[11rem] leading-none">{f.emoji}</div>
          {rev ? (
            <>
              <h1 className="mt-3 text-6xl font-extrabold" style={{ color: ANG }}>{f.mot}</h1>
              <p className="mt-2 text-2xl font-semibold text-stone-500">{f.pron} · I am {f.mot}.</p>
            </>
          ) : (
            <p className="mt-4 text-3xl font-bold text-stone-400">What's the feeling? 🤔</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-center gap-4 px-5 py-4">
        <button onClick={() => setRev((r) => !r)} className="rounded-full px-7 py-3 text-lg font-bold text-white" style={{ background: ANG }}>{rev ? "Cacher" : "Answer!"}</button>
        <button onClick={autre} className="rounded-full border-2 px-7 py-3 text-lg font-bold" style={{ borderColor: ANG, color: ANG }}>Autre 🎲</button>
      </div>
    </div>
  );
}

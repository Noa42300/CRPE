/**
 * Français — Les MOTS INVARIABLES (introduction, mardi P3, après l'éval adjectif).
 * Des mots qui ne changent JAMAIS (ni -s au pluriel, ni -e au féminin).
 *  • Diaporama-jeu à projeter : « Il change ou pas ? » (on compare singulier/pluriel).
 *  • Leçon à coller, très illustrée, mots rangés par familles.
 */
import { useState } from "react";
import { LeconCahier, MotCle } from "./LeconCahier";

const FR = "#1d4ed8";
const CURSIVE = "'Caveat','Comic Neue',cursive";

type Jeu = { phrase1: string; phrase2: string; mot: string; invariable: boolean; expli: string };
const JEUX: Jeu[] = [
  { phrase1: "un petit chat", phrase2: "des petits chats", mot: "petit", invariable: false, expli: "« petit » devient « petits » → il CHANGE (c'est un adjectif)." },
  { phrase1: "il mange vite", phrase2: "ils mangent vite", mot: "vite", invariable: true, expli: "« vite » reste « vite » → il NE CHANGE JAMAIS : c'est un mot invariable !" },
  { phrase1: "une grande fille", phrase2: "des grandes filles", mot: "grande", invariable: false, expli: "« grande » → « grandes » → il CHANGE (adjectif)." },
  { phrase1: "je joue avec Léo", phrase2: "nous jouons avec Léo", mot: "avec", invariable: true, expli: "« avec » reste « avec » → mot invariable." },
  { phrase1: "il a beaucoup ri", phrase2: "ils ont beaucoup ri", mot: "beaucoup", invariable: true, expli: "« beaucoup » ne change pas → mot invariable." },
];

export function MotsInvariablesDiapo() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const steps = JEUX.length + 2; // intro + jeux + récap
  const last = steps - 1;
  const hl = (phrase: string, mot: string) => {
    const parts = phrase.split(mot);
    return <>{parts[0]}<span style={{ color: FR, fontWeight: 900, textDecoration: "underline" }}>{mot}</span>{parts[1]}</>;
  };
  return (
    <div className="flex w-[92vw] max-w-[900px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: FR }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Français · Les mots invariables</span>
        <div className="ml-auto flex gap-1.5">{Array.from({ length: steps }).map((_, k) => <button key={k} onClick={() => { setI(k); setRev(false); }} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[54vh] place-items-center p-8 text-center">
        {i === 0 && (
          <div>
            <div className="text-7xl">🔒✨</div>
            <h1 className="mt-4 text-5xl font-extrabold" style={{ color: FR }}>Les mots invariables</h1>
            <p className="mt-4 text-2xl text-stone-600">Ce sont des mots qui ne changent <b>JAMAIS</b> :</p>
            <p className="mt-2 text-2xl text-stone-600">pas de <b>-s</b> au pluriel, pas de <b>-e</b> au féminin !</p>
            <p className="mt-4 text-xl text-stone-400">On va jouer : « Il change, ou pas ? » 🕵️</p>
          </div>
        )}
        {i >= 1 && i <= JEUX.length && (() => {
          const j = JEUX[i - 1];
          return (
            <div className="w-full">
              <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Il change, ou pas ? 🕵️</p>
              <div className="mt-5 flex flex-col items-center gap-3 text-4xl">
                <span>{hl(j.phrase1, j.mot)}</span>
                <span className="text-stone-300">↓</span>
                <span>{hl(j.phrase2, j.mot)}</span>
              </div>
              {rev ? (
                <div className="mt-6 rounded-2xl px-6 py-4 text-2xl font-bold" style={{ background: j.invariable ? "#dcfce7" : "#fee2e2", color: j.invariable ? "#16a34a" : "#dc2626" }}>
                  {j.invariable ? "✅ INVARIABLE — il ne change pas !" : "✏️ Il CHANGE (ce n'est pas invariable)"}
                  <div className="mt-2 text-lg font-normal text-stone-600">{j.expli}</div>
                </div>
              ) : (
                <button onClick={() => setRev(true)} className="mt-6 rounded-full px-7 py-3 text-lg font-bold text-white" style={{ background: FR }}>On vérifie !</button>
              )}
            </div>
          );
        })()}
        {i === last && (
          <div>
            <h1 className="text-4xl font-extrabold" style={{ color: FR }}>Des mots invariables à connaître</h1>
            <div className="mt-5 grid grid-cols-2 gap-4 text-xl">
              {[["⏰ le temps", "hier · aujourd'hui · demain · toujours · souvent · jamais"], ["🏃 la manière", "bien · mal · vite · doucement · ensemble"], ["➕ la quantité", "beaucoup · trop · assez · peu · encore"], ["🔗 les petits mots", "et · mais · avec · dans · sur · pour · puis"]].map(([t, l]) => (
                <div key={t} className="rounded-2xl bg-blue-50 p-4 text-left"><div className="font-extrabold" style={{ color: FR }}>{t}</div><div className="mt-1 text-stone-600">{l}</div></div>
              ))}
            </div>
            <p className="mt-5 text-xl text-stone-500">👉 On les apprend par cœur : ils ne changent jamais !</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => { setI((n) => Math.max(0, n - 1)); setRev(false); }} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: FR, color: FR }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{steps}</span>
        <button onClick={() => { setI((n) => Math.min(last, n + 1)); setRev(false); }} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: FR }}>▶</button>
      </div>
    </div>
  );
}

export function MotsInvariablesLecon() {
  return (
    <LeconCahier
      titre="Les mots invariables" emojiL="🔒" emojiR="✨" accent={FR} variant="cote"
      sousTitre="FRANÇAIS · GRAMMAIRE"
      visuel={<div style={{ textAlign: "center", fontFamily: CURSIVE, fontSize: "26px", lineHeight: 1.5 }}>
        <div>il mange <b style={{ color: FR }}>vite</b> → ils mangent <b style={{ color: FR }}>vite</b></div>
        <div style={{ marginTop: "3mm", fontSize: "20px", color: "#16a34a" }}>✅ « vite » ne change pas !</div>
      </div>} visuelMaxH="55mm"
      legende="Un mot invariable s'écrit toujours de la même façon."
      points={[
        { t: <>Un <MotCle accent={FR}>mot invariable</MotCle> ne change <b>jamais</b> : ni <b>-s</b> au pluriel, ni <b>-e</b> au féminin.</> },
        { t: <>⏰ <b>Le temps</b> : hier, aujourd'hui, demain, toujours, souvent, jamais.</> },
        { t: <>🏃 <b>La manière</b> : bien, mal, vite, doucement, ensemble.</> },
        { t: <>🔗 <b>Les petits mots</b> : et, mais, avec, dans, sur, pour, puis.</> },
      ]}
      savaisTu={<>💡 <b style={{ color: FR }}>Astuce :</b> je mets la phrase au pluriel « dans ma tête » : si le mot ne bouge pas, il est <b>invariable</b> → je l'apprends par cœur.</>}
    />
  );
}

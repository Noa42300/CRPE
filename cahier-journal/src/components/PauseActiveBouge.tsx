/**
 * Pause active À PROJETER — « Bouge comme le bonhomme ! »
 * ------------------------------------------------------
 * Contre la sédentarité : un bonhomme 2D (SVG) animé enchaîne des mouvements
 * (sauts, course sur place, flexions, bras en l'air, étirements, respiration) ;
 * les élèves l'imitent. Minuteur par mouvement, enchaînement automatique,
 * durée ~2-3 min (réglable). Gros affichage, pensé pour le tableau.
 */
import { useEffect, useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";

const BLEU = "#2563eb";

type Exo = { id: string; nom: string; emoji: string; consigne: string; couleur: string };
const EXOS: Exo[] = [
  { id: "jump", nom: "Jumping jacks", emoji: "🤸", consigne: "On saute en écartant les bras et les jambes !", couleur: "#2563eb" },
  { id: "run", nom: "Course sur place", emoji: "🏃", consigne: "On court sur place, genoux bien hauts !", couleur: "#16a34a" },
  { id: "squat", nom: "Les flexions", emoji: "🦵", consigne: "On plie les genoux… et on se relève !", couleur: "#ea580c" },
  { id: "arms", nom: "Bras vers le ciel", emoji: "🙆", consigne: "Bras tendus en l'air, on ondule comme un arbre !", couleur: "#7c3aed" },
  { id: "stretch", nom: "Les étirements", emoji: "🧘", consigne: "On s'étire tout doucement à droite, puis à gauche.", couleur: "#0e7490" },
  { id: "breathe", nom: "On respire", emoji: "😮‍\u200d💨", consigne: "On gonfle le ventre… et on souffle tout doucement.", couleur: "#db2777" },
];
const SEC = 30; // secondes par mouvement → 6 × 30 = 3 min

export function PauseActiveBouge() {
  const [idx, setIdx] = useState(0);
  const [sec, setSec] = useState(SEC);
  const [run, setRun] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const exo = EXOS[idx];

  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => {
      setSec((s) => {
        if (s > 1) return s - 1;
        // mouvement suivant
        setIdx((i) => {
          if (i + 1 >= EXOS.length) { setRun(false); setDone(true); return i; }
          return i + 1;
        });
        return SEC;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [run]);

  const restart = () => { setIdx(0); setSec(SEC); setDone(false); setRun(true); };
  const goto = (i: number) => { setIdx(i); setSec(SEC); setDone(false); };

  return (
    <div ref={ref} className="pab-root flex w-[92vw] max-w-[860px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <style>{PAB_CSS}</style>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: BLEU }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Pause active · Bouge comme le bonhomme ! 🤸</span>
        <div className="ml-2 flex flex-wrap gap-1.5">{EXOS.map((e, k) => <button key={e.id} title={e.nom} onClick={() => goto(k)} className="h-3 w-3 rounded-full" style={{ background: k === idx ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
        <button onClick={() => requestFullscreen(ref.current)} className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">⛶ Plein écran</button>
      </div>

      <div className="grid min-h-[58vh] place-items-center p-6 text-center">
        {done ? (
          <div>
            <div className="text-8xl">🎉</div>
            <h1 className="mt-4 text-5xl font-extrabold" style={{ color: BLEU }}>Bravo ! On est prêts à travailler.</h1>
            <button onClick={restart} className="mt-6 rounded-full px-7 py-3 text-lg font-bold text-white" style={{ background: BLEU }}>↺ Recommencer</button>
          </div>
        ) : (
          <div className="w-full">
            <Bonhomme exo={exo.id} couleur={exo.couleur} />
            <h1 className="mt-4 text-5xl font-extrabold" style={{ color: exo.couleur }}>{exo.emoji} {exo.nom}</h1>
            <p className="mt-2 text-2xl text-stone-600">{exo.consigne}</p>
            {/* barre de temps */}
            <div className="mx-auto mt-5 h-4 w-3/4 overflow-hidden rounded-full bg-stone-200">
              <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${(sec / SEC) * 100}%`, background: exo.couleur }} />
            </div>
            <p className="mt-2 text-lg font-bold text-stone-400">{sec} s · mouvement {idx + 1}/{EXOS.length}</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-3 px-5 py-4">
        <button onClick={() => goto(Math.max(0, idx - 1))} disabled={idx === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: BLEU, color: BLEU }}>◀</button>
        <button onClick={() => setRun((r) => !r)} className="rounded-full px-8 py-3 text-lg font-bold text-white" style={{ background: BLEU }}>{run ? "⏸ Pause" : "▶ C'est parti !"}</button>
        <button onClick={() => goto(Math.min(EXOS.length - 1, idx + 1))} disabled={idx === EXOS.length - 1} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: BLEU, color: BLEU }}>▶</button>
      </div>
    </div>
  );
}

/* ----- Le bonhomme 2D (SVG) : bras/jambes animés selon le mouvement ----- */
function Bonhomme({ exo, couleur }: { exo: string; couleur: string }) {
  return (
    <svg className={`bonhomme exo-${exo}`} viewBox="0 0 200 220" width="220" height="242" style={{ maxHeight: "34vh" }}>
      <g className="bh" fill="none" stroke={couleur} strokeWidth={9} strokeLinecap="round">
        {/* tête */}
        <circle className="head" cx="100" cy="34" r="22" fill={couleur} stroke="none" />
        {/* tronc */}
        <line className="trunk" x1="100" y1="56" x2="100" y2="130" />
        {/* bras */}
        <line className="arm arm-l" x1="100" y1="74" x2="58" y2="104" />
        <line className="arm arm-r" x1="100" y1="74" x2="142" y2="104" />
        {/* jambes */}
        <line className="leg leg-l" x1="100" y1="130" x2="72" y2="196" />
        <line className="leg leg-r" x1="100" y1="130" x2="128" y2="196" />
      </g>
    </svg>
  );
}

const PAB_CSS = `
.bonhomme{display:block;margin:0 auto}
.bonhomme .arm{transform-origin:100px 74px}
.bonhomme .leg{transform-origin:100px 130px}
.bonhomme .trunk{transform-origin:100px 56px}
.bonhomme .bh{transform-origin:100px 190px}

/* Jumping jacks : tout le corps rebondit, bras + jambes s'écartent */
.exo-jump .bh{animation:pab-bounce .5s infinite ease-in-out}
.exo-jump .arm-l{animation:pab-jjArmL .5s infinite alternate ease-in-out}
.exo-jump .arm-r{animation:pab-jjArmR .5s infinite alternate ease-in-out}
.exo-jump .leg-l{animation:pab-jjLegL .5s infinite alternate ease-in-out}
.exo-jump .leg-r{animation:pab-jjLegR .5s infinite alternate ease-in-out}
@keyframes pab-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
@keyframes pab-jjArmL{from{transform:rotate(0deg)}to{transform:rotate(-120deg)}}
@keyframes pab-jjArmR{from{transform:rotate(0deg)}to{transform:rotate(120deg)}}
@keyframes pab-jjLegL{from{transform:rotate(0deg)}to{transform:rotate(-18deg)}}
@keyframes pab-jjLegR{from{transform:rotate(0deg)}to{transform:rotate(18deg)}}

/* Course sur place : jambes et bras en alternance */
.exo-run .leg-l{animation:pab-runA .4s infinite alternate ease-in-out}
.exo-run .leg-r{animation:pab-runB .4s infinite alternate ease-in-out}
.exo-run .arm-l{animation:pab-runB .4s infinite alternate ease-in-out}
.exo-run .arm-r{animation:pab-runA .4s infinite alternate ease-in-out}
@keyframes pab-runA{from{transform:rotate(-30deg)}to{transform:rotate(30deg)}}
@keyframes pab-runB{from{transform:rotate(30deg)}to{transform:rotate(-30deg)}}

/* Flexions : tout le corps descend et remonte */
.exo-squat .bh{animation:pab-squat 1.2s infinite ease-in-out}
@keyframes pab-squat{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(26px) scaleY(.82)}}

/* Bras vers le ciel : les bras montent et ondulent */
.exo-arms .arm-l{animation:pab-armUpL 1s infinite alternate ease-in-out}
.exo-arms .arm-r{animation:pab-armUpR 1s infinite alternate ease-in-out}
@keyframes pab-armUpL{from{transform:rotate(-150deg)}to{transform:rotate(-170deg)}}
@keyframes pab-armUpR{from{transform:rotate(150deg)}to{transform:rotate(170deg)}}

/* Étirements : le corps penche à droite / à gauche */
.exo-stretch .bh{animation:pab-stretch 2.4s infinite ease-in-out}
@keyframes pab-stretch{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}

/* Respiration : tout gonfle doucement */
.exo-breathe .bh{animation:pab-breathe 4s infinite ease-in-out}
@keyframes pab-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}

@media (prefers-reduced-motion: reduce){.bonhomme *{animation:none !important}}
`;

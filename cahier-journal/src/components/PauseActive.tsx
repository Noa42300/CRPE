/**
 * Vue « Pause active » (transitions entre deux matières)
 * ------------------------------------------------------
 * Une FIGURE est projetée ; un STYLO la trace tout seul. Les élèves SUIVENT le
 * tracé avec leur doigt (en l'air ou sur la table). Une coupure de ~2 minutes
 * entre deux matières, pour se recentrer.
 *
 *  • Les figures S'ENCHAÎNENT : dès qu'une est finie, la suivante apparaît, en
 *    boucle pendant 2 minutes (minuteur), puis ça s'arrête tout seul.
 *  • Le stylo avance toujours dans le même sens (le carré de la respiration
 *    tourne dans le sens des aiguilles d'une montre : inspire → garde → souffle
 *    → garde).
 *  • Je règle le DÉPART (quelle figure) et la VITESSE (tortue / normal / vif).
 *  • Tout est en SVG (aucune image externe) : fonctionne hors ligne.
 */
import { useEffect, useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";

/* ---- Générateurs de tracés (chaînes `d` SVG), viewBox 0 0 1000 560 ---- */
const VB_W = 1000, VB_H = 560, CX = VB_W / 2, CY = VB_H / 2;

function spiral(cx: number, cy: number, turns: number, rMax: number): string {
  const pts: string[] = [];
  const steps = Math.round(turns * 48);
  const b = rMax / (turns * 2 * Math.PI);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * turns * 2 * Math.PI;
    const r = b * a;
    pts.push(`${i === 0 ? "M" : "L"} ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}
function loops(x0: number, x1: number, yBase: number, count: number, R: number): string {
  const pts: string[] = [];
  const total = count * 2 * Math.PI;
  const drift = (x1 - x0) / total;
  const steps = Math.round(count * 48);
  for (let i = 0; i <= steps; i++) {
    const u = (i / steps) * total;
    pts.push(`${i === 0 ? "M" : "L"} ${(x0 + drift * u + R * Math.cos(u) - R).toFixed(1)} ${(yBase - R * Math.sin(u)).toFixed(1)}`);
  }
  return pts.join(" ");
}
function star5(cx: number, cy: number, R: number): string {
  const order = [0, 2, 4, 1, 3, 0];
  return order.map((k, i) => {
    const a = -Math.PI / 2 + (k * 4 * Math.PI) / 5;
    return `${i === 0 ? "M" : "L"} ${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}
/** Rosace / fleur (courbe de rose r = R·cos(kθ)). */
function flower(cx: number, cy: number, petals: number, R: number): string {
  const pts: string[] = [];
  const steps = 480;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * 2 * Math.PI;
    const r = R * Math.cos(petals * a);
    pts.push(`${i === 0 ? "M" : "L"} ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}
/** Cercle complet (deux demi-arcs). */
function circle(cx: number, cy: number, r: number): string {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
}

interface Figure {
  id: string; label: string; emoji: string; color: string; d: string;
  sides?: string[]; // étiquettes (carré de la respiration)
}

const FIGURES: Figure[] = [
  { id: "infini", label: "L'infini", emoji: "∞", color: "#2563eb",
    d: `M ${CX} ${CY} C 620 150, 850 150, 850 ${CY} C 850 410, 620 410, ${CX} ${CY} C 380 150, 150 150, 150 ${CY} C 150 410, 380 410, ${CX} ${CY} Z` },
  { id: "vagues", label: "Les vagues", emoji: "🌊", color: "#0891b2",
    d: "M 110 300 Q 210 130 310 300 T 510 300 T 710 300 T 890 300" },
  { id: "boucles", label: "Les boucles", emoji: "🎢", color: "#7c3aed", d: loops(170, 860, 300, 6, 95) },
  { id: "spirale", label: "La spirale", emoji: "🐌", color: "#db2777", d: spiral(CX, CY, 4, 230) },
  { id: "etoile", label: "L'étoile", emoji: "⭐", color: "#d97706", d: star5(CX, CY, 230) },
  { id: "montagne", label: "La montagne", emoji: "⛰️", color: "#16a34a",
    d: "M 110 420 L 240 170 L 370 420 L 500 170 L 630 420 L 760 170 L 890 420" },
  { id: "coeur", label: "Le cœur", emoji: "❤️", color: "#e11d48",
    d: "M 500 180 C 455 110, 340 115, 330 210 C 322 290, 430 360, 500 430 C 570 360, 678 290, 670 210 C 660 115, 545 110, 500 180 Z" },
  { id: "nuage", label: "Le nuage", emoji: "☁️", color: "#0284c7",
    d: "M 180 360 Q 230 250 330 310 Q 380 210 480 290 Q 560 205 650 290 Q 760 250 800 360" },
  { id: "eclair", label: "L'éclair", emoji: "⚡", color: "#f59e0b",
    d: "M 160 150 L 330 390 L 500 150 L 670 390 L 840 150" },
  { id: "escalier", label: "L'escalier", emoji: "🪜", color: "#7c3aed",
    d: "M 160 450 L 160 370 L 320 370 L 320 290 L 480 290 L 480 210 L 640 210 L 640 130 L 820 130" },
  { id: "fleur", label: "La fleur", emoji: "🌸", color: "#db2777", d: flower(CX, CY, 4, 230) },
  { id: "cercle", label: "Le rond", emoji: "⚪", color: "#0d9488", d: circle(CX, CY, 195) },
  { id: "triangle", label: "Le triangle", emoji: "🔺", color: "#16a34a",
    d: "M 500 110 L 760 450 L 240 450 Z" },
  { id: "creneaux", label: "Les créneaux", emoji: "🏰", color: "#2563eb",
    d: "M 150 380 L 150 200 L 310 200 L 310 380 L 470 380 L 470 200 L 630 200 L 630 380 L 790 380 L 790 200 L 850 200" },
  { id: "dents", label: "Les dents de scie", emoji: "🦈", color: "#9333ea",
    d: "M 150 410 L 270 180 L 270 410 L 390 180 L 390 410 L 510 180 L 510 410 L 630 180 L 630 410 L 750 180 L 750 410" },
  { id: "ressort", label: "Le ressort", emoji: "🌀", color: "#ea580c", d: loops(160, 860, 290, 8, 70) },
  { id: "huit", label: "Le huit", emoji: "🎱", color: "#4f46e5",
    d: "M 500 290 C 360 200, 360 70, 500 70 C 640 70, 640 200, 500 290 C 360 380, 360 500, 500 500 C 640 500, 640 380, 500 290 Z" },
  // Carré de la respiration : tracé dans le SENS DES AIGUILLES D'UNE MONTRE
  // (haut = inspire → droite = garde → bas = souffle → gauche = garde).
  { id: "respiration", label: "Carré de la respiration", emoji: "🫧", color: "#0d9488",
    d: `M 300 110 L 700 110 L 700 450 L 300 450 Z`, sides: ["J'inspire…", "Je garde", "Je souffle…", "Je garde"] },
];

const SPEEDS: { id: string; label: string; emoji: string; px: number }[] = [
  { id: "lent", label: "Lent", emoji: "🐢", px: 110 },
  { id: "moyen", label: "Normal", emoji: "🚶", px: 165 },
  { id: "rapide", label: "Vif", emoji: "🐇", px: 230 },
];

const SESSION_MS = 120_000; // 2 minutes

export function PauseActive() {
  const [figIndex, setFigIndex] = useState(0);
  const [speedId, setSpeedId] = useState("moyen");
  const [running, setRunning] = useState(false);
  const [t, setT] = useState(0);
  const [pen, setPen] = useState({ x: CX, y: CY });
  const [secsLeft, setSecsLeft] = useState(SESSION_MS / 1000);

  const fig = FIGURES[figIndex];
  const speed = SPEEDS.find((s) => s.id === speedId) ?? SPEEDS[1];

  const stageRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const lenRef = useRef(1);
  const sessionEndRef = useRef(0);

  // Longueur du tracé de la figure courante (pour une vitesse de stylo constante).
  const measureLen = () => {
    const p = ghostRef.current;
    lenRef.current = p ? Math.max(1, p.getTotalLength()) : 1;
  };
  useEffect(() => { measureLen(); setT(0); const p = ghostRef.current; if (p) { const pt = p.getPointAtLength(0); setPen({ x: pt.x, y: pt.y }); } }, [figIndex]);

  // Démarre une session de 2 minutes (ou l'arrête).
  const toggleRun = () => {
    if (running) { setRunning(false); return; }
    sessionEndRef.current = performance.now() + SESSION_MS;
    setSecsLeft(SESSION_MS / 1000);
    setRunning(true);
  };

  // Animation : le stylo avance TOUJOURS vers l'avant ; à la fin d'une figure,
  // on passe directement à la suivante. Au bout de 2 min, on s'arrête.
  useEffect(() => {
    if (!running) return;
    const p = ghostRef.current;
    if (!p) return;
    measureLen();
    let raf = 0, prev = performance.now(), cur = t;
    const tick = (now: number) => {
      const left = Math.max(0, sessionEndRef.current - now);
      setSecsLeft(Math.ceil(left / 1000));
      if (left <= 0) { setRunning(false); return; }
      const L = lenRef.current;
      const duration = (L / speed.px) * 1000;
      cur += (now - prev) / duration; prev = now;
      if (cur >= 1) {
        // figure terminée → on enchaîne la suivante
        // Pendant la session, la figure suivante est tirée AU HASARD (jamais la
        // même deux fois de suite) → les élèves ne peuvent pas anticiper.
        setFigIndex((i) => {
          if (FIGURES.length < 2) return i;
          let n = i;
          while (n === i) n = Math.floor(Math.random() * FIGURES.length);
          return n;
        });
        return; // l'effet se relance sur la nouvelle figure (figIndex change)
      }
      const pt = p.getPointAtLength(cur * L);
      setPen({ x: pt.x, y: pt.y });
      setT(cur);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, figIndex, speedId]);

  const dash = lenRef.current;
  const offset = lenRef.current * (1 - t);
  const breathLabel = fig.sides ? fig.sides[Math.min(3, Math.floor(t * 4))] : null;
  const mmss = `${Math.floor(secsLeft / 60)}:${String(secsLeft % 60).padStart(2, "0")}`;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-bold text-stone-900 dark:text-white">Pause active</h1>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={toggleRun} className={`btn-primary py-1 text-xs ${running ? "!bg-rose-600 hover:!bg-rose-700" : ""}`}>
            {running ? `⏹ Stop · ${mmss}` : "▶ Démarrer (2 min)"}
          </button>
          <div className="flex items-center gap-1">
            {SPEEDS.map((s) => (
              <button key={s.id} onClick={() => setSpeedId(s.id)} title={s.label}
                className={`btn-outline px-2 py-1 text-sm ${speedId === s.id ? "!border-ink-500 !bg-ink-50 !text-ink-700 dark:!bg-ink-500/15 dark:!text-ink-200" : ""}`}>
                {s.emoji}
              </button>
            ))}
          </div>
          <button onClick={() => requestFullscreen(stageRef.current)} className="btn-outline py-1 text-xs">⛶ Plein écran</button>
        </div>
      </div>

      <p className="mb-3 text-sm text-stone-500 dark:text-stone-400">
        Je projette : le <b>stylo</b> trace la figure et les élèves le <b>suivent avec
        leur doigt</b>. Les figures <b>s'enchaînent</b> pendant 2 minutes. Je choisis la
        figure de <b>départ</b> et la <b>vitesse</b>.
      </p>

      {/* Choix de la figure de départ */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {FIGURES.map((f, i) => (
          <button key={f.id} onClick={() => setFigIndex(i)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${figIndex === i ? "text-white" : "border-stone-300 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200"}`}
            style={figIndex === i ? { background: f.color, borderColor: f.color } : undefined}>
            <span className="mr-1">{f.emoji}</span>{f.label}
          </button>
        ))}
      </div>

      {/* Scène projetable */}
      <div ref={stageRef} className="card grid place-items-center overflow-hidden bg-white p-4 dark:bg-stone-900">
        <div className="w-full">
          <div className="mb-2 text-center text-lg font-bold" style={{ color: fig.color }}>
            ✨ Suis le stylo avec ton doigt {breathLabel ? `· ${breathLabel}` : ""}
          </div>
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="mx-auto block h-auto w-full" style={{ maxHeight: "72vh" }}>
            {fig.sides && (
              <>
                <text x={CX} y="90" textAnchor="middle" fontSize="30" fontWeight="700" fill={fig.color}>{fig.sides[0]}</text>
                <text x="730" y={CY + 10} textAnchor="start" fontSize="26" fontWeight="700" fill={fig.color} opacity="0.75">{fig.sides[1]}</text>
                <text x={CX} y="500" textAnchor="middle" fontSize="30" fontWeight="700" fill={fig.color}>{fig.sides[2]}</text>
                <text x="270" y={CY + 10} textAnchor="end" fontSize="26" fontWeight="700" fill={fig.color} opacity="0.75">{fig.sides[3]}</text>
              </>
            )}
            <path ref={ghostRef} d={fig.d} fill="none" stroke="#cbd5e1" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 18" />
            <path d={fig.d} fill="none" stroke={fig.color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} strokeDashoffset={offset} />
            <circle cx={pen.x} cy={pen.y} r={26} fill={fig.color} opacity={0.18} />
            <circle cx={pen.x} cy={pen.y} r={15} fill={fig.color} stroke="#fff" strokeWidth={4} />
          </svg>
        </div>
      </div>
    </div>
  );
}

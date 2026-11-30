/**
 * Vue « Pause active » (transitions entre deux matières)
 * ------------------------------------------------------
 * Une FIGURE est projetée au tableau ; un STYLO (point) la trace tout seul,
 * lentement, en boucle (aller-retour). Les élèves SUIVENT le tracé avec leur
 * doigt (en l'air ou sur la table) — ça canalise, recentre et fait une vraie
 * coupure de 1 à 3 minutes avant de passer à la matière suivante.
 *
 *  • Plusieurs figures : l'infini (huit couché), les vagues, la spirale, les
 *    boucles, l'étoile, le zigzag, et le « carré de la respiration ».
 *  • Vitesse réglable (tortue / normal / lièvre) ; plein écran pour projeter.
 *  • Tout est dessiné en SVG (aucune image externe) : fonctionne hors ligne.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { requestFullscreen } from "../lib/board";

/* ---- Générateurs de tracés (chaînes `d` SVG), dans un viewBox 0 0 1000 560 ---- */
const VB_W = 1000, VB_H = 560, CX = VB_W / 2, CY = VB_H / 2;

function spiral(cx: number, cy: number, turns: number, rMax: number): string {
  const pts: string[] = [];
  const steps = Math.round(turns * 48);
  const b = rMax / (turns * 2 * Math.PI);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * turns * 2 * Math.PI;
    const r = b * a;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function loops(x0: number, x1: number, yBase: number, count: number, R: number): string {
  // Boucles « cursives » qui avancent vers la droite (comme des l l l l).
  const pts: string[] = [];
  const total = count * 2 * Math.PI;
  const drift = (x1 - x0) / total;
  const steps = Math.round(count * 48);
  for (let i = 0; i <= steps; i++) {
    const u = (i / steps) * total;
    const x = x0 + drift * u + R * Math.cos(u) - R;
    const y = yBase - R * Math.sin(u);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function star5(cx: number, cy: number, R: number): string {
  // Étoile à 5 branches tracée d'un seul trait (pentagramme).
  const order = [0, 2, 4, 1, 3, 0];
  const pts = order.map((k, i) => {
    const a = -Math.PI / 2 + (k * 4 * Math.PI) / 5;
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return pts.join(" ");
}

interface Figure {
  id: string;
  label: string;
  emoji: string;
  color: string;
  d: string;
  closed?: boolean;      // boucle fermée → on peut tourner en continu
  sides?: string[];      // étiquettes (carré de la respiration)
}

const FIGURES: Figure[] = [
  {
    id: "infini", label: "L'infini", emoji: "∞", color: "#2563eb", closed: true,
    d: `M ${CX} ${CY} C 620 150, 850 150, 850 ${CY} C 850 410, 620 410, ${CX} ${CY} C 380 150, 150 150, 150 ${CY} C 150 410, 380 410, ${CX} ${CY} Z`,
  },
  {
    id: "vagues", label: "Les vagues", emoji: "🌊", color: "#0891b2",
    d: "M 110 300 Q 210 130 310 300 T 510 300 T 710 300 T 890 300",
  },
  {
    id: "boucles", label: "Les boucles", emoji: "🎢", color: "#7c3aed",
    d: loops(170, 860, 300, 6, 95),
  },
  {
    id: "spirale", label: "La spirale", emoji: "🐌", color: "#db2777", closed: false,
    d: spiral(CX, CY, 4, 230),
  },
  {
    id: "etoile", label: "L'étoile", emoji: "⭐", color: "#d97706", closed: true,
    d: star5(CX, CY, 230),
  },
  {
    id: "montagne", label: "La montagne", emoji: "⛰️", color: "#16a34a",
    d: "M 110 420 L 240 170 L 370 420 L 500 170 L 630 420 L 760 170 L 890 420",
  },
  {
    id: "respiration", label: "Carré de la respiration", emoji: "🫧", color: "#0d9488", closed: true,
    d: `M 300 110 L 700 110 L 700 450 L 300 450 Z`,
    sides: ["J'inspire…", "Je garde", "Je souffle…", "Je garde"],
  },
];

const SPEEDS: { id: string; label: string; emoji: string; px: number }[] = [
  { id: "lent", label: "Lent", emoji: "🐢", px: 70 },
  { id: "moyen", label: "Normal", emoji: "🚶", px: 120 },
  { id: "rapide", label: "Vif", emoji: "🐇", px: 185 },
];

export function PauseActive() {
  const [figId, setFigId] = useState(FIGURES[0].id);
  const [speedId, setSpeedId] = useState("lent");
  const [playing, setPlaying] = useState(true);
  const fig = useMemo(() => FIGURES.find((f) => f.id === figId) ?? FIGURES[0], [figId]);
  const speed = SPEEDS.find((s) => s.id === speedId) ?? SPEEDS[0];

  const stageRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(1);
  const [t, setT] = useState(0);              // progression 0→1
  const [pen, setPen] = useState({ x: CX, y: CY });

  // Longueur du tracé (pour une vitesse de stylo constante quelle que soit la figure).
  useEffect(() => {
    const p = ghostRef.current;
    if (p) {
      const L = p.getTotalLength();
      setLen(L > 0 ? L : 1);
    }
    setT(0);
  }, [figId]);

  // Animation : le stylo parcourt le tracé en aller-retour (pas de saut).
  useEffect(() => {
    if (!playing) return;
    const p = ghostRef.current;
    if (!p) return;
    const L = len;
    const duration = (L / speed.px) * 1000; // ms pour un aller
    let raf = 0, prev = performance.now(), dir = 1, cur = t;
    const tick = (now: number) => {
      const dt = now - prev; prev = now;
      cur += (dir * dt) / duration;
      if (cur >= 1) { cur = 1; dir = -1; }
      if (cur <= 0) { cur = 0; dir = 1; }
      const pt = p.getPointAtLength(cur * L);
      setPen({ x: pt.x, y: pt.y });
      setT(cur);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, figId, speedId, len]);

  const dash = len;
  const offset = len * (1 - t);

  // Étiquette de respiration active (sur quel côté du carré est le stylo).
  const breathLabel = (() => {
    if (!fig.sides) return null;
    const i = Math.min(3, Math.floor(t * 4));
    return fig.sides[i];
  })();

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-bold text-stone-900 dark:text-white">Pause active</h1>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setPlaying((p) => !p)} className="btn-outline py-1 text-xs">
            {playing ? "⏸ Pause" : "▶ Reprendre"}
          </button>
          <div className="flex items-center gap-1">
            {SPEEDS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSpeedId(s.id)}
                title={s.label}
                className={`btn-outline px-2 py-1 text-sm ${speedId === s.id ? "!border-ink-500 !bg-ink-50 !text-ink-700 dark:!bg-ink-500/15 dark:!text-ink-200" : ""}`}
              >
                {s.emoji}
              </button>
            ))}
          </div>
          <button onClick={() => requestFullscreen(stageRef.current)} className="btn-outline py-1 text-xs">⛶ Plein écran</button>
        </div>
      </div>

      <p className="mb-3 text-sm text-stone-500 dark:text-stone-400">
        Je projette une figure : le <b>stylo</b> la trace tout seul, les élèves
        le <b>suivent avec leur doigt</b> (en l'air ou sur la table). Une coupure
        d'une à deux minutes entre deux matières, pour se recentrer.
      </p>

      {/* Choix de la figure */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {FIGURES.map((f) => (
          <button
            key={f.id}
            onClick={() => setFigId(f.id)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${figId === f.id ? "text-white" : "border-stone-300 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200"}`}
            style={figId === f.id ? { background: f.color, borderColor: f.color } : undefined}
          >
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
            {/* étiquettes du carré de la respiration */}
            {fig.sides && (
              <>
                <text x={CX} y="90" textAnchor="middle" fontSize="30" fontWeight="700" fill={fig.color}>{fig.sides[0]}</text>
                <text x="730" y={CY + 10} textAnchor="start" fontSize="26" fontWeight="700" fill={fig.color} opacity="0.75">{fig.sides[1]}</text>
                <text x={CX} y="500" textAnchor="middle" fontSize="30" fontWeight="700" fill={fig.color}>{fig.sides[2]}</text>
                <text x="270" y={CY + 10} textAnchor="end" fontSize="26" fontWeight="700" fill={fig.color} opacity="0.75">{fig.sides[3]}</text>
              </>
            )}
            {/* tracé « fantôme » : où va aller le stylo */}
            <path
              ref={ghostRef}
              d={fig.d}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="2 18"
            />
            {/* tracé réalisé (coloré), révélé derrière le stylo */}
            <path
              d={fig.d}
              fill="none"
              stroke={fig.color}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={dash}
              strokeDashoffset={offset}
            />
            {/* le stylo */}
            <circle cx={pen.x} cy={pen.y} r={26} fill={fig.color} opacity={0.18} />
            <circle cx={pen.x} cy={pen.y} r={15} fill={fig.color} stroke="#fff" strokeWidth={4} />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Maths — Les nombres PAIRS et IMPAIRS (découverte, P3).
 *  • Diapo à projeter : problème-défi (mise en difficulté) → découverte → jeu de tri.
 *  • Leçon à coller (règle simple + repères 0/2/4/6/8).
 *  • Fiches d'exercices CE1 / CE2.
 */
import { useState } from "react";
import { FicheModele, SectionBar, Exo, Defi } from "./ficheModele";
import { LeconCahier, MotCle } from "./LeconCahier";

const MA = "#0e7490";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

/* Dessin de n jetons rangés PAR PAIRS (2 par 2) : le concret « pair / impair ».
   Les paires sont encadrées ; un jeton qui reste tout seul est en rouge. */
function Jetons({ n, done = false }: { n: number; done?: boolean }) {
  const paires = Math.floor(n / 2);
  const reste = n % 2;
  const dot = (c: string) => <span style={{ width: 11, height: 11, borderRadius: "50%", background: c, display: "inline-block" }} />;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "3px", verticalAlign: "middle" }}>
      {Array.from({ length: paires }).map((_, i) => (
        <span key={i} style={{ display: "inline-flex", gap: "3px", border: `2px solid ${MA}`, borderRadius: "3mm", padding: "2px 3px" }}>
          {dot(MA)}{dot(MA)}
        </span>
      ))}
      {reste === 1 && <span style={{ display: "inline-flex", border: "2px dashed #dc2626", borderRadius: "3mm", padding: "2px 3px" }}>{dot("#dc2626")}</span>}
      {done && <b style={{ fontFamily: CURSIVE, fontSize: "20px", color: reste ? "#dc2626" : "#16a34a", marginLeft: "3mm" }}>→ {reste ? "impair" : "pair"}</b>}
    </span>
  );
}

const ET = ["Le défi", "Pair ?", "Impair ?", "La règle", "Jeu : je trie"];
const TRI = [12, 7, 20, 15, 8, 31, 46, 9, 50, 23];

export function PairsImpairsDiapo() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const last = ET.length - 1;
  return (
    <div className="flex w-[92vw] max-w-[940px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: MA }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Maths · Les nombres pairs et impairs</span>
        <div className="ml-2 flex gap-1.5">{ET.map((t, k) => <button key={t} title={t} onClick={() => { setI(k); setRev(false); }} className="h-3 w-3 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[56vh] place-items-center p-6 text-center sm:p-10">
        {i === 0 && (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-stone-400">Le défi du jour</p>
            <p className="mt-4 text-3xl font-extrabold" style={{ color: MA }}>La maîtresse a 12 gommes. Elle veut les partager <u>en deux tas égaux</u>.</p>
            <p className="mt-3 text-2xl text-stone-600">Et avec <b>7</b> gommes, est-ce que ça marche aussi ? 🤔</p>
            <p className="mt-4 text-lg text-stone-400">(On essaie sur l'ardoise / avec des jetons…)</p>
          </div>
        )}
        {i === 1 && (
          <div>
            <p className="text-6xl">🟦🟦 🟦🟦 🟦🟦</p>
            <p className="mt-3 text-4xl font-extrabold" style={{ color: MA }}>12 = 6 + 6</p>
            <p className="mt-2 text-2xl text-stone-600">On peut faire <b>2 tas égaux</b>, ou ranger <b>2 par 2</b> sans reste.</p>
            <p className="mt-3 text-3xl font-black" style={{ color: "#16a34a" }}>12 est un nombre PAIR ✔</p>
          </div>
        )}
        {i === 2 && (
          <div>
            <p className="text-6xl">🟨🟨 🟨🟨 🟨🟨 🟨</p>
            <p className="mt-3 text-4xl font-extrabold" style={{ color: MA }}>7 = 3 + 3 + <span style={{ color: "#dc2626" }}>1</span></p>
            <p className="mt-2 text-2xl text-stone-600">Il reste <b>1</b> tout seul : on ne peut pas faire 2 tas égaux.</p>
            <p className="mt-3 text-3xl font-black" style={{ color: "#dc2626" }}>7 est un nombre IMPAIR ✘</p>
          </div>
        )}
        {i === 3 && (
          <div>
            <p className="text-3xl font-extrabold" style={{ color: MA }}>Le truc pour reconnaître vite :</p>
            <p className="mt-4 text-2xl"><b style={{ color: "#16a34a" }}>PAIR</b> → se termine par <b>0 · 2 · 4 · 6 · 8</b></p>
            <p className="mt-2 text-2xl"><b style={{ color: "#dc2626" }}>IMPAIR</b> → se termine par <b>1 · 3 · 5 · 7 · 9</b></p>
            <p className="mt-4 text-xl text-stone-500">Je regarde juste le <b>chiffre des unités</b> !</p>
          </div>
        )}
        {i === 4 && (
          <div className="w-full">
            <p className="text-2xl font-extrabold" style={{ color: MA }}>Je trie : pair (vert) ou impair (rouge) ?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {TRI.map((n) => {
                const pair = n % 2 === 0;
                return <span key={n} className="rounded-xl px-4 py-2 text-3xl font-black" style={{ background: rev ? (pair ? "#dcfce7" : "#fee2e2") : "#f1f5f9", color: rev ? (pair ? "#16a34a" : "#dc2626") : "#334155" }}>{n}</span>;
              })}
            </div>
            <button onClick={() => setRev((r) => !r)} className="mt-5 rounded-full px-6 py-2 font-bold text-white" style={{ background: MA }}>{rev ? "Cacher" : "On vérifie !"}</button>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={() => { setI((n) => Math.max(0, n - 1)); setRev(false); }} disabled={i === 0} className="rounded-full border-2 px-5 py-2 font-bold disabled:opacity-30" style={{ borderColor: MA, color: MA }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{ET.length} · {ET[i]}</span>
        <button onClick={() => { setI((n) => Math.min(last, n + 1)); setRev(false); }} disabled={i === last} className="rounded-full px-6 py-2 font-bold text-white disabled:opacity-30" style={{ background: MA }}>▶</button>
      </div>
    </div>
  );
}

export function PairsImpairsLecon() {
  return (
    <LeconCahier
      titre="Les nombres pairs et impairs" emojiL="🟢" emojiR="🔴" accent={MA} variant="cote"
      sousTitre="MATHÉMATIQUES · LES NOMBRES"
      visuel={<div style={{ fontFamily: CURSIVE, fontSize: "30px", lineHeight: 1.5, textAlign: "center" }}>
        <div>🟦🟦 🟦🟦 → <b>4 est pair</b></div>
        <div style={{ marginTop: "4mm" }}>🟨🟨 🟨 → <b>3 est impair</b></div>
      </div>} visuelMaxH="70mm"
      legende="Un nombre pair se range 2 par 2 sans reste."
      points={[
        { t: <>Un nombre est <MotCle accent={MA}>pair</MotCle> si on peut le ranger <b>2 par 2</b> (ou en 2 tas égaux) <b>sans qu'il reste rien</b>.</> },
        { t: <>Un nombre est <MotCle accent={MA}>impair</MotCle> s'il <b>reste 1</b> tout seul.</> },
        { t: <><b style={{ color: "#16a34a" }}>Pair</b> : se termine par <b>0, 2, 4, 6, 8</b>. &nbsp; <b style={{ color: "#dc2626" }}>Impair</b> : se termine par <b>1, 3, 5, 7, 9</b>.</> },
      ]}
      savaisTu={<>💡 <b style={{ color: MA }}>Le truc :</b> je regarde seulement le <b>chiffre des unités</b> (le dernier) pour savoir si le nombre est pair ou impair !</>}
    />
  );
}

/* Un item « je range 2 par 2 » : le nombre, ses jetons dessinés, et les pointillés à compléter. */
function RangeItem({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "3mm", margin: "2.5mm 0" }}>
      <span style={{ fontFamily: CURSIVE, fontSize: "24px", fontWeight: 700, width: "10mm" }}>{n}</span>
      <Jetons n={n} />
      <span style={{ fontFamily: CURSIVE, fontSize: "20px", color: "#64748b" }}>→ …………………</span>
    </div>
  );
}

export function FichePairsImpairsCE1() {
  return (
    <FicheModele matiere="Maths" titre="Pairs et impairs" couleur={MA} dotActif={1} page="Pairs et impairs · CE1">
      <SectionBar couleur={MA}>Je reconnais</SectionBar>
      <Exo n={1} couleur={MA} consigne={<><b>Entoure</b> en vert les nombres <b>pairs</b>, en rouge les <b>impairs</b>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", color: "#15803d", background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "2mm", padding: "1mm 3mm", display: "inline-block", marginBottom: "2mm" }}>
          Exemple : <b style={{ color: "#16a34a" }}>4</b> → <Jetons n={4} done /> &nbsp;·&nbsp; <b style={{ color: "#dc2626" }}>7</b> → <Jetons n={7} done />
        </div>
        <div style={{ fontFamily: CURSIVE, fontSize: "26px", letterSpacing: "4mm", marginTop: "1mm" }}>6 &nbsp; 9 &nbsp; 10 &nbsp; 13 &nbsp; 8 &nbsp; 15 &nbsp; 2 &nbsp; 11</div>
      </Exo>
      <Exo n={2} couleur={MA} consigne={<><b>Range</b> les jetons 2 par 2, puis écris <b>pair</b> ou <b>impair</b>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", color: "#334155", marginBottom: "1mm" }}>
          Exemple : 4 &nbsp;<Jetons n={4} done /></div>
        <RangeItem n={6} />
        <RangeItem n={5} />
        <RangeItem n={9} />
      </Exo>
      <SectionBar couleur={MA}>Je m'entraîne</SectionBar>
      <Exo n={3} couleur={MA} consigne={<><b>Complète</b> la liste des nombres <b>pairs</b>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", color: "#334155", marginBottom: "1mm" }}>Exemple : 0 — <b>2</b> — 4 — …</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "24px" }}>0 — … — 4 — … — … — 10</div>
      </Exo>
      <Exo n={4} couleur={MA} consigne={<><b>Colorie</b> les chiffres des unités qui rendent un nombre <b>pair</b>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", color: "#334155", marginBottom: "1mm" }}>Exemple : je colorie le <b style={{ color: "#16a34a" }}>0</b> (10, 20… sont pairs).</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "26px", letterSpacing: "6mm" }}>0 1 2 3 4 5 6 7 8 9</div>
      </Exo>
      <Defi>Dessine un nombre <b>pair</b> de cœurs, puis un nombre <b>impair</b> d'étoiles.</Defi>
    </FicheModele>
  );
}

export function FichePairsImpairsCE2() {
  return (
    <FicheModele matiere="Maths" titre="Pairs et impairs" couleur={MA} dotActif={2} page="Pairs et impairs · CE2">
      <SectionBar couleur={MA}>Je reconnais (jusqu'à 100)</SectionBar>
      <Exo n={1} couleur={MA} consigne={<><b>Entoure</b> les nombres <b>pairs</b>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "18px", color: "#15803d", background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "2mm", padding: "1mm 3mm", display: "inline-block", marginBottom: "2mm" }}>
          Exemple : <b>34</b> → le chiffre des unités est <b>4</b> → <b style={{ color: "#16a34a" }}>pair</b>.
        </div>
        <div style={{ fontFamily: CURSIVE, fontSize: "24px", letterSpacing: "3mm" }}>23 &nbsp; 40 &nbsp; 57 &nbsp; 68 &nbsp; 71 &nbsp; 90 &nbsp; 85 &nbsp; 46 &nbsp; 99 &nbsp; 100</div>
      </Exo>
      <Exo n={2} couleur={MA} consigne={<><b>Classe</b> ces nombres dans le tableau : <i>12 · 25 · 48 · 63 · 70 · 81 · 54 · 97</i>.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", color: "#334155", marginBottom: "1mm" }}>Exemple : <b>12</b> va dans la colonne <b style={{ color: "#16a34a" }}>Pairs</b>.</div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1mm" }}>
          <thead><tr>{["Pairs", "Impairs"].map((h) => <th key={h} style={{ border: `1.5px solid ${MA}`, background: "#ecfeff", color: MA, fontFamily: CONSIGNE, fontWeight: 800, fontSize: "12px", padding: "1.2mm" }}>{h}</th>)}</tr></thead>
          <tbody><tr>{[0, 1].map((k) => <td key={k} style={{ border: `1.5px solid ${MA}`, height: "20mm" }} />)}</tr></tbody>
        </table>
      </Exo>
      <SectionBar couleur={MA}>Je réfléchis</SectionBar>
      <Exo n={3} couleur={MA} consigne={<><b>Vrai ou faux ?</b> Écris V ou F.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", color: "#334155", marginBottom: "1mm" }}>Exemple : « 10 est pair » → <b style={{ color: "#16a34a" }}>V</b>.</div>
        <div style={{ fontFamily: CURSIVE, fontSize: "19px", lineHeight: 2 }}>« 36 est impair » → …………  &nbsp;&nbsp; « 50 est pair » → …………  &nbsp;&nbsp; « Le voisin de 8 (le 9) est impair » → …………</div>
      </Exo>
      <Exo n={4} couleur={MA} consigne={<><b>Problème.</b> 25 élèves veulent se mettre <b>2 par 2</b>. Est-ce possible ? Explique.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "17px", color: "#334155", marginBottom: "1mm", display: "flex", alignItems: "center", gap: "3mm" }}>Exemple : avec <b>6</b>, oui &nbsp;<Jetons n={6} /></div>
        <LignesCE2 />
      </Exo>
      <Defi>Trouve un nombre pair plus grand que 50, puis un nombre impair plus grand que 80.</Defi>
    </FicheModele>
  );
}
function LignesCE2() {
  return <div style={{ marginTop: "1mm" }}>{[0, 1].map((i) => <div key={i} style={{ borderBottom: "1.6px solid #9aa4b2", height: "7mm" }} />)}</div>;
}

/* ───────────────────────────────────────────────────────────────────────────
   JEU INTERACTIF « PAIR ou IMPAIR ? » à projeter (réponse sur l'ARDOISE).
   Un grand nombre s'affiche ; les élèves écrivent « pair » / « impair » sur
   l'ardoise ; on révèle la réponse avec les jetons (preuve concrète).
   ─────────────────────────────────────────────────────────────────────────── */
const NOMBRES_JEU = [8, 15, 24, 31, 46, 53, 60, 77, 82, 99, 100, 125];

export function PairsImpairsJeu() {
  const [i, setI] = useState(0);
  const [rev, setRev] = useState(false);
  const n = NOMBRES_JEU[i];
  const pair = n % 2 === 0;
  const last = NOMBRES_JEU.length - 1;
  const next = () => { setI((k) => (k + 1) % NOMBRES_JEU.length); setRev(false); };
  const prev = () => { setI((k) => (k - 1 + NOMBRES_JEU.length) % NOMBRES_JEU.length); setRev(false); };
  return (
    <div className="flex w-[92vw] max-w-[880px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ fontFamily: "'Lexend','Nunito',sans-serif" }}>
      <div className="flex items-center gap-2 px-4 py-2" style={{ background: MA }}>
        <span className="text-sm font-extrabold uppercase tracking-wide text-white">Jeu · Pair ou impair ? ✍️ sur l'ardoise</span>
        <div className="ml-auto flex gap-1.5">{NOMBRES_JEU.map((_, k) => <span key={k} className="h-2.5 w-2.5 rounded-full" style={{ background: k === i ? "#fff" : "rgba(255,255,255,.4)" }} />)}</div>
      </div>
      <div className="grid min-h-[52vh] place-items-center p-6 text-center">
        <div>
          <p className="text-lg font-bold uppercase tracking-widest text-stone-400">Ce nombre est…</p>
          <div className="mt-2 font-black leading-none" style={{ fontSize: "160px", color: "#1f3a63" }}>{n}</div>
          {!rev ? (
            <button onClick={() => setRev(true)} className="mt-6 rounded-full px-8 py-3 text-xl font-bold text-white" style={{ background: MA }}>On vérifie ! 👀</button>
          ) : (
            <div className="mt-5">
              <div className="inline-block rounded-2xl px-8 py-4 text-4xl font-black" style={{ background: pair ? "#dcfce7" : "#fee2e2", color: pair ? "#16a34a" : "#dc2626" }}>
                {pair ? "PAIR ✅" : "IMPAIR ✋"}
              </div>
              <p className="mt-4 text-xl text-stone-500">
                Le chiffre des unités est <b style={{ color: "#1f3a63" }}>{n % 10}</b> →{" "}
                {pair ? "0, 2, 4, 6 ou 8 : je peux faire des paires, c'est PAIR." : "1, 3, 5, 7 ou 9 : il en reste un tout seul, c'est IMPAIR."}
              </p>
              <div className="mt-3 text-2xl">{[0, 2, 4, 6, 8].includes(n % 10) ? "🔵🔵 🔵🔵 🔵🔵" : "🔵🔵 🔵🔵 🔴"}</div>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3">
        <button onClick={prev} className="rounded-full border-2 px-5 py-2 font-bold" style={{ borderColor: MA, color: MA }}>◀</button>
        <span className="text-xs font-bold uppercase tracking-wide text-stone-400">{i + 1}/{NOMBRES_JEU.length}{i === last ? " · dernier" : ""}</span>
        <button onClick={next} className="rounded-full px-6 py-2 font-bold text-white" style={{ background: MA }}>Nombre suivant ▶</button>
      </div>
    </div>
  );
}

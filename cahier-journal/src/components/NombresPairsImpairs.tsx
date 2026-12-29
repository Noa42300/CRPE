/**
 * Maths — Les nombres PAIRS et IMPAIRS (découverte, P3).
 *  • Diapo à projeter : problème-défi (mise en difficulté) → découverte → jeu de tri.
 *  • Leçon à coller (règle simple + repères 0/2/4/6/8).
 *  • Fiches d'exercices CE1 / CE2.
 */
import { useState } from "react";
import { FicheModele, SectionBar, Exo } from "./ficheModele";
import { LeconCahier, MotCle } from "./LeconCahier";

const MA = "#0e7490";
const CURSIVE = "'Caveat','Comic Neue',cursive";
const CONSIGNE = "'Aptos','Inter','Segoe UI',system-ui,sans-serif";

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

export function FichePairsImpairsCE1() {
  return (
    <FicheModele matiere="Maths" titre="Pairs et impairs" couleur={MA} dotActif={1} page="Pairs et impairs · CE1">
      <SectionBar couleur={MA}>Je reconnais</SectionBar>
      <Exo n={1} couleur={MA} consigne={<><b>Entoure</b> en vert les nombres <b>pairs</b>, en rouge les <b>impairs</b>. <i>(Ex. : 4 → vert, 7 → rouge)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "26px", letterSpacing: "4mm", marginTop: "1mm" }}>6 &nbsp; 9 &nbsp; 10 &nbsp; 13 &nbsp; 8 &nbsp; 15 &nbsp; 2 &nbsp; 11</div>
      </Exo>
      <Exo n={2} couleur={MA} consigne={<><b>Range</b> ces jetons 2 par 2 et dis si le nombre est pair ou impair. <i>(Ex. : 4 = 2+2 → pair)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "19px", lineHeight: 2.1 }}>5 : ……… → …………  &nbsp;&nbsp; 8 : ……… → …………  &nbsp;&nbsp; 12 : ……… → …………</div>
      </Exo>
      <Exo n={3} couleur={MA} consigne={<><b>Complète</b> : j'écris les nombres <b>pairs</b> de 0 à 10.</>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "24px" }}>0 — … — … — … — … — 10</div>
      </Exo>
      <Exo n={4} couleur={MA} consigne={<><b>Colorie</b> : le chiffre des unités qui rend un nombre <b>pair</b>. <i>(Ex. : 0)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "24px", letterSpacing: "5mm" }}>0 1 2 3 4 5 6 7 8 9</div>
      </Exo>
    </FicheModele>
  );
}

export function FichePairsImpairsCE2() {
  return (
    <FicheModele matiere="Maths" titre="Pairs et impairs" couleur={MA} dotActif={2} page="Pairs et impairs · CE2">
      <SectionBar couleur={MA}>Je reconnais (jusqu'à 100)</SectionBar>
      <Exo n={1} couleur={MA} consigne={<><b>Entoure</b> les nombres <b>pairs</b>. <i>(Je regarde le chiffre des unités. Ex. : 34 → pair)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "24px", letterSpacing: "3mm" }}>23 &nbsp; 40 &nbsp; 57 &nbsp; 68 &nbsp; 71 &nbsp; 90 &nbsp; 85 &nbsp; 46 &nbsp; 99 &nbsp; 100</div>
      </Exo>
      <Exo n={2} couleur={MA} consigne={<><b>Classe</b> ces nombres dans le tableau : <i>12 · 25 · 48 · 63 · 70 · 81 · 54 · 97</i>.</>}>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1mm" }}>
          <thead><tr>{["Pairs", "Impairs"].map((h) => <th key={h} style={{ border: `1.5px solid ${MA}`, background: "#ecfeff", color: MA, fontFamily: CONSIGNE, fontWeight: 800, fontSize: "12px", padding: "1.2mm" }}>{h}</th>)}</tr></thead>
          <tbody><tr>{[0, 1].map((k) => <td key={k} style={{ border: `1.5px solid ${MA}`, height: "22mm" }} />)}</tr></tbody>
        </table>
      </Exo>
      <Exo n={3} couleur={MA} consigne={<><b>Vrai ou faux ?</b> <i>(Ex. : « 10 est pair » → Vrai)</i></>}>
        <div style={{ fontFamily: CURSIVE, fontSize: "19px", lineHeight: 2 }}>« 36 est impair » → …………  &nbsp;&nbsp; « 50 est pair » → …………  &nbsp;&nbsp; « Le voisin de 8 (le 9) est impair » → …………</div>
      </Exo>
      <Exo n={4} couleur={MA} consigne={<><b>Problème.</b> 25 élèves veulent se mettre <b>2 par 2</b>. Est-ce possible ? Explique.</>}>
        <LignesCE2 />
      </Exo>
    </FicheModele>
  );
}
function LignesCE2() {
  return <div style={{ marginTop: "1mm" }}>{[0, 1].map((i) => <div key={i} style={{ borderBottom: "1.6px solid #9aa4b2", height: "7mm" }} />)}</div>;
}

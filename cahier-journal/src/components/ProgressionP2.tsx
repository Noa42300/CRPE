/**
 * PROGRESSION — PÉRIODE 2 (réalisée), toutes matières.
 * Document de référence de l'enseignant (classeur / visite du tuteur /
 * inspection) : la synthèse de ce qui a été travaillé en P2 dans chaque
 * matière, à partir du cahier journal (lundis & mardis, service à mi-temps).
 * Deux pages A4 portrait, à projeter ou imprimer.
 */
import { CONSIGNE_FONT } from "./FichePedagogiqueA4";

const FR = "#1d4ed8";     // Français
const MA = "#16a34a";     // Maths
const QLM = "#c2560c";    // Questionner le monde (orange brûlé)
const HIST = "#b45309";   // Histoire
const GEO = "#0e7490";    // Géographie
const ANG = "#7c3aed";    // Anglais
const EPS = "#c9481f";    // EPS
const EMC = "#be185d";    // EMC
const POE = "#0f766e";    // Poésie

type Item = { notion: React.ReactNode; quand?: string; eval?: boolean };

function Bloc({ titre, sousTitre, color, items }: { titre: string; sousTitre?: string; color: string; items: Item[] }) {
  return (
    <div style={{ border: `1.5px solid ${color}`, borderRadius: "2.5mm", overflow: "hidden", breakInside: "avoid" }}>
      <div style={{ background: color, color: "#fff", padding: "1mm 3mm", fontFamily: CONSIGNE_FONT, fontWeight: 800, fontSize: "11.5px", display: "flex", alignItems: "baseline", gap: "3mm" }}>
        <span style={{ textTransform: "uppercase", letterSpacing: "0.02em" }}>{titre}</span>
        {sousTitre && <span style={{ fontWeight: 600, fontSize: "9.5px", opacity: 0.9 }}>{sousTitre}</span>}
      </div>
      <div style={{ padding: "1.5mm 3mm", background: `${color}0d` }}>
        {items.map((it, k) => (
          <div key={k} style={{ display: "flex", gap: "1.5mm", fontFamily: CONSIGNE_FONT, fontSize: "10.5px", lineHeight: 1.4, padding: "0.5mm 0", alignItems: "baseline" }}>
            <span style={{ color, fontWeight: 900, flexShrink: 0 }}>{it.eval ? "★" : "•"}</span>
            <span style={{ flex: 1 }}>{it.notion}</span>
            {it.quand && <span style={{ flexShrink: 0, color: "#64748b", fontWeight: 700, fontSize: "9px", whiteSpace: "nowrap" }}>{it.quand}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Page({ children, pied }: { children: React.ReactNode; pied: string }) {
  return (
    <div className="fiche-a4" style={{ background: "#fff", color: "#111", boxSizing: "border-box", padding: "9mm 10mm", height: "297mm", width: "210mm", display: "flex", flexDirection: "column", fontFamily: "'Lexend','Nunito',sans-serif" }}>
      {children}
      <div style={{ marginTop: "auto", paddingTop: "2mm", borderTop: "1px solid #cbd5e1", fontFamily: CONSIGNE_FONT, fontSize: "8px", color: "#94a3b8", display: "flex", justifyContent: "space-between" }}>
        <span>Cahier journal — CE1-CE2 · M. Da Costa · Saint-Priest-en-Jarez (Loire, 42) · académie de Lyon</span>
        <span>{pied}</span>
      </div>
    </div>
  );
}

export function ProgressionP2() {
  return (
    <div>
      {/* ============================ PAGE 1 ============================ */}
      <Page pied="Progression Période 2 · 1/2">
        {/* En-tête */}
        <div style={{ textAlign: "center", marginBottom: "3mm" }}>
          <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 800, color: "#0f172a" }}>Progression — Période 2</h1>
          <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "10.5px", color: "#475569", marginTop: "0.5mm" }}>
            Du 3 novembre au 19 décembre 2026 · classe de CE1-CE2 (13 CE1 + 10 CE2) · service à mi-temps (lundi &amp; mardi)
          </div>
          <div style={{ fontFamily: CONSIGNE_FONT, fontSize: "9px", color: "#94a3b8", marginTop: "0.5mm" }}>
            Programmes 2025 (BO n° 41 du 31/10/2024) en français &amp; maths · programmes 2018/2020 pour QLM, EPS, anglais, EMC · ★ = évaluation (libre, à la demande)
          </div>
        </div>

        {/* FRANÇAIS */}
        <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 900, fontSize: "12px", color: FR, borderBottom: `2px solid ${FR}`, paddingBottom: "0.5mm", marginBottom: "2mm" }}>FRANÇAIS <span style={{ fontWeight: 600, fontSize: "9px", color: "#64748b" }}>— 5 h hebdomadaires (lundi + mardi)</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5mm", marginBottom: "3mm" }}>
          <Bloc titre="Grammaire" sousTitre="étude de la langue" color={FR} items={[
            { notion: <>Les <b>types de phrases</b> (déclarative, interrogative, exclamative, impérative) — consolidation</>, quand: "sem. 3/11" },
            { notion: <>Les <b>types de phrases</b> — évaluation</>, quand: "9/11", eval: true },
            { notion: <>Les <b>formes de phrases</b> : affirmative / négative (<i>ne… pas / plus / jamais</i>) — découverte → exercices</>, quand: "9-10/11" },
            { notion: <>Types <b>et</b> formes de phrases — consolidation puis <b>évaluation</b></>, quand: "16-17/11", eval: true },
            { notion: <>Les <b>pronoms personnels sujets</b> (il, elle, ils, elles… ; CE2 : accord du verbe) — découverte &amp; consolidation</>, quand: "23-30/11" },
            { notion: <>L'<b>adjectif</b> (il dit comment est le nom ; CE2 : accord en genre et nombre) — découverte</>, quand: "1/12" },
          ]} />
          <Bloc titre="Orthographe & dictées" sousTitre="dictées « maison » thématiques (cahier vert)" color={FR} items={[
            { notion: <>Dictées thématiques (mots flash + dictée différenciée CE1/CE2, sur 2 jours) : <b>l'hiver</b>, <b>les vêtements</b></>, quand: "sem. 9/11" },
            { notion: <>Dictée thématique : <b>les animaux</b></>, quand: "sem. 16/11" },
            { notion: <>Dictée thématique : <b>le sport</b></>, quand: "sem. 23/11" },
            { notion: <>Dictée thématique : <b>la maison</b></>, quand: "sem. 30/11" },
            { notion: <>Atelier d'écriture : les <b>lettres majuscules</b> (cursive)</>, quand: "16/11" },
            { notion: <>Liste de mots donnée chaque mardi pour le lundi suivant</>, quand: "chaque sem." },
          ]} />
          <Bloc titre="Lecture · oral" color={FR} items={[
            { notion: <>« Silence, on lit » — lecture autonome quotidienne</>, quand: "rituel" },
            { notion: <>Fluence : « <b>Bien lire à voix haute</b> » (lire vite et bien)</>, quand: "8/12" },
            { notion: <>Oral : justifier, reformuler (mises en commun, phrase du jour)</>, quand: "quotidien" },
          ]} />
          <Bloc titre="Poésie" sousTitre="cahier blanc" color={POE} items={[
            { notion: <>« <b>Le temps a laissé son manteau</b> » (Charles d'Orléans) — récitation</>, quand: "début P2" },
            { notion: <>« <b>L'hiver</b> » (poème original) — à réciter avant les vacances</>, quand: "déc." },
          ]} />
        </div>

        {/* MATHÉMATIQUES */}
        <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 900, fontSize: "12px", color: MA, borderBottom: `2px solid ${MA}`, paddingBottom: "0.5mm", marginBottom: "2mm" }}>MATHÉMATIQUES <span style={{ fontWeight: 600, fontSize: "9px", color: "#64748b" }}>— 2 h 15 hebdo · part « Nombres &amp; Géométrie » (mi-temps)</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5mm" }}>
          <Bloc titre="Nombres" sousTitre="numération" color={MA} items={[
            { notion: <><b>Dénombrer et représenter une collection</b> (base 10) : CE1 jusqu'à 999 (c/d/u), CE2 jusqu'à 1 000 (m/c/d/u)</>, quand: "9-10/11" },
            { notion: <>Dénombrer une collection jusqu'à 1 000 — <b>évaluation</b></>, quand: "17/11", eval: true },
            { notion: <>La <b>suite des nombres</b> (CE1 → 200, CE2 → 2 000) — bande numérique</>, quand: "16/11" },
            { notion: <>Écrire les nombres en lettres — <b>évaluation</b> (en repli)</>, quand: "9/11", eval: true },
          ]} />
          <Bloc titre="Espace & géométrie" color={MA} items={[
            { notion: <>Les <b>quadrilatères</b> (carré, rectangle, losange…) : reconnaître, tracer sur quadrillage</>, quand: "23/11" },
            { notion: <>Les <b>types de triangles</b> (rectangle, isocèle, équilatéral) : reconnaître, tracer</>, quand: "24-30/11" },
            { notion: <>Les triangles — suite &amp; fiches « bonus » tracé (élèves rapides)</>, quand: "1/12" },
          ]} />
          <Bloc titre="Calcul & résolution de problèmes" sousTitre="en rituel / récitation" color={MA} items={[
            { notion: <><b>Sens de la multiplication</b> (groupes égaux) au service des problèmes</>, quand: "début P2" },
            { notion: <><b>Tables de multiplication</b> : 2 nouvelles tables par semaine (à partir de la table de 2), récitation</>, quand: "chaque sem." },
            { notion: <>Rituel : un <b>problème différencié</b> CE1/CE2 chaque matin (+, −, ×)</>, quand: "quotidien" },
          ]} />
        </div>
      </Page>

      {/* ============================ PAGE 2 ============================ */}
      <div style={{ pageBreakBefore: "always", breakBefore: "page" }} />
      <Page pied="Progression Période 2 · 2/2">
        {/* QUESTIONNER LE MONDE */}
        <div style={{ fontFamily: CONSIGNE_FONT, fontWeight: 900, fontSize: "12px", color: QLM, borderBottom: `2px solid ${QLM}`, paddingBottom: "0.5mm", marginBottom: "2mm" }}>QUESTIONNER LE MONDE <span style={{ fontWeight: 600, fontSize: "9px", color: "#64748b" }}>— le mardi (Histoire + Géographie) · « Autour du monde » le lundi</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5mm", marginBottom: "3mm" }}>
          <Bloc titre="Histoire" sousTitre="l'Antiquité — l'Égypte des pharaons" color={HIST} items={[
            { notion: <>Au bord du <b>Nil</b> : le fleuve nourricier, les crues, l'agriculture (séance 1)</>, quand: "10/11" },
            { notion: <>Le <b>pharaon</b> et les <b>pyramides</b></>, quand: "17/11" },
            { notion: <>L'Antiquité — reprise « au bord du Nil » / consolidation</>, quand: "24/11" },
            { notion: <>Les <b>dieux de l'Égypte</b> &amp; la <b>légende d'Osiris</b> (dieux à tête d'animal)</>, quand: "1/12" },
            { notion: <>Tâche finale : <b>production d'écrit</b> (fin de séquence)</>, quand: "fin P2" },
          ]} />
          <Bloc titre="Géographie" sousTitre="on reste en France — vraies cartes" color={GEO} items={[
            { notion: <>Se situer : « Où sommes-nous ? » (commune, Loire, France)</>, quand: "déb. P2" },
            { notion: <>Les <b>villes de France</b> (+ Saint-Étienne) ; vocabulaire nord/sud/est/ouest</>, quand: "10-16/11" },
            { notion: <>Les <b>mers autour de la France</b> (Manche, mer du Nord, Atlantique, Méditerranée)</>, quand: "17/11" },
            { notion: <><b>Lire une carte</b> (vraie carte) + révision villes/mers</>, quand: "24/11" },
            { notion: <>Placer les <b>villes de France</b> (+ bonus : les mers) — <b>évaluation</b></>, quand: "1/12", eval: true },
          ]} />
        </div>
        <div style={{ marginBottom: "3mm" }}>
          <Bloc titre="Autour du monde" sousTitre="fil géographique du lundi — le pays du jour" color={QLM} items={[
            { notion: <>L'<b>Égypte</b> · le <b>Maroc</b> · le <b>Sénégal</b> : situer sur le planisphère, un repère par pays (drapeau, monument, mot)</>, quand: "les lundis" },
          ]} />
        </div>

        {/* LANGUE VIVANTE + EPS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5mm", marginBottom: "3mm" }}>
          <Bloc titre="Anglais" sousTitre="le lundi — séquence « Winter » (The Mitten)" color={ANG} items={[
            { notion: <><b>Winter story « The Mitten »</b> : écoute de l'album, structures simples, jeux, corpus de mots (hiver, animaux)</>, quand: "les lundis" },
            { notion: <>À venir : <b>expérimentations du mémoire</b> (appropriation du français par l'anglais, surtout CE2) — activité CE1 distincte prévue</>, quand: "fin P2 →" },
          ]} />
          <Bloc titre="EPS" sousTitre="jeux collectifs" color={EPS} items={[
            { notion: <><b>Jeux collectifs</b> : 2 ateliers 6 contre 6 (ballon), règles, coopération</>, quand: "23/11" },
            { notion: <>Jeux sans ballon en repli : <b>l'épervier</b>, <b>ballon prisonnier</b></>, quand: "24-30/11" },
            { notion: <>Fiche terrain (schéma, sécurité active/passive/affective) à chaque séance</>, quand: "chaque séance" },
          ]} />
        </div>

        {/* EMC + Évaluations */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5mm", marginBottom: "3mm" }}>
          <Bloc titre="EMC" color={EMC} items={[
            { notion: <>Le <b>maire</b> et la <b>mairie</b> : découvrir la commune, le rôle des élus</>, quand: "3/11" },
            { notion: <>En lien avec « la fusée » du comportement : les règles de la classe</>, quand: "fil rouge" },
          ]} />
          <Bloc titre="Évaluations de la période" sousTitre="libres / à la demande (au fond de la classe)" color="#334155" items={[
            { notion: <>Français : types + formes de phrases ★ · adjectif (à suivre)</>, quand: "17/11" },
            { notion: <>Maths : nombres en lettres ★ · dénombrer une collection ★</>, quand: "9 & 17/11" },
            { notion: <>Géographie : placer les villes de France ★</>, quand: "1/12" },
            { notion: <>Grille de compétences LSU remplie par l'enseignant (NA/PA/A/D)</>, quand: "S1" },
          ]} />
        </div>

        {/* Note de bas de progression */}
        <div style={{ border: "1.5px dashed #94a3b8", borderRadius: "2.5mm", padding: "2mm 3mm", background: "#f8fafc", fontFamily: CONSIGNE_FONT, fontSize: "9.5px", color: "#475569", lineHeight: 1.5 }}>
          <b>Organisation.</b> Service à mi-temps : je ne prépare que le <b>lundi</b> et le <b>mardi</b> ; les volumes (français 5 h, maths 2 h 15) se lisent <b>sur les deux jours réunis</b>. En maths, je prends la part <b>Nombres &amp; Géométrie</b> (le calcul revient à mon binôme). Double niveau en <b>tandems</b> : pendant la leçon guidée d'un niveau, l'autre est en autonomie. Les <b>évaluations</b> restent <b>libres</b> : l'élève la fait quand il se sent prêt ; les autres prennent une feuille d'entraînement. Chaque notion suit le même trio : <b>diaporama de découverte → leçon à coller → fiches différenciées CE1/CE2</b>, illustré de vraies images.
        </div>
      </Page>
    </div>
  );
}

/**
 * Ressources pédagogiques CE1-CE2 — annuaire de sources fiables.
 * --------------------------------------------------------------
 * On tape un mot-clé (une notion) et on lance la recherche sur une source de
 * confiance : la source ouvre ses séances / vidéos / fiches toutes faites.
 * On passe par une recherche ciblée (`site:` quand le domaine est connu) pour
 * éviter les liens morts : la source reste stable, la requête s'adapte.
 *
 * Donnée 100 % pédagogique (aucune donnée élève).
 */
export interface Ressource {
  nom: string;
  /** Domaine pour restreindre la recherche (site:). Vide → recherche web simple. */
  domaine?: string;
  /** Termes ajoutés à la requête pour cadrer (niveau, type…). */
  cadre?: string;
  description: string;
  matieres: string[]; // "français","maths","qlm","anglais","eps","emc","arts","poésie","transversal"
  type: "séances" | "vidéos" | "fiches" | "officiel" | "outil" | "jeu";
  /** "parents" → ressource à proposer AUX FAMILLES (sous-rubrique dédiée). */
  public?: "parents";
}

export const RESSOURCES: Ressource[] = [
  { nom: "Éduscol", domaine: "eduscol.education.fr", cadre: "cycle 2", type: "officiel",
    description: "Programmes, attendus de fin d'année et ressources officielles du ministère.",
    matieres: ["transversal", "français", "maths", "qlm", "emc", "eps", "anglais", "arts"] },
  { nom: "Éduscol — Livrets d'accompagnement 2025 & attendus", domaine: "eduscol.education.gouv.fr", cadre: "livret accompagnement programme cycle 2 CE1 CE2 attendus de fin d'année", type: "officiel",
    description: "Livrets d'accompagnement des programmes 2025 (maths & français, par niveau) : séquences et SCHÉMAS officiels libres de reprise, + repères annuels et attendus de fin d'année CE1-CE2. Les livrets maths sont déjà archivés dans le dépôt (reference/eduscol-maths-2025/).",
    matieres: ["français", "maths", "transversal"] },
  { nom: "Réseau Canopé", domaine: "reseau-canope.fr", cadre: "cycle 2 CE1 CE2", type: "séances",
    description: "Séances, dossiers et ressources créées par l'Éducation nationale.",
    matieres: ["transversal", "français", "maths", "qlm", "emc", "arts"] },
  { nom: "Les Fondamentaux (Canopé)", domaine: "lesfondamentaux.reseau-canope.fr", cadre: "", type: "vidéos",
    description: "Films d'animation courts pour expliquer une notion (français, maths, sciences, EMC).",
    matieres: ["français", "maths", "qlm", "emc"] },
  { nom: "Lumni Enseignants", domaine: "enseignants.lumni.fr", cadre: "cycle 2", type: "vidéos",
    description: "Vidéos et séquences prêtes à l'emploi, toutes matières.",
    matieres: ["transversal", "français", "maths", "qlm", "emc", "anglais", "arts"] },
  { nom: "M@ths en-vie", domaine: "mathsenvie.fr", cadre: "CE1 CE2", type: "séances",
    description: "Résolution de problèmes à partir de photos du quotidien.",
    matieres: ["maths"] },
  { nom: "Calcul@TICE", domaine: "calculatice.ac-lille.fr", cadre: "", type: "outil",
    description: "Exercices interactifs de calcul mental, par niveau.",
    matieres: ["maths"] },
  { nom: "La main à la pâte", domaine: "fondation-lamap.org", cadre: "cycle 2", type: "séances",
    description: "Séquences et activités de sciences clés en main (démarche d'investigation), Fondation La main à la pâte.",
    matieres: ["qlm"] },
  { nom: "Billes de Sciences", domaine: "youtube.com", cadre: "Billes de Sciences", type: "vidéos",
    description: "Chaîne vidéo de La main à la pâte : notions de sciences expliquées simplement (à projeter).",
    matieres: ["qlm"] },
  { nom: "EPS 42 (DSDEN Loire)", cadre: "EPS 42 cycle 2", type: "séances",
    description: "Situations et modules d'EPS 1er degré (athlétisme, jeux, etc.).",
    matieres: ["eps"] },
  { nom: "La Classe de Mallory", domaine: "laclassedemallory.net", cadre: "CE1 CE2", type: "fiches",
    description: "Séances et fiches clés en main pour le cycle 2.",
    matieres: ["transversal", "français", "maths", "qlm", "emc"] },
  { nom: "Lutin Bazar", domaine: "lutinbazar.fr", cadre: "CE1 CE2", type: "fiches",
    description: "Français, questionner le monde, rituels — beaucoup de CE1-CE2.",
    matieres: ["français", "qlm", "emc"] },
  { nom: "Bout de Gomme", domaine: "boutdegomme.fr", cadre: "CE1 CE2", type: "fiches",
    description: "Fiches, affichages et exercices illustrés pour le cycle 2.",
    matieres: ["français", "maths", "qlm"] },
  { nom: "Charivari à l'école", domaine: "charivarialecole.fr", cadre: "CE1 CE2", type: "fiches",
    description: "Idées, rituels et fiches pratiques de classe.",
    matieres: ["transversal", "français", "maths", "emc"] },
  { nom: "Pass-Education", domaine: "pass-education.fr", cadre: "CE1 CE2 cycle 2", type: "fiches",
    description: "Leçons, exercices et évaluations à imprimer (PDF). ⚠ Leçons souvent gratuites, mais beaucoup d'ÉVALUATIONS sont payantes (abonnement).",
    matieres: ["transversal", "français", "maths", "qlm", "emc"] },
  { nom: "La Classe Bleue", domaine: "laclassebleue.fr", cadre: "CE1 CE2", type: "fiches",
    description: "Leçons, exercices ET évaluations à imprimer, GRATUITS, pour le cycle 2 (dont les maths).",
    matieres: ["français", "maths", "qlm"] },
  { nom: "MiCetF", domaine: "micetf.fr", cadre: "cycle 2-3", type: "outil",
    description: "Outils et générateurs GRATUITS (opérations, nombres, étiquettes, bons points…) pour fabriquer ses propres exercices et évaluations de maths.",
    matieres: ["maths", "français"] },
  { nom: "CALCUL@TICE", domaine: "calculatice.ac-lille.fr", cadre: "cycle 2-3", type: "outil",
    description: "Jeux et exercices de calcul mental en ligne, GRATUITS (Académie de Lille) — pour entraîner et évaluer le calcul.",
    matieres: ["maths"] },
  { nom: "Edumoov (LSU & suivi)", domaine: "edumoov.com", cadre: "", type: "outil",
    description: "Fiches de suivi, évaluation par compétences (radar/« toile d'araignée ») et génération du LSU (Livret Scolaire Unique).",
    matieres: ["transversal"] },
  { nom: "Poésies cycle 2", cadre: "poésie CE1 CE2 à imprimer", type: "fiches",
    description: "Recueils de poésies à imprimer, illustrer et réciter (CE1-CE2).",
    matieres: ["poésie", "français"] },
  { nom: "Turbo PE", domaine: "turbope.fr", cadre: "CE1 CE2 cycle 2-3", type: "fiches",
    description: "Banque de fiches d'exercices classées par niveau et par difficulté, avec correction (français, maths, questionner le monde).",
    matieres: ["transversal", "français", "maths", "qlm"] },
  { nom: "Les fichiers des profs", cadre: "fiches exercices à imprimer primaire", type: "fiches",
    description: "Fiches et exercices à imprimer, toutes matières (plein d'exercices). ⚠ Lien à confirmer : recherche par nom en attendant l'URL exacte.",
    matieres: ["transversal", "français", "maths", "qlm"] },
  { nom: "Maître Lucas", domaine: "maitrelucas.fr", cadre: "CP CE1 CE2", type: "vidéos",
    description: "Vidéos de leçons très claires + cartes mentales et fiches GRATUITES (grammaire, conjugaison, maths) pour le cycle 2. Bibliothèque vidéo complète.",
    matieres: ["français", "maths", "transversal"] },

  /* --- Jeux de société de la classe (ateliers maths / autonomie) --- */
  { nom: "Flip 7 (jeu de société)", cadre: "Flip 7 règle du jeu", type: "jeu",
    description: "Jeu de cartes rapide « stop ou encore » : on additionne les cartes tirées sans repiocher deux fois le même nombre (sinon on perd tout). Super pour le calcul mental (additions) et la prise de décision. En atelier maths ou en autonomie.",
    matieres: ["maths"] },
  { nom: "Trix (jeu de société)", cadre: "jeu Trix triominos calcul règle", type: "jeu",
    description: "Jeu de tuiles façon triominos, mais avec des calculs : on pose une tuile en faisant correspondre les résultats. Travaille le calcul (additions / multiplications) et la logique.",
    matieres: ["maths"] },
  { nom: "Shut the Box — « Fermez la boîte »", cadre: "Shut the Box règle du jeu calcul", type: "jeu",
    description: "Jeu de dés classique : on rabat les clapets de 1 à 9 en décomposant la somme des dés. Idéal pour les additions, les compléments et les décompositions de nombres. Parfait en atelier calcul mental.",
    matieres: ["maths"] },

  /* --- Sous-rubrique « Pour les parents » (travail à la maison) --- */
  { nom: "Cartable Fantastique", domaine: "cartablefantastique.fr", cadre: "", type: "outil", public: "parents",
    description: "Exercices EN LIGNE gratuits (français surtout), accessibles — pensés aussi pour les enfants dys. À faire à la maison, classés par niveau de couleur.",
    matieres: ["parents", "français"] },
  { nom: "Logiciel éducatif", domaine: "logicieleducatif.fr", cadre: "CE1 CE2", type: "outil", public: "parents",
    description: "Jeux et exercices en ligne gratuits (maths, français, logique) — parfait pour réviser à la maison en s'amusant.",
    matieres: ["parents", "maths", "français"] },
  { nom: "Maître Lucas (à la maison)", domaine: "maitrelucas.fr", cadre: "bibliothèque vidéo", type: "vidéos", public: "parents",
    description: "Les mêmes vidéos de leçons, à revoir en famille le soir pour consolider (l'adjectif, les tables, etc.).",
    matieres: ["parents", "français", "maths"] },
];

export const MATIERES_RESSOURCE: { id: string; label: string }[] = [
  { id: "transversal", label: "Tout" },
  { id: "français", label: "Français" },
  { id: "maths", label: "Maths" },
  { id: "qlm", label: "Quest. le monde" },
  { id: "anglais", label: "Anglais" },
  { id: "eps", label: "EPS" },
  { id: "emc", label: "EMC" },
  { id: "poésie", label: "Poésie" },
  { id: "arts", label: "Arts" },
];

/** Construit l'URL de recherche pour une ressource et un mot-clé. */
export function ressourceUrl(r: Ressource, motCle: string): string {
  const parts = [motCle.trim(), r.cadre?.trim() || ""].filter(Boolean);
  if (r.domaine) parts.push(`site:${r.domaine}`);
  const q = parts.join(" ").trim() || (r.domaine ? `site:${r.domaine}` : r.nom);
  return `https://duckduckgo.com/?q=${encodeURIComponent(q)}`;
}

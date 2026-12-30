/**
 * Modèles de données du Cahier Journal
 * ------------------------------------
 * Toutes les structures TypeScript utilisées par l'application.
 * Ces données vivent UNIQUEMENT dans IndexedDB (navigateur local).
 * Rien n'est envoyé sur un serveur.
 */

/** Version du schéma de données — sert aux migrations lors des imports. */
export const SCHEMA_VERSION = 1;

/** Un niveau concerné par une activité. Extensible (groupes personnalisés). */
export type NiveauId = string; // ex : "CE1", "CE2", "classe", ou id de groupe perso

/** Étape du déroulement d'une séance (modifiable, facultative). */
export interface Step {
  id: string;
  label: string;
  note?: string;
}

/** Événement exceptionnel de la journée. */
export interface DayEvent {
  id: string;
  type:
    | "sortie"
    | "intervenant"
    | "remplacement"
    | "reunion"
    | "particulier"
    | "autre";
  note: string;
}

/**
 * Une activité concrète à l'intérieur d'un créneau.
 * Un créneau peut contenir 1 activité (commune) ou 2 (CE1 / CE2) pour le
 * double niveau — voir Slot.activities.
 */
export interface Activity {
  id: string;
  /** Niveaux concernés : ex ["classe"], ["CE1"], ["CE2"], ["CE1","CE2"]. */
  niveaux: NiveauId[];
  /** Intitulé court, ex : « Lecture — Comprendre un texte documentaire ». */
  title: string;

  objectif: string;
  competence: string;
  competenceRef: string;

  /** Programmation / progression. */
  progPeriode: string;
  progDomaine: string;
  progSequence: string;
  progSeance: string;
  progRef: string;

  /** Modalités (cases multiples possibles). */
  organisation: string[];
  roleEnseignant: string[];

  /** Déroulement en étapes, entièrement modifiable. */
  deroulement: Step[];

  materiel: string;

  /** Lien vidéo (YouTube…) explicatif de la notion, court et adapté aux élèves. */
  video?: string;

  /** Différenciation. */
  differenciation: string;
  depassement: string;

  /** Correction / attendus de l'activité (réponses, production attendue). */
  correction: string;

  /**
   * Erreurs fréquentes que les élèves peuvent rencontrer + remédiation rapide
   * (comment débloquer un élève qui dit « je n'y arrive pas »). Anticipé AVANT
   * la séance (à ne pas confondre avec le bilan, rempli après).
   */
  obstacles?: string;

  /**
   * Coin méthode / leviers didactiques POUR LE MAÎTRE : comment expliquer
   * simplement, les techniques concrètes et les analogies à donner sur le moment
   * (ex. multiplication → « on fait des paquets égaux »). Pensé pour prendre les
   * élèves en difficulté au fond de la classe et débloquer vite. Anticipé AVANT.
   */
  leviers?: string;

  /** Suivi après la séance. */
  bilan: string;
  aReprendre: string;
  devoirs: string;
  notesProchaine: string;

  /**
   * Clés des supports « fournis » (générés) que l'enseignant a masqués dans
   * « Documents à imprimer » (ex. pour mettre ses propres fiches à la place).
   * Masquer n'efface rien d'autre : la séance et les autres documents restent.
   */
  supportsMasques?: string[];
}

/** Un créneau horaire de la journée. Contient une ou plusieurs activités. */
export interface Slot {
  id: string;
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  disciplineId: string; // référence Discipline.id
  /**
   * 1 activité = créneau commun ; 2+ = organisation double niveau
   * (ex : CE1 avec l'enseignant / CE2 en autonomie).
   */
  activities: Activity[];
}

/**
 * Un rappel / rendez-vous du jour J : visite du tuteur, réunion, exercice de
 * sécurité (incendie, PPMS), rendez-vous parents… S'affiche en BANNIÈRE tout en
 * haut de la journée, AVANT les rituels, pour ne rien oublier le matin.
 * Contenu administratif (pas de donnée élève nominative dans le champ synchronisé).
 */
export interface DayRappel {
  id: string;
  /** Heure précise si connue ("HH:MM"), sinon rappel « dans la journée ». */
  heure?: string;
  texte: string;
  /** Pilote l'icône et la couleur : rendez-vous, sécurité, réunion, autre. */
  type?: "rdv" | "securite" | "reunion" | "autre";
}

/** Informations générales d'une journée. */
export interface DayInfo {
  effectifPrevu: number | null;
  presents: number | null;
  absents: number | null;
  absentsNames: string;
  /** Identifiants des élèves marqués absents lors de l'appel (100 % local). */
  absentIds?: string[];
  /** Devoirs à donner pour la prochaine fois (affiché en fin de journée). */
  devoirs?: string;
  /** Rappels / rendez-vous du jour J (bannière en haut, avant les rituels). */
  rappels?: DayRappel[];
  events: DayEvent[];
}

/** Une journée complète du cahier journal. Clé = date ISO (AAAA-MM-JJ). */
export interface Day {
  date: string; // "AAAA-MM-JJ"  (clé primaire)
  info: DayInfo;
  slots: Slot[];
  createdAt: number;
  updatedAt: number;
}

/** Une discipline paramétrable, avec sa couleur. */
export interface Discipline {
  id: string;
  label: string;
  /** Clé de couleur (voir DISCIPLINE_COLORS). */
  color: DisciplineColorKey;
  order: number;
}

export type DisciplineColorKey =
  | "blue"
  | "green"
  | "orange"
  | "purple"
  | "yellow"
  | "red"
  | "pink"
  | "teal"
  | "gray";

/** Une période de l'année scolaire. */
export interface Period {
  id: string;
  number: number;
  name: string;
  start: string; // "AAAA-MM-JJ"
  end: string; // "AAAA-MM-JJ"
}

/** Un niveau / groupe déclaré dans les paramètres. */
export interface NiveauDef {
  id: NiveauId;
  label: string;
  /** true pour "classe entière" (groupe commun). */
  isGroupeClasse?: boolean;
}

/**
 * Un élève de la classe (pour l'appel et les listes). Donnée strictement
 * LOCALE : jamais synchronisée ni publiée (retirée par sanitizeForPublic).
 */
export interface Student {
  id: string;
  prenom: string;
  nom: string;
  niveau: "CE1" | "CE2";
  /**
   * Besoins particuliers / adaptations (PAP, PPRE, trouble…). DONNÉE SENSIBLE :
   * strictement locale, jamais synchronisée ni publiée (comme tout le roster).
   */
  besoins?: string;
}

/** Profil enseignant + réglages généraux. */
export interface Settings {
  key: "app"; // clé fixe
  schemaVersion: number;

  profile: {
    prenom: string;
    nom: string;
    ecole: string;
    classe: string;
    annee: string; // ex : "2026-2027"
  };
  classe: {
    effectif: number | null;
    eleves: string[];
    /** Liste nominative structurée (prénom, nom, niveau) pour l'appel. Local. */
    roster?: Student[];
  };
  niveaux: NiveauDef[];
  disciplines: Discipline[];
  periods: Period[];

  theme: "light" | "dark" | "auto";
  /** Jours travaillés (0=dimanche … 6=samedi). */
  joursTravailles: number[];
  /** true une fois les séquences-plan semées dans la Bibliothèque (une seule fois). */
  seqPlanSeeded?: boolean;
}

/** Un modèle réutilisable (séance ou journée). */
export interface Template {
  id: string;
  kind: "seance" | "journee";
  name: string;
  /** Pour "seance" : Activity partielle. Pour "journee" : Slot[]. */
  data: unknown;
  createdAt: number;
}

/**
 * Documents de planification annuelle (Programmations / Progressions).
 * Ce sont des documents PÉDAGOGIQUES : ils ne contiennent aucune donnée
 * élève et peuvent donc être synchronisés sans risque de confidentialité.
 */
export type PlanKind = "programmation" | "progression";

/**
 * Un document de planification par discipline (CE1 et CE2 réunis).
 * Le contenu est libre : une carte de zones de texte, éditables directement.
 *
 * Clés de `zones` :
 *   - Programmation (vue annuelle)  : "annuel:CE1", "annuel:CE2"
 *   - Progression (par période)     : "<periodId>:CE1", "<periodId>:CE2"
 */
export interface Plan {
  /** id déterministe : `${kind}:${disciplineId}`. */
  id: string;
  kind: PlanKind;
  disciplineId: string;
  zones: Record<string, string>;
  updatedAt: number;
}

/**
 * Séquence réutilisable (Bibliothèque). Regroupe des séances (Activity) que
 * l'on peut ensuite POSER sur un jour ou INTÉGRER dans une progression.
 * Contenu 100 % pédagogique (aucune donnée élève).
 */
export interface Sequence {
  id: string;
  title: string;
  disciplineId: string;
  niveaux: NiveauId[];
  objectif: string;
  seances: Activity[];
  updatedAt: number;
}

/**
 * Rituel rangé par période, affichable en grand au tableau (écriture PE).
 * Pédagogique (aucune donnée élève).
 */
export interface Ritual {
  id: string;
  periodNumber: number;
  title: string;
  content: string;
  order: number;
  updatedAt: number;
}

/**
 * Document (PDF / image) rattaché à une séance ou à une journée, à imprimer.
 * 100 % local (IndexedDB), jamais synchronisé ni publié.
 */
export interface AttachmentMeta {
  id: string;
  /** "activity:<id>" ou "day:<AAAA-MM-JJ>". */
  refId: string;
  name: string;
  mime: string;
  size: number;
  createdAt: number;
}
export interface Attachment extends AttachmentMeta {
  /** Contenu du fichier encodé en data URL (base64). */
  data: string;
}

/**
 * Rappel « Réunion / Administratif » : un événement daté (papier à donner,
 * réunion, tâche à ne pas oublier). S'affiche dans l'EDT du jour concerné,
 * en dehors des heures de classe (sauf si une heure précise est donnée).
 * Contenu administratif : local, non publié (peut viser un élève).
 */
export interface Reminder {
  id: string;
  date: string; // "AAAA-MM-JJ"
  time?: string; // "HH:MM" (facultatif : sinon « hors classe »)
  text: string;
  kind: "reunion" | "papier" | "tache" | "autre";
  done: boolean;
  createdAt: number;
  updatedAt: number;
}

/**
 * Suivi d'un élève (« Info élèves ») : un profil libre + des observations datées
 * accumulées à chaque correction, pour préparer le LSU. DONNÉE SENSIBLE sur un
 * mineur : strictement LOCALE, jamais synchronisée ni publiée.
 */
export interface StudentNoteEntry {
  id: string;
  date: string; // "AAAA-MM-JJ"
  discipline?: string; // id de discipline (facultatif)
  text: string; // observation (dictée vocale possible) : +, −, pistes…
  createdAt: number;
}
export interface StudentNote {
  /** Clé = id de l'élève (Student.id). */
  studentId: string;
  /** Synthèse / profil libre, réutilisable pour le LSU. */
  synthese: string;
  entries: StudentNoteEntry[];
  /** Suivi des compétences (grille LSU) : "<semestre>·<idCompétence>" → niveau
   *  atteint ("na" | "pa" | "a" | "d"). DONNÉE SENSIBLE, strictement locale. */
  competences?: Record<string, string>;
  /** Appréciation LSU par semestre : "S1" | "S2" → texte de l'appréciation
   *  (à coller dans le LSU). DONNÉE SENSIBLE, strictement locale. */
  appreciations?: Record<string, string>;
  updatedAt: number;
}

/** Structure d'un fichier de sauvegarde exporté. */
export interface BackupFile {
  app: "cahier-journal";
  schemaVersion: number;
  exportedAt: string;
  settings: Settings;
  days: Day[];
  templates: Template[];
  /** Programmations & progressions (facultatif pour compat. ascendante). */
  plans?: Plan[];
  /** Bibliothèque de séquences (facultatif). */
  sequences?: Sequence[];
  /** Rituels par période (facultatif). */
  rituals?: Ritual[];
  /**
   * Suivi des élèves (Info élèves). DONNÉE SENSIBLE : présente uniquement dans
   * les sauvegardes locales personnelles ; retirée par sanitizeForPublic.
   */
  studentNotes?: StudentNote[];
}

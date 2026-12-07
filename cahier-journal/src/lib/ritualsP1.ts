/**
 * Rituels du matin — CE1/CE2 — Période 1
 * --------------------------------------
 * Jeu de données pédagogique complet (rentrée mardi 1er sept. 2026 →
 * vendredi 16 oct. 2026). Lundis et mardis uniquement. `n` = numéro du
 * jour d'école, calculé sur une semaine de 4 jours (lun, mar, jeu, ven).
 *
 * 100 % pédagogique : aucune donnée élève. Chaque jour comporte plusieurs
 * modules (date & météo, nombre du jour, calcul mental, phrase du jour,
 * problème, découverte), chacun différencié CE1 / CE2.
 */

/** Une paire [question, réponse]. */
export type QA = string[];

export interface DtModule { ce1: QA[]; ce2: QA[]; note?: string; }
/** Nombre du jour : un nombre « au hasard » par niveau (plus le numéro du
 *  jour d'école). CE1 : nombres à deux chiffres. CE2 (P1) : jusqu'à 100. */
export interface NbModule { nce1: number; nce2: number; ce1: QA[]; ce2: QA[]; note?: string; }
export interface CmModule { t: string; but: string; ce1: QA[]; ce2: QA[]; tech?: string; }
export interface PhModule { t: string; f: string; ce1: QA[]; ce2: QA[]; }
export interface PbModule { t: string; aide: string; rep: string; ce1: QA[]; ce2: QA[]; }
export interface BoModule { t: string; ico?: string; txt: string; ce1: QA[]; ce2: QA[]; }

/** Mini-quiz « Quelle opération ? » (compréhension + vocabulaire). */
export interface QuizItem { enonce: string; op: "addition" | "soustraction" | "multiplication"; indice: string; rep: string; }
export interface RitualDay {
  n: number;
  j: string;
  d: string;
  c: string;
  phase: string;
  /** Date ISO (AAAA-MM-JJ) pour ouvrir le rituel du jour (facultatif). */
  date?: string;
  dt: DtModule;
  nb: NbModule;
  cm: CmModule;
  ph: PhModule;
  pb: PbModule | null;
  bo: BoModule | null;
  /** Mini-quiz optionnel (ex. P2 : trouver l'opération + vocabulaire). */
  quiz?: QuizItem[];
}

/** Petits scripts « ce que je peux dire » (rédigés à la première personne). */
export const SCRIPTS: Record<string, string> = {
 dt:"On commence comme chaque matin par la date. Qui peut venir la lire sur l'affichage ? … Très bien. Maintenant, tout le monde écrit la date sur l'ardoise, puis on montre.",
 nb:"Voici le nombre du jour de chaque niveau. On le lit à voix haute, puis on le décompose : combien de dizaines ? combien d'unités ? Ensuite, chacun répond aux questions sur son ardoise, et on corrige ensemble.",
 cm:"Sortez votre ardoise. Je vais vous donner un calcul, vous avez quelques secondes pour chercher dans votre tête. Quand je dis « Montrez ! », vous levez tous votre ardoise en même temps.",
 ph:"Voici la phrase du jour. On la lit d'abord tous ensemble dans notre tête, puis un élève la lit à voix haute. Ensuite, je pose mes questions : CE1, vous répondez aux questions jaunes, CE2 aux questions bleues.",
 pb:"Je lis le problème une première fois. Vous écoutez, vous ne touchez à rien. Je le relis. Maintenant, racontez-moi l'histoire avec vos mots. Qu'est-ce qu'on cherche ?",
 bo:"On termine par un petit temps de découverte. On écoute, on lève la main pour répondre."
};

export const JOURS: RitualDay[] = [
{n:1,j:"Mardi",d:"mardi 1er septembre 2026",c:"01/09/2026",phase:"Installer les rituels",
 dt:{ce1:[["Quel jour de la semaine sommes-nous ?","mardi"],["Dans quel mois sommes-nous ?","septembre"],["Quelle est l'année ?","2026"]],
     ce2:[["Écris la date complète sur ton ardoise.","mardi 1er septembre 2026"],["Écris la même date en chiffres.","01/09/2026"],["Quel jour serons-nous demain ?","mercredi (pas d'école)"]],
     note:"Premier jour : on installe surtout l'affichage et le geste. On prend le temps de montrer où sont les étiquettes du jour, du mois et de l'année."},
 nb:{nce1:24,nce2:63,
     ce1:[["Combien de dizaines et combien d'unités dans 24 ?","2 dizaines et 4 unités"],["Décompose : 24 = … + …","20 + 4"],["Écris 24 en lettres.","vingt-quatre"],["Quel nombre vient juste avant 24 ? juste après ?","23 et 25"]],
     ce2:[["Écris 63 en lettres.","soixante-trois"],["Décompose 63 en dizaines et unités.","6 d + 3 u (60 + 3)"],["Encadre 63 entre deux dizaines.","60 < 63 < 70"],["Ajoute 10 à 63, puis retire 10.","73 et 53"]],
     note:"Nombres pris au hasard (on ne compte plus les jours d'école). CE1 : nombres à deux chiffres ; CE2 : jusqu'à 100 en période 1, on montera jusqu'à 1 000 ensuite."},
 cm:{t:"Le nombre juste après",but:"Installer le geste « je cherche → j'écris → je montre ».",
     ce1:[["Après 5 ?","6"],["Après 9 ?","10"],["Après 12 ?","13"],["Après 7 ?","8"],["Après 15 ?","16"],["Après 19 ?","20"]],
     ce2:[["Après 29 ?","30"],["Après 49 ?","50"],["Après 60 ?","61"],["Après 79 ?","80"],["Après 99 ?","100"],["Après 108 ?","109"]]},
 ph:{t:"La rentrée commence aujourd'hui.",f:"Découvrir le rituel : une phrase commence par une majuscule et se termine par un point.",
     ce1:[["Combien y a-t-il de mots ?","4 mots"],["Montre la majuscule.","le L de « La »"],["Montre le point.","à la fin, après « aujourd'hui »"],["Copie la phrase sur ton ardoise.","copie exacte, majuscule et point compris"]],
     ce2:[["Combien y a-t-il de phrases ? Combien de mots ?","1 phrase, 4 mots"],["Quel est le verbe ?","commence"],["Quel est le mot qui dit quand ?","aujourd'hui"],["Copie la phrase sans aucune erreur.","—"]]},
 pb:{t:"Dans la classe, il y a 13 CE1 et 10 CE2.",rep:"Il y a 23 élèves dans la classe (13 + 10). Il y a 3 CE1 de plus que de CE2.",aide:"Faire reformuler l'histoire, puis dessiner deux paquets de jetons au tableau.",
     ce1:[["Combien y a-t-il d'élèves en tout ?","23 élèves (13 + 10)"]],
     ce2:[["Combien y a-t-il d'élèves en tout ?","23 élèves"],["Combien y a-t-il de CE1 de plus que de CE2 ?","3 de plus (13 − 10)"]]},
 bo:null},

{n:4,j:"Lundi",d:"lundi 7 septembre 2026",c:"07/09/2026",phase:"Installer les rituels",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Quel jour était-ce hier ?","dimanche"],["Quel jour serons-nous demain ?","mardi"]],
     ce2:[["Écris la date complète.","lundi 7 septembre 2026"],["Écris-la en chiffres.","07/09/2026"],["Quel jour étions-nous avant-hier ?","samedi"]],
     note:"Le lundi, « hier » n'est pas un jour d'école : c'est l'occasion de nommer le week-end."},
 nb:{nce1:32,nce2:78,
     ce1:[["Combien de dizaines et combien d'unités dans 32 ?","3 dizaines et 2 unités"],["Décompose : 32 = … + …","30 + 2"],["Écris 32 en lettres.","trente-deux"],["Quel nombre vient juste avant 32 ? juste après ?","31 et 33"]],
     ce2:[["Écris 78 en lettres.","soixante-dix-huit"],["Décompose 78 en dizaines et unités.","7 d + 8 u (70 + 8)"],["Encadre 78 entre deux dizaines.","70 < 78 < 80"],["Ajoute 10 à 78, puis retire 10.","88 et 68"]]},
 cm:{t:"Les doubles",but:"Mémoriser les doubles : c'est le socle de tout le calcul mental de l'année.",
     ce1:[["Double de 1","2"],["Double de 2","4"],["Double de 5","10"],["Double de 3","6"],["Double de 4","8"],["Double de 10","20"]],
     ce2:[["Double de 6","12"],["Double de 8","16"],["Double de 7","14"],["Double de 9","18"],["Double de 15","30"],["Double de 20","40"],["Double de 25","50"]]},
 ph:{t:"Léa range son cartable.",f:"Trouver le verbe : le mot qui dit ce que l'on fait.",
     ce1:[["Combien de mots ?","4 mots"],["Que fait Léa ? C'est le verbe.","range"],["Qui range le cartable ?","Léa"],["Copie la phrase sur ton ardoise.","—"]],
     ce2:[["Quel est le verbe ?","range"],["Quel est le sujet ?","Léa"],["Recopie le nom et son déterminant.","son cartable"],["Réécris la phrase avec « Tom et Léa ». Qu'est-ce qui change ?","Tom et Léa rangent leur cartable. — le verbe prend -nt"]]},
 pb:{t:"Léa a 24 images. Tom a 42 images.",rep:"Tom a le plus d'images : 42 > 24. Il en a 18 de plus (42 − 24).",aide:"Comparer les nombres (chapitre du jour) : on compare d'abord les dizaines.",
     ce1:[["Qui a le plus d'images ?","Tom (42 > 24)"],["Écris la comparaison avec le bon signe.","24 < 42"]],
     ce2:[["Range 24, 42 et 240 du plus petit au plus grand.","24 < 42 < 240"],["Combien Tom a-t-il d'images de plus que Léa ?","18 de plus (42 − 24)"]]},
 bo:null},

{n:5,j:"Mardi",d:"mardi 8 septembre 2026",c:"08/09/2026",phase:"Installer les rituels",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Quel jour sera-t-il demain ?","mercredi"],["Y a-t-il école demain ?","non"]],
     ce2:[["Écris la date en chiffres.","08/09/2026"],["Quel jour serons-nous après-demain ?","jeudi"],["Combien de jours reste-t-il avant samedi ?","4 jours"]]},
 nb:{nce1:45,nce2:56,
     ce1:[["Combien de dizaines et combien d'unités dans 45 ?","4 dizaines et 5 unités"],["Décompose : 45 = … + …","40 + 5"],["Écris 45 en lettres.","quarante-cinq"],["Quel nombre vient juste avant 45 ? juste après ?","44 et 46"]],
     ce2:[["Écris 56 en lettres.","cinquante-six"],["Décompose 56 en dizaines et unités.","5 d + 6 u (50 + 6)"],["Encadre 56 entre deux dizaines.","50 < 56 < 60"],["Ajoute 10 à 56, puis retire 10.","66 et 46"]]},
 cm:{t:"Les compléments à 10",but:"Automatiser les compléments à 10 (CE1) et à 100 (CE2).",
     ce1:[["8 pour aller à 10","2"],["6 + ? = 10","4"],["3 + ? = 10","7"],["9 + ? = 10","1"],["5 + ? = 10","5"],["7 + ? = 10","3"]],
     ce2:[["7 + ? = 10","3"],["4 + ? = 10","6"],["30 + ? = 100","70"],["60 + ? = 100","40"],["90 + ? = 100","10"],["25 + ? = 30","5"]]},
 ph:{t:"Le maître ouvre la porte de la classe.",f:"Repérer les noms et leurs déterminants.",
     ce1:[["Combien de mots ?","7 mots"],["Quel est le verbe ?","ouvre"],["Qui ouvre la porte ?","le maître"],["Trouve un nom dans la phrase.","maître, porte ou classe"]],
     ce2:[["Quel est le sujet ?","Le maître"],["Recopie les trois noms.","maître, porte, classe"],["Écris leurs déterminants.","le, la, la"],["Remplace « Le maître » par « La maîtresse ».","La maîtresse ouvre la porte de la classe."]]},
 pb:{t:"Dans notre classe, il y a 13 CE1 et 10 CE2.",rep:"Il y a 23 élèves dans la classe (13 + 10). Il y a 3 CE1 de plus que de CE2.",aide:"Faire reformuler l'histoire, puis dessiner deux paquets de jetons au tableau.",
     ce1:[["Combien y a-t-il d'élèves en tout ?","23 élèves (13 + 10)"]],
     ce2:[["Combien y a-t-il d'élèves en tout ?","23 élèves"],["Combien y a-t-il de CE1 de plus que de CE2 ?","3 de plus (13 − 10)"]]},
 bo:null},

{n:8,j:"Lundi",d:"lundi 14 septembre 2026",c:"14/09/2026",phase:"Installer les rituels",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Quel jour était-ce avant-hier ?","samedi"],["Dans quel mois sommes-nous ?","septembre"]],
     ce2:[["Écris la date en chiffres.","14/09/2026"],["Combien de jours se sont écoulés depuis la rentrée (1er septembre) ?","13 jours"],["Quel jour serons-nous le 15 ?","mardi"]]},
 nb:{nce1:27,nce2:91,
     ce1:[["Combien de dizaines et combien d'unités dans 27 ?","2 dizaines et 7 unités"],["Décompose : 27 = … + …","20 + 7"],["Écris 27 en lettres.","vingt-sept"],["Quel nombre vient juste avant 27 ? juste après ?","26 et 28"]],
     ce2:[["Écris 91 en lettres.","quatre-vingt-onze"],["Décompose 91 en dizaines et unités.","9 d + 1 u (90 + 1)"],["Encadre 91 entre deux dizaines.","90 < 91 < 100"],["Ajoute 10 à 91, puis retire 10.","101 et 81"]]},
 cm:{t:"Ajouter et retirer",but:"CE1 : ajouter/retirer 1 et 2. CE2 : ajouter/retirer 10 sans changer les unités.",
     ce1:[["6 + 2","8"],["9 + 1","10"],["7 − 1","6"],["10 − 2","8"],["12 + 2","14"],["15 − 1","14"]],
     ce2:[["24 + 10","34"],["37 + 10","47"],["50 − 10","40"],["68 − 10","58"],["95 + 10","105"],["100 − 10","90"]]},
 ph:{t:"Les élèves jouent dans la cour.",f:"Le pluriel : je vois les marques du pluriel.",
     ce1:[["Combien de mots ?","6 mots"],["Quel est le verbe ?","jouent"],["Y a-t-il un ou plusieurs élèves ? Comment le sais-tu ?","plusieurs : « Les » et le -s de « élèves »"],["Copie la phrase.","—"]],
     ce2:[["Quel est le sujet ?","Les élèves"],["Recopie les mots qui portent une marque du pluriel.","Les, élèves, jouent (-ent)"],["Mets la phrase au singulier.","L'élève joue dans la cour."],["Qu'est-ce qui a changé dans le verbe ?","jouent → joue"]]},
 pb:{t:"À la bibliothèque, il y a 46 livres. La maîtresse en apporte 8 de plus.",rep:"Il y a maintenant 54 livres (46 + 8).",aide:"On ajoute : y en a-t-il plus ou moins qu'avant ?",
     ce1:[["Combien de livres y a-t-il maintenant ?","54 livres (46 + 8)"]],
     ce2:[["Combien de livres en tout ?","54 livres"],["La classe en emprunte 19. Combien en reste-t-il ?","35 livres (54 − 19)"]]},
 bo:{t:"Le mot du jour — le matériel de la classe",ico:"i-bonus",
     txt:"la règle · le cahier · la trousse · le crayon · l'ardoise · la gomme",
     ce1:[["Range les trois premiers mots dans l'ordre alphabétique.","ardoise, cahier, crayon"],["Quel objet sert à effacer ?","la gomme"]],
     ce2:[["Range les six mots dans l'ordre alphabétique.","ardoise, cahier, crayon, gomme, règle, trousse"],["Trouve un mot de la même famille que « crayon ».","crayonner, un porte-crayons"]]}},

{n:9,j:"Mardi",d:"mardi 15 septembre 2026",c:"15/09/2026",phase:"Installer les rituels",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Hier, c'était…","lundi"],["Demain, ce sera…","mercredi"]],
     ce2:[["Écris la date en chiffres.","15/09/2026"],["Dans combien de jours serons-nous le 20 septembre ?","5 jours"],["Quel jour de la semaine sera le 20 septembre ?","dimanche"]]},
 nb:{nce1:53,nce2:47,
     ce1:[["Combien de dizaines et combien d'unités dans 53 ?","5 dizaines et 3 unités"],["Décompose : 53 = … + …","50 + 3"],["Écris 53 en lettres.","cinquante-trois"],["Quel nombre vient juste avant 53 ? juste après ?","52 et 54"]],
     ce2:[["Écris 47 en lettres.","quarante-sept"],["Décompose 47 en dizaines et unités.","4 d + 7 u (40 + 7)"],["Encadre 47 entre deux dizaines.","40 < 47 < 50"],["Ajoute 10 à 47, puis retire 10.","57 et 37"]]},
 cm:{t:"Petites sommes et dizaines entières",but:"CE1 : sommes inférieures à 10. CE2 : additionner des dizaines entières.",
     ce1:[["4 + 3","7"],["5 + 2","7"],["6 + 3","9"],["2 + 7","9"],["5 + 5","10"],["4 + 4","8"]],
     ce2:[["20 + 30","50"],["40 + 40","80"],["60 + 30","90"],["45 + 10","55"],["70 + 20","90"],["50 + 50","100"]]},
 ph:{t:"Un grand oiseau se pose sur le toit.",f:"L'adjectif : le mot qui décrit le nom.",
     ce1:[["Combien de mots ?","8 mots"],["Quel est le verbe ?","se pose"],["De qui parle-t-on ?","d'un oiseau"],["Comment est cet oiseau ?","grand"]],
     ce2:[["Quel est le sujet ?","Un grand oiseau"],["Quel mot décrit l'oiseau ?","grand — c'est un adjectif"],["Recopie le groupe nominal sujet.","Un grand oiseau"],["Mets la phrase au pluriel.","De grands oiseaux se posent sur le toit."]]},
 pb:{t:"Léa a 24 billes. Elle en gagne 8 pendant la récréation.",rep:"Léa a maintenant 32 billes (24 + 8).",aide:"Faire raconter l'histoire avant de calculer : est-ce qu'elle en a plus ou moins qu'avant ?",
     ce1:[["Combien de billes a-t-elle maintenant ?","32 billes (24 + 8)"]],
     ce2:[["Combien de billes a-t-elle maintenant ?","32 billes"],["Le soir, elle en donne 5 à Tom. Combien lui en reste-t-il ?","27 billes (32 − 5)"],["Combien d'étapes as-tu dû faire ?","2 étapes"]]},
 bo:null},

{n:12,j:"Lundi",d:"lundi 21 septembre 2026",c:"21/09/2026",phase:"Automatiser",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Dans quel mois ?","septembre"],["Demain, l'automne commence. Quelle saison quittons-nous ?","l'été"]],
     ce2:[["Écris la date en chiffres.","21/09/2026"],["Combien de jours compte le mois de septembre ?","30 jours"],["Combien de jours reste-t-il avant le 1er octobre ?","10 jours"]]},
 nb:{nce1:36,nce2:84,
     ce1:[["Combien de dizaines et combien d'unités dans 36 ?","3 dizaines et 6 unités"],["Décompose : 36 = … + …","30 + 6"],["Écris 36 en lettres.","trente-six"],["Quel nombre vient juste avant 36 ? juste après ?","35 et 37"]],
     ce2:[["Écris 84 en lettres.","quatre-vingt-quatre"],["Décompose 84 en dizaines et unités.","8 d + 4 u (80 + 4)"],["Encadre 84 entre deux dizaines.","80 < 84 < 90"],["Ajoute 10 à 84, puis retire 10.","94 et 74"]]},
 cm:{t:"Ajouter 10, ajouter 100",but:"CE1 : ajouter 10. CE2 : ajouter et retirer 10 et 100.",
     ce1:[["5 + 10","15"],["10 + 10","20"],["12 + 10","22"],["20 + 10","30"],["8 + 10","18"],["30 + 10","40"]],
     ce2:[["46 + 10","56"],["72 − 10","62"],["120 + 100","220"],["250 − 100","150"],["99 + 10","109"],["305 − 100","205"]]},
 ph:{t:"Nadia et Tom ramassent des feuilles rouges.",f:"Deux sujets : le verbe s'accorde au pluriel.",
     ce1:[["Combien de mots ?","7 mots"],["Quel est le verbe ?","ramassent"],["Qui ramasse les feuilles ?","Nadia et Tom"],["Combien de personnes ramassent ?","2"]],
     ce2:[["Quel est le sujet ?","Nadia et Tom"],["Pourquoi le verbe se termine-t-il par -ent ?","le sujet est au pluriel : deux personnes"],["Pourquoi « rouges » prend-il un -s ?","il s'accorde avec « feuilles », au pluriel"],["Réécris la phrase avec Nadia seulement.","Nadia ramasse des feuilles rouges."]]},
 pb:{t:"Sur le parking, il y a 38 voitures. 25 voitures arrivent.",rep:"Il y a 63 voitures en tout (38 + 25).",aide:"Additionner en passant la dizaine (38 + 2 → 40, puis 23).",
     ce1:[["Combien de voitures y a-t-il en tout ?","63 voitures (38 + 25)"]],
     ce2:[["Combien de voitures en tout ?","63 voitures"],["Puis 47 voitures repartent. Combien reste-t-il ?","16 voitures (63 − 47)"]]},
 bo:null},

{n:13,j:"Mardi",d:"mardi 22 septembre 2026",c:"22/09/2026",phase:"Automatiser",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Quelle saison commence aujourd'hui ?","l'automne"],["Hier, c'était…","lundi"]],
     ce2:[["Écris la date en chiffres.","22/09/2026"],["Cite les quatre saisons dans l'ordre à partir d'aujourd'hui.","automne, hiver, printemps, été"],["Quelle sera la date dans une semaine ?","mardi 29 septembre 2026"]]},
 nb:{nce1:48,nce2:69,
     ce1:[["Combien de dizaines et combien d'unités dans 48 ?","4 dizaines et 8 unités"],["Décompose : 48 = … + …","40 + 8"],["Écris 48 en lettres.","quarante-huit"],["Quel nombre vient juste avant 48 ? juste après ?","47 et 49"]],
     ce2:[["Écris 69 en lettres.","soixante-neuf"],["Décompose 69 en dizaines et unités.","6 d + 9 u (60 + 9)"],["Encadre 69 entre deux dizaines.","60 < 69 < 70"],["Ajoute 10 à 69, puis retire 10.","79 et 59"]]},
 cm:{t:"Les moitiés",but:"Faire le lien avec les doubles : la moitié, c'est l'opération inverse.",
     ce1:[["Moitié de 4","2"],["Moitié de 6","3"],["Moitié de 10","5"],["Moitié de 8","4"],["Moitié de 2","1"],["Moitié de 20","10"]],
     ce2:[["Moitié de 12","6"],["Moitié de 16","8"],["Moitié de 30","15"],["Moitié de 40","20"],["Moitié de 24","12"],["Moitié de 100","50"]]},
 ph:{t:"La pluie tombe sur le préau.",f:"Remplacer le groupe sujet par un pronom.",
     ce1:[["Combien de mots ?","6 mots"],["Quel est le verbe ?","tombe"],["Qu'est-ce qui tombe ?","la pluie"],["Copie la phrase.","—"]],
     ce2:[["Quel est le sujet ?","La pluie"],["Remplace le sujet par « Elle ».","Elle tombe sur le préau."],["Est-ce du passé, du présent ou du futur ?","du présent"],["Ajoute un adjectif pour décrire la pluie.","La pluie fine / froide / glacée tombe sur le préau."]]},
 pb:{t:"Le maître achète 5 paquets de 10 crayons.",rep:"Le maître a 50 crayons (5 × 10).",aide:"Laisser dessiner les 5 paquets. Faire verbaliser : « 5 fois 10 ».",
     ce1:[["Combien de crayons a-t-il en tout ?","50 crayons"]],
     ce2:[["Combien de crayons en tout ?","50 crayons"],["Il en distribue 32. Combien lui en reste-t-il ?","18 crayons (50 − 32)"],["Comment as-tu calculé 5 paquets de 10 ?","5 × 10, ou 10+10+10+10+10"]]},
 bo:null},

{n:16,j:"Lundi",d:"lundi 28 septembre 2026",c:"28/09/2026",phase:"Automatiser",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Hier, c'était…","dimanche"],["Combien de jours avant la fin du mois ?","2 jours (le 30)"]],
     ce2:[["Écris la date en chiffres.","28/09/2026"],["Quelle sera la date dans 3 jours ?","jeudi 1er octobre 2026"],["Quel mois vient après septembre ?","octobre"]]},
 nb:{nce1:29,nce2:72,
     ce1:[["Combien de dizaines et combien d'unités dans 29 ?","2 dizaines et 9 unités"],["Décompose : 29 = … + …","20 + 9"],["Écris 29 en lettres.","vingt-neuf"],["Quel nombre vient juste avant 29 ? juste après ?","28 et 30"]],
     ce2:[["Écris 72 en lettres.","soixante-douze"],["Décompose 72 en dizaines et unités.","7 d + 2 u (70 + 2)"],["Encadre 72 entre deux dizaines.","70 < 72 < 80"],["Ajoute 10 à 72, puis retire 10.","82 et 62"]]},
 cm:{t:"On corse : dizaines, compléments à 100, tables",but:"CE1 : additions/soustractions de dizaines, aller jusqu'à 100. CE2 : deux tables de multiplication parmi les six calculs.",
     ce1:[["30 + 10","40"],["40 + 20","60"],["60 + 40","100"],["50 − 20","30"],["45 + 5","50"],["70 − 30","40"]],
     ce2:[["50 − 20","30"],["2 × 8","16"],["5 × 6","30"],["100 − 30","70"],["75 − 40","35"],["64 + 20","84"]]},
 ph:{t:"Les enfants rangent leurs cahiers dans le casier.",f:"Accorder à l'intérieur du groupe nominal.",
     ce1:[["Combien de mots ?","8 mots"],["Quel est le verbe ?","rangent"],["Y a-t-il un ou plusieurs enfants ? Pourquoi ?","plusieurs : « Les » et le -s de « enfants »"],["Recopie les mots écrits au pluriel.","Les enfants, leurs cahiers"]],
     ce2:[["Quel est le sujet ?","Les enfants"],["Recopie les deux groupes nominaux au pluriel.","Les enfants / leurs cahiers"],["Mets la phrase au singulier.","L'enfant range son cahier dans le casier."],["Quels mots ont changé ?","L'enfant, range, son cahier"]]},
 pb:{t:"Un livre a 90 pages. Tom a déjà lu 34 pages.",rep:"Il reste 56 pages à lire (90 − 34).",aide:"Retirer : ce qu'il reste (90 − 34).",
     ce1:[["Combien de pages lui reste-t-il à lire ?","56 pages (90 − 34)"]],
     ce2:[["Combien de pages reste-t-il ?","56 pages"],["S'il lit 20 pages par jour, en combien de jours aura-t-il fini ?","3 jours (56 → 36 → 16 → 0)"]]},
 bo:{t:"Lecture — je cherche l'information cachée",ico:"i-bonus",
     txt:"Tom pose son cartable, enfile ses bottes et ouvre son parapluie. Il sort dans la cour.",
     ce1:[["Où va Tom ?","dans la cour"],["Qu'est-ce qu'il prend avec lui ?","ses bottes et son parapluie"]],
     ce2:[["Quel temps fait-il ? Comment le sais-tu ?","il pleut : les bottes et le parapluie le disent, mais ce n'est pas écrit"],["Combien y a-t-il de phrases ?","2 phrases"]]}},

{n:17,j:"Mardi",d:"mardi 29 septembre 2026",c:"29/09/2026",phase:"Automatiser",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Quel jour serons-nous après-demain ?","jeudi"],["Quel est le dernier jour de septembre ?","mercredi 30"]],
     ce2:[["Écris la date en chiffres.","29/09/2026"],["Dans combien de jours commence le mois d'octobre ?","2 jours"],["Écris en entier la date d'après-demain.","jeudi 1er octobre 2026"]]},
 nb:{nce1:61,nce2:95,
     ce1:[["Combien de dizaines et combien d'unités dans 61 ?","6 dizaines et 1 unité"],["Décompose : 61 = … + …","60 + 1"],["Écris 61 en lettres.","soixante et un"],["Quel nombre vient juste avant 61 ? juste après ?","60 et 62"]],
     ce2:[["Écris 95 en lettres.","quatre-vingt-quinze"],["Décompose 95 en dizaines et unités.","9 d + 5 u (90 + 5)"],["Encadre 95 entre deux dizaines.","90 < 95 < 100"],["Ajoute 10 à 95, puis retire 10.","105 et 85"]]},
 cm:{t:"Passer la dizaine (plus costaud)",but:"CE1 : sommes et différences de dizaines, un calcul jusqu'à 100. CE2 : deux multiplications parmi les six calculs.",
     ce1:[["30 + 40","70"],["20 + 30","50"],["60 + 40","100"],["50 − 10","40"],["40 + 40","80"],["90 − 30","60"]],
     ce2:[["27 + 5","32"],["5 × 7","35"],["2 × 9","18"],["73 + 8","81"],["35 + 20","55"],["100 − 45","55"]]},
 ph:{t:"Où est mon cahier de poésie ?",f:"La phrase interrogative et son point d'interrogation.",
     ce1:[["Combien de mots ?","6 mots"],["Quel signe y a-t-il à la fin ?","un point d'interrogation"],["Est-ce que cette phrase pose une question ?","oui"],["Copie la phrase.","—"]],
     ce2:[["Quel type de phrase est-ce ?","une phrase interrogative"],["Quel est le verbe ?","est"],["Recopie le groupe nominal.","mon cahier de poésie"],["Transforme-la en phrase déclarative.","Mon cahier de poésie est sur la table."]]},
 pb:{t:"Dans la classe, il y a 6 tables. À chaque table, 4 élèves peuvent s'asseoir.",rep:"24 élèves peuvent s'asseoir (6 × 4).",aide:"Autoriser le dessin des 6 tables. Faire dire : « 6 fois 4 ».",
     ce1:[["Combien d'élèves peuvent s'asseoir en tout ?","24 élèves"],["Comment as-tu fait ?","6 × 4, ou 4+4+4+4+4+4"]],
     ce2:[["Combien d'élèves peuvent s'asseoir en tout ?","24 élèves"],["La classe compte 23 élèves. Combien de places resteront libres ?","1 place"],["Aujourd'hui, 3 élèves sont absents. Combien de places libres ?","4 places"]]},
 bo:null},

{n:20,j:"Lundi",d:"lundi 5 octobre 2026",c:"05/10/2026",phase:"Consolider",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Dans quel mois sommes-nous maintenant ?","octobre"],["Quel jour était le 1er octobre ?","jeudi"]],
     ce2:[["Écris la date en chiffres.","05/10/2026"],["Combien de jours compte le mois d'octobre ?","31 jours"],["Combien de lundis reste-t-il en octobre avant les vacances ?","1 seul : le 12"]]},
 nb:{nce1:54,nce2:58,
     ce1:[["Combien de dizaines et combien d'unités dans 54 ?","5 dizaines et 4 unités"],["Décompose : 54 = … + …","50 + 4"],["Écris 54 en lettres.","cinquante-quatre"],["Quel nombre vient juste avant 54 ? juste après ?","53 et 55"]],
     ce2:[["Écris 58 en lettres.","cinquante-huit"],["Décompose 58 en dizaines et unités.","5 d + 8 u (50 + 8)"],["Encadre 58 entre deux dizaines.","50 < 58 < 60"],["Ajoute 10 à 58, puis retire 10.","68 et 48"]]},
 cm:{t:"Multiplier par 2 et par 5",but:"CE1 : doubles et dizaines, jusqu'à 100 (les tables viendront après). CE2 : deux tables (×2, ×5) parmi les six calculs.",
     ce1:[["30 + 30","60"],["40 + 40","80"],["50 + 50","100"],["60 + 20","80"],["Double de 20","40"],["90 − 30","60"]],
     ce2:[["5 × 5","25"],["2 × 9","18"],["80 + 20","100"],["45 + 30","75"],["96 − 40","56"],["70 + 30","100"]]},
 ph:{t:"Le vent souffle très fort dans les arbres du parc.",f:"Repérer les groupes nominaux dans une phrase plus longue.",
     ce1:[["Combien de mots ?","10 mots"],["Quel est le verbe ?","souffle"],["Qu'est-ce qui souffle ?","le vent"],["Trouve un nom au pluriel.","les arbres"]],
     ce2:[["Quel est le sujet ?","Le vent"],["Recopie les trois groupes nominaux.","Le vent / les arbres / le parc"],["Lequel est au pluriel ?","les arbres"],["Enlève « très fort ». La phrase reste-t-elle correcte ?","oui : Le vent souffle dans les arbres du parc."]]},
 pb:{t:"Le maître range les crayons par paquets de 10. Il a 6 paquets.",rep:"Le maître a 60 crayons (6 × 10).",aide:"6 fois 10 : faire le lien avec la multiplication par 10.",
     ce1:[["Combien de crayons a-t-il en tout ?","60 crayons (6 × 10)"]],
     ce2:[["Combien de crayons en tout ?","60 crayons"],["Il ajoute 4 paquets de 10. Combien en a-t-il alors ?","100 crayons (10 paquets de 10)"]]},
 bo:{t:"EMC — la règle du jour",ico:"i-bonus",
     txt:"« Je lève la main pour prendre la parole. »",
     ce1:[["Pourquoi cette règle existe-t-elle ?","pour que chacun puisse être entendu"],["Que se passerait-il si personne ne la respectait ?","tout le monde parlerait en même temps"]],
     ce2:[["Cite une autre règle de la classe et explique-la.","réponses variées"],["Une règle sert-elle à punir ou à vivre ensemble ?","à vivre ensemble"]]}},

{n:21,j:"Mardi",d:"mardi 6 octobre 2026",c:"06/10/2026",phase:"Consolider",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Hier, c'était…","lundi"],["Quel jour sera le 8 octobre ?","jeudi"]],
     ce2:[["Écris la date en chiffres.","06/10/2026"],["Dans combien de jours commencent les vacances (samedi 17) ?","11 jours"],["Écris la date d'avant-hier.","dimanche 4 octobre 2026"]]},
 nb:{nce1:38,nce2:87,
     ce1:[["Combien de dizaines et combien d'unités dans 38 ?","3 dizaines et 8 unités"],["Décompose : 38 = … + …","30 + 8"],["Écris 38 en lettres.","trente-huit"],["Quel nombre vient juste avant 38 ? juste après ?","37 et 39"]],
     ce2:[["Écris 87 en lettres.","quatre-vingt-sept"],["Décompose 87 en dizaines et unités.","8 d + 7 u (80 + 7)"],["Encadre 87 entre deux dizaines.","80 < 87 < 90"],["Ajoute 10 à 87, puis retire 10.","97 et 77"]]},
 cm:{t:"Aller au nombre rond + tables",but:"CE1 : compléments à la dizaine/centaine, un calcul à 100. CE2 : deux multiplications parmi les six calculs.",
     ce1:[["27 pour aller à 30","3"],["36 pour aller à 40","4"],["40 + 60","100"],["50 + 30","80"],["80 − 30","50"],["45 + 30","75"]],
     ce2:[["85 pour aller à 100","15"],["5 × 8","40"],["3 × 4","12"],["230 pour aller à 300","70"],["96 pour aller à 100","4"],["150 + 50","200"]]},
 ph:{t:"Nous ne sortons pas en récréation aujourd'hui.",f:"La phrase négative : ne … pas.",
     ce1:[["Combien de mots ?","7 mots"],["Quel est le verbe ?","sortons"],["Qui ne sort pas ?","nous"],["Quels sont les deux petits mots qui disent « non » ?","ne … pas"]],
     ce2:[["Quels mots forment la négation ?","ne … pas, autour du verbe"],["Écris la phrase à la forme affirmative.","Nous sortons en récréation aujourd'hui."],["Quel est le sujet ?","Nous"],["Réécris la phrase affirmative avec « Les élèves ».","Les élèves sortent en récréation aujourd'hui."]]},
 pb:{t:"Dans le car, il y a 48 places. 29 élèves sont déjà assis.",rep:"Il reste 19 places libres (48 − 29).",aide:"Faire schématiser le car : ce qui est occupé, ce qui reste.",
     ce1:[["Combien de places sont encore libres ?","19 places (48 − 29)"]],
     ce2:[["Combien de places sont libres ?","19 places"],["12 autres élèves montent. Combien de places restent libres ?","7 places"],["Combien d'élèves y a-t-il alors dans le car ?","41 élèves"]]},
 bo:null},

{n:24,j:"Lundi",d:"lundi 12 octobre 2026",c:"12/10/2026",phase:"Consolider",
 dt:{ce1:[["Quel jour sommes-nous ?","lundi"],["Quel jour sera demain ?","mardi"],["Dans combien de jours partons-nous en vacances (samedi 17) ?","5 jours"]],
     ce2:[["Écris la date en chiffres.","12/10/2026"],["Quel est le dernier jour d'école avant les vacances ?","vendredi 16 octobre"],["Combien de jours d'école reste-t-il ?","5 jours"]]},
 nb:{nce1:42,nce2:66,
     ce1:[["Combien de dizaines et combien d'unités dans 42 ?","4 dizaines et 2 unités"],["Décompose : 42 = … + …","40 + 2"],["Écris 42 en lettres.","quarante-deux"],["Quel nombre vient juste avant 42 ? juste après ?","41 et 43"]],
     ce2:[["Écris 66 en lettres.","soixante-six"],["Décompose 66 en dizaines et unités.","6 d + 6 u (60 + 6)"],["Encadre 66 entre deux dizaines.","60 < 66 < 70"],["Ajoute 10 à 66, puis retire 10.","76 et 56"]]},
 cm:{t:"Dizaines, centaines et tables",but:"CE1 : additions de dizaines, un calcul à 100. CE2 : multiplier (tables et × 10).",
     ce1:[["20 + 30","50"],["60 + 40","100"],["50 + 20","70"],["30 + 30","60"],["80 + 20","100"],["70 − 30","40"]],
     ce2:[["7 × 5","35"],["3 × 8","24"],["10 × 10","100"],["45 + 30","75"],["120 + 80","200"],["96 − 40","56"]]},
 ph:{t:"Les petits chats gris dorment dans le panier.",f:"Tous les accords du groupe nominal en même temps.",
     ce1:[["Combien de mots ?","8 mots"],["Quel est le verbe ?","dorment"],["Y a-t-il un ou plusieurs chats ?","plusieurs"],["Comment sont ces chats ?","petits et gris"]],
     ce2:[["Recopie le groupe nominal sujet.","Les petits chats gris"],["Pourquoi « petits » prend-il un -s ?","il s'accorde avec « chats », au pluriel"],["Mets la phrase au singulier.","Le petit chat gris dort dans le panier."],["Combien de mots ont changé ?","4 : Le, petit, chat, dort"]]},
 pb:{t:"Dans la classe, il y a 6 tables de 4 places. 3 places sont cassées.",rep:"Il y a 21 places utilisables : 6 × 4 = 24, puis 24 − 3.",aide:"6 fois 4, puis on enlève les places cassées.",
     ce1:[["Combien de places y a-t-il en tout ?","24 places (6 × 4)"]],
     ce2:[["Combien de places sont utilisables ?","21 places (24 − 3)"],["La classe compte 23 élèves : y a-t-il assez de places ?","non, il manque 2 places"]]},
 bo:{t:"Questionner le monde — l'automne",ico:"i-bonus",
     txt:"En automne, les feuilles jaunissent puis tombent. Les jours deviennent de plus en plus courts.",
     ce1:[["Cite deux choses qui changent en automne.","les feuilles tombent ; il fait nuit plus tôt"],["Quels vêtements sort-on du placard ?","manteau, écharpe, bottes…"]],
     ce2:[["Cite les mois de l'automne.","septembre, octobre, novembre, et décembre jusqu'au 21"],["Pourquoi les journées raccourcissent-elles ?","le soleil se lève plus tard et se couche plus tôt"]]}},

{n:25,j:"Mardi",d:"mardi 13 octobre 2026",c:"13/10/2026",phase:"Consolider — dernier jour de la période",
 dt:{ce1:[["Quel jour sommes-nous ?","mardi"],["Écris la date complète.","mardi 13 octobre 2026"],["Combien de mois avons-nous traversés depuis la rentrée ?","2 : septembre et octobre"]],
     ce2:[["Écris la date en chiffres.","13/10/2026"],["Écris la date du premier jour des vacances.","samedi 17 octobre 2026"],["Combien de jours d'école aurons-nous faits en tout ?","27 : il en reste 2 après aujourd'hui"]]},
 nb:{nce1:57,nce2:99,
     ce1:[["Combien de dizaines et combien d'unités dans 57 ?","5 dizaines et 7 unités"],["Décompose : 57 = … + …","50 + 7"],["Écris 57 en lettres.","cinquante-sept"],["Quel nombre vient juste avant 57 ? juste après ?","56 et 58"]],
     ce2:[["Écris 99 en lettres.","quatre-vingt-dix-neuf"],["Décompose 99 en dizaines et unités.","9 d + 9 u (90 + 9)"],["Encadre 99 entre deux dizaines.","90 < 99 < 100"],["Ajoute 10 à 99, puis retire 10.","109 et 89"]],
     note:"Dernier nombre du jour de la période : CE2 tout proche de 100. En période 2, on passera aux nombres jusqu'à 1 000."},
 cm:{t:"Le défi de fin de période",but:"Bilan : ce qui est automatisé et ce qui sera repris en période 2. CE1 corsé (jusqu'à 100), CE2 avec des multiplications.",
     ce1:[["Double de 7","14"],["40 + 60","100"],["30 + 30","60"],["Moitié de 16","8"],["90 − 40","50"],["Le nombre après 99","100"]],
     ce2:[["Double de 30","60"],["5 × 6","30"],["3 × 7","21"],["70 + ? = 100","30"],["24 × 10","240"],["300 − 100","200"]]},
 ph:{t:"Demain, nous irons visiter la bibliothèque du village.",f:"Passé, présent ou futur ? Se repérer dans le temps.",
     ce1:[["Combien de mots ?","8 mots"],["Quand se passe l'action ?","demain, donc plus tard"],["Quel mot te le dit ?","Demain"],["Copie la phrase.","—"]],
     ce2:[["Passé, présent ou futur ?","futur"],["Quel est le sujet ?","nous"],["Recopie le groupe nominal.","la bibliothèque du village"],["Réécris la phrase en commençant par « Hier, … ».","Hier, nous avons visité la bibliothèque du village."]]},
 pb:{t:"La classe part à la bibliothèque. Il y a 23 élèves et 2 adultes. Chaque élève emprunte 2 livres. Le trajet dure 15 minutes.",rep:"Les élèves empruntent 46 livres en tout (23 × 2). Le trajet (15 min) et les 2 adultes ne servaient pas au calcul.",
     aide:"Problème-bilan : toutes les données ne servent pas. Faire barrer ce qui est inutile avant de calculer.",
     ce1:[["Combien de livres les élèves empruntent-ils en tout ?","46 livres (23 × 2)"],["Y a-t-il une information qui ne sert à rien ?","oui : les 15 minutes de trajet"]],
     ce2:[["Combien de livres en tout ?","46 livres"],["Quelles informations n'ont pas servi ?","les 15 minutes de trajet et les 2 adultes"],["Combien de personnes montent dans le car ?","25 personnes"]]},
 bo:null}
];

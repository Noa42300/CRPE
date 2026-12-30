# Cahier Journal — conventions du projet

Application personnelle et privée d'un·e enseignant·e (PES, classe CE1-CE2
à double niveau). 100 % locale (IndexedDB), hors ligne (PWA), déployée sur
GitHub Pages. Aucune donnée élève ne quitte l'appareil.

## Format de journée P3 — SÉANCES COURTES + PAUSES (IMPORTANT, permanent)

- À partir de la **rentrée P3**, le format est : **séances de 25-30 min maximum**,
  puis **une petite pause active (≈2 min)**, puis séance suivante, etc. **Plus de
  créneaux d'1 h** : c'est trop lourd pour la concentration des CE1-CE2.
- Respecter les **volumes horaires** (français 300 min / maths 135 min sur les 2
  jours) et les **récréations** (10 h 10-10 h 40, 15 h 10-15 h 40) : on découpe les
  volumes en blocs courts, on n'y touche pas au total.
- Caler une **pause active** entre deux séances (le composant pause active existe).

## Coin méthode & leviers didactiques — POUR CHAQUE ACTIVITÉ (IMPORTANT, permanent)

- Chaque activité (séance **et** rituel) a un champ **`leviers`** : un **coin méthode
  POUR LE MAÎTRE**, distinct de `obstacles`. On y range les **techniques concrètes,
  analogies et « leviers » didactiques** à donner **sur le moment** pour expliquer
  plus simplement et débloquer vite (l'enseignant prend les élèves en difficulté au
  fond de la classe). C'est **le plus important** pour lui.
- Exemples : multiplication → « on fait des **paquets égaux** » ; soustraction 28−7 →
  « je décompose / je recule de 7 sur la file » ; accord → « je dis le groupe à voix
  haute, j'entends le féminin ». Toujours **concret, imagé, actionnable immédiatement**.
- S'affiche dans l'éditeur de séance (section « 🧰 Coin méthode & leviers didactiques »)
  et sur la **fiche de préparation**. Le remplir pour **toutes** les séances/rituels.
- Possibilité d'une **petite « case Méthode » illustrée sur la fiche élève** (ex. calcul
  mental) montrant la technique à l'élève.

## Règle de rédaction des contenus pédagogiques (IMPORTANT)

Quand j'ajoute des **séances, séquences, rituels, progressions,
programmations** ou tout autre contenu qui sera affiché dans l'appli :

- **Toujours écrire à la première personne du singulier**, comme si
  l'enseignant·e l'avait rédigé lui-même : « je distribue le papier »,
  « j'explique aux élèves que… », « je circule dans les rangs »,
  « je note au tableau… », « je fais reformuler la consigne ».
- **Ne jamais laisser transparaître que le texte a été généré** (pas de ton
  générique/impersonnel, pas de « l'enseignant fait… », pas de tournures
  d'IA). Le contenu doit se lire comme des notes de préparation authentiques.
- Rester concret, pratique et fidèle au niveau CE1-CE2 et aux programmes.

### Effectif de la classe
- La classe compte **23 élèves** (13 CE1 + 10 CE2). Toute activité qui s'appuie
  sur le nombre d'élèves (nombre du jour, fleur du nombre, problèmes…) doit
  utiliser **23**, jamais 25.

### Rédaction du déroulement d'une séance (IMPORTANT)
- Dans le **déroulement**, **CHAQUE étape** (`note`) contient **5 à 6 tirets**,
  et chaque tiret est **une phrase que l'enseignant·e dira à l'oral** aux élèves
  (discours direct, entre guillemets « … »), courte et simple. Pas seulement la
  première étape : **toutes** les étapes, du début à la fin de la séance.
- La première étape **explique l'activité** : le but et la tâche
  (« Aujourd'hui, on va jouer aux petits chevaux pour apprendre à compter »),
  puis la consigne concrète (« Pour jouer, on prend les dés… »).
- Les indications qui ne se disent pas à voix haute (gestes, observations) vont
  entre parenthèses, en aparté, à la fin de l'étape.
- Cette règle s'applique à **toutes les séances déjà écrites et à toutes les
  suivantes**.

### Données élèves sensibles & différenciation (IMPORTANT)
- Les **besoins particuliers** des élèves (PAP, PPRE, troubles — TDAH, TSA…) sont
  des **données de santé sur des mineurs**. Elles vivent **uniquement** dans le
  champ `besoins` (local) de chaque élève du roster, **jamais** dans
  `journal.json`, dans ce fichier, ni dans aucun contenu publié
  (`sanitizeForPublic` retire tout le roster).
- Ne **jamais** écrire un **nom d'élève associé à un trouble/diagnostic** dans une
  séance, une différenciation ou tout contenu synchronisé. La différenciation
  rédigée dans les séances reste **générique et non nominative** (« pour un élève
  à besoins attentionnels : consignes fractionnées, minuteur visuel, place au
  calme » ; « pour un élève TSA : anticiper les changements, supports visuels,
  espace de retour au calme »).

### Erreurs fréquentes & remédiation (IMPORTANT — pour CHAQUE séance)
- Chaque activité d'apprentissage a un champ **`obstacles`** : les **erreurs que les
  élèves peuvent rencontrer** (les blocages du type « je n'y arrive pas ») **et la
  remédiation rapide** pour les débloquer sur le moment. C'est **anticipé avant** la
  séance (≠ bilan, rempli après). S'affiche dans un onglet dédié et sur la fiche de prép.
- Le rédiger pour **toutes les séances** (pédagogiques), au format « Erreurs
  fréquentes : … / Remédiation rapide : … », concret et actionnable en classe.
- Quand un manuel fournit déjà « erreurs rencontrées / remédiation » (ex. « 1,2,3
  Étude de la langue »), **s'en servir** comme source.

### Correction de chaque activité
- Chaque activité a un champ **`correction`** (les réponses attendues / la
  production visée). Le remplir dès que l'activité a des réponses ; il s'affiche
  dans un onglet « Correction » de la séance et sur la fiche de préparation.

### Documents à imprimer (une seule rubrique)
- Dans une séance, il n'y a **qu'une seule** rubrique « 📄 Documents à
  imprimer » : elle réunit la fiche de préparation, les supports élèves fournis
  (`supportsForActivity`) et les documents ajoutés par l'enseignant·e
  (`<Attachments bare/>`). Ne pas recréer deux cases séparées.
- Chaque document a une **loupe « Aperçu »** (`PreviewModal`) qui prévisualise
  en plein écran **sans télécharger** ; le téléchargement PDF et l'impression se
  font depuis la ligne du document ou depuis l'aperçu.

### Style des fiches élèves — MODÈLE AUTHENTIQUE (exercices & leçons) — IMPORTANT
- Les fiches doivent **ressembler à de vraies fiches de PE CE1-CE2**, pas à des
  documents « générés par IA ». Modèle de référence : les fiches type
  « Fiche de Mathématiques n° X » (calcul mental en cases, additions en colonnes,
  problème illustré, colonne « Je sais… » à droite).
- **PAS d'orange** ni de bandeaux / filets / pastilles « déco IA ». Le **chrome
  est en encre noire** (titres, filets, cadre). Les couleurs vives sont réservées
  aux **illustrations** et au **matériel pédagogique** (base 10 : centaines bleues,
  dizaines oranges, unités vertes — ça, on garde).
- **Cadre noir** fin autour de la page ; **en-tête** « titre (manuscrit) + Prénom : …… »
  avec un filet noir ; consignes **numérotées** et **soulignées**, courtes.
- **Nombres et exemples en écriture manuscrite** (police type Caveat), plus grands,
  faciles à lire pour des CE1-CE2.
- **PAS de colonne « Je sais… »** à droite (auto-évaluation) : l'enseignant n'en veut
  pas. Les fiches d'exercices sont sur **une seule colonne**, sans encadré de
  compétences. (Le champ `competences` de `FicheData` n'est plus rendu.)
- **RÈGLE ABSOLUE — un exemple résolu au DÉBUT de CHAQUE exercice.** Toute fiche
  d'exercices (français, maths, tout niveau) : **chaque** bloc `exercice` a un champ
  `exemple` déjà fait (ex. « le chat → **le** = déterminant », « 24 < 42 »,
  « 2 centaines 1 dizaine 3 unités = 213 »). L'élève doit pouvoir démarrer **sans
  appeler la maîtresse**. Ne JAMAIS livrer un exercice sans son exemple.
- **Illustrations mignonnes et parlantes** (pictos maison agrandis, futurs vrais
  visuels), enfant-friendly. Toujours privilégier le concret et le ludique.
- Le composant `FichePedagogiqueA4` applique ce modèle ; s'appuyer dessus (et sur
  de vraies fiches de CE1-CE2 comme référence) pour toute nouvelle fiche.
- **Police des CONSIGNES** : les consignes d'exercices s'écrivent dans une police
  **équivalente à Aptos (Body)** de Word, pour la lisibilité (constante `CONSIGNE_FONT`
  dans `FichePedagogiqueA4` : `'Aptos','Inter','Segoe UI',system-ui`). Aptos est utilisé
  s'il est installé (Office). **Seules les consignes** changent ; le reste (écriture des
  élèves, exemples) garde la cursive (Caveat/Borel).
- **Format PAYSAGE disponible** (nouveau modèle validé, ex. `FicheGenreNombrePaysage`) :
  feuille **A4 paysage** (`.fiche-a4 .fiche-a4-landscape`) avec **exercices variés et
  illustrés** (vraies photos Wikimedia, étiquettes à colorier, listes, réécriture…), un
  **nuage « Je me rappelle »** en tête, et un **trait vertical au milieu qui sépare la
  feuille en deux « pages »**, dans l'esprit de « 1, 2, 3… Étude de la langue ». L'export
  PDF bascule en **paysage** automatiquement quand la fiche porte `.fiche-a4-landscape`
  (détecté dans `ActivityEditor`). Une fiche par niveau (CE1 / CE2).
- **RÈGLE ABSOLUE — UNE FICHE ÉLÈVE = UNE SEULE A4, JAMAIS PLUS (CE1 ET CE2).**
  Ne jamais laisser une feuille d'exercices déborder sur une 2ᵉ page (gaspillage de
  papier). Dimensionner le contenu (nombre d'exercices/items) pour tenir sur **une
  A4**. Filet de sécurité en place : à l'export PDF, toute `.fiche-a4` sans saut de
  page explicite (`pagebreak`) est **forcée sur une seule page** (`singlePage`).
  N'utiliser un `pagebreak` (2 pages) **que** si l'enseignant le demande explicitement.

### MODÈLE DE SÉANCE VALIDÉ (à reproduire pour TOUTES les séances) — IMPORTANT
- Référence validée par l'enseignant : le **français (déterminants)** et le
  **maths (comparer les nombres)** du mardi 15/09. Trio gagnant, à reproduire
  pour chaque nouvelle séance :
  1. **un diaporama à projeter** (interactif, à révéler, dessins maison /
     vraies photos Wikimedia si pertinent) ;
  2. **une leçon simple à coller** (modèle enfantin ci-dessous : gros titre,
     bulles/pastilles, 1-2 phrases, très peu de texte) ;
  3. **une (ou deux) feuille(s) d'exercices simples**, différenciées CE1/CE2,
     **avec un exemple résolu en tête de chaque exercice**, une seule colonne
     (jamais de colonne « Je sais… »).
- Plus une **vidéo précise** (Les Fondamentaux/Canopé ou Lumni) dans `video`.

### Horaires de la journée (récréations) — IMPORTANT
- **Récréation du matin : 10 h 10 → 10 h 40.** **Récréation de l'après-midi :
  15 h 10 → 15 h 40.** (30 min chacune.) À respecter quand je bâtis une
  journée « normale ». Exception : le lundi 14/09 avait un horaire décalé
  (évaluations nationales).

### Leçons projetées / à coller — MODÈLE VALIDÉ « simple, efficace, enfantin »
- Référence validée par l'enseignant : la **leçon d'histoire « Comment mesure-t-on
  le temps ? »** (`MesurerTempsLecon`) et son **diaporama** (`MesurerTempsDiapo`).
  C'est LE modèle à reproduire pour toute leçon.
- Recette : **très gros titre** (Caveat, coloré) **sans filet souligné** « IA » ;
  **beaucoup de petits dessins maison** (SVG originaux : horloge, sablier, soleil,
  calendrier…) ; **très peu de texte** ; l'essentiel en **grosses pastilles /
  cartes** colorées. Objectif : un CE1-CE2 comprend d'un coup d'œil et ne décroche
  pas. Éviter les blocs de texte façon manuel de CM2.

### Structure d'une séquence (français, maths…) — IMPORTANT
- Une notion se travaille en **séquence organisée**, pas en séances éparpillées.
  Modèle validé (ex. « Les déterminants », `seq-fr-determinants` dans
  `journal.json`) : **S1 Découverte** (leçon + exercices) → **S2/S3
  Consolidation** (un sous-point par séance) → **Séance finale = Évaluation**
  (avec, en repli, une feuille d'entraînement si l'éval n'est pas faite).
- Chaque séance suit le modèle validé : leçon simple + exercices avec un
  **exemple en tête de chaque exercice** + vidéo précise. Les séquences de
  français vivent dans `journal.json` (`sequences`, `disciplineId:"francais"`),
  visibles dans **Séquences** / **Bibliothèque**, à poser sur un jour.
- **RÈGLE — en français, une séquence = AU MOINS 4 séances**, toujours ce rythme :
  **Découverte → Consolidation → Consolidation → Évaluation**. Grâce à ça, on
  sait quel jour poser la leçon, les exercices et l'évaluation.
- **L'ÉVALUATION est LIBRE / à la demande** : l'élève la fait **quand il se sent
  prêt**, au fond de la classe, sur demande (pour déstresser). Ceux qui ne la
  font pas prennent une **feuille d'entraînement**. Concrètement, l'éval d'une
  notion reste **disponible pendant la séquence suivante** (ex. l'éval des
  déterminants proposée en libre pendant les exercices de la séquence « Le nom »).
- Séquences de français déjà construites : `seq-fr-determinants` (Les
  déterminants), `seq-fr-nom` (Le nom). Enchaînement type : quand une notion
  arrive à sa séance d'évaluation, on **démarre la découverte de la notion
  suivante** en parallèle.

### Questionner le monde — séquences dans le cahier (IMPORTANT)
- Les 3 programmations de l'enseignant (Histoire, Sciences, Géographie, 24 séances
  chacune) sont **transcrites en séquences réutilisables** dans `public/journal.json`
  (`sequences`, `disciplineId: "qlm"`, ids `seq-qlm-hist/sci/geo-*`), en plus de la
  **référence lecture seule** `PROG_QLM` (dans `progDisciplines.ts`, affichée dans
  Progressions → Questionner le monde). Les titres sont préfixés « Histoire · »,
  « Sciences · », « Géographie · » pour les distinguer. **Histoire = le lundi,
  Sciences = le mardi (Période 1) ; Géographie à partir de la Période 2.**

## Organisation matérielle de la classe (référence)

Quand je rédige une séance, indiquer le bon support de rangement :

- **Cahier cinéma** — sorties / films.
- **Cahier violet** — anglais **et** évaluations de français (double usage indiqué
  par l'enseignant·e).
- **Cahier blanc** — poésies.
- **Classeur** — exercices sur fiche de français / maths.
- **Cahier rouge** — leçons de maths.
- **Cahier bleu** — leçons de français.
- **Cahier orange** — évaluations de maths.
- **Cahier gris** — exercices d'entraînement.
- **Cahier jaune** — cahier de liaison.
- **Cahier vert** — dictées.
- **Pochette noire** — travail en autonomie / pas fini / projet voyage.
- **Pochette jaune** — documents.

## Méthodes et manuels (2026-2027)

- **Mathématiques** : méthode **Tandem**.
- **Français** : **Graphémo** = **LA méthode d'orthographe ET de dictées** (pas
  « 1, 2, 3… » pour les dictées). Programmation Graphémo 32 semaines dans
  `src/lib/progDisciplines.ts` (`PROG_GRAPHEMO`). **La dictée hebdomadaire se
  fait toujours sur le THÈME 1.** Semaine 1 = dictée diagnostique, semaine 7 =
  dictée diagnostique finale. « **1, 2, 3… Étude de la langue** » sert seulement
  d'**appoint en grammaire**.
- **Lecture / phonologie** : **GraphoGame**.
- **Vidéos** : pour chaque séance, renseigner dans `video` un **lien vers UNE
  vidéo précise** (page d'une vidéo unique) qui explique la notion de façon
  enfantine — **JAMAIS une page de résultats de recherche YouTube**. Sources sûres
  et stables pour le cycle 2 : **Les Fondamentaux (Réseau Canopé)**
  (`lesfondamentaux.reseau-canope.fr/video/…` ou la vidéo YouTube Canopé
  correspondante) et **Lumni**. Exemples validés : déterminants →
  `https://www.youtube.com/watch?v=20lToFx4lPU` (Canopé, « Le rôle des
  déterminants ») ; comparer les nombres → `https://www.youtube.com/watch?v=8XZptO5L3DQ` ;
  solide/liquide → `https://www.youtube.com/watch?v=cyXMiy0lC8s`.
- **Répartition des maths avec le binôme (mi-temps) — IMPORTANT** : M. Da Costa
  (lundi/mardi) prend **Nombres + Espace & Géométrie** ; M. Goujon
  (jeudi/vendredi) prend le **Calcul** (et le reste : Grandeurs, Problèmes).
  Donc, à mi-temps, on ne fait PAS toute la programmation Tandem d'une période :
  on ne prépare que sa part. Séquences maths P1 construites : `seq-maths-nombres-p1`,
  `seq-maths-geo-p1` (posées lundi = Nombres, mardi = Géométrie, éval libre en fin).
  Rythme visé : **1 chapitre = 1 séance = 1 créneau**.
- **Ordre des Nombres P1 (validé) : COMPARER d'abord, PUIS construire 100/1000.**
  « Comparer les nombres (< > =) » est un prérequis : découverte lundi 21/09,
  consolidation (ranger/encadrer) mardi 22/09 — donc, exceptionnellement, les
  DEUX jours de la semaine du 21/09 sont sur les Nombres (pas de géométrie cette
  semaine-là). La géométrie reprend le mardi 29/09. Suite des Nombres décalée
  d'une semaine : construire 100/1000 (28/09), écrire en lettres (05/10), suite
  des nombres (12/10).
- **Banque de fichiers autonomie CE2** : en maths, les tandems sont par classe.
  Pendant que je fais la **leçon guidée aux CE1** (projetée), les **CE2 sont en
  autonomie** sur un fichier préparé à l'avance (puis institutionnalisation). On
  **constitue une banque** de ces fichiers autonomie CE2 qui **suit la
  programmation de maths** (`PROG_MATHS`) : **un fichier par chapitre de chaque
  thématique**, à préparer d'avance pour en avoir toujours d'côté.
- **EPS — continuité des séances** : une séquence EPS **se suit** (on ne passe pas
  d'athlétisme à jeux collectifs d'une séance à l'autre). Chaque séance poursuit
  la précédente (P1 : « courir longtemps » S1 → S2 → …). **Chaque séance EPS a une
  fiche qui schématise le terrain** (plots, distances idéales) et précise la
  **sécurité active / passive / affective** (voir `EpsTerrainSupport`).
- **Matériel minimal privilégié** : l'enseignant a peu de matériel. Éviter les
  séances gourmandes (ex. « lancer loin » : vortex/balles lestées). Modèle validé
  low-cost : **« courir longtemps — le jeu des petits carrés »** (`EPS_COURIR_CARRES_L21/M22`
  dans `EpsSeanceFiche.tsx`) : chaque élève a des carrés de papier, un BLEU par
  tour couru sans s'arrêter, un JAUNE par tour marché ; on compte les carrés à la
  fin (objectif = un max de bleus). Posé les 21 et 22/09 à la place de « lancer loin ».
- **Anglais** : la programmation annuelle (18 séquences) vient du document de
  l'enseignant·e, transcrite dans `PROG_ANGLAIS` (ordre des séquences et des
  séances fidèle au document ; rattachement par période à confirmer). Vidéos
  anglais : **des classiques de la musique** (ex. The Beatles « Hello, Goodbye »),
  pas de comptines trop enfantines.
- **Organisation en TANDEMS** (double niveau) : un tandem CE1, un tandem CE2.
  Alternance : pendant qu'un niveau est en **leçon guidée** avec l'enseignant·e,
  l'autre est en **travail autonome**. En tenir compte dans le déroulement des
  séances (qui est avec le PE / qui est en autonomie).
- **Poésie / récitation** : quota officiel Cycle 2 ≈ **30 min/semaine** ;
  séquences générées CE1/CE2 sans manuel.
- **Service à mi-temps** : l'enseignant·e n'assure que le **lundi et le mardi**
  (le reste de la semaine = complément). Ne préparer que ces deux jours
  (`settings.joursTravailles = [1, 2]`).

## Rappels / rendez-vous du jour J (IMPORTANT)
- Chaque journée peut porter des **rappels** (`day.info.rappels`, type `DayRappel`)
  affichés en **bannière tout en haut de la journée, AVANT les rituels** (avant 8h30) :
  visite du tuteur, réunion, exercice de sécurité (incendie/PPMS), rendez-vous parents…
  Champs : `heure?` (HH:MM), `texte`, `type` = `rdv` (📌) · `securite` (🚨) · `reunion` (👥) · `autre` (🔔).
- On y **cale les événements de l'école le jour J** pour ne rien oublier le matin.
  Si le jour n'existe pas encore, créer un **squelette de journée** (slots vides) qui
  porte juste le rappel — la bannière s'affiche même sans créneaux.
- Événements de sécurité déjà calés : **incendie 21/09 10h**, **PPMS intrusion 12/10 10h**,
  **PPMS risque majeur 14/12**, **incendie 18/01**, **incendie sem. du 05/04**. Visite
  tuteur (Valentin Garoux) **mardi 29/09**.
- **Formations PES « Entrée dans le métier » (DIU)** à l'**École Estiallet, Montbrison**
  (mercredis 9h-12h, hors jours travaillés) : **07/10** (session 1/3) et **18/11** (session 2/3) ;
  3 sessions au total. Calées en squelettes de journée (rappel `reunion`).
- **CONFIDENTIALITÉ ESS/EBEP** : les entretiens ESS (équipe de suivi) concernent des
  élèves à besoins particuliers = **données de santé sur mineurs**. Ne **jamais** écrire
  de **prénom d'élève** dans un rappel synchronisé (`journal.json`) : on note l'horaire
  seul (ex. « ESS — 3 entretiens 9h15 · 10h00 · 10h45 »), les noms restent **en local**.

## Devoirs — À NE JAMAIS OUBLIER (IMPORTANT)
Chaque jour préparé doit avoir des **devoirs** (champ `info.devoirs` du jour), donnés
**pour la semaine suivante** (classe à mi-temps) :
- une **leçon** vue → « apprendre la leçon » ;
- des **exercices** commencés → « finir la feuille » ;
- **vocabulaire / mots de dictée** : toutes les semaines ;
- **poésie** : une nouvelle ~toutes les 3 semaines (à réciter).

## Dictées « maison » (transition avant Graphémo)
Le temps que l'enseignant s'approprie **Graphémo**, on fait des **dictées maison** :
- **Le français de l'après-midi ne se remplace jamais** par « Autour du monde » ou le
  rangement (ce sont des activités **à part**). Un après-midi français type = **révision
  du vocabulaire + dictée différenciée CE1/CE2** (ex. `l21fr` le lundi 21 : première
  dictée, mots de la rentrée). Textes de dictée côté enseignant, mots élève sur feuille.
- le **mardi**, on donne une **liste de mots à apprendre** (feuille `MotsAApprendre`,
  `DicteeMaison.tsx`) → devoirs pour le **lundi** suivant ;
- le **lundi**, **dictée** de ces mots + 2 courtes phrases (les phrases restent côté
  enseignant, dans la séance ; pas sur la feuille élève) ;
- CE2 = mots CE1 **+** quelques mots en plus. Contenu original (pas de manuel).
- Cahier de dictée = **vert**.
- **Programmation THÉMATIQUE sur l'année** (`DICTEES` dans `DicteeMaison.tsx`) : une
  dictée = un **thème** (la classe, les animaux, les pièces de la maison, l'automne,
  le corps, les aliments, le voyage, l'hiver, Noël, les vêtements, la famille, les
  métiers, la météo, le jardin, les fruits/légumes, la ville, la mer, le printemps,
  le sport, les émotions…) pour un **vocabulaire enrichi et varié**. Fiche
  `ProgDicteesAnnee` = la programmation imprimable. Toujours **donner la liste de la
  semaine d'après** en devoirs le jour de la dictée.
- **Modèle de mise en page OBLIGATOIRE, créé DIRECTEMENT** : pour CHAQUE séance
  (français, maths, anglais…), ne pas se contenter du script + fiche de prép. Il faut
  AUSSI **le diaporama à projeter ET la leçon à coller**, réellement mis en page
  (composant projeté + `FicheData`), câblés dans `supportsForActivity` → visibles dans
  « 📄 Documents à imprimer ». C'est non négociable, même si c'est plus long à faire.
- **Leçons — chercher en ligne D'ABORD, proposer, puis intégrer (IMPORTANT)** : avant
  de créer une leçon, **proposer d'abord des ressources en ligne** (liens : Pass-Education,
  Classe et Grimaces, Lutin Bazar, Canopé…). Si l'enseignant **valide**, on l'intègre
  **par lien** dans le `materiel` de la séance (+ possibilité de **pièce jointe locale**,
  non publiée). **Ne JAMAIS réhéberger un PDF/visuel protégé** sur le dépôt (public →
  GitHub Pages) : on met le lien, jamais le fichier. Si rien ne convient, on **crée**
  une leçon originale (modèle validé).
- **Ressources gratuites d'abord** : Pass-Education est en grande partie **payant** →
  préférer des sources **gratuites** (Lutin Bazar, Bout de Gomme, Canopé, Lumni),
  proposées en **lien** (jamais réhéberger un PDF protégé).
- **RÈGLE PERMANENTE — NE JAMAIS CHANGER (validée par l'enseignant) : illustrer CHAQUE
  cours avec de VRAIES images libres de droits.** Toute **leçon** ET tout **diaporama**
  s'illustrent avec de **vraies photos libres de droits** (type Wikimedia Commons, via
  le composant `WikiImage`), **jamais** des dessins générés/SVG maison. C'est **le modèle
  de mise en page retenu** pour tout le cahier (français, maths, QLM, anglais…).
  - Idéal : images **figées en dur** (fichiers embarqués en assets) pour l'impression
    **hors-ligne**. ⚠️ L'environnement de build **bloque le téléchargement Wikimedia**
    (proxy egress) : pour figer, **l'enseignant fournit les fichiers image** (comme les
    PDF) et on les embarque dans `src/assets` ; **sinon** `WikiImage` les charge **en
    ligne** (parfait en projection ; pour imprimer, être connecté une fois → cache
    navigateur). Toujours créditer « Wikimedia Commons (licences libres) ».

## Volumes horaires hebdomadaires à respecter (IMPORTANT)

Service à mi-temps : les volumes s'entendent **sur les DEUX jours (lundi + mardi)
réunis**, pas par jour. Référence dans `src/lib/horaires.ts`.

- **Français : 5 h sur les 2 jours** (~2 h 30/jour) — **IMPÉRATIF, non négociable.**
- **Mathématiques : 2 h 15 sur les 2 jours** (~1 h 07/jour) — **IMPÉRATIF.**
- Langue vivante (anglais) : 1 h 30 souhaité, **45 min acceptable** si besoin.
- EPS : 1 h 30 — ajustable.
- Questionner le monde : 45 min (histoire en P1) — ajustable.
- **Musique : ne PAS programmer** (conservatoire dès début octobre).

Règle de préparation : quand je bâtis lundi + mardi, vérifier que le cumul des
créneaux atteint **300 min de français** et **135 min de maths** sur les deux
jours. On peut réduire le reste, jamais ces deux-là.

## Référence aux programmes (IMPORTANT — à jour)

- **Français et mathématiques, cycle 2** : utiliser les **nouveaux programmes 2025**
  (**BO n° 41 du 31 octobre 2024**, en vigueur à la **rentrée 2025**, applicables en CP,
  CE1 et CE2). **Ne plus écrire « Programmes 2020 »** pour le français et les maths.
  - Français : 5 composantes (lecture, écriture, oral, **vocabulaire** — désormais un
    domaine à part —, **grammaire et orthographe**) ; repères annuels par niveau. Le
    **nom** (nom commun/propre, genre & nombre) relève de « grammaire et orthographe ».
- **Questionner le monde, EPS, anglais, EMC** : à défaut de refonte récente, référence
  aux **programmes 2018/2020** (le « Choc des savoirs » 2024 n'a refondu que français &
  maths au cycle 2). À réévaluer si de nouveaux programmes paraissent.
- Formulation type dans `competenceRef` d'une séance de français :
  « Programme de français du cycle 2 — BO n° 41 du 31 octobre 2024 (en vigueur rentrée
  2025), domaine "grammaire et orthographe" … ».
- **S'APPUYER SUR LES ACTIVITÉS DU BO (IMPORTANT, demandé par l'enseignant)** :
  l'enseignant fournit le **BO complet maths cycle 2 et français cycle 2** (~300 p.).
  Quand il l'envoie, **privilégier les activités/propositions concrètes du BO** pour
  bâtir les séances (il en a repéré 2-3 bien) : c'est un gage de conformité pour
  l'**inspection / la visite du tuteur**. Citer le BO dans la séance quand une activité
  en est tirée.
- **BANQUE MATHS OFFICIELLE (fournie, archivée dans le dépôt)** : les **livrets
  d'accompagnement Éduscol Mathématiques cycle 2 (2025)**, CE1 et CE2 + annexes
  (supports élèves `.docx`), sont dans **`reference/eduscol-maths-2025/`** (libres
  de reprise). **Pour fabriquer un exercice / une séance de maths, reprendre la
  séquence correspondante de ces livrets ET leurs schémas tels quels** : schéma en
  **barres parties-tout** (problèmes additifs), **bandes/disques de fractions**,
  calcul mental **+9/+19/+29** (= +10/+20 puis −1), **table de 7** (commutativité /
  distributivité), résolution de problèmes **comparaison** (CE2). Lire la séquence
  voulue dans le PDF (via `reference/.../README.md`) avant de bâtir la fiche.
- **BANQUE FRANÇAIS OFFICIELLE (fournie, archivée)** : livrets d'accompagnement
  Éduscol **Français cycle 2 (2025)** CE1 + CE2 (+ annexe lecture, + ressource
  écriture/geste/copie CE1) dans **`reference/eduscol-francais-2025/`**. Séquences
  clés : **lecture / fluence** (prosodie CE1, fluence expressive + fable de La
  Fontaine CE2), **vocabulaire** (collecte → catégorisation → réactivation par le
  jeu, grille d'éval). Même consigne : reprendre la séquence et ses supports/démarches
  pour bâtir une séance de français (lecture, fluence, vocabulaire, écriture/copie).

## Programmations annuelles intégrées (référence permanente)

- Les programmations officielles (Français : répartition annuelle + dictées
  Graphémo + sommaire EDL ; Maths CE1 et CE2 par période/domaine, méthode Tandem)
  sont **ancrées dans le code** : `src/lib/programmations.ts`. Elles s'affichent
  en lecture seule dans **Programmations** (français & maths) avec un bouton
  « Pré-remplir mes zones ». **S'y référer** pour programmer les séances.
- Les programmations **Questionner le monde** (Histoire, Géographie, Sciences),
  **Anglais** et **EMC** sont dans `src/lib/progDisciplines.ts` et s'affichent en
  référence (lecture seule) dans **Programmations**. Règles à respecter quand je
  génère des séances :
  - **Numéroter chaque séquence de 1 à N** (recommencer à 1 à chaque nouvelle
    séquence), et non selon la numérotation d'origine des documents.
  - **Histoire, géographie et sciences** entrent toutes dans « Questionner le
    monde » (`qlm`).
  - **Période 1 : uniquement l'HISTOIRE** ; la **séance 1 est déjà faite**
    (commencer à la séance 2).
- Données purement pédagogiques (aucune donnée élève) : peuvent être versionnées.

## Sections « Info élèves » et « Idées séances »

- **Info élèves** (`InfoElevesView`, store IndexedDB `studentNotes`) : pour chaque
  élève du roster, une **synthèse/profil** libre + des **observations datées**
  (matière, +, à travailler, pistes) accumulées à chaque correction, pour préparer
  le **LSU** (bouton « Copier pour le LSU »). Dictée vocale via le micro du clavier.
  **DONNÉE SENSIBLE (mineurs)** : strictement locale, **jamais** dans `journal.json`
  ni publiée (`sanitizeForPublic` vide `studentNotes` ; le suivi n'est restauré
  qu'en import « replace », jamais en « merge »).
  - **Onglet « Compétences (grille LSU) »** (`CompetencesLSU.tsx`) : grand tableau
    élèves × compétences, un clic coche le **niveau atteint**. **LSU RÉEL (vérifié
    sur le portail ac-lyon) : saisie par SEMESTRE (S1/S2)** et 4 niveaux **Non
    atteints / Partiellement atteints / Atteints / Dépassés** (NA/PA/A/D) — c'est
    CE barème (pas « maîtrise satisfaisante… », qui est le bilan de fin de cycle).
    Les niveaux sont rangés par semestre dans `studentNotes.competences`
    (clé `"S1·<idComp>"`), donc local. **Workflow validé : l'enseignant dicte au
    micro DANS l'appli (jamais à Claude en ligne : données de mineurs + non
    durable)**. En fin de semestre il reporte dans le LSU (son propre accès ; ne
    pas utiliser les codes d'un collègue).
  - **Onglet « Appréciations (LSU) »** (`AppreciationsLSU` dans `CompetencesLSU.tsx`) :
    un **commentaire par élève et par semestre** (`studentNotes.appreciations["S1"|"S2"]`),
    dicté au micro / tapé, bouton **Copier** (par élève et « copier toutes »), à
    coller dans l'appréciation LSU. Claude peut **aider à FORMULER** les
    appréciations (c'est sa valeur ajoutée) à partir de ce que l'enseignant dicte,
    mais **ne stocke jamais** noms + résultats dans le dépôt : il rend le texte en
    chat, l'enseignant le garde en local. Les trois onglets d'Info élèves = Suivi
    (observations courantes) · Compétences (niveaux NA/PA/A/D) · Appréciations.
- **Idées séances** (`IdeesSeancesView` + `lib/generateSeance.ts`) : générateur
  **local et déterministe** qui assemble une fiche de séance conforme (objectifs,
  compétences + réf. programmes 2020, déroulement à la 1re personne, différenciation
  CE1/CE2, **erreurs & remédiation**, correction, matériel) à partir d'une notion.
  C'est un **squelette à relire/personnaliser**, pas une génération libre par IA ;
  pour une séance sur mesure très riche, passer par l'assistant (moi). La séance
  générée peut être ajoutée à un jour, rangée en Bibliothèque, ou imprimée.
- Toute nouvelle fiche de séance (générée ou rédigée) **doit** contenir la partie
  `obstacles` (erreurs fréquentes & remédiation).

## Repères techniques

- Vite + React + TypeScript + Tailwind + IndexedDB, PWA hors ligne.
- Données : `days`, `settings`, `templates`, `plans`, `sequences`, `rituals`,
  `attachments`, `reminders`, `studentNotes` (IndexedDB, DB_VERSION 7).
- Synchro cloud à sens unique (GitHub → appli) via `public/journal.json`,
  fusion non destructive (jamais d'écrasement du travail local).
- Confidentialité : `sanitizeForPublic()` retire toute donnée élève ;
  verrou par code PIN à l'ouverture.
- Écriture « PE » : `.font-ecole` (cursive) + `.seyes` (lignage Seyès).

## Conventions ajoutées (à respecter) — IMPORTANT

- **Enseignant = UN MAÎTRE (M. Da Costa).** Dans tout contenu qui s'adresse aux
  élèves, écrire **« le maître »**, jamais « la maîtresse » (sauf si « la
  maîtresse » est un mot de vocabulaire / un exemple grammatical, pas une
  référence à l'enseignant).
- **Système de comportement « La fusée »** (`SanctionsSysteme.tsx`,
  `FuseeComportement`) : nez « tout va bien » → **1 rappel → 2 rappels → prénom
  au tableau = −2 min de récré → prénom + ✗ = −5 min → prénom + ✗✗ = −10 min +
  mot aux parents**. **On n'enlève jamais toute la récré** ; **pas de protocole
  pHARe sur l'affiche élève**. Ça s'applique à **tout** (travail mal fait / pas
  soigné, matériel abîmé, gêner les autres). On garde aussi la **fiche de
  réflexion** et le **mot à la famille**.
- **Police des affiches / documents cursifs** : la cursive (**Caveat**, Borel)
  vient de Google Fonts → elle se charge **en ligne**. Pour un PDF rendu côté
  préparation, **embarquer la police** (woff2 en data-URI) sinon le rendu tombe
  en serif (« trop ordinateur »).
- **Histoire ET Géographie → une petite PRODUCTION D'ÉCRIT en tâche finale, EN
  FIN DE SÉQUENCE** (pas à chaque séance ; ils adorent, ça fait ressortir la
  leçon à l'écrit). Les séances intermédiaires suivent le trio diapo + leçon +
  exercice.
- **Programme HG cycle 2** : un NOUVEAU programme est paru (BO n° 22 du 28 mai
  2026) mais ne s'applique aux **CE1-CE2 qu'à la rentrée 2027**. En **2026-2027,
  on reste sur l'ANCIEN programme** « Questionner le monde — questionner l'espace
  et le temps ».
- **Géographie — par où commencer (BO)** : sous-domaine « se repérer dans
  l'espace et le représenter », du **proche au lointain** : espace proche
  (commune) → représenter (plan) → élargir (France, Europe, monde) + points
  cardinaux. S1 « Où sommes-nous ? » : la classe est à **Saint-Priest-en-Jarez**,
  dans la **Loire (42)**, en **Auvergne-Rhône-Alpes**, en **France** (Europe).
- **EMC** : on peut caler de **petites séances EMC** (diapo + leçon), ex.
  « Pourquoi des règles ? » (le droit et la règle), en lien avec la fusée du
  comportement.
- **Rotation QLM** : P1 = Histoire (lundi) + Sciences (mardi). **P2 =
  Géographie** (le mardi, avec production d'écrit) ; **Sciences revient en P3** ;
  Histoire (Antiquité) plus tard. L'**« Autour du monde » du lundi** = fil
  géographique transversal toute l'année.
- **Maths — tables de multiplication** : on apprend **une table par semaine, la
  même pour les deux classes** (CE1 et CE2), à partir de la **table de 2**.
  Référence « Toutes mes tables » à coller (`MultiplicationSens.tsx`). Le travail
  sur le **sens de la multiplication (groupes égaux)** sert la résolution de
  problèmes (remédiation du « 6 + 4 au lieu de 6 × 4 » de la P1).
- **Blessure du maître (fracture scaphoïde + double entorse)** : **EPS en
  suspens** (remplacée par le rangement du classeur) ; **corrections allégées /
  autocorrection supervisée** (il ne peut pas écrire). Pas d'arrêt pris.
- **FICHES D'EXERCICES — FORMAT « FICHIER DU COMMERCE » (IMPORTANT, validé).**
  Les feuilles d'exercices élèves doivent ressembler aux fichiers que la classe
  utilise (type « Je m'entraîne » MDI / manuel), pour que les élèves gardent
  leurs repères. Modèle : composants de `src/components/ficheModele.tsx`
  (`FicheModele`, `SectionBar`, `Exo`, `Tableau`, `Choix`, `Etiquettes`,
  `ListeIntrus`, `CaseImage`, `Defi`). Recette : **police ronde (Nunito)** ;
  **en-tête** avec onglet « JE M'ENTRAÎNE » + matière, grand titre en capitales
  coloré, Prénom/Date, pastilles de progression ; **bandeaux de section**
  (fond coloré, titre blanc en capitales) ; **numéros d'exercice entourés** ;
  **consignes avec le VERBE en gras** (« **Écris**… », « **Barre**… »,
  « **Colorie**… », « **Complète**… ») ; types d'exercices variés et fidèles au
  fichier : tableau à trier, barre l'intrus, compléter, colorie le bon mot/point
  (choix encadrés séparés par /), images → mots/phrases, grille, **DÉFI
  ÉCRITURE**. Fiches construites : `FicheModeleFrancais.tsx` (types de phrases),
  `FicheModeleMaths.tsx` (multiplication, diverses situations). **Pour toute
  nouvelle feuille d'exercices, partir de ce modèle** (et diversifier). La
  cursive (Caveat/Borel) reste pour les **leçons à coller**, pas pour ces fiches.
  Les fiches d'exercices se font **par niveau** : une **CE1** et une **CE2**.
- **Progression P2 (sem. du 9 nov et suite) — IMPORTANT :**
  - **Tables de multiplication : 2 par semaine** jusqu'à la fin de la P2
    (récitation, non négociable). Semaine du 9/11 = tables de **3 et 4**.
  - **Français** : après les **types** de phrases → les **formes** de phrases
    (**affirmative / négative**, ne … pas/plus/jamais). `FormesDePhrases.tsx`.
  - **Maths P2 — dénombrer/représenter une collection** : **CE1 jusqu'à 999
    (c/d/u)**, **CE2 jusqu'à 1 000 (m/c/d/u)**. Base 10 : cube=1, barre=10,
    plaque=100. `Numeration.tsx`.
  - **Évaluations** : modèle `EvalEcritureLettres.tsx` (CE1 + CE2) avec
    **grille de compétences LSU** (4 niveaux : très bonne / satisfaisante /
    fragile / insuffisante) que l'enseignant remplit lui-même. ~20 min.
  - **Géographie** : après « Où sommes-nous ? » → **« Les villes de France »**
    (`GeoVillesFrance.tsx`) : carte des grandes villes (+ Saint-Étienne) à
    **apprendre sur 2 semaines**, vocabulaire **nord/sud/est/ouest** (et
    nord-est…), **sans les degrés**. Même **fond de carte** que « où
    sommes-nous » (amCharts, villes reprojetées à l'identique).
  - **Géo — ON RESTE EN FRANCE (pas l'Europe tout de suite, choix enseignant)** :
    après les villes → **« Les mers autour de la France »** (`GeoMersFrance.tsx`,
    `m17geo`) : la Manche, la mer du Nord, l'océan Atlantique, la mer
    Méditerranée + points cardinaux, sur la **VRAIE carte** de France
    (`CarteFrance`/`carteFranceData`, amCharts — **jamais de carte dessinée à la
    main**). L'ancienne séance « La France en Europe » (`GeoFranceEurope.tsx`,
    carte d'Europe dessinée) est **abandonnée** : l'enseignant veut rester sur la
    France et de **vraies cartes**.
  - **Anglais** : le lundi (à la place de l'histoire), **séquence libre**
    (hors programmation), thème **Winter** autour d'une petite histoire
    (`AnglaisHiver.tsx` — *The Mitten*) : écoute, jeux, corpus de mots.
    - **MÉMOIRE (à venir, IMPORTANT)** : à partir d'une prochaine séance,
      l'anglais sert aussi aux **expérimentations du mémoire** de l'enseignant
      (« appropriation de la langue française à travers l'étude de l'anglais »),
      menées **surtout avec les CE2**. Pendant ce temps, **prévoir une activité
      d'anglais DIFFÉRENTE pour les CE1**. (Préparer le dispositif quand
      l'enseignant lancera les expérimentations.)
  - **Histoire** : le **mardi**, **Antiquité / Égypte** (séance 1 « Au bord du
    Nil », `EgypteNil.tsx`). ⚠️ **Leçons d'histoire à rendre plus imagées**
    (vraies photos WikiImage) — l'enseignant enverra un **format** cible.
  - **Poésie** : nouvelle, thème **hiver** (`PoesieHiver.tsx`, « L'hiver »,
    poème **original libre de droits**), à apprendre pour la dernière semaine
    avant les vacances.
  - **Dictée (au cas où)** : `DicteeFlash.tsx` (mots flash projetés + feuille).
- **Semaine du 16 novembre (P2) — préparée :**
  - **Lundi 16** : français = **consolidation types + formes de phrases** (feuilles de
    révision « au cas où », `FicheRevisionTypesFormes*` dans `FormesDePhrases.tsx`,
    activité `l16fr`) ; maths = **la suite des nombres** (`SuiteNombres*` dans
    `Numeration.tsx` : CE1 → 200, CE2 → 2000 ; diapo + leçon + fiches + bande
    numérique, activité `l16mu`).
  - **Mardi 17** : **évaluation français** types + formes (`EvalTypesFormes*`,
    `m17freval`) ; **évaluation maths** « dénombrer / représenter une collection »
    (CE1 → 999, CE2 → 1000, `EvalCollection*` dans `Numeration.tsx`, `m17mueval`) —
    toutes deux avec **grille LSU** (`EvalFrame`/`GrilleLSU` exportés depuis
    `EvalEcritureLettres.tsx`). Histoire = **Égypte séance 2 « Le pharaon et les
    pyramides »** (`EgyptePharaon*` dans `EgypteNil.tsx`, `m17hist`). Géo = **séance 3
    « Les mers autour de la France »** (`GeoMersFrance.tsx`, VRAIE carte, `m17geo`) —
    on **reste en France** (l'Europe est repoussée).
  - **Anglais** : on continue *The Mitten* (rien de neuf à préparer).
  - **Rappel évals** : elles restent **libres / à la demande** (au fond de la classe,
    quand l'élève se sent prêt) ; feuille d'entraînement pour les autres.

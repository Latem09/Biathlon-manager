# Biathlon Manager V5.5 — Interface et Panthéon mondial

## Installation GitHub Pages
Décompresser l'archive et téléverser **tous les fichiers du ZIP** à la racine du dépôt existant, en remplaçant les fichiers portant le même nom. IMPORTANT : les sept fichiers audio MP3/WAV de la V5.4 ne sont pas inclus ; les conserver sur GitHub, sans changer leurs noms. Aucun dossier à créer. Committer les changements puis attendre le redéploiement GitHub Pages. Rafraîchir la page si elle affiche encore l'ancienne version.

La V5.4 conserve la base de données, les fichiers audio et les clés IndexedDB de la V5.3 ; les modifications du moteur sont limitées à la simulation rapide et au renouvellement des effectifs. Aucune nouvelle carrière n'est nécessaire. Exporter sa sauvegarde avant une mise à jour est recommandé. Ne pas effacer les données du navigateur.

## Audio
- Menu : musique originale en boucle. Course : musique originale en boucle. Le son démarre après un premier geste de l'utilisateur.
- Dernier tir : la musique de course continue sans redémarrage, à 20 % du volume choisi. Les bruitages de tir commencent au même événement d'animation que la révélation de la cible. Chaque tir utilise l'un des quatre échantillons, avec une légère variation de hauteur/volume ; les tirs simultanés peuvent se chevaucher.
- Sprint final : musique et ambiance de supporters mixées, puis retour au menu.
- Les tests duels/sprint dans Paramètres > Codes de triche et tests utilisent les mêmes événements audio que les courses, sans enregistrer une course ni modifier la carrière.
- Paramètres > Son : musique et effets activables indépendamment, volumes 0–100 %, réglages enregistrés localement. Le son se met en pause lorsque la page est masquée.
- Simulation instantanée : pas d'animation ni de son de duel, comme auparavant.

## Sources audio
Musiques originales générées pour le projet. Quatre extraits de tirs : « 22 multiple shots » — Tito Lahaye, Freesound (CC0), https://freesound.org/people/Tito%20Lahaye/sounds/200460/ .
Ambiance de sprint : vidéo 32743.mp4 fournie par le joueur (droits de diffusion à vérifier avant publication publique), premières deux secondes retirées ; cloches de vache Sadiquecat (851621, 801793), vuvuzelas Audioflow (157745) et nomerodin1 (557277), trompette moxobna (36163), tous sur Freesound sous CC0. Les sons ont été édités et mixés.

## Héritage V5.2.1
Les fonctionnalités, données de 157 athlètes, profils, variation intersaison et sauvegardes de la V5.2.1 sont conservées. Les dates sources des âges n'ont pas été revérifiées dans cette version. Les JO ne sont pas implémentés. Les anciens historiques incomplets ne peuvent être reconstitués.

## Contrôles
`node test.cjs` : simulation sur trois saisons, âges et variations intersaison.
`node test_audio.cjs` : module Web Audio avec API simulée, transitions réelles des états de course et de test, simultanéité des tirs, réglages et suspension. La lecture réellement audible sur téléphone reste à valider après installation.

## Nouveautés V5.4
- Duel de tir : toujours cinq cibles. Les trois cartouches de pioche des relais sont vertes au départ et passent au noir à chaque utilisation ; après les cinq tirs initiaux, les pioches visent les cibles ratées. Une pioche réussie blanchit la cible, une pioche ratée la laisse rouge. Pénalités indiquées à la fin, sons synchronisés. Cadence de l'animation multipliée par 1,25 (temps d'animation divisés par 1,25), sans modifier les temps de course. Un test relais dédié est disponible.
- Paramètres > Codes de triche et tests > Simuler jusqu'au bilan annuel : confirme puis simule le reste de la saison via les routines normales, incluant la préparation, les courses et historiques, l'IA et les finances. Les postes libres de notre équipe sont recrutés automatiquement si le budget le permet. Arrêt au bilan annuel avant les dépenses/attributions et le renouvellement de l'intersaison, lesquels restent effectués par le bouton Intersaison. La simulation modifie et sauvegarde la carrière.
- Le bilan annuel affiche séparément les retraités et les arrivants, hommes/femmes. Le plan est sauvegardé avant application et appliqué une seule fois à l'intersaison. Les recrutements IA comblent le minimum de quatre hommes et quatre femmes par nation représentée dans le circuit, puis ajoutent 3 à 6 jeunes indépendamment des départs, en favorisant les petits effectifs et les équipes vieillissantes. Plafond préférentiel de sept par sexe. Les nations initialement absentes ne sont pas ajoutées ; les nouvelles carrières complètent les nations représentées dès le départ. Les anciennes carrières bénéficient du minimum à la prochaine intersaison. Les jeunes IA ont 19–22 ans, des notes variées de niveau circuit et un potentiel caché. Nos recrues restent gérées par le joueur hors simulation rapide.
- `node test_v54.cjs` : six saisons complètes en accéléré (420 courses), progression des rookies, plan de renouvellement stable y compris après sérialisation, retraites, globes, finances et effectifs minimum. `node test_audio.cjs` vérifie également cinq cibles/cartouches et bruitages dans un DOM simulé. Le rendu et le son sur un téléphone réel restent à valider.

## Nouveautés V5.5
- Fiche individuelle : historique replié par défaut avec sélection d'une saison, sans modifier les statistiques de carrière ni les graphiques. Compteurs de gros/petits globes et par discipline au-dessus du tableau historique.
- Archives : filtres hommes/femmes et cinq onglets de globes (général, sprint, poursuite, individuel, mass start), vainqueurs par saison, drapeaux et fiches cliquables.
- Effectif total : quinze premiers par sexe, classement décroissant et surbrillance de notre nation conservés. Listes complètes dépliables séparément.
- Panthéon mondial dédié, hommes/femmes, retraités avec une carrière enregistrée. Cartes repliées par défaut, un seul palmarès ouvert à la fois, période d'activité, total des courses, gros et petits globes, podiums Coupe du monde, médailles JO et Mondiaux (relais inclus). Les résultats de course enregistrés sont la source privilégiée ; le relais mixte simple ne compte qu'une fois par athlète. Le score reste occulté : pondérations individuelles précédentes, quarts de points pour les relais (y compris Coupe du monde), pondération olympique préparée pour un futur circuit. Les Jeux olympiques ne sont toujours pas implémentés. Les anciennes données manquantes ne peuvent être recréées.
- Potentiel des nouveaux athlètes IA, indépendant de leur niveau initial : France/Norvège 10/25/45/20 %, Suède/Italie/Allemagne 20/35/35/10 %, autres 25/40/28/7 % pour les classes 55–74, 75–84, 85–94, 95–100. Pas de modification des athlètes existants ni du recrutement de notre équipe ; les arrivants déjà planifiés dans un bilan annuel sont conservés.
- `node test_v55.cjs` : tirages statistiques, archives, profils, effectifs et Panthéon (DOM simulé). `node test_v54.cjs` a de nouveau validé six saisons (420 courses). `node test_audio.cjs` nécessite les fichiers audio déjà présents sur GitHub. Test visuel réel sur téléphone non effectué.

## Nouveautés V5.6
- Fiche : repères (classement général réel de Coupe du monde en cours, dernier classement final pendant la préparation/l'intersaison, « Retraité » si applicable), caractéristiques, statistiques de courses et précision filtrables par circuit, Coupe du monde avec places individuelles et historique saison par saison, médailles des championnats du monde, médailles olympiques, globes de cristal, graphique final. Les médailles comptent les relais une seule fois par biathlète et par course. Les Jeux olympiques restent réservés à une future version.
- Menu regroupé : Général, Gestion & compétition, Statistiques & histoire. Budget disponible en Fédération et Recrutement ; candidats séparés par sexe, compteurs de places /6, boutons d'achat bloqués si quota ou budget insuffisant.
- Codes de triche et tests : code administrateur demandé à l'ouverture, valable jusqu'au rechargement. Ce verrou local n'est pas une authentification sécurisée côté serveur. Les tests de tirs et sprint restent accessibles après déverrouillage.
- La simulation rapide s'arrête au premier podium de la cérémonie finale, avant le bilan annuel et le renouvellement des générations ; la simulation des courses et entraînements reste inchangée.
- Recrues IA : âges 17–18 (15 %), 19–20 (35 %), 21–22 (30 %), 23–24 (15 %), 25–26 (5 %). Profils en développement (40 %), intermédiaires (40 %), déjà performants (17 %), exceptionnels (3 %). Notes dépendant de l'âge, 45–86 au total ; quelques rares jeunes proches de 80. Potentiel national inchangé. Les athlètes déjà générés (y compris les plans enregistrés) restent inchangés.
- Tests : node test_v56.cjs (40 000 tirages de la distribution, verrouillage, navigation, budget, compteurs, simulation complète et arrêt à la cérémonie, classement et médailles). Tous les tests antérieurs sont conservés.
- Installation : ZIP sans fichiers audio. Remplacer les fichiers de code existants et conserver les sept fichiers audio sur GitHub. Les mêmes identifiants de sauvegarde sont utilisés.
